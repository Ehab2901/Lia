function togglePanel(panelId, buttonId) {
    const panel = document.getElementById(panelId);
    const button = document.getElementById(buttonId);
    const willOpen = panel.hidden;

    panel.hidden = !willOpen;
    button.setAttribute("aria-expanded", String(willOpen));

    if (willOpen) {
        panel.classList.remove("show");
        // Restart the reveal animation when the panel is opened again.
        void panel.offsetWidth;
        panel.classList.add("show");
        panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
        panel.classList.remove("show");
    }
}

document.getElementById("letter-button").addEventListener("click", () => {
    togglePanel("letter", "letter-button");
});

document.getElementById("reminder-button").addEventListener("click", () => {
    togglePanel("reminder", "reminder-button");
});
