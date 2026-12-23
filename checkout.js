(() => {
  const timer = document.getElementById('timer');
  if (!timer) return;

  let seconds = 14 * 60 + 20;

  const format = (value) => String(value).padStart(2, '0');

  const render = () => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    timer.textContent = `${format(h)}:${format(m)}:${format(s)}`;
  };

  render();

  setInterval(() => {
    if (seconds > 0) {
      seconds -= 1;
      render();
    }
  }, 1000);
})();
