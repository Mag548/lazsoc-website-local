// Content and photography from https://lazsoc.ca/ . Each photo has a 600px companion.
import { clubs } from './clubs';
import { sections, sectionPath, pagePath, clubDirectory } from './navigation';

const destination = id => {
  const page = sections.find(section => section.links.some(link => link.id === id));
  return sectionPath(page, page.links.find(link => link.id === id));
};

export const links = {
  team: destination('team'), clubs: pagePath(clubDirectory), hiring: destination('hiring'),
  events: destination('events'), refund: destination('refund-policy'),
};

const descriptions = {
  team: 'LazSoc executive team gathered in the atrium',
  hall: 'Daylight through the geometric roof of Lazaridis Hall',
  fair: 'Students visiting the Laurier Marketing Association table',
  marketing: 'A student talks with a club representative',
  stand: 'Students exploring club booths between classes',
  events: 'A warmly lit stage and banquet tables at a LazSoc event',
  merch: 'Students wearing matching shirts on the grass',
  memberships: 'Students gathered in the hall for a club activity',
  rental: 'A rack of suit jackets in Lazaridis Hall',
  welcome: 'Three students with name tags holding cards',
  atrium: 'Friends in business attire sitting together in the atrium',
  balloons: 'Students posing beneath gold balloons',
  formal: 'Friends in evening wear at a formal gathering',
};

export const photos = Object.fromEntries(Object.entries(descriptions).map(([key, alt]) => {
  const path = '/media/home/' + key;
  return [key, { alt, src: path + '.webp', srcSet: path + '-sm.webp 600w, ' + path + '.webp ' +
    ({ team: 1750, hall: 1296, events: 1750 }[key] || 1050) + 'w' + (key === 'team' ? ', ' + path + '-large.webp 3200w' : '') }];
}));

export const previews = [
  'LMA', 'LCT', 'WILL', 'LCC', 'LIFA', 'LAA',
].map(id => clubs.find(club => club.id === id));

export const store = [
  ['events', 'events', 'Events & Experiences', 'Make it a moment to remember.'],
  ['merchandise', 'merch', 'Merchandise', 'Wear your community.'],
  ['club-memberships', 'memberships', 'Club Memberships', 'Find your community.'],
  ['business-formal', 'rental', 'Dress for success.', 'Business Formal Rental Program'],
].map(([id, photo, title, copy]) => ({ href: destination(id), photo, title, copy }));

export const gallery = ['welcome', 'atrium', 'balloons', 'formal'];
export const partners = [{ name: 'Sephora', logo: '/media/home/sephora.png' }];
export const payments = {
  amex: 'American Express', 'apple-pay': 'Apple Pay', diners: 'Diners Club',
  discover: 'Discover', 'google-pay': 'Google Pay', mastercard: 'Mastercard', visa: 'Visa',
};

export const questions = [
  {
    title: 'How do I start a new Laz Club?',
    answer: 'Application processes for new Laz clubs start in April. Clubs will first apply by completing a question form detailing:',
    items: ['Vision for the club', 'Rough schedule of events for the year', 'Rough budget for the year', 'Stakeholder report outlining positions they are hiring for and why'],
    note: 'The second part of the process will include an interview process. The overall process takes approximately a month to complete. Unfortunately, not all clubs will be accepted to avoid overlap so applicants should ensure that their new club has a unique value proposition!',
  },
  {
    title: 'Where can I find upcoming events?',
    answer: 'Check under our “Internal Events” page!',
    link: [links.events, 'Browse events'],
  },
  {
    title: 'How do I get a product on the site?',
    answer: 'Contact technology@lazsoc.ca for any inquiries about the website!',
    link: ['mailto:technology@lazsoc.ca', 'Email the technology team'],
  },
  {
    title: 'When do clubs start hiring?',
    answer: 'Clubs typically hire during the beginning of the semester. Check under “Hiring” to see what positions need to be filled!',
    link: [links.hiring, 'View hiring and FAQ'],
  },
];
