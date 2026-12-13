// Loads the shared header and footer into every page.
// To change the navigation or the footer, edit partials/header.html or partials/footer.html once.
//
// Note: fetch() needs a web server. Open the site through one (for example the VS Code
// "Live Server" extension, or run "python3 -m http.server" in this folder) or on GitHub Pages.
// Double-clicking index.html to open it from your computer will not load the header and footer.

// Work out which page we are on (an empty name means the folder root, so index.html)
const current_page = location.pathname.split('/').pop() || 'index.html';

function load_part(target_id, file, when_loaded) {
    const target = document.getElementById(target_id);
    if (!target) return;

    fetch(file)
        .then(function (response) {
            if (!response.ok) throw new Error(response.status + ' ' + response.statusText);
            return response.text();
        })
        .then(function (html) {
            target.innerHTML = html;
            if (when_loaded) when_loaded(target);
        })
        .catch(function (error) {
            console.error('Could not load ' + file + '. Is the site running on a web server?', error);
        });
}

// highlight the link for the page we are on
function mark_current_page(header) {
    header.querySelectorAll('a').forEach(function (link) {
        if (link.getAttribute('href') === current_page) {
            link.classList.add('active');
        }
    });
}

load_part('site_header', 'partials/header.html', mark_current_page);
load_part('site_footer', 'partials/footer.html');