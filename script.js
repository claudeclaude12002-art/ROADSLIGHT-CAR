const year = document.querySelector("#year");
const bookingForm = document.querySelector("#booking-form");
const scrollButtons = document.querySelectorAll("[data-scroll-target]");

if (year) {
  year.textContent = new Date().getFullYear();
}

scrollButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(button.dataset.scrollTarget);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const carType = String(formData.get("car-type") || "").trim();
    const pickup = String(formData.get("pickup") || "").trim();
    const returnDate = String(formData.get("return") || "").trim();
    const status = bookingForm.querySelector(".form-status");

    if (!name || !phone || !carType || !pickup || !returnDate) {
      if (status) {
        status.textContent = "Merci de remplir les champs obligatoires.";
      }
      return;
    }

    if (new Date(returnDate) < new Date(pickup)) {
      if (status) {
        status.textContent = "La date de retour doit etre apres la date de depart.";
      }
      return;
    }

    if (status) {
      status.textContent = "Demande preparee. Contactez l'agence pour confirmer l'envoi.";
    }

    const message = [
      "Bonjour ROADSLIGHT CAR,",
      "",
      `Nom: ${name}`,
      `Telephone: ${phone}`,
      `Categorie: ${carType}`,
      `Depart: ${pickup}`,
      `Retour: ${returnDate}`,
      `Message: ${formData.get("message") || ""}`,
    ].join("\n");

    window.location.href = `mailto:contact@roadslightcar.com?subject=${encodeURIComponent("Demande de reservation")}&body=${encodeURIComponent(message)}`;
  });
}
