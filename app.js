 "use strict";

/* =====================================
   GIANOVA RIDE - APP.JS
   MOBELEC S6 - Casablanca
===================================== */

const translations = {
  fr: {
    navScooters: "Nos scooters",
    navPrices: "Tarifs",
    navAbout: "Avantages",
    book: "Réserver",
    eyebrow: "MOBILITÉ ÉLECTRIQUE · CASABLANCA",
    heroTitle: "Louez votre scooter électrique à Casablanca.",
    heroLead: "Déplacez-vous librement, économiquement et simplement avec GIANOVA RIDE.",
    from: "À partir de",
    perDay: "/ jour",
    bookNow: "Réserver maintenant",
    discover: "Découvrir les scooters",
    location: "Notre localisation",
    range: "Autonomie",
    charge: "Recharge",
    speed: "Vitesse max.",
    f1: "Économique",
    f1d: "Une mobilité pratique au quotidien.",
    f2: "Batterie amovible",
    f2d: "Rechargeable à l'extérieur du scooter.",
    f3: "Sans caution",
    f3d: "Louez sans dépôt de garantie.",
    ourModel: "NOTRE MODÈLE",
    scooterTitle: "Découvrez le MOBELEC S6",
    scooterLead: "Un scooter électrique pensé pour vos déplacements à Casablanca.",
    specIntro: "Confort et liberté pour vos trajets.",
    removable: "Batterie amovible et rechargeable à l'extérieur",
    noDeposit: "Location sans caution",
    bookModel: "Réserver ce modèle",
    simplePrices: "TARIFS SIMPLES",
    priceTitle: "Choisissez votre durée",
    priceLead: "Des formules adaptées à vos besoins.",
    oneDay: "1 jour",
    twoDays: "2 jours",
    threeDays: "3 jours",
    oneWeek: "1 semaine",
    twoWeeks: "2 semaines",
    oneMonth: "1 mois",
    choose: "Choisir",
    quickBooking: "RÉSERVATION RAPIDE",
    bookingTitle: "Prêt à prendre la route ?",
    bookingLead: "Remplissez vos informations. Votre demande sera préparée sur WhatsApp.",
    name: "Nom complet",
    phone: "Téléphone",
    duration: "Durée souhaitée",
    selectDuration: "Choisir une durée",
    startDate: "Date souhaitée",
    notes: "Message (facultatif)",
    sendWhatsApp: "Envoyer la demande sur WhatsApp",
    formNote: "Aucune réservation n'est confirmée avant validation par GIANOVA RIDE.",
    galleryEyebrow: "EN IMAGES",
    galleryTitle: "GIANOVA RIDE en mouvement",
    galleryLead: "Découvrez nos scooters MOBELEC S6 en trois couleurs.",
    footerLine: "Location de scooters électriques à Casablanca.",
    rights: "Tous droits réservés.",
    selectScooter: "Réserver ce scooter",
    modalTitle: "Votre demande de réservation",
    scooterColor: "Couleur du scooter",
    close: "Fermer",
    sendRequest: "Continuer sur WhatsApp"
  },

  ar: {
    navScooters: "السكوترات",
    navPrices: "الأسعار",
    navAbout: "المميزات",
    book: "احجز الآن",
    eyebrow: "التنقل الكهربائي · الدار البيضاء",
    heroTitle: "اكترِ سكوتر كهربائي في الدار البيضاء.",
    heroLead: "تنقل بحرية وباقتصاد وسهولة مع GIANOVA RIDE.",
    from: "ابتداءً من",
    perDay: "/ اليوم",
    bookNow: "احجز الآن",
    discover: "اكتشف السكوترات",
    location: "موقعنا على الخريطة",
    range: "مدى السير",
    charge: "مدة الشحن",
    speed: "السرعة القصوى",
    f1: "اقتصادي",
    f1d: "تنقل عملي كل يوم.",
    f2: "بطارية قابلة للإزالة",
    f2d: "يمكن شحنها خارج السكوتر.",
    f3: "بدون ضمان",
    f3d: "اكترِ بدون دفع ضمان.",
    ourModel: "الموديل",
    scooterTitle: "اكتشف MOBELEC S6",
    scooterLead: "سكوتر كهربائي مناسب لتنقلاتك في الدار البيضاء.",
    specIntro: "راحة وحرية في تنقلاتك.",
    removable: "بطارية قابلة للإزالة والشحن خارج السكوتر",
    noDeposit: "الكراء بدون ضمان",
    bookModel: "احجز هذا الموديل",
    simplePrices: "أسعار واضحة",
    priceTitle: "اختر مدة الكراء",
    priceLead: "عروض تناسب احتياجاتك.",
    oneDay: "يوم واحد",
    twoDays: "يومان",
    threeDays: "3 أيام",
    oneWeek: "أسبوع",
    twoWeeks: "أسبوعان",
    oneMonth: "شهر",
    choose: "اختيار",
    quickBooking: "حجز سريع",
    bookingTitle: "مستعد للانطلاق؟",
    bookingLead: "عمّر معلوماتك وسيتم إعداد طلبك عبر واتساب.",
    name: "الاسم الكامل",
    phone: "رقم الهاتف",
    duration: "مدة الكراء",
    selectDuration: "اختر المدة",
    startDate: "التاريخ المطلوب",
    notes: "رسالة (اختياري)",
    sendWhatsApp: "إرسال الطلب عبر واتساب",
    formNote: "لا يتم تأكيد الحجز إلا بعد موافقة GIANOVA RIDE.",
    galleryEyebrow: "بالصور",
    galleryTitle: "GIANOVA RIDE في الحركة",
    galleryLead: "اكتشف سكوترات MOBELEC S6 بثلاثة ألوان.",
    footerLine: "كراء السكوترات الكهربائية بالدار البيضاء.",
    rights: "جميع الحقوق محفوظة.",
    selectScooter: "احجز هذا السكوتر",
    modalTitle: "طلب الحجز",
    scooterColor: "لون السكوتر",
    close: "إغلاق",
    sendRequest: "متابعة عبر واتساب"
  }
};

let currentLanguage = "fr";

const WHATSAPP_NUMBER = "212721788599";

const prices = {
  "1 jour": 150,
  "2 jours": 300,
  "3 jours": 400,
  "1 semaine": 750,
  "2 semaines": 1200,
  "1 mois": 1700
};

/* =====================================
   LANGUAGE
===================================== */

function setLanguage(language) {
  currentLanguage = language;

  document.documentElement.lang = language;
  document.documentElement.dir =
    language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (translations[language][key]) {
      element.textContent = translations[language][key];
    }
  });

  const langButton = document.getElementById("langBtn");

  if (langButton) {
    langButton.textContent =
      language === "fr" ? "العربية" : "Français";
  }

  document.querySelectorAll(".scooter-book-btn").forEach(button => {
    button.textContent = translations[language].selectScooter;
  });

  updateModalLanguage();
}

const langButton = document.getElementById("langBtn");

if (langButton) {
  langButton.addEventListener("click", () => {
    setLanguage(currentLanguage === "fr" ? "ar" : "fr");
  });
}

/* =====================================
   BOOKING MODAL
===================================== */

const modal = document.createElement("div");

modal.id = "scooterBookingModal";

modal.innerHTML = `
  <div class="booking-modal-box">

    <button type="button" class="modal-close">×</button>

    <h2 class="modal-heading"></h2>

    <form id="scooterModalForm">

      <label>
        <span class="modal-name"></span>
        <input name="name" required autocomplete="name">
      </label>

      <label>
        <span class="modal-phone"></span>
        <input name="phone" type="tel" required autocomplete="tel">
      </label>

      <label>
        <span class="modal-color"></span>
        <input name="color" readonly>
      </label>

      <label>
        <span class="modal-duration"></span>
        <select name="duration" required>
          <option value="">Choisir une durée</option>
          <option value="1 jour">1 jour - 150 DH</option>
          <option value="2 jours">2 jours - 300 DH</option>
          <option value="3 jours">3 jours - 400 DH</option>
          <option value="1 semaine">1 semaine - 750 DH</option>
          <option value="2 semaines">2 semaines - 1 200 DH</option>
          <option value="1 mois">1 mois - 1 700 DH</option>
        </select>
      </label>

      <label>
        <span class="modal-date"></span>
        <input name="date" type="date">
      </label>

      <label>
        <span class="modal-notes"></span>
        <textarea name="notes" rows="3"></textarea>
      </label>

      <button class="modal-submit" type="submit"></button>

    </form>
  </div>
`;

document.body.appendChild(modal);

/* =====================================
   MODAL STYLE
===================================== */

const modalStyle = document.createElement("style");

modalStyle.textContent = `
#scooterBookingModal {
  display:none;
  position:fixed;
  inset:0;
  z-index:99999;
  background:rgba(0,0,0,.85);
  align-items:center;
  justify-content:center;
  padding:15px;
  overflow-y:auto;
}

#scooterBookingModal.active {
  display:flex;
}

.booking-modal-box {
  position:relative;
  background:#151515;
  color:white;
  border:1px solid #ff6a00;
  border-radius:16px;
  padding:28px;
  width:100%;
  max-width:480px;
  max-height:90vh;
  overflow-y:auto;
}

.booking-modal-box h2 {
  color:#ff6a00;
  margin:0 35px 22px 0;
}

.booking-modal-box label {
  display:block;
  margin-bottom:14px;
  text-align:start;
}

.booking-modal-box label span {
  display:block;
  margin-bottom:6px;
}

.booking-modal-box input,
.booking-modal-box select,
.booking-modal-box textarea {
  width:100%;
  box-sizing:border-box;
  padding:12px;
  border-radius:7px;
  border:1px solid #444;
  background:#080808;
  color:white;
  font:inherit;
}

.booking-modal-box input[readonly] {
  color:#ff8a35;
}

.modal-close {
  position:absolute;
  top:12px;
  right:15px;
  border:0;
  background:transparent;
  color:white;
  font-size:30px;
  cursor:pointer;
}

.modal-submit,
.scooter-book-btn {
  display:block;
  width:100%;
  padding:13px;
  border:0;
  border-radius:8px;
  background:#ff6a00;
  color:white;
  font-weight:bold;
  cursor:pointer;
}

.scooter-book-btn {
  margin-top:15px;
}

.modal-submit:hover,
.scooter-book-btn:hover {
  background:#e65e00;
}
`;

document.head.appendChild(modalStyle);

const modalForm = document.getElementById("scooterModalForm");

/* =====================================
   MODAL LANGUAGE
===================================== */

function updateModalLanguage() {
  if (!modalForm) return;

  const t = translations[currentLanguage];

  modal.querySelector(".modal-heading").textContent = t.modalTitle;
  modal.querySelector(".modal-name").textContent = t.name;
  modal.querySelector(".modal-phone").textContent = t.phone;
  modal.querySelector(".modal-color").textContent = t.scooterColor;
  modal.querySelector(".modal-duration").textContent = t.duration;
  modal.querySelector(".modal-date").textContent = t.startDate;
  modal.querySelector(".modal-notes").textContent = t.notes;
  modal.querySelector(".modal-submit").textContent = t.sendRequest;

  modal.querySelector('[name="name"]').placeholder =
    currentLanguage === "ar" ? "الاسم الكامل" : "Votre nom";

  modal.querySelector('[name="phone"]').placeholder =
    currentLanguage === "ar" ? "رقم الهاتف" : "+212 ...";

  modal.querySelector('[name="notes"]').placeholder =
    currentLanguage === "ar" ? "اكتب رسالتك هنا..." : "Votre demande...";

  modal.querySelector('[name="duration"] option[value=""]').textContent =
    t.selectDuration;
}

/* =====================================
   OPEN AND CLOSE MODAL
===================================== */

function openBooking(color, duration = "") {
  modalForm.reset();

  modalForm.elements.color.value = color;
  modalForm.elements.duration.value = duration;

  updateModalLanguage();

  modal.classList.add("active");
}

function closeBooking() {
  modal.classList.remove("active");
}

modal.querySelector(".modal-close").addEventListener("click", closeBooking);

modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeBooking();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeBooking();
  }
});

/* =====================================
   ADD BOOKING BUTTONS
===================================== */

function addScooterButton(container, color) {

  if (!container || container.querySelector(".scooter-book-btn")) {
    return;
  }

  const button = document.createElement("button");

  button.type = "button";
  button.className = "scooter-book-btn";
  button.textContent = translations[currentLanguage].selectScooter;

  button.addEventListener("click", () => {
    openBooking(color);
  });

  container.appendChild(button);
}

/* Main scooter */

document.querySelectorAll(".scooter-card").forEach(card => {

  const image = card.querySelector("img");

  const color = image ? image.alt : "MOBELEC S6";

  const target = card.querySelector(".specs") || card;

  addScooterButton(target, color);

});

/* Three gallery scooters */

document.querySelectorAll(".gallery-tile").forEach(tile => {

  const image = tile.querySelector("img");

  const color = image ? image.alt : "MOBELEC S6";

  addScooterButton(tile, color);

});

/* =====================================
   PRICE BUTTONS
===================================== */

document.querySelectorAll("[data-duration]").forEach(button => {

  button.addEventListener("click", event => {

    event.preventDefault();

    openBooking("MOBELEC S6", button.dataset.duration);

  });

});

/* =====================================
   WHATSAPP BOOKING
===================================== */

function sendBookingToWhatsApp(form, scooterColor = "") {

  const data = new FormData(form);

  const duration = data.get("duration");

  const price = prices[duration] || 0;

  const message = [
    "Bonjour GIANOVA RIDE, je souhaite réserver un scooter.",
    "",
    "Nom : " + data.get("name"),
    "Téléphone : " + data.get("phone"),
    "Scooter : " + (scooterColor || data.get("color") || "MOBELEC S6"),
    "Durée : " + duration,
    "Prix : " + price + " DH",
    "Date : " + (data.get("date") || "Non précisée"),
    "Message : " + (data.get("notes") || "Aucun"),
    "",
    "Merci."
  ].join("\n");

  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank", "noopener");
}

/* Modal form */

modalForm.addEventListener("submit", event => {

  event.preventDefault();

  sendBookingToWhatsApp(modalForm);

  closeBooking();

});

/* Original booking form */

const oldForm = document.getElementById("bookingForm");

if (oldForm) {

  oldForm.addEventListener("submit", event => {

    event.preventDefault();

    sendBookingToWhatsApp(oldForm);

  });

}

/* =====================================
   AUTOMATIC YEAR
===================================== */

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

/* =====================================
   PWA SERVICE WORKER
===================================== */

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {

  navigator.serviceWorker
    .register("./service-worker.js")
    .catch(error => {
      console.log("Service Worker:", error);
    });

}

/* Initial language */

setLanguage("fr");
