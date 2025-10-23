// Main JavaScript for rendering content and handling interactions

document.addEventListener('DOMContentLoaded', function() {
    // Populate personal info
    populatePersonalInfo();

    // Populate publications
    populatePublications();

    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
});

function populatePersonalInfo() {
    // Name
    document.getElementById('name-display').textContent = personalInfo.name;

    // Profile photo
    const profilePhoto = document.getElementById('profile-photo');
    if (personalInfo.photo) {
        profilePhoto.src = personalInfo.photo;
    } else {
        // Hide photo if not provided
        profilePhoto.style.display = 'none';
    }

    // Bio paragraphs (using innerHTML to support links)
    const bioContainer = document.getElementById('bio-display');
    personalInfo.bio.forEach(paragraph => {
        const p = document.createElement('p');
        p.innerHTML = paragraph; // Use innerHTML to support HTML links
        bioContainer.appendChild(p);
    });

    // Social links
    const socialLinksContainer = document.getElementById('social-links');

    // Add social media icons
    const socialIcons = [
        { platform: 'twitter', icon: 'fab fa-twitter', url: personalInfo.links.twitter },
        { platform: 'scholar', icon: 'ai ai-google-scholar', url: personalInfo.links.scholar },
        { platform: 'github', icon: 'fab fa-github', url: personalInfo.links.github }
    ];

    socialIcons.forEach(social => {
        const link = document.createElement('a');
        link.href = social.url;
        link.className = 'social-link';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.innerHTML = `<i class="${social.icon}"></i>`;
        link.setAttribute('aria-label', social.platform);
        socialLinksContainer.appendChild(link);
    });

    // Add email link
    const emailLink = document.createElement('a');
    emailLink.href = personalInfo.links.email;
    emailLink.className = 'email-link';
    emailLink.innerHTML = `<i class="fas fa-envelope"></i> ${personalInfo.email}`;
    socialLinksContainer.appendChild(emailLink);
}

function populatePublications() {
    const publicationsList = document.getElementById('publications-list');

    publications.forEach((pub, index) => {
        const pubDiv = document.createElement('div');
        pubDiv.className = 'publication';

        // Header with title and year
        const header = document.createElement('div');
        header.className = 'publication-header';

        const title = document.createElement('h3');
        title.className = 'publication-title';
        title.textContent = pub.title;

        const year = document.createElement('div');
        year.className = 'publication-year';
        year.textContent = pub.year;

        header.appendChild(title);
        header.appendChild(year);
        pubDiv.appendChild(header);

        // Authors
        const authors = document.createElement('div');
        authors.className = 'publication-authors';
        authors.textContent = pub.authors;
        pubDiv.appendChild(authors);

        // Venue
        const venue = document.createElement('div');
        venue.className = 'publication-venue';
        venue.textContent = pub.status ? `${pub.venue} (${pub.status})` : pub.venue;
        pubDiv.appendChild(venue);

        // Description (if available)
        if (pub.description && pub.description.trim() !== '') {
            const description = document.createElement('div');
            description.className = 'publication-description';
            description.innerHTML = pub.description; // Use innerHTML to support HTML formatting
            pubDiv.appendChild(description);
        }

        // Abstract (if available)
        if (pub.abstract && !pub.abstract.includes('PLACEHOLDER') && pub.abstract.trim() !== '') {
            const abstract = document.createElement('div');
            abstract.className = 'publication-abstract';
            abstract.innerHTML = pub.abstract; // Use innerHTML to support HTML formatting
            pubDiv.appendChild(abstract);
        }

        // Links
        const linksDiv = document.createElement('div');
        linksDiv.className = 'publication-links';

        // Paper link
        if (pub.links.paper) {
            const paperBtn = createButton('Paper', pub.links.paper);
            linksDiv.appendChild(paperBtn);
        }

        // Project page link
        if (pub.links.projectPage) {
            const projectBtn = createButton('Project', pub.links.projectPage);
            linksDiv.appendChild(projectBtn);
        }

        // Code link
        if (pub.links.code) {
            const codeBtn = createButton('Code', pub.links.code);
            linksDiv.appendChild(codeBtn);
        }

        // Cite button (always present)
        const citeBtn = document.createElement('button');
        citeBtn.className = 'btn btn-cite';
        citeBtn.textContent = 'Cite';
        citeBtn.onclick = function() {
            toggleBibtex(index, citeBtn);
        };
        linksDiv.appendChild(citeBtn);

        pubDiv.appendChild(linksDiv);

        // BibTeX container (hidden by default)
        const bibtexContainer = createBibtexContainer(pub.bibtex, index);
        pubDiv.appendChild(bibtexContainer);

        publicationsList.appendChild(pubDiv);
    });
}

function createButton(text, url) {
    const btn = document.createElement('a');
    btn.className = 'btn';
    btn.textContent = text;
    btn.href = url;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
    return btn;
}

function createBibtexContainer(bibtex, index) {
    const container = document.createElement('div');
    container.className = 'bibtex-container';
    container.id = `bibtex-${index}`;

    const box = document.createElement('div');
    box.className = 'bibtex-box';

    // Header with label and copy button
    const header = document.createElement('div');
    header.className = 'bibtex-header';

    const label = document.createElement('div');
    label.className = 'bibtex-label';
    label.textContent = 'BibTeX Citation';

    const copyBtn = document.createElement('button');
    copyBtn.className = 'copy-btn';
    copyBtn.textContent = 'Copy';
    copyBtn.id = `copy-btn-${index}`;
    copyBtn.onclick = function() {
        copyBibtex(bibtex, index);
    };

    header.appendChild(label);
    header.appendChild(copyBtn);
    box.appendChild(header);

    // Code block
    const code = document.createElement('pre');
    code.className = 'bibtex-code';
    code.textContent = bibtex;
    box.appendChild(code);

    container.appendChild(box);
    return container;
}

function toggleBibtex(index, button) {
    const bibtexContainer = document.getElementById(`bibtex-${index}`);

    if (bibtexContainer.classList.contains('show')) {
        bibtexContainer.classList.remove('show');
        button.classList.remove('active');
    } else {
        bibtexContainer.classList.add('show');
        button.classList.add('active');
    }
}

function copyBibtex(bibtex, index) {
    // Copy to clipboard
    navigator.clipboard.writeText(bibtex).then(function() {
        // Show success feedback
        const copyBtn = document.getElementById(`copy-btn-${index}`);
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        copyBtn.classList.add('copied');

        // Reset after 2 seconds
        setTimeout(function() {
            copyBtn.textContent = originalText;
            copyBtn.classList.remove('copied');
        }, 2000);
    }).catch(function(err) {
        console.error('Failed to copy: ', err);
        alert('Failed to copy to clipboard');
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80; // Account for fixed navbar
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});
