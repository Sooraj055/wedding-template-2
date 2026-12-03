/* "Add to Google Calendar" link, "Add to Apple Calendar" (.ics download) and "Get Directions" link */
(function () {
  const fmt = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  window.initCalendar = function () {
    const C = window.WEDDING_CONFIG;
    const w = C.wedding, v = C.venue;
    const title = w.calendarTitle.replace('{coupleNames}', C.couple.coupleNames);
    const location = `${v.name}, ${v.address}`;
    const details = `${w.eventName} · ${C.couple.groomName} & ${C.couple.brideName}`;

    const g = new URL('https://calendar.google.com/calendar/render');
    g.searchParams.set('action', 'TEMPLATE');
    g.searchParams.set('text', title);
    g.searchParams.set('dates', `${fmt(w.startISO)}/${fmt(w.endISO)}`);
    g.searchParams.set('details', details);
    g.searchParams.set('location', location);
    document.getElementById('gcalBtn').href = g.toString();

    document.getElementById('icsBtn').addEventListener('click', () => {
      const ics = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'BEGIN:VEVENT',
        `UID:${Date.now()}@wedding-invite`, `DTSTAMP:${fmt(new Date().toISOString())}`,
        `DTSTART:${fmt(w.startISO)}`, `DTEND:${fmt(w.endISO)}`,
        `SUMMARY:${title}`, `DESCRIPTION:${details}`, `LOCATION:${location.replace(/,/g, '\\,')}`,
        'END:VEVENT', 'END:VCALENDAR',
      ].join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      a.download = 'wedding.ics';
      document.body.appendChild(a); a.click(); a.remove();
    });

    const maps = /^https?:\/\//.test(v.mapsLink)
      ? v.mapsLink
      : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(location);
    document.getElementById('mapsBtn').href = maps;
  };
})();
