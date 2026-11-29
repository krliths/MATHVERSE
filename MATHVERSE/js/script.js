// Funcionalidades interactivas de Mathverse
document.addEventListener("DOMContentLoaded", () => {
  // Año automático en el pie de página.
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  // Tema claro/oscuro: persiste la elección durante la sesión del navegador.
  const themeButtons = document.querySelectorAll("[data-theme-toggle]");
  const savedTheme = localStorage.getItem("mathverse-theme");
  if (savedTheme === "light") document.body.classList.add("light-theme");
  themeButtons.forEach(button => {
    button.textContent = document.body.classList.contains("light-theme") ? "☾" : "☼";
    button.addEventListener("click", () => {
      document.body.classList.toggle("light-theme");
      const theme = document.body.classList.contains("light-theme") ? "light" : "dark";
      localStorage.setItem("mathverse-theme", theme);
      themeButtons.forEach(item => item.textContent = theme === "light" ? "☾" : "☼");
    });
  });

  // Filtro dinámico de las tarjetas del catálogo.
  const filterButtons = document.querySelectorAll("[data-filter]");
  const topicItems = document.querySelectorAll(".topic-item");
  const filterStatus = document.getElementById("filterStatus");
  filterButtons.forEach(button => button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    let visible = 0;
    topicItems.forEach(item => {
      const show = filter === "all" || item.dataset.category === filter;
      item.classList.toggle("d-none", !show);
      if (show) visible++;
    });
    if (filterStatus) filterStatus.textContent = `Mostrando ${visible} ${visible === 1 ? "área" : "áreas"}.`;
  }));

  // Modal de detalles: reutiliza una sola ventana para las seis tarjetas.
  const topicModal = document.getElementById("topicModal");
  if (topicModal) {
    topicModal.addEventListener("show.bs.modal", event => {
      const trigger = event.relatedTarget;
      topicModal.querySelector("#topicModalLabel").textContent = trigger.dataset.title || "Área";
      topicModal.querySelector("#topicSubtitle").textContent = trigger.dataset.subtitle || "";
      topicModal.querySelector("#topicDetail").textContent = trigger.dataset.detail || "";
    });
  }

  // Validación del formulario con retroalimentación accesible.
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      event.stopPropagation();
      form.classList.add("was-validated");
      const alertBox = document.getElementById("formAlert");
      if (!form.checkValidity()) {
        alertBox.className = "alert alert-danger mt-4";
        alertBox.textContent = "Revisa los campos señalados. Todos los datos deben ser válidos.";
        return;
      }
      const name = form.elements.name.value.trim();
      alertBox.className = "alert alert-success mt-4";
      alertBox.textContent = `¡Gracias, ${name}! El formulario fue validado correctamente. En esta demostración no se envían datos a un servidor.`;
      form.reset();
      form.classList.remove("was-validated");
    });
  }
});