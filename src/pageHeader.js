export function createPageHeader(title, description) {
    const header = document.createElement('div');   
    header.classList.add('page-header');

    const heading = document.createElement('h1');
    heading.classList.add('page-heading');
    heading.textContent = title;

    const desc = document.createElement('p');
    desc.classList.add('page-description');
    desc.textContent = description;

    header.appendChild(heading);
    header.appendChild(desc);
    
    return header;
}