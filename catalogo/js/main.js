import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    const activeProfileObj = JSON.parse(localStorage.getItem('activeProfile') || '{}');
    const nomePerfil = localStorage.getItem('perfilAtivoNome') || activeProfileObj.name || '';
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem') || activeProfileObj.image || '';

    const kidsLink = document.querySelector('.kids-link');
    const profileIcon = document.querySelector('.profile-icon');

    // Exibe nome do perfil ativo à esquerda do sino e mantém ícone à direita
    if (kidsLink) {
        if (nomePerfil) {
            kidsLink.textContent = nomePerfil;
            kidsLink.style.display = 'inline-block';
            kidsLink.style.color = 'white';
            kidsLink.style.textDecoration = 'none';
        } else {
            kidsLink.style.display = 'none';
        }
    }

    if (imagemPerfil && profileIcon) {
        profileIcon.src = imagemPerfil;
        profileIcon.alt = nomePerfil ? `${nomePerfil} (perfil ativo)` : 'Perfil ativo';
    } else if (profileIcon) {
        profileIcon.src = 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png';
        profileIcon.alt = 'Perfil padrão';
    }

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
