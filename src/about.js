import { createPageHeader } from './pageHeader.js';
import { headerContent } from './data.js';

export function loadAbout() {
    const wrapper = document.createElement('div');
    wrapper.classList.add('page-wrapper', 'about-page');

    const header = createPageHeader(headerContent.about.title, headerContent.about.description);

    const footer = document.createElement('p');
    footer.classList.add('footer-text');
    footer.textContent = '"We work in the dark to serve the light. We are Assassins."';

    const githubBtn = document.createElement('button');
    githubBtn.classList.add('btn', 'btn-secondary');
    githubBtn.textContent = 'GitHub Source Code';
    githubBtn.addEventListener('click', () => {
        window.open('https://github.com/karl-movido/restaurant-page', '_blank');
    });

    wrapper.appendChild(header);
    wrapper.appendChild(footer);
    wrapper.appendChild(githubBtn);

    return wrapper;
}
