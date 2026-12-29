const GICODE_CONFIG = {
  registrationUrl: "https://gi-code-formation-formulaire-d.onrender.com/",
  coursesUrl: "https://les-cours-de-gi-code.onrender.com/cours.html",
  contactEmail: "gmansour1977@gmail.com",
  aboutVideoUrl: "https://www.youtube.com/embed/ID_DE_TA_VIDEO?rel=0",
  googleAppsScriptUrl: "",
  espaceInscritsUrl: "https://script.google.com/macros/s/AKfycbyooL8_KwRYLuIKqj_84a6BaoYvR6w_rHYLZkt8zPN_01X0WeM94Iu6b3F9NxRxK6kj/exec"
};

// Sur le site vitrine, les pages réservées renvoient vers l'Espace inscrits
const SITE_PUBLIC = location.hostname === "gi-code-formation.onrender.com";
if(SITE_PUBLIC && /^\/(cours|eleve|quiz|certificat)(\.html)?$/.test(location.pathname)){
  location.replace(GICODE_CONFIG.espaceInscritsUrl);
}

function logoMarkup(base=""){
  const src = `${base}assets/logo-gicode-officiel.jpg`;
  return `<a class="brand" href="${base}index.html">
    <img src="${src}" alt="Gi.Code Formation" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
    <span class="brand-fallback" style="display:none">Gi.</span>
    <span>Gi.Code<small>FORMATION</small></span>
  </a>`;
}
function renderLayout(){
  const isAdmin = location.pathname.includes("/admin/");
  const base = isAdmin ? "../" : "";
  const header = document.getElementById("app-header");
  const footer = document.getElementById("app-footer");

  const coursLien = SITE_PUBLIC
    ? `<a href="${GICODE_CONFIG.espaceInscritsUrl}" target="_blank" rel="noopener">🔒 Cours en ligne</a>`
    : `<a href="${GICODE_CONFIG.coursesUrl}">Cours en ligne</a>`;
  const membreMenu = SITE_PUBLIC ? "" : `<a href="${base}cours.html">Espace cours</a><a href="${base}eleve.html">Espace élève</a>`;
  const membrePied = SITE_PUBLIC ? "" : `<a href="${base}cours.html">Espace cours</a><a href="${base}quiz.html">Quiz</a><a href="${base}certificat.html">Certificat</a>`;
  const solutions = SITE_PUBLIC ? "" : `<a href="${base}eleve.html">Espace élève</a><a href="${base}admin/index.html">Administration</a>`;

  if(header){
    header.innerHTML = `<header class="site-header"><nav class="nav">${logoMarkup(base)}
      <div class="nav-links">
        <a href="${base}index.html">Accueil</a>
        <a href="${base}index.html#apropos">À propos</a>
        <a href="${base}formations.html">Services / Formations</a>
        ${coursLien}
        ${membreMenu}
        <a href="${base}index.html#contact">Contact</a>
        <a href="${GICODE_CONFIG.registrationUrl}" target="_blank" rel="noopener" class="btn btn-primary">S'inscrire</a>
      </div>
      <button class="mobile-toggle" onclick="toggleMobileMenu()">☰</button>
    </nav></header>`;
  }
  if(footer){
    footer.innerHTML = `<footer class="site-footer" id="contact"><div class="footer-grid">
      <div><div class="footer-title">Gi.Code Formation</div><p>Compétences Digitales • Innovation • Impact</p><p>Apprendre aujourd’hui, réussir demain.</p></div>
      <div><div class="footer-title">Navigation</div><div class="footer-links"><a href="${base}formations.html">Formations</a>${coursLien}${membrePied}</div></div>
      <div><div class="footer-title">Solutions</div><div class="footer-links">${solutions}<a href="${GICODE_CONFIG.registrationUrl}" target="_blank" rel="noopener">Inscription</a></div></div>
      <div><div class="footer-title">Contact</div><div class="footer-links"><span>Dakar • Sénégal</span><a href="tel:+221776813749">+221 77 681 37 49</a><a href="mailto:${GICODE_CONFIG.contactEmail}">${GICODE_CONFIG.contactEmail}</a></div></div>
    </div><div class="footer-bottom">© ${new Date().getFullYear()} Gi.Code Formation — Tous droits réservés.</div></footer>`;
  }
}
function toggleMobileMenu(){
  const nav=document.querySelector(".nav-links");
  if(nav){nav.style.display=nav.style.display==="flex"?"none":"flex";nav.style.flexDirection="column";nav.style.position="absolute";nav.style.top="72px";nav.style.right="16px";nav.style.background="#071a2b";nav.style.padding="18px";nav.style.borderRadius="14px";}
}
document.addEventListener("DOMContentLoaded", renderLayout);
