import { headerContent } from './data.js';
import { switchTab } from './navigation.js';

function createHeroContainer() {
    const wrapper = document.createElement('div');
    wrapper.classList.add('page-wrapper', 'home-page');

    const heading = document.createElement('h1');
    heading.classList.add('page-heading');
    heading.textContent = headerContent.home.title;

    const tagline = document.createElement('p');
    tagline.classList.add('tagline');
    tagline.textContent = 'Nothing is true. Everything is delicious.';

    const description = document.createElement('p');
    description.classList.add('page-description');
    description.textContent = headerContent.home.description;

    const ctaGroup = document.createElement('div');
    ctaGroup.classList.add('cta-group');

    const menuBtn = document.createElement('button');
    menuBtn.classList.add('btn-primary', 'btn')
    menuBtn.textContent = 'Explore the Menu';
    menuBtn.addEventListener('click', () => {
        switchTab('menu');
    });

    const aboutBtn = document.createElement('button');
    aboutBtn.classList.add('btn-secondary', 'btn');
    aboutBtn.textContent = 'About Brotherhood';
    aboutBtn.addEventListener('click', () => {
        switchTab('about');
    });

    ctaGroup.appendChild(menuBtn);
    ctaGroup.appendChild(aboutBtn);
    
    wrapper.appendChild(heading);
    wrapper.appendChild(tagline);
    wrapper.appendChild(description);
    wrapper.appendChild(ctaGroup);

    return wrapper;
}

export function loadHome() {
    return createHeroContainer();
}