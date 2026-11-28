import { loadHome } from './home.js';
import { loadMenu } from './menu.js';
import { loadAbout } from './about.js';

const pages = {
    home: loadHome,
    menu: loadMenu,
    about: loadAbout
}

const content = document.getElementById('content');

export function switchTab(tab) {
    content.replaceChildren(pages[tab]());
}
