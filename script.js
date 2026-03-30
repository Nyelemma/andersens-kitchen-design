(() => {
  const header = document.querySelector("[data-header]");
  const nav = header?.querySelector(".nav");
  const toggle = header?.querySelector("[data-nav-toggle]");
  const panel = header?.querySelector("[data-nav-panel]");

  const setOpen = (open) => {
    if (!nav || !toggle || !panel) return;
    nav.dataset.open = open ? "true" : "false";
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };

  toggle?.addEventListener("click", () => {
    const isOpen = nav?.dataset.open === "true";
    setOpen(!isOpen);
  });

  document.addEventListener("click", (e) => {
    if (!nav || !panel || !toggle) return;
    const t = e.target;
    if (!(t instanceof Node)) return;
    if (panel.contains(t) || toggle.contains(t)) return;
    setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  panel?.addEventListener("click", (e) => {
    const t = e.target;
    if (t instanceof HTMLElement && t.closest("a")) setOpen(false);
  });

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const form = document.getElementById("survey-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!(form instanceof HTMLFormElement)) return;

    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const address = String(fd.get("address") ?? "").trim();
    const visitTime = String(fd.get("visit_time") ?? "").trim();
    const contactTime = String(fd.get("contact_time") ?? "").trim();
    const notes = String(fd.get("notes") ?? "").trim();

    const interests = fd.getAll("interest").map(String);
    if (interests.length === 0) {
      alert("Please tick at least one option under “What are you looking for?”.");
      return;
    }
    const interestLine = interests.join(", ");

    const subject = "Free survey booking — Andersen's Kitchen Design";
    const body = [
      "SURVEY BOOKING REQUEST",
      "",
      `Name: ${name || "-"}`,
      `Email: ${email || "-"}`,
      `Phone: ${phone || "-"}`,
      `Address / postcode: ${address || "-"}`,
      "",
      `Best time for us to visit: ${visitTime || "-"}`,
      `Best time to contact you: ${contactTime || "-"}`,
      "",
      `Interested in: ${interestLine}`,
      "",
      "Notes:",
      notes || "-",
    ].join("\n");

    const to = "info@andersenskitchendesign.co.uk";
    const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  });
})();
