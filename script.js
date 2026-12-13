
/* =========================================
   VfB Blau-Weiß Voigtstedt
   Website – JavaScript
========================================= */


/* HTML-Zeichen sicher darstellen */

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


/* Bildpfade aus Pages CMS prüfen
   Unterstützt auch Leerzeichen und Umlaute.
   Nur lokale Bilder aus media/uploads erlaubt.
*/

const safeImg = s => {

  if (typeof s !== 'string') {
    return '';
  }

  const path = s.trim();

  if (!/^\/(?:media|uploads)\//i.test(path)) {
    return '';
  }

  if (
    path.includes('..') ||
    path.includes('\\') ||
    /[<>"'?#\u0000-\u001f]/.test(path)
  ) {
    return '';
  }

  return path;
};


/* Daten laden */

async function load() {

  const about = document.querySelector('#about');
  const mail = document.querySelector('#mail');
  const newsBox = document.querySelector('#news');
  const sponsorBox = document.querySelector('#sponsor-list');

  if (!about && !mail && !newsBox && !sponsorBox) {
    return;
  }

  try {

    const [settings, news, sponsors] = await Promise.all(
      ['settings.json', 'news.json', 'sponsors.json']
        .map(async url => {

          const response = await fetch(url, {
            cache: 'no-store'
          });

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


    /* VEREINSNEWS */

    if (newsBox) {

      const entries = (news.items || [])
        .filter(n => n.published === true)
        .sort((a, b) =>
          String(b.date || '').localeCompare(
            String(a.date || '')
          )
        )
        .slice(0, 3);

      newsBox.innerHTML = entries.length
        ? entries.map(n => {

          const image = safeImg(n.image);

          return `
            <article class="news-card">

              ${image
                ? `<img
                     class="news-image"
                     src="${esc(image)}"
                     alt="${esc(n.title || 'Vereinsnews')}"
                     loading="lazy"
                     style="
                       width:100%;
                       height:240px;
                       object-fit:cover;
                       display:block;
                     ">`
                : ''}

              <div class="news-content">

                ${n.date
                  ? `<time>${esc(n.date)}</time>`
                  : ''}

                <h3>${esc(n.title)}</h3>

                ${n.summary
                  ? `<p>${esc(n.summary)}</p>`
                  : ''}

              </div>

            </article>
          `;

        }).join('')

        : '<p>Hier erscheinen bald unsere Vereinsneuigkeiten.</p>';

    }


    /* SPONSOREN – ENDLOS DURCHLAUFENDE LOGOS */

    if (sponsorBox) {

      const items = sponsors.items || [];

      const sponsorHTML = items.map(s => {

        const logo = safeImg(s.logo);

        const content = logo
          ? `<img src="${esc(logo)}"
                  alt="${esc(s.name)}">`
          : esc(s.name);

        const url = typeof s.url === 'string' &&
          /^https?:\/\/[^<>"'\s]+$/i.test(s.url)
            ? s.url
            : '';

        return `
          <div class="sponsor">

            ${url
              ? `<a href="${esc(url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="${esc(s.name)}">
                    ${content}
                 </a>`
              : content}

          </div>
        `;

      }).join('');


      if (items.length) {

        /* Sponsoren für die Endlosschleife wiederholen */

        sponsorBox.innerHTML = `
          <div class="sponsor-group">
            ${sponsorHTML}
          </div>

          <div class="sponsor-group" aria-hidden="true">
            ${sponsorHTML}
          </div>
        `;

        /* Laufanimation starten */

        sponsorBox.classList.add('is-running');

        /* Geschwindigkeit an Anzahl anpassen */

        sponsorBox.style.setProperty(
          '--scroll-duration',
          Math.max(20, items.length * 7) + 's'
        );

      } else {

        sponsorBox.classList.remove('is-running');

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

    if (sponsorBox) {
      sponsorBox.innerHTML =
        '<p>Die Sponsoren konnten nicht geladen werden.</p>';
    }

  }

}


/* JAHRESZAHL IM FOOTER */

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


/* WEBSITE STARTEN */

load();
