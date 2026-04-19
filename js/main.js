/**
 * Countdown to relaunch: 1 August 2026, start of day in Africa/Nairobi (UTC+03:00).
 */
(function () {
  const MS_PER_DAY = 86400000;

  /** Midnight at start of 1 Aug 2026 in Nairobi (East Africa Time, no DST). */
  const deadline = new Date("2026-08-01T00:00:00+03:00");

  const elDays = document.getElementById("cd-days");
  const elHours = document.getElementById("cd-hours");
  const elMinutes = document.getElementById("cd-minutes");
  const elSeconds = document.getElementById("cd-seconds");

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tick() {
    const now = new Date();
    let diff = deadline - now;

    if (diff <= 0) {
      if (elDays) elDays.textContent = "0";
      if (elHours) elHours.textContent = "00";
      if (elMinutes) elMinutes.textContent = "00";
      if (elSeconds) elSeconds.textContent = "00";
      return;
    }

    const days = Math.floor(diff / MS_PER_DAY);
    diff -= days * MS_PER_DAY;
    const hours = Math.floor(diff / 3600000);
    diff -= hours * 3600000;
    const minutes = Math.floor(diff / 60000);
    diff -= minutes * 60000;
    const seconds = Math.floor(diff / 1000);

    if (elDays) elDays.textContent = String(days);
    if (elHours) elHours.textContent = pad(hours);
    if (elMinutes) elMinutes.textContent = pad(minutes);
    if (elSeconds) elSeconds.textContent = pad(seconds);
  }

  tick();
  setInterval(tick, 1000);
})();
