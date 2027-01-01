// Paths relative to public/media/waterloo. Replace the five original logo
// plates with destination photos and remove "logo" as photos become available.
export const photos = {
  hero: 'hero.jpg',
  categories: { budget: 'budget.png', treat: 'treat.png', gems: 'gems.png', late: 'late.png' },
  restaurants: {}, // Optional files keyed by the exact restaurant name.
  // Each city image has 800, 1600 and 3840 px WebP variants.
  city: [
    { name: 'Waterloo Park', image: 'park', caption: 'Take a lakeside detour on your walk home.' },
    { name: 'Cafés', image: 'cafes', caption: 'Trade your usual study spot for a window seat.' },
    { name: 'Trails', image: 'trails', caption: 'Follow the trail until the lecture feels a little further away.' },
    { name: 'St. Jacobs Farmers’ Market', image: 'market', caption: 'Start with apple fritters and wander the stalls.' },
  ],
  friends: [
    { name: 'Uptown Waterloo', image: 'uptown.png', logo: true },
    { name: 'Trapped', image: 'trapped.png', logo: true },
    { name: 'Conestoga Mall', image: 'conestoga.png', logo: true },
    { name: 'The Prohibition Warehouse', image: 'pro.png', logo: true },
    { name: 'The Pub on King', image: 'pub.png', logo: true },
  ],
};

export const imagePath = file => '/media/waterloo/' + file;
