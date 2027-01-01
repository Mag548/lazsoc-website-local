// A cupped blade around the midrib. The soft edges trail the bank.
const vertex = `
attribute vec2 uv;
uniform vec4 motion;
varying vec2 tex;
varying float light;

vec3 blade(vec2 p) {
  float bank = motion.x, pitch = motion.y, bend = motion.z;
  float x = p.x, y = p.y;
  // Curl across the vein on a circular arc to preserve the blade's width.
  float curvature = max(.001, 1.26 * bend);
  float arc = x * curvature;
  x = sin(arc) / curvature;
  float cup = (1.0 - cos(arc)) / curvature;
  // Twist the tip and stem in opposite directions as the leaf banks.
  float twist = motion.w * y;
  float z = cup*cos(twist) + x*sin(twist) + bend*(.32*y*y - .14);
  x = x*cos(twist) - cup*sin(twist);
  y *= 1.0 - .065*bend*bend*y*y;
  float side = x*cos(bank) + z*sin(bank);
  float depth = z*cos(bank) - x*sin(bank);
  return vec3(side, y*cos(pitch) - depth*sin(pitch), y*sin(pitch) + depth*cos(pitch));
}

void main() {
  tex = uv;
  vec2 p = 2.0 * uv - 1.0;
  vec3 pos = blade(p);
  vec3 normal = normalize(cross(blade(p+vec2(.01,0.))-pos, blade(p+vec2(0.,.01))-pos));
  float diffuse = dot(normal, normalize(vec3(-.45,-.6,.75)));
  light = mix(1., .79 + .28*diffuse + .12*abs(normal.z), min(1.,abs(motion.z)*2.));
  gl_Position = vec4(pos.x, -pos.y, -pos.z*.3, 1.5 - .14*pos.z);
}`;

const fragment = `
precision highp float;
uniform sampler2D artwork;
varying vec2 tex;
varying float light;
void main() {
  vec4 color = texture2D(artwork, tex);
  if (color.a < .01) discard;
  gl_FragColor = vec4(color.rgb * light, color.a);
}`;

export function createLeafSurface(canvas, image) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: false, antialias: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const points = [];
  const n = 40;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const a = i/n, b = j/n, c = (i+1)/n, d = (j+1)/n;
      points.push(a,b, c,b, a,d, a,d, c,b, c,d);
    }
  }
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
  const uv = gl.getAttribLocation(program, 'uv');
  gl.enableVertexAttribArray(uv);
  gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
  function upload(source) {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    for (const axis of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) {
      gl.texParameteri(gl.TEXTURE_2D, axis, gl.CLAMP_TO_EDGE);
    }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    return texture;
  }
  const texture = upload(image);
  const limit = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
  let detailTexture;
  let usingDetail = false;
  const motion = gl.getUniformLocation(program, 'motion');
  return {
    setDetail(detail, pixels) {
      const enabled = !!detail && detail.naturalWidth <= limit;
      if (enabled !== usingDetail) {
        if (enabled && !detailTexture) detailTexture = upload(detail);
        gl.bindTexture(gl.TEXTURE_2D, enabled ? detailTexture : texture);
        usingDetail = enabled;
      }
      // Use stepped sizes to avoid reallocating on each frame. During zoom the
      // blade fits inside the central square, so omit its transparent padding.
      const size = enabled ? Math.min(limit, 4096, 2 ** Math.ceil(Math.log2(Math.max(1024, pixels)))) : 672;
      if (size === canvas.width) return;
      canvas.width = canvas.height = size;
      const pad = enabled ? size / 4 : 0;
      gl.viewport(-pad, -pad, size + 2 * pad, size + 2 * pad);
      canvas.style.inset = enabled ? '0' : '-25%';
      canvas.style.width = canvas.style.height = enabled ? '100%' : '150%';
    },
    draw(bank, pitch, bend, twist) {
      gl.uniform4f(motion, bank, pitch, bend, twist);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, points.length / 2);
    },
    dispose() {
      if (detailTexture) gl.deleteTexture(detailTexture);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
