/**
 * <div data-module="copy-email" data-email="...">
 *   <button data-copy-trigger>Copy</button>
 *   <span data-copy-status aria-live="polite"></span>
 * </div>
 */
export default function copyEmail(el: HTMLElement) {
  const email = el.dataset.email;
  const btn = el.querySelector<HTMLButtonElement>("[data-copy-trigger]");
  const status = el.querySelector<HTMLElement>("[data-copy-status]");
  if (!email || !btn) return;

  let timer: number | undefined;
  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(email);
      btn.textContent = "Copied";
      if (status) status.textContent = "Email address copied to clipboard.";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.textContent = "Copy";
        if (status) status.textContent = "";
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`; // clipboard blocked: fall back to mail app
    }
  };

  btn.addEventListener("click", onClick);
  return () => {
    btn.removeEventListener("click", onClick);
    window.clearTimeout(timer);
  };
}
