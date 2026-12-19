 const translations = {
  fr: {
    navScooters:"Nos scooters", navPrices:"Tarifs", navAbout:"Avantages",
    book:"Réserver", eyebrow:"MOBILITÉ ÉLECTRIQUE · CASABLANCA",
    heroTitle:"Louez votre scooter électrique à Casablanca.",
    heroLead:"Déplacez-vous librement, économiquement et simplement avec GIANOVA RIDE.",
    from:"À partir de", perDay:"/ jour", bookNow:"Réserver maintenant",
    discover:"Découvrir les scooters", location:"Notre localisation",
    range:"Autonomie", charge:"Recharge", speed:"Vitesse max.",
    f1:"Économique", f1d:"Une mobilité pratique au quotidien.",
    f2:"Batterie amovible", f2d:"Rechargeable à l'extérieur du scooter.",
    f3:"Sans caution", f3d:"Louez sans dépôt de garantie.",
    ourModel:"NOTRE MODÈLE", scooterTitle:"Découvrez le MOBELEC S6",
    scooterLead:"Un scooter électrique pensé pour vos déplacements à Casablanca.",
    specIntro:"Confort et liberté pour vos trajets.",
    removable:"Batterie amovible et rechargeable à l'extérieur",
    noDeposit:"Location sans caution", bookModel:"Réserver ce modèle",
    simplePrices:"TARIFS SIMPLES", priceTitle:"Choisissez votre durée",
    priceLead:"Des formules adaptées à vos besoins.",
    oneDay:"1 jour", twoDays:"2 jours", threeDays:"3 jours",
    oneWeek:"1 semaine", twoWeeks:"2 semaines", oneMonth:"1 mois",
    choose:"Choisir", quickBooking:"RÉSERVATION RAPIDE",
    bookingTitle:"Prêt à prendre la route ?",
    bookingLead:"Remplissez vos informations. Votre demande sera préparée sur WhatsApp.",
    name:"Nom complet", phone:"Téléphone", duration:"Durée souhaitée",
    selectDuration:"Choisir une durée", startDate:"Date souhaitée",
    notes:"Message (facultatif)", sendWhatsApp:"Envoyer la demande sur WhatsApp",
    formNote:"Aucune réservation n'est confirmée avant validation par GIANOVA RIDE.",
    galleryEyebrow:"EN IMAGES", galleryTitle:"GIANOVA RIDE en mouvement",
    galleryLead:"Découvrez nos scooters MOBELEC S6 en trois couleurs.",
    footerLine:"Location de scooters électriques à Casablanca.",
    rights:"Tous droits réservés.",
    selectScooter:"Choisir la durée de location",
    modalTitle:"Votre demande de réservation",
    scooterColor:"Couleur du scooter", close:"Fermer",
    sendRequest:"Continuer sur WhatsApp"
  },
  ar: {
    navScooters:"السكوترات", navPrices:"الأسعار", navAbout:"المميزات",
    book:"احجز الآن", eyebrow:"التنقل الكهربائي · الدار البيضاء",
    heroTitle:"اكترِ سكوتر كهربائي في الدار البيضاء.",
    heroLead:"تنقل بحرية وباقتصاد وسهولة مع GIANOVA RIDE.",
    from:"ابتداءً من", perDay:"/ اليوم", bookNow:"احجز الآن",
    discover:"اكتشف السكوترات", location:"موقعنا على الخريطة",
    range:"مدى السير", charge:"مدة الشحن", speed:"السرعة القصوى",
    f1:"اقتصادي", f1d:"تنقل عملي كل يوم.",
    f2:"بطارية قابلة للإزالة", f2d:"يمكن شحنها خارج السكوتر.",
    f3:"بدون ضمان", f3d:"اكترِ بدون دفع ضمان.",
    ourModel:"الموديل", scooterTitle:"اكتشف MOBELEC S6",
    scooterLead:"سكوتر كهربائي مناسب لتنقلاتك في الدار البيضاء.",
    specIntro:"راحة وحرية في تنقلاتك.",
    removable:"بطارية قابلة للإزالة والشحن خارج السكوتر",
    noDeposit:"الكراء بدون ضمان", bookModel:"احجز هذا الموديل",
    simplePrices:"أسعار واضحة", priceTitle:"اختر مدة الكراء",
    priceLead:"عروض تناسب احتياجاتك.",
    oneDay:"يوم واحد", twoDays:"يومان", threeDays:"3 أيام",
    oneWeek:"أسبوع", twoWeeks:"أسبوعان", oneMonth:"شهر",
    choose:"اختيار", quickBooking:"حجز سريع",
    bookingTitle:"مستعد للانطلاق؟",
    bookingLead:"عمّر معلوماتك وسيتم إعداد طلبك عبر واتساب.",
    name:"الاسم الكامل", phone:"رقم الهاتف", duration:"مدة الكراء",
    selectDuration:"اختر المدة", startDate:"التاريخ المطلوب",
    notes:"رسالة (اختياري)", sendWhatsApp:"إرسال الطلب عبر واتساب",
    formNote:"لا يتم تأكيد الحجز إلا بعد موافقة GIANOVA RIDE.",
    galleryEyebrow:"بالصور", galleryTitle:"GIANOVA RIDE في الحركة",
    galleryLead:"اكتشف سكوترات MOBELEC S6 بثلاثة ألوان.",
    footerLine:"كراء السكوترات الكهربائية بالدار البيضاء.",
    rights:"جميع الحقوق محفوظة.",
    selectScooter:"اختر مدة الكراء",
    modalTitle:"طلب الحجز",
    scooterColor:"لون السكوتر", close:"إغلاق",
    sendRequest:"متابعة عبر واتساب"
  }
};

let lang = "fr";

const langBtn = document.getElementById("langBtn");

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  if (langBtn) {
    langBtn.textContent = lang === "fr" ? "العربية" : "Français";
  }

  document.querySelectorAll(".scooter-book-btn").forEach(btn => {
    btn.textContent = translations[lang].selectScooter;
  });
}

if (langBtn) {
  langBtn.addEventListener("click", () => {
    setLanguage(lang === "fr" ? "ar" : "fr");
  });
}

// Fenêtre de réservation
const modal = document.createElement("div");

modal.id = "scooterBookingModal";
modal.innerHTML = `
  <div class="booking-modal-box">
    <button type="button" class="modal-close" aria-label="Close">×</button>
    <h2 class="modal-heading"></h2>

    <form id="scooterModalForm">
      <label>
        <span class="modal-name"></span>
        <input name="name" required placeholder="Votre nom">
      </label>

      <label>
        <span class="modal-phone"></span>
        <input name="phone" type="tel" required placeholder="+212 ...">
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

// Style de la fenêtre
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
#scooterBookingModal.active { display:flex; }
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
  color:#fff;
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

function updateModalLanguage() {
  const t = translations[lang];

  modal.querySelector(".modal-heading").textContent = t.modalTitle;
  modal.querySelector(".modal-name").textContent = t.name;
  modal.querySelector(".modal-phone").textContent = t.phone;
  modal.querySelector(".modal-color").textContent = t.scooterColor;
  modal.querySelector(".modal-duration").textContent = t.duration;
  modal.querySelector(".modal-date").textContent = t.startDate;
  modal.querySelector(".modal-notes").textContent = t.notes;
  modal.querySelector(".modal-submit").textContent = t.sendRequest;

  modal.querySelector('[name="name"]').placeholder =
    lang === "ar" ? "الاسم الكامل" : "Votre nom";

  modal.querySelector('[name="notes"]').placeholder =
    lang === "ar" ? "اكتب رسالتك هنا..." : "Votre demande...";
}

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

modal.addEventListener("click", e => {
  if (e.target === modal) closeBooking();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeBooking();
});

// Ajouter un bouton sous chaque scooter
function addScooterButton(container, color) {
  if (container.querySelector(".scooter-book-btn")) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "scooter-book-btn";
  button.textContent = translations[lang].selectScooter;

  button.addEventListener("click", () => {
    openBooking(color);
  });

  container.appendChild(button);
}

// Bouton sous le modèle principal
document.querySelectorAll(".scooter-card").forEach(card => {
  const image = card.querySelector("img");
  const color = image ? image.alt : "MOBELEC S6";
  const target = card.querySelector(".specs") || card;
  addScooterButton(target, color);
});

// Bouton sous chaque photo de la galerie
document.querySelectorAll(".gallery-tile").forEach(tile => {
  const image = tile.querySelector("img");
  const color = image ? image.alt : "MOBELEC S6";
  addScooterButton(tile, color);
});

// Les boutons de tarifs ouvrent aussi la fenêtre
document.querySelectorAll("[data-duration]").forEach(button => {
  button.addEventListener("click", e => {
    e.preventDefault();
    openBooking("MOBELEC S6", button.dataset.duration);
  });
});

// Envoyer la demande vers WhatsApp
modalForm.addEventListener("submit", e => {
  e.preventDefault();

  const data = new FormData(modalForm);

  const message =
    "Bonjour GIANOVA RIDE, je souhaite réserver un scooter.%0A" +
    "Nom : " + encodeURIComponent(data.get("name")) + "%0A" +
    "Téléphone : " + encodeURIComponent(data.get("phone")) + "%0A" +
    "Scooter : " + encodeURIComponent(data.get("color")) + "%0A" +
    "Durée : " + encodeURIComponent(data.get("duration")) + "%0A" +
    "Date : " + encodeURIComponent(data.get("date") || "Non précisée") + "%0A" +
    "Message : " + encodeURIComponent(data.get("notes") || "Aucun");

  window.open(
    "https://wa.me/212721788599?text=" + message,
    "_blank"
  );

  closeBooking();
});

// Formulaire de réservation الموجود في الصفحة
const oldForm = document.getElementById("bookingForm");

if (oldForm) {
  oldForm.addEventListener("submit", e => {
    e.preventDefault();

    const data = new FormData(oldForm);

    const message =
      "Bonjour GIANOVA RIDE, je souhaite réserver un scooter.%0A" +
      "Nom : " + encodeURIComponent(data.get("name")) + "%0A" +
      "Téléphone : " + encodeURIComponent(data.get("phone")) + "%0A" +
      "Durée : " + encodeURIComponent(data.get("duration")) + "%0A" +
      "Date : " + encodeURIComponent(data.get("date") || "Non précisée") + "%0A" +
      "Message : " + encodeURIComponent(data.get("notes") || "Aucun");

    window.open(
      "https://wa.me/212721788599?text=" + message,
      "_blank"
    );
  });
}

// Année automatique
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// PWA
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./service-worker.js").catch(() => {});
}
}
// Ajouter un bouton de réservation sous chaque scooter
document.querySelectorAll(".gallery-tile").forEach((tile) => {
  const image = tile.querySelector("img");
  const color = image.alt.replace("MOBELEC S6", "").trim();

  const button = document.createElement("a");
  button.href = "#booking";
  button.className = "btn gallery-book-btn";
  button.textContent = "Réserver ce scooter";
  button.style.display = "block";
  button.style.marginTop = "15px";
  button.style.textAlign = "center";
  button.style.width = "100%";

  button.addEventListener("click", () => {
    const notes = document.querySelector('[name="notes"]');
    notes.value = "Je souhaite réserver le scooter MOBELEC S6 couleur : " + color;
  });

  tile.appendChild(button);
});
