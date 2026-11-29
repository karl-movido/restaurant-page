import { createPageHeader } from './pageHeader.js';
import { menuItems, headerContent } from './data.js';

function createMenuCard(item) {
    const card = document.createElement('div');
    card.classList.add('food-card');

    const imageContainer = document.createElement('div');
    imageContainer.classList.add('img-wrap');

    const category = document.createElement('span');
    category.classList.add('category-badge');
    category.textContent = item.category;

    const price = document.createElement('span');
    price.classList.add('price-badge');
    price.textContent = item.price;

    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.name;

    imageContainer.appendChild(img);
    imageContainer.appendChild(category);
    imageContainer.appendChild(price);

    const infoWrap = document.createElement('div');
    infoWrap.classList.add('info-wrap');

    const title = document.createElement('h2');
    title.classList.add('food-title');
    title.textContent = item.name;

    const description = document.createElement('p');
    description.classList.add('food-desc');
    description.textContent = item.description;

    infoWrap.appendChild(title);
    infoWrap.appendChild(description);

    card.appendChild(imageContainer);
    card.appendChild(infoWrap);

    return card;
}

export function loadMenu() {
    const wrapper = document.createElement('div');
    wrapper.classList.add('page-wrapper', 'menu-page');

    const pageHeader = createPageHeader(headerContent.menu.title, headerContent.menu.description);

    const menuGrid = document.createElement('div');
    menuGrid.classList.add('menu-grid');

    menuItems.forEach((item) => {
        const card = createMenuCard(item);
        menuGrid.appendChild(card);
    })

    wrapper.appendChild(pageHeader);
    wrapper.appendChild(menuGrid);

    return wrapper;
}