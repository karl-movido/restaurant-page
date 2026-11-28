import { createPageHeader } from './pageHeader.js';
import { headerContent } from './data.js';

export function loadAbout() {
    const page = document.createElement('div');

    const header = createPageHeader(headerContent.about.title, headerContent.about.description);

    const footer = document.createElement('span');
    footer.classList.add('footer-text');
    footer.textContent = 'We work in the dark to serve the light. We are Assassins.';

    page.appendChild(header);
    page.appendChild(footer);

    return page;
}
