/**
 * <form data-module="contact-form" data-email="...">
 * Validates required fields, builds a clean inquiry summary, opens mailto handoff,
 * and offers one-click clipboard copy if no mail client is configured.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactValues {
  name: string;
  email: string;
  company: string;
  website: string;
  message: string;
}

function formatBody(data: ContactValues) {
  return [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.company ? `Company: ${data.company}` : "",
    data.website ? `Website: ${data.website}` : "",
    "",
    data.message,
  ]
    .filter((line, idx, arr) => line !== "" || arr[idx - 1] !== "")
    .join("\n");
}

function validateValues(
  values: ContactValues,
  fields: Array<HTMLInputElement | HTMLTextAreaElement>,
): { field?: HTMLInputElement | HTMLTextAreaElement; error?: string } {
  if (!values.name) {
    return {
      field: fields.find((f) => f.name === "name"),
      error: "Please add your name so I know who I'm replying to.",
    };
  }
  if (!EMAIL_RE.test(values.email)) {
    return {
      field: fields.find((f) => f.name === "email"),
      error: "Please enter a valid email address.",
    };
  }
  if (!values.message) {
    return {
      field: fields.find((f) => f.name === "message"),
      error: "Share a quick note about what you're working on.",
    };
  }
  return {};
}

function showFeedback(
  feedbackEl: HTMLElement | null,
  statusEl: HTMLElement | null,
  copyBtn: HTMLButtonElement | null,
  message: string,
  allowCopy: boolean,
  isError = false,
) {
  if (!feedbackEl || !statusEl) return;
  feedbackEl.hidden = false;
  feedbackEl.dataset.error = isError ? "true" : "false";
  statusEl.textContent = message;
  if (copyBtn) {
    copyBtn.hidden = !allowCopy;
    copyBtn.textContent = "Copy message";
  }
}

export default function contactForm(form: HTMLElement) {
  if (!(form instanceof HTMLFormElement)) return;
  const email = form.dataset.email ?? "";
  const feedbackEl = form.querySelector<HTMLElement>("[data-contact-feedback]");
  const statusEl = form.querySelector<HTMLElement>("[data-contact-status]");
  const copyBtn = form.querySelector<HTMLButtonElement>("[data-contact-copy]");
  const fields = Array.from(
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      "input, textarea",
    ),
  );

  let lastFormatted = "";
  let copyTimer: number | undefined;

  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    fields.forEach((f) => f.removeAttribute("aria-invalid"));

    const fd = new FormData(form);
    const values: ContactValues = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      company: String(fd.get("company") ?? "").trim(),
      website: String(fd.get("website") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
    };

    const invalid = validateValues(values, fields);
    if (invalid.error) {
      invalid.field?.setAttribute("aria-invalid", "true");
      invalid.field?.focus();
      showFeedback(feedbackEl, statusEl, copyBtn, invalid.error, false, true);
      return;
    }

    lastFormatted = formatBody(values);
    const subject = encodeURIComponent(
      `Project inquiry from ${values.name}${values.company ? ` (${values.company})` : ""}`,
    );
    showFeedback(
      feedbackEl,
      statusEl,
      copyBtn,
      `Opening your email client to send to ${email}. Prefer copying?`,
      true,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(lastFormatted)}`;
  };

  const onCopy = async () => {
    if (!lastFormatted || !copyBtn) return;
    try {
      await navigator.clipboard.writeText(lastFormatted);
      copyBtn.textContent = "Copied";
      if (statusEl) {
        statusEl.textContent = `Copied message to clipboard — send anytime to ${email}.`;
      }
      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => {
        copyBtn.textContent = "Copy message";
      }, 2000);
    } catch {
      if (statusEl) {
        statusEl.textContent = `Clipboard unavailable — write directly to ${email}.`;
      }
    }
  };

  form.addEventListener("submit", onSubmit);
  copyBtn?.addEventListener("click", onCopy);

  return () => {
    form.removeEventListener("submit", onSubmit);
    copyBtn?.removeEventListener("click", onCopy);
    window.clearTimeout(copyTimer);
  };
}
