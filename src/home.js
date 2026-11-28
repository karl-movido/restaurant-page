import { createPageHeader } from './pageHeader.js';
import { headerContent } from './data.js';
import { switchTab } from './navigation.js';

function createHeroContainer() {
    const heroWrapper = document.createElement('div');
    heroWrapper.classList.add('hero-wrapper');

    const tagline = document.createElement('span');
    tagline.classList.add('tagline');
    tagline.textContent = 'Nothing is true. Everything is delicious.';

    const pageHeader = createPageHeader(headerContent.home.title, headerContent.home.description);

    const ctaGroup = document.createElement('div');
    ctaGroup.classList.add('cta-group');

    const menuBtn = document.createElement('button');
    menuBtn.classList.add('btn-primary')
    menuBtn.textContent = 'Explore the Menu';
    menuBtn.addEventListener('click', () => {
        switchTab('menu');
    });

    const aboutBtn = document.createElement('button');
    aboutBtn.classList.add('btn-secondary');
    aboutBtn.textContent = 'About Brotherhood';
    aboutBtn.addEventListener('click', () => {
        switchTab('about');
    });

    const footerText = document.createElement('p');
    footerText.classList.add('footer-text');
    footerText.textContent = 'Requiescat in Pace. But first, have a meal.';

    ctaGroup.appendChild(menuBtn);
    ctaGroup.appendChild(aboutBtn);
    
    heroWrapper.appendChild(tagline);
    heroWrapper.appendChild(pageHeader);
    heroWrapper.appendChild(ctaGroup);
    heroWrapper.appendChild(footerText);

    return heroWrapper;
}

export function loadHome() {
    const page = document.createElement('div');

    const hero = createHeroContainer();

    page.appendChild(hero);

    return page;
}