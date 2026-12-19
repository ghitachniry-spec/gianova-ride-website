const translations = {
fr: {
navScooters:"Nos scooters",navPrices:"Tarifs",navAbout:"Avantages",book:"Réserver",eyebrow:"MOBILITÉ ÉLECTRIQUE · CASABLANCA",
heroTitle:"Louez votre scooter électrique à Casablanca.",heroLead:"Déplacez-vous librement, économiquement et simplement avec GIANOVA RIDE.",from:"À partir de",perDay:"/ jour",bookNow:"Réserver maintenant",discover:"Découvrir les scooters",location:"Notre localisation",range:"Autonomie",charge:"Recharge",speed:"Vitesse max.",
f1:"Économique",f1d:"Une mobilité pratique au quotidien.",f2:"Batterie amovible",f2d:"Rechargeable à l'extérieur du scooter.",f3:"Sans caution",f3d:"Louez sans dépôt de garantie.",
ourModel:"NOTRE MODÈLE",scooterTitle:"Découvrez le MOBELEC S6",scooterLead:"Un scooter électrique pensé pour vos déplacements à Casablanca.",specIntro:"Confort et liberté pour vos trajets.",removable:"Batterie amovible et rechargeable à l'extérieur",noDeposit:"Location sans caution",bookModel:"Réserver ce modèle",
simplePrices:"TARIFS SIMPLES",priceTitle:"Choisissez votre durée",priceLead:"Des formules adaptées à vos besoins.",oneDay:"1 jour",twoDays:"2 jours",threeDays:"3 jours",oneWeek:"1 semaine",twoWeeks:"2 semaines",oneMonth:"1 mois",choose:"Choisir",
quickBooking:"RÉSERVATION RAPIDE",bookingTitle:"Prêt à prendre la route ?",bookingLead:"Remplissez vos informations. Votre demande sera préparée sur WhatsApp.",name:"Nom complet",phone:"Téléphone",duration:"Durée souhaitée",selectDuration:"Choisir une durée",startDate:"Date souhaitée",notes:"Message (facultatif)",sendWhatsApp:"Envoyer la demande sur WhatsApp",formNote:"Aucune réservation n'est confirmée avant validation par GIANOVA RIDE.",
galleryEyebrow:"EN IMAGES",galleryTitle:"GIANOVA RIDE en mouvement",galleryLead:"Découvrez nos scooters MOBELEC S6 en trois couleurs.",footerLine:"Location de scooters électriques à Casablanca.",rights:"Tous droits réservés."
},
ar: {
navScooters:"السكوترات",navPrices:"الأسعار",navAbout:"المميزات",book:"احجز الآن",eyebrow:"التنقل الكهربائي · الدار البيضاء",
heroTitle:"اكترِ سكوتر كهربائي في الدار البيضاء.",heroLead:"تنقل بحرية وباقتصاد وسهولة مع GIANOVA RIDE.",from:"ابتداءً من",perDay:"/ اليوم",bookNow:"احجز الآن",discover:"اكتشف السكوترات",location:"موقعنا على الخريطة",range:"مدى السير",charge:"مدة الشحن",speed:"السرعة القصوى",
f1:"اقتصادي",f1d:"تنقل عملي كل يوم.",f2:"بطارية قابلة للإزالة",f2d:"يمكن شحنها خارج السكوتر.",f3:"بدون ضمان",f3d:"اكترِ بدون دفع ضمان.",
ourModel:"الموديل",scooterTitle:"اكتشف MOBELEC S6",scooterLead:"سكوتر كهربائي مناسب لتنقلاتك في الدار البيضاء.",specIntro:"راحة وحرية في تنقلاتك.",removable:"بطارية قابلة للإزالة والشحن خارج السكوتر",noDeposit:"الكراء بدون ضمان",bookModel:"احجز هذا الموديل",
simplePrices:"أسعار واضحة",priceTitle:"اختر مدة الكراء",priceLead:"عروض تناسب احتياجاتك.",oneDay:"يوم واحد",twoDays:"يومان",threeDays:"3 أيام",oneWeek:"أسبوع",twoWeeks:"أسبوعان",oneMonth:"شهر",choose:"اختيار",
quickBooking:"حجز سريع",bookingTitle:"مستعد للانطلاق؟",bookingLead:"عمّر معلوماتك وسيتم إعداد طلبك عبر واتساب.",name:"الاسم الكامل",phone:"رقم الهاتف",duration:"مدة الكراء",selectDuration:"اختر المدة",startDate:"التاريخ المطلوب",notes:"رسالة (اختياري)",sendWhatsApp:"إرسال الطلب عبر واتساب",formNote:"لا يتم تأكيد الحجز إلا بعد موافقة GIANOVA RIDE.",
galleryEyebrow:"بالصور",galleryTitle:"GIANOVA RIDE في الحركة",galleryLead:"اكتشف سكوترات MOBELEC S6 بثلاثة ألوان.",footerLine:"كراء السكوترات الكهربائية بالدار البيضاء.",rights:"جميع الحقوق محفوظة."
}};
let lang="fr";
const langBtn=document.getElementById("langBtn");
function setLanguage(next){lang=next;document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.textContent=translations[lang][key]});langBtn.textContent=lang==="fr"?"العربية":"Français";document.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(el=>{if(lang==="ar"){if(el.name==="name")el.placeholder="الاسم الكامل";if(el.name==="phone")el.placeholder="+212 ...";if(el.name==="notes")el.placeholder="اكتب رسالتك..."}else{if(el.name==="name")el.placeholder="Votre nom";if(el.name==="phone")el.placeholder="+212 ...";if(el.name==="notes")el.placeholder="Votre demande..."}})}
langBtn.addEventListener("click",()=>setLanguage(lang==="fr"?"ar":"fr"));
document.querySelectorAll("[data-duration]").forEach(a=>a.addEventListener("click",()=>{document.querySelector('[name="duration"]').value=a.dataset.duration}));
document.getElementById("bookingForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);const msg=`Bonjour GIANOVA RIDE, je souhaite réserver un scooter.%0ANom: ${encodeURIComponent(f.get("name"))}%0ATéléphone: ${encodeURIComponent(f.get("phone"))}%0ADurée: ${encodeURIComponent(f.get("duration"))}%0ADate: ${encodeURIComponent(f.get("date")||"Non précisée")}%0AMessage: ${encodeURIComponent(f.get("notes")||"Aucun")}`;window.open(`https://wa.me/212721788599?text=${msg}`,"_blank","noopener")});
document.getElementById("year").textContent=new Date().getFullYear();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./service-worker.js").catch(()=>{});
