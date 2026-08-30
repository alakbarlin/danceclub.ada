document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');

  const events = [
    {
      date: '2024-03-16',
      title: 'Club Fair 2024',
      short: 'Welcome-week energy with dance showcases and new member recruitment.',
      venue: 'ADA University Courtyard',
      image: 'https://images.unsplash.com/photo-1508700115892-45ecd05f2b3f?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2024-11-08',
      title: 'Victory Day - 2024',
      short: 'A celebration performance honoring pride, rhythm, and national spirit.',
      venue: 'Main Stage • ADA Campus',
      image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2024-12-15',
      title: 'AdaVision',
      short: 'A creative showcase blending choreography, music, and expressive movement.',
      venue: 'Theatre Hall • ADA Center',
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2025-03-12',
      title: 'Club Fair 2025',
      short: 'The annual launch of new faces, fresh energy, and immersive dance sessions.',
      venue: 'Student Plaza',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2025-04-20',
      title: 'ADA Birthday 2025',
      short: 'An anniversary celebration with a live rhythm set and member performances.',
      venue: 'Main Hall • ADA Campus',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2025-05-17',
      title: 'Arshin Mal Alan 2025',
      short: 'A theatrical dance presentation blending emotion, storytelling, and movement.',
      venue: 'Academy Stage',
      image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2025-06-09',
      title: 'La la land',
      short: 'A vibrant showcase inspired by cinematic energy, flow, and expressive motion.',
      venue: 'Black Box Studio',
      image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2025-06-28',
      title: 'Victory Day - 2025',
      short: 'A striking stage performance built around unity, rhythm, and celebration.',
      venue: 'Open-Air Stage',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2025-07-18',
      title: 'Just Dance Fest',
      short: 'A high-energy festival mixing freestyle sessions, team battles, and crowd moments.',
      venue: 'Lounge Arena',
      image: 'https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2025-08-30',
      title: 'Adazzling Frost Fest',
      short: 'A cool-season dance night full of sparkle, groove, and winter-themed visuals.',
      venue: 'Night Hall',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2025-09-20',
      title: 'O Olmasin Bu Olsun',
      short: 'A dramatic and emotional showcase centered on movement, expression, and identity.',
      venue: 'Studio One',
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2025-10-11',
      title: 'Winter Charity Fest',
      short: 'A community-driven fundraiser combining dance, music, and giving back.',
      venue: 'Community Hall',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2025-10-19',
      title: 'MasterClass With Kamran Mammadov',
      short: 'A master session focused on technique, performance presence, and rehearsal discipline.',
      venue: 'Dance Lab',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2025-10-25',
      title: 'Best Model of ADA',
      short: 'A style and confidence showcase celebrating movement, posture, and creative flair.',
      venue: 'Signature Stage',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    },
    {
      date: '2026-04-17',
      title: 'Arshin Mal Alan 2026 – Akademik Musiqili Teatr',
      short: 'A major stage production bringing together dance, theatre, and music in one performance.',
      venue: 'Akademik Musiqili Teatr',
      image: 'https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=900&q=80',
    },
  ];

  const chronological = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
  const reverseChronological = [...chronological].reverse();

  const setActiveLink = () => {
    const sections = [...document.querySelectorAll('main section[id]')];
    let currentSection = 'home';

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 160 && rect.bottom >= 160) {
        currentSection = section.id;
      }
    });

    navLinks.forEach((link) => {
      const matches = link.getAttribute('href') === `#${currentSection}`;
      link.classList.toggle('active', matches);
      link.setAttribute('aria-current', matches ? 'page' : 'false');
    });
  };

  const createEventCard = (event) => {
    const article = document.createElement('article');
    article.className = 'history-card';
    article.style.backgroundImage = `linear-gradient(180deg, rgba(255, 0, 127, 0.12), rgba(17, 10, 26, 0.72)), url('${event.image}')`;

    const overlay = document.createElement('div');
    overlay.className = 'card-overlay';

    const date = document.createElement('span');
    date.textContent = event.date.slice(0, 4) === '2026' ? '2026' : event.date.slice(0, 4);

    const title = document.createElement('strong');
    title.textContent = event.title;

    overlay.append(date, title);
    article.appendChild(overlay);
    return article;
  };

  const renderLegacyCarousel = () => {
    const track = document.getElementById('legacy-marquee-track');
    if (!track) return;

    track.innerHTML = '';
    const cards = events.map((event) => createEventCard(event));
    cards.forEach((card) => track.appendChild(card));
    cards.forEach((card) => track.appendChild(card.cloneNode(true)));
  };

  const renderAllEventsGrid = () => {
    const grid = document.getElementById('all-events-grid');
    if (!grid) return;

    grid.innerHTML = '';
    events.forEach((event) => {
      grid.appendChild(createEventCard(event));
    });
  };

  const formatShortDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date).toUpperCase();
  };

  const renderUpcomingEvents = () => {
    const list = document.getElementById('upcoming-events-list');
    if (!list) return;

    const upcoming = reverseChronological.slice(0, 4);
    list.innerHTML = '';

    upcoming.forEach((event) => {
      const item = document.createElement('div');
      item.className = 'upcoming-item';
      item.dataset.date = event.date;

      const datePill = document.createElement('div');
      datePill.className = 'date-pill';
      datePill.textContent = formatShortDate(event.date);

      const content = document.createElement('div');
      content.className = 'event-copy';

      const title = document.createElement('h4');
      title.textContent = event.title;

      const meta = document.createElement('p');
      meta.textContent = `${event.venue}`;

      content.append(title, meta);
      item.append(datePill, content);
      list.appendChild(item);
    });
  };

  const renderReverseMarquee = () => {
    const track = document.getElementById('reverse-marquee-track');
    if (!track) return;

    track.innerHTML = '';
    const repeated = [...reverseChronological, ...reverseChronological];

    repeated.forEach((event) => {
      const card = createEventCard(event);
      track.appendChild(card);
    });
  };

  setActiveLink();
  renderLegacyCarousel();
  renderAllEventsGrid();
  renderUpcomingEvents();
  renderReverseMarquee();
  window.addEventListener('scroll', setActiveLink, { passive: true });
});
