import { election, electionYear, policies, student, studySpots } from '../data/resources';
import './ResourcesPage.css';

const collections = { election, policies, student };

function Arrow() {
  return <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2 14 14 2M2 2h12v12" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>;
}

function ResourceCard({ item }) {
  const { href, title, body, action, phone } = item;
  const format = href.includes('.pdf?') ? 'PDF' : href.includes('.docx?') ? 'DOCX' : 'Service';
  return (
    <article className="resource-card">
      <div className="resource-format">
        <svg width="22" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          {format === 'Service'
            ? <path d="M2 21a10 10 0 0 1 20 0M16 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z" />
            : <path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h6" />}
        </svg>
        {format}
      </div>
      <h3>{title}</h3>
      <p>{body}</p>
      {phone && <a className="resource-call" href={'tel:+' + (phone.startsWith('1') ? '' : '1') + phone.replaceAll('-', '')}>Call {phone}</a>}
      <a className="resource-action" href={href} target="_blank" rel="noreferrer" aria-label={action + ' — ' + title}>
        {action} <Arrow />
      </a>
    </article>
  );
}

function StudySpots() {
  return (
    <div className="study-spots">
      <h3>Study spots around campus</h3>
      <div>
        {studySpots.map(name => {
          const image = '/media/resources/' + name.toLowerCase().replaceAll(' ', '-') + '.webp';
          return <a key={name} href={image} target="_blank" rel="noreferrer" aria-label={'View photo of ' + name}>
            <img src={image} alt="" loading="lazy" />
            <span>{name}<Arrow /></span>
          </a>;
        })}
      </div>
    </div>
  );
}

function RefundPolicy() {
  return (
    <div className="refund-layout">
      <article className="resource-card">
        <h3>Before you buy tickets</h3>
        <p>Unless otherwise stated, LazSoc cannot process refunds within 24 hours of an event unless the event is cancelled.</p>
        <p>Tickets cannot be transferred or reassigned unless noted. Resale is prohibited. Only guests on the attendance list can enter.</p>
        <details>
          <summary>Full ticket and cancellation policy</summary>
          <p>The Lazaridis Students' Society reserves the right to cancel and refund any orders made through the online store or in-person for our events. While order and ticket cancellations are rare, these may occur for reasons including event cancellations, and other operational issues that may arise. In such cases, attendees will be entitled to a full refund. The LazSoc will contact you via e-mail in the rare event that we are forced to cancel your order.</p>
          <p>At the time of purchase, you will be notified via e-mail with all the necessary details regarding your event. Further information will follow closer to the event date, and it will be sent to the same e-mail address provided by you.</p>
          <p>Please note no refunds will be processed 24 hours before the start of the event other than the rare occasion of an event cancellation.</p>
          <p>Event Tickets:</p>
          <p>Please be advised that should a student choose not to attend an event for which they have purchased a ticket, LazSoc will not be able to refund the cost of the ticket under any circumstance within 24 hours of the event unless stated otherwise. Further, event tickets are NOT transferable or re-assignable to other individuals unless noted. In other words, the attempted secondary sale of event tickets is prohibited, and attendees not on the guest list will not be allowed into the venue.</p>
        </details>
      </article>
      <article className="resource-card refund-request">
        <div className="section-kicker section-kicker--light">EVENT TICKETS</div>
        <h3>Request a refund</h3>
        <p>Submit the form at least 24 hours before the event. Then email <a href="mailto:info@lazsoc.ca">info@lazsoc.ca</a> to confirm you’ve completed it. You can also send policy questions to this address.</p>
        <a className="resource-action" href="https://forms.gle/1BRV9Xfv7d3C57Gr8" target="_blank" rel="noreferrer">Open refund form <Arrow /></a>
      </article>
    </div>
  );
}

export default function ResourcesPage({ page }) {
  return (
    <main className="category resource-page" id="top">
      <header className="category-banner">
        <div className="section-kicker section-kicker--light">Lazaridis Students’ Society</div>
        <h1>Resources<em>.</em></h1>
        <p>{page.intro}</p>
      </header>
      <nav aria-label="Resource sections">
        {page.links.map(({ id, label }) => <a key={id} href={'#' + id}>{label}<Arrow /></a>)}
      </nav>
      {page.links.map(({ id, label }, index) => (
        <section key={id} id={id} tabIndex={-1} aria-labelledby={id + '-title'}>
          <div className="resource-heading">
            <span aria-hidden="true">0{index + 1}</span>
            <h2 id={id + '-title'}>{label}</h2>
            {id === 'election' && <span>{electionYear} archive</span>}
          </div>
          {id === 'refund-policy' ? <RefundPolicy /> : (
            <div className="resource-grid">
              {collections[id].map(item => <ResourceCard key={item.title} item={item} />)}
            </div>
          )}
          {id === 'student' && <StudySpots />}
        </section>
      ))}
    </main>
  );
}
