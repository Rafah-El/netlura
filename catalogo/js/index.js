console.log("index.js carregado");
document.addEventListener('DOMContentLoaded', () => {
  const perfilLinks = document.querySelectorAll('a.perfil');

  perfilLinks.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();

      const img = link.querySelector('img');
      const caption = link.querySelector('figcaption');

      const imgUrl = img?.getAttribute('src') || img?.src || '';
      const normalizedImgUrl = imgUrl ? new URL(imgUrl, window.location.href).href : '';

      const selectedProfile = {
        name: caption?.textContent?.trim() || '',
        image: normalizedImgUrl,
        alt: img?.getAttribute('alt') || ''
      };

      console.log(selectedProfile); // 👈 debug

      localStorage.setItem('activeProfile', JSON.stringify(selectedProfile));
      localStorage.setItem('perfilAtivoNome', selectedProfile.name);
      localStorage.setItem('perfilAtivoImagem', selectedProfile.image);
      localStorage.setItem('perfilAtivoAlt', selectedProfile.alt);

      window.location.href = link.href;
    });
  });
});