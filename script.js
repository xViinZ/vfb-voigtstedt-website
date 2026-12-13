
/* VfB Blau-Weiß Voigtstedt – Website */

const esc = s => String(s ?? '').replace(
  /[&<>"']/g,
  c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c])
);

const safeImg = s =>
  typeof s === 'string' &&
  /^\/uploads\/[\w.\-/]+$/.test(s) ? s : '';

async function load() {

  const about = document.querySelector('#about');
  const mail = document.querySelector('#mail');
  const newsBox = document.querySelector('#news');
  const sponsorBox = document.querySelector('#sponsor-list');

  if (!about && !mail && !newsBox && !sponsorBox) {
    return;
  }

  try {

    /* DATEN AUS PAGES CMS LADEN */

    const [settings, news, sponsors] = await Promise.all(
      ['settings.json', 'news.json', 'sponsors.json']
        .map(async url => {
          const response = await fetch(url);

          if (!response.ok) {
            throw new Error(url);
          }

          return response.json();
        })
    );


    /* VEREINSINFORMATIONEN */

    if (about) {
      about.textContent = settings.about || '';
    }

    if (mail && settings.email) {
      mail.href =
        'mailto:' + encodeURIComponent(settings.email);

      mail.textContent = 'E-MAIL SCHREIBEN ↗';
    }


    /* AKTUELLE NACHRICHTEN */

    if (newsBox) {

      const entries = (news.items || [])
        .filter(n => n.published)
        .sort((a, b) =>
          String(b.date).localeCompare(String(a.date))
        );

      newsBox.innerHTML = entries.length
        ? entries.map(n => `
          <article class="news-card">

            ${safeImg(n.image)
              ? `<img
                   src="${esc(safeImg(n.image))}"
                   alt="">`
              : ''}

            <div class="news-content">

              <time>${esc(n.date)}</time>

              <h3>${esc(n.title)}</h3>

              <p>${esc(n.summary)}</p>

            </div>

          </article>
        `).join('')

        : '<p>Hier erscheinen bald unsere Vereinsneuigkeiten.</p>';
    }


    /* AUTOMATISCH DURCHLAUFENDE SPONSOREN */

    if (sponsorBox) {

      const items = sponsors.items || [];

      const sponsorHTML = items.map(s => `
        <div class="sponsor">

          ${safeImg(s.logo)
            ? `<img
                 src="${esc(safeImg(s.logo))}"
                 alt="${esc(s.name)}">`
            : esc(s.name)}

        </div>
      `).join('');

      if (items.length) {

        /* Logos zweimal hintereinander anzeigen */

        sponsorBox.innerHTML = `
          <div class="sponsor-group">
            ${sponsorHTML}
          </div>

          <div class="sponsor-group" aria-hidden="true">
            ${sponsorHTML}
          </div>
        `;

        /* Animation aktivieren */

        sponsorBox.classList.add('is-running');

        /* Geschwindigkeit an Anzahl anpassen */

        sponsorBox.style.setProperty(
          '--scroll-duration',
          Math.max(20, items.length * 7) + 's'
        );

      } else {

        sponsorBox.innerHTML = `
          <div class="sponsor">
            Hier könnte dein Unternehmen stehen.
          </div>
        `;

      }
    }

  } catch (error) {

    console.error(
      'Fehler beim Laden der Vereinsdaten:',
      error
    );

    if (newsBox) {
      newsBox.innerHTML =
        '<p>Die Beiträge konnten nicht geladen werden.</p>';
    }

  }
}


/* AUTOMATISCHE JAHRESZAHL */

const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}


/* MOBILE NAVIGATION */

const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');

if (menu && nav) {

  menu.addEventListener('click', () => {

    nav.classList.toggle('open');

    menu.setAttribute(
      'aria-expanded',
      String(nav.classList.contains('open'))
    );

  });

  nav.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

      nav.classList.remove('open');

      menu.setAttribute(
        'aria-expanded',
        'false'
      );

    });

  });

}


/* WEBSITE-DATEN LADEN */

load();
