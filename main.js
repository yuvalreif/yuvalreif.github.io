const byId = id => document.getElementById(id);

function make(tag, className, html) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (html !== undefined) e.innerHTML = html;
    return e;
}

const plainText = html => make('div', '', html).textContent;
const externalLink = (url, text) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;

/* Bio, as text or as tokens */

const bioViews = [['text', 'Text'], ['bpe', 'BPE'], ['cobpe', 'CoBPE']];

function tokenSpan(token) {
    const span = make('span', 'token');
    if (Array.isArray(token)) {  // CoBPE: [modifiers before, base, modifiers after]
        const base = make('b');
        base.textContent = token[1];
        span.append(token[0], base, token[2]);
    } else {
        span.textContent = token;
    }
    return span;
}

// Moves a token's leading space outside its highlight, so that lines wrap cleanly
function appendToken(paragraph, token) {
    const parts = Array.isArray(token) ? [...token] : [token];
    if (parts.join('').startsWith(' ')) {
        const first = parts.findIndex(part => part !== '');
        parts[first] = parts[first].slice(1);
        paragraph.append(' ');
    }
    paragraph.append(tokenSpan(parts.length > 1 ? parts : parts[0]));
}

function showBio(view) {
    byId('bio').replaceChildren(...personalInfo.bio.map((html, i) => {
        if (view === 'text') return make('p', '', html);
        const p = make('p');
        bioTokens[view][i].forEach(token => appendToken(p, token));
        return p;
    }));
    byId('token-count').textContent = view === 'text' ? '' : `${bioTokens[view].flat(1).length} tokens`;
    byId('switch-options').querySelectorAll('button').forEach(button =>
        button.setAttribute('aria-pressed', button.dataset.view === view));
}

function setUpBio() {
    const upToDate = typeof bioTokens !== 'undefined' &&
        personalInfo.bio.every((html, i) => bioTokens.source[i] === plainText(html));
    if (upToDate) {
        bioViews.forEach(([view, label]) => {
            const button = make('button', '', label);
            button.type = 'button';
            button.dataset.view = view;
            button.dataset.goatcounterClick = `bio as ${view}`;
            button.onclick = () => showBio(view);
            byId('switch-options').append(button);
        });
        byId('switch').hidden = false;
    }
    showBio('text');
}

/* The rest of the page */

function showContact() {
    const links = personalInfo.links;
    byId('photo').src = personalInfo.photo;
    byId('contact').innerHTML = `<a href="${links.email}">${personalInfo.email}</a>` +
        externalLink(links.scholar, 'Google Scholar') + externalLink(links.github, 'GitHub') + externalLink(links.twitter, 'X');
}

function showNews() {
    news.forEach(item => byId('news-list').append(
        make('li', '', `<span class="date">${item.date}</span><span>${item.text}</span>`)));
}

function citation(pub) {
    const button = make('button', 'link', 'Cite');
    const box = make('div', 'bibtex');
    const copy = make('button', 'link', 'Copy');
    const pre = make('pre');
    pre.textContent = pub.bibtex;
    box.hidden = true;
    box.append(copy, pre);
    button.type = copy.type = 'button';
    button.setAttribute('aria-expanded', 'false');
    button.onclick = () => {
        box.hidden = !box.hidden;
        button.setAttribute('aria-expanded', String(!box.hidden));
    };
    copy.onclick = async () => {
        try {
            await navigator.clipboard.writeText(pub.bibtex);
            copy.textContent = 'Copied';
        } catch {
            copy.textContent = 'Copy failed';
        }
        setTimeout(() => { copy.textContent = 'Copy'; }, 2000);
    };
    return [button, box];
}

function showPublications() {
    publications.forEach(pub => {
        const authors = pub.authors.replace(personalInfo.name, `<b>${personalInfo.name}</b>`);
        const venue = pub.status ? `${pub.venue} (${pub.status})` : pub.venue;
        const text = make('div', '', `<h3>${pub.title}</h3><div class="authors">${authors}</div>` +
            `<div class="venue">${venue}</div><p>${pub.abstract}</p>`);

        const links = make('div', 'links');
        [['Paper', pub.links.paper], ['Project page', pub.links.projectPage], ['Code', pub.links.code]].forEach(([label, url]) => {
            if (!url) return;
            const link = make('span', '', externalLink(url, label)).firstChild;
            link.dataset.goatcounterClick = `${label.toLowerCase()}: ${pub.title}`;
            links.append(link);
        });
        const [button, box] = citation(pub);
        links.append(button);
        text.append(links, box);

        const key = Object.keys(drawings).find(start => pub.title.startsWith(start));
        const drawing = make('div', 'drawing', key ? drawings[key] : '');
        drawing.setAttribute('aria-hidden', 'true');

        const article = make('article', 'publication');
        article.append(drawing, text);
        byId('publications-list').append(article);
    });
}

// Visit statistics: GoatCounter, on the live site only, once a site code is set in data.js
function loadAnalytics() {
    if (!analytics.goatcounterCode || location.hostname !== personalInfo.website) return;
    const script = make('script');
    script.async = true;
    script.src = 'https://gc.zgo.at/count.js';
    script.dataset.goatcounter = `https://${analytics.goatcounterCode}.goatcounter.com/count`;
    document.body.append(script);
}

setUpBio();
showContact();
showNews();
showPublications();
loadAnalytics();  // last, so that link clicks are tracked too
