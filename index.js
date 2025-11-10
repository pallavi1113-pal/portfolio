const toggleButton = document.getElementById('mode-toggle');

toggleButton.addEventListener('click', () => {
  document.body.classList.toggle('light-mode'); // match CSS

  // change icon based on mode
  if (document.body.classList.contains('light-mode')) {
    toggleButton.textContent = '🌙'; // now in light mode, show moon for dark mode
  } else {
    toggleButton.textContent = '☀️'; // now in dark mode, show sun for light mode
  }
});
