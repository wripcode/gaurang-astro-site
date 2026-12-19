/** <span data-module="live-clock" data-tz="Asia/Kolkata"> -> shows the local time, updates every 15s. */
export default function liveClock(el: HTMLElement) {
  const tz = el.dataset.tz ?? "Asia/Kolkata";
  let fmt: Intl.DateTimeFormat;
  try {
    fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  } catch {
    return; // bad timezone: keep the fallback text from the HTML
  }
  const tick = () => {
    el.textContent = fmt.format(new Date());
  };
  tick();
  const id = window.setInterval(tick, 15_000);
  return () => window.clearInterval(id);
}
