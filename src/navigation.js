import { loadHome } from './home.js';
import { loadMenu } from './menu.js';
import { loadAbout } from './about.js';

const pages = {
    home: loadHome,
    menu: loadMenu,
    about: loadAbout
}

const content = document.getElementById('content');

const navButtons = document.querySelectorAll('[data-page]');

export function switchTab(tab) {
    content.replaceChildren(pages[tab]());

    navButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.page === tab);
    });
}
    
export function initNavigation() {
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab(btn.dataset.page);
        });
    });
}
