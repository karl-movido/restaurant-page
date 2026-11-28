import './styles.css';
import { switchTab } from './navigation.js';
 
const navButtons = document.querySelectorAll('[data-page]');

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        switchTab(btn.dataset.page);
    });
});

switchTab('home');