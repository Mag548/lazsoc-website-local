export const clubDirectory = { id: 'get-involved/clubs', title: 'Club Directory' };

export const waterloo = {
  id: 'about/waterloo-favs', title: 'The Waterloo Edit',
  description: 'A student-curated guide to the places, flavours and experiences that make Waterloo feel like home.',
};

export const sections = [
  {
    id: 'about', title: 'About',
    intro: 'Meet the students behind the Lazaridis Students’ Society at Wilfrid Laurier University and explore their corner of Waterloo.',
    links: [
      { id: 'team', label: 'The Team', source: '/about/team', action: 'Meet the team',
        body: 'LazSoc is run by students. Get to know the people who organize events, support clubs and represent the Lazaridis student community.' },
      { id: 'waterloo-favs', label: waterloo.title, action: 'Browse local favourites',
        body: 'Have a break between classes? Explore students’ favourite places around Waterloo and pick a spot for your next outing.' },
      { id: 'business-bytes', label: 'Business Bytes', source: '/about/business-bytes', action: 'Read the latest posts',
        body: 'Catch up on Business Bytes, LazSoc’s collection of posts for the Lazaridis community.' },
    ],
  },
  {
    id: 'get-involved', title: 'Get Involved',
    intro: 'Find a student group that shares your interests or apply to help run one.',
    links: [
      { id: 'clubs-associations', label: 'Clubs and Associations', page: clubDirectory, action: 'Explore the club directory',
        body: 'Browse the clubs and associations at Lazaridis. Compare what each group does, then reach out to the ones you’d like to join.' },
      { id: 'hiring', label: 'Hiring and FAQ', source: '/hiring-clubs', action: 'View hiring and FAQ',
        body: 'Looking for a role on a student team? Check the hiring page for openings and application instructions. Review the requirements and deadlines for each club before applying.' },
    ],
  },
  {
    id: 'shop', title: 'Shop',
    intro: 'Rent business attire, join a club, find event tickets or pick up LazSoc merchandise.',
    links: [
      { id: 'business-formal', label: 'Business Formal Rental Program', source: '/shop/business-formal', action: 'Check rental details',
        body: 'Preparing for an interview, presentation or formal event? Check the rental program for available attire and review the pickup and return instructions.' },
      { id: 'club-memberships', label: 'Club Memberships', source: '/shop/club-memberships', action: 'Browse memberships',
        body: 'Choose the club you want to join and check what its membership includes before you purchase.' },
      { id: 'events', label: 'Events', source: '/shop/events', action: 'Find event tickets',
        body: 'Browse current events and check the date, location and ticket requirements. After purchasing, look for event details in your confirmation email.' },
      { id: 'merchandise', label: 'Merchandise', source: '/shop/merchandise', action: 'Shop merchandise',
        body: 'See what’s available from LazSoc and check the options and ordering information for each item.' },
    ],
  },
  {
    id: 'resources', title: 'Resources',
    intro: 'Find election information, society policies, student support and help with event refunds.',
    links: [
      { id: 'election', label: 'Election Resources', source: '/resources/election', action: 'View election materials',
        body: 'Planning to run or vote? Check the current election materials for eligibility, deadlines and instructions.' },
      { id: 'policies', label: 'Policies', source: '/resources/policies', action: 'Read society policies',
        body: 'Consult LazSoc’s official documents for the rules and procedures that guide the society and its student groups.' },
      { id: 'student', label: 'Student Resources', source: '/resources/student', action: 'Browse student resources',
        body: 'Explore the support services and tools LazSoc has gathered for Lazaridis students.' },
      { id: 'refund-policy', label: 'Refund Policy', source: '/resources/refund-policy', action: 'Read the full refund policy',
        body: 'Unless otherwise stated, tickets cannot be transferred or resold. LazSoc generally cannot refund tickets within 24 hours of an event unless the event is cancelled.' },
    ],
  },
];

export const pagePath = page => `/${page.id}/`;
export const sectionPath = (page, link) => link.page ? pagePath(link.page) : `${pagePath(page)}#${link.id}`;
