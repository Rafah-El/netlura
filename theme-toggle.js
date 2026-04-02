const button = document.getElementById('theme-toggle');
const root = document.body;

function setMode(mode) {
  const isLight = mode === 'light';
  if (isLight) {
    root.classList.add('light-mode');
    button.setAttribute('aria-pressed', 'true');
    localStorage.setItem('netflixTheme', 'light');
  } else {
    root.classList.remove('light-mode');
    button.setAttribute('aria-pressed', 'false');
    localStorage.setItem('netflixTheme', 'dark');
  }
}

function toggleMode() {
  const isLight = root.classList.contains('light-mode');
  setMode(isLight ? 'dark' : 'light');
}

button.addEventListener('click', toggleMode);

const savedTheme = localStorage.getItem('netflixTheme');
if (savedTheme === 'light') {
  setMode('light');
} else {
  setMode('dark');
}
