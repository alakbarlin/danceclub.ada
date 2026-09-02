document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');

  const eventData = [
    {
      id: 'club-fair-2024',
      title: 'Club Fair 2024',
      date: '2024-03-16',
      image: 'https://images.unsplash.com/photo-1508700115892-45ecd05f2b3f?auto=format&fit=crop&w=900&q=80',
      description: 'The first big welcome-back moment of the year, bringing fresh faces into the rhythm of ADA Dance Club with performance demos and all-campus energy.'
    },
    {
      id: 'victory-day-2024',
      title: 'Victory Day - 2024',
      date: '2024-11-08',
      image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80',
      description: 'A celebratory showcase rooted in pride, unity, and movement, honoring the spirit of the season with bold choreography and stage presence.'
    },
    {
      id: 'adavision-2024-2025',
      title: 'AdaVision - 2024-2025',
      date: '2024-12-15',
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
      description: 'A creative expression of choreography, music, and storytelling that brought together members across styles and levels.'
    },
    {
      id: 'club-fair-2025',
      title: 'Club Fair 2025',
      date: '2025-03-12',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
      description: 'The annual club launch filled with spark, choreography snippets, auditions, and a fresh burst of new energy for the season.'
    },
    {
      id: 'ada-birthday-2025',
      title: 'ADA Birthday 2025',
      date: '2025-04-20',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
      description: 'An anniversary celebration blending dance, music, and community moments to mark another year of motion and belonging.'
    },
    {
      id: 'arshin-mal-alan-2025',
      title: 'Arshin Mal Alan 2025',
      date: '2025-05-17',
      image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=900&q=80',
      description: 'A theatrical showcase that paired emotional storytelling with immersive choreography and expressive stage design.'
    },
    {
      id: 'la-la-land-2025',
      title: 'La la land 2025',
      date: '2025-06-09',
      image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80',
      description: 'A cinematic-inspired dance performance filled with glossy movement, dramatic transitions, and crowd-pleasing energy.'
    },
    {
      id: 'victory-day-2025',
      title: 'Victory Day - 2025',
      date: '2025-06-28',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
      description: 'A bold and proud performance built around rhythm, discipline, and celebration of national spirit through movement.'
    },
    {
      id: 'just-dance-fest',
      title: 'Just Dance Fest',
      date: '2025-07-18',
      image: 'https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=900&q=80',
      description: 'A collaborative dance festival mixing freestyle choreography, group numbers, and playful energy from the whole club.'
    },
    {
      id: 'adazzling-frost-fest',
      title: 'Adazzling Frost Fest',
      date: '2025-08-30',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
      description: 'A cool-season night of glitter, rhythm, and cinematic visuals that gave the club a winter-glow atmosphere.'
    },
    {
      id: 'o-olmasin-bu-olsun',
      title: 'O Olmasin Bu Olsun',
      date: '2025-09-20',
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80',
      description: 'An expressive and emotional showcase exploring movement as a medium for atmosphere, tension, and identity.'
    },
    {
      id: 'winter-charity-fest',
      title: 'Winter Charity Fest',
      date: '2025-10-11',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
      description: 'A winter fundraiser where rhythm met generosity, bringing together dance, music, and community-driven giving.'
    },
    {
      id: 'masterclass-kamran',
      title: 'MasterClass With Kamran Mammadov',
      date: '2025-10-19',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
      description: 'A high-value choreographic session focused on technique, movement quality, and performance confidence under expert guidance.'
    },
    {
      id: 'best-model-of-ada',
      title: 'Best Model of ADA',
      date: '2025-10-25',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
      description: 'A movement and style event celebrating confidence, line, posture, and a sharp sense of stage identity.'
    },
    {
      id: 'arshin-mal-alan-2026',
      title: 'Arshin Mal Alan 2026 - Akademik Musiqili Teatr',
      date: '2026-04-17',
      image: 'https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=900&q=80',
      description: 'A major theatre-and-dance production bringing together musicality, storytelling, and expressive movement on a grand scale.'
    }
  ];

  const chronological = [...eventData].sort((a, b) => new Date(a.date) - new Date(b.date));
  const latestFirst = [...chronological].reverse();
  const selectedDefault = latestFirst[0] || eventData[0];
  const state = {
    query: '',
    visibleCount: 8,
    selectedEventId: selectedDefault.id,
    activeMonth: new Date('2026-09-01')
  };

  const shortDateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });
  const longDateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const monthFormatter = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });

  const getFilteredEvents = () => {
    const query = state.query.trim().toLowerCase();
    return query ? latestFirst.filter((event) => event.title.toLowerCase().includes(query)) : latestFirst;
  };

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

  const selectEvent = (event) => {
    state.selectedEventId = event.id;
    state.activeMonth = new Date(event.date);
    renderCalendar();
    renderUpcoming();
  };

  const openEventModal = (event) => {
    const modal = document.getElementById('event-modal');
    const modalBody = document.getElementById('modal-body');
    const date = longDateFormatter.format(new Date(event.date));

    modalBody.innerHTML = `
      <div class="modal-event-image" style="background-image: linear-gradient(180deg, rgba(17, 10, 26, 0.2), rgba(17, 10, 26, 0.72)), url('${event.image}')"></div>
      <div class="modal-event-content">
        <h2 id="modal-title">${event.title}</h2>
        <div class="modal-event-meta">
          <span>${date}</span>
          <span>ADA Dance Club</span>
        </div>
        <p>${event.description}</p>
      </div>
    `;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeEventModal = () => {
    const modal = document.getElementById('event-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  const buildCard = (event) => {
    const article = document.createElement('article');
    article.className = 'history-card event-card';
    article.style.backgroundImage = `linear-gradient(180deg, rgba(255, 0, 127, 0.12), rgba(17, 10, 26, 0.72)), url('${event.image}')`;
    article.setAttribute('tabindex', '0');
    article.setAttribute('role', 'button');
    article.setAttribute('aria-label', event.title);

    const overlay = document.createElement('div');
    overlay.className = 'card-overlay';

    const year = document.createElement('span');
    year.textContent = new Date(event.date).getFullYear();

    const title = document.createElement('strong');
    title.textContent = event.title;

    overlay.appendChild(year);
    overlay.appendChild(title);
    article.appendChild(overlay);

    const handleClick = () => openEventModal(event);
    article.addEventListener('click', handleClick);
    article.addEventListener('keydown', (eventKey) => {
      if (eventKey.key === 'Enter' || eventKey.key === ' ') {
        eventKey.preventDefault();
        handleClick();
      }
    });

    return article;
  };

  const renderUpcoming = () => {
    const list = document.getElementById('upcoming-list');
    if (!list) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const upcoming = chronological.filter((event) => new Date(event.date) >= today).slice(0, 4);
    const fallback = latestFirst.slice(0, 4);
    const items = upcoming.length ? upcoming : fallback;

    list.innerHTML = '';
    items.forEach((event) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'upcoming-item';
      item.innerHTML = `
        <span class="date-pill">${shortDateFormatter.format(new Date(event.date))}</span>
        <span class="event-copy">
          <strong>${event.title}</strong>
          <small>${event.description}</small>
        </span>
      `;
      item.addEventListener('click', () => openEventModal(event));
      list.appendChild(item);
    });
  };

  const renderCalendarGrid = (gridId, monthLabelId) => {
    const monthLabel = document.getElementById(monthLabelId);
    if (monthLabel) {
      monthLabel.textContent = monthFormatter.format(state.activeMonth);
    }

    const grid = document.getElementById(gridId);
    if (!grid) return;

    grid.innerHTML = '';

    const year = state.activeMonth.getFullYear();
    const month = state.activeMonth.getMonth();
    const firstDayOfMonth = new Date(year, month, 1);
    const dayOfWeek = (firstDayOfMonth.getDay() + 6) % 7;
    const gridStart = new Date(firstDayOfMonth);
    gridStart.setDate(firstDayOfMonth.getDate() - dayOfWeek);

    const eventLookup = new Map();
    eventData.forEach((event) => {
      const key = new Date(event.date).toISOString().slice(0, 10);
      eventLookup.set(key, event);
    });

    for (let index = 0; index < 42; index += 1) {
      const date = new Date(gridStart);
      date.setDate(gridStart.getDate() + index);

      const button = document.createElement('button');
      const isoDate = date.toISOString().slice(0, 10);
      const eventForDate = eventLookup.get(isoDate);

      button.type = 'button';
      button.className = 'calendar-day';
      button.textContent = date.getDate();

      if (date.getMonth() !== month) {
        button.classList.add('muted');
      }

      if (eventForDate) {
        button.classList.add('has-event');
      }

      if (eventForDate && eventForDate.id === state.selectedEventId) {
        button.classList.add('selected');
      }

      if (eventForDate) {
        button.addEventListener('click', () => openEventModal(eventForDate));
      }

      grid.appendChild(button);
    }
  };

  const renderCalendar = () => {
    renderCalendarGrid('calendar-grid', 'calendar-month-label');
    renderCalendarGrid('home-calendar-grid', 'home-calendar-month-label');
  };

  const renderGrid = () => {
    const grid = document.getElementById('events-grid');
    const emptyState = document.getElementById('empty-state');
    const emptyQuery = document.getElementById('empty-query');
    if (!grid || !emptyState || !emptyQuery) return;

    const matches = getFilteredEvents();
    const itemsToRender = state.query.trim() ? matches : matches.slice(0, state.visibleCount);

    if (!matches.length) {
      grid.classList.add('hidden');
      emptyState.classList.remove('hidden');
      emptyQuery.textContent = state.query.trim();
      return;
    }

    grid.classList.remove('hidden');
    emptyState.classList.add('hidden');
    grid.innerHTML = '';

    itemsToRender.forEach((event) => {
      grid.appendChild(buildCard(event));
    });
  };

  const setupSearch = () => {
    const searchInput = document.getElementById('event-search');
    const clearButton = document.getElementById('clear-search');

    if (!searchInput || !clearButton) return;

    const syncClearButton = () => {
      clearButton.classList.toggle('hidden', !searchInput.value.trim());
    };

    searchInput.addEventListener('input', (event) => {
      state.query = event.target.value;
      state.visibleCount = 8;
      renderGrid();
      syncClearButton();
    });

    clearButton.addEventListener('click', () => {
      state.query = '';
      searchInput.value = '';
      state.visibleCount = 8;
      renderGrid();
      syncClearButton();
      searchInput.focus();
    });

    syncClearButton();
  };

  const setupInfiniteScroll = () => {
    const sentinel = document.getElementById('event-sentinel');
    const grid = document.getElementById('events-grid');
    if (!sentinel || !grid) return;

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry.isIntersecting || state.query.trim()) {
        return;
      }

      const matches = getFilteredEvents();
      if (state.visibleCount < matches.length) {
        state.visibleCount = Math.min(state.visibleCount + 4, matches.length);
        renderGrid();
      }
    }, { rootMargin: '200px 0px' });

    observer.observe(sentinel);
  };

  const setupMonthControls = () => {
    const prevButton = document.getElementById('prev-month');
    const nextButton = document.getElementById('next-month');

    if (!prevButton || !nextButton) return;

    prevButton.addEventListener('click', () => {
      const nextMonth = new Date(state.activeMonth);
      nextMonth.setMonth(state.activeMonth.getMonth() - 1);
      state.activeMonth = nextMonth;
      renderCalendar();
    });

    nextButton.addEventListener('click', () => {
      const nextMonth = new Date(state.activeMonth);
      nextMonth.setMonth(state.activeMonth.getMonth() + 1);
      state.activeMonth = nextMonth;
      renderCalendar();
    });
  };

  const setupModalHandlers = () => {
    const modal = document.getElementById('event-modal');
    const closeButton = document.getElementById('modal-close');
    const overlay = document.getElementById('modal-overlay');

    if (!modal || !closeButton || !overlay) return;

    closeButton.addEventListener('click', closeEventModal);
    overlay.addEventListener('click', closeEventModal);

    modal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeEventModal();
      }
    });
  };

  const init = () => {
    renderUpcoming();
    renderCalendar();
    renderGrid();
    setupSearch();
    setupInfiniteScroll();
    setupMonthControls();
    setupModalHandlers();
    setActiveLink();
    window.addEventListener('scroll', setActiveLink, { passive: true });
  };

  init();
});

