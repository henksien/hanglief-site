(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={brand:`Hanglief`,legalName:`Studio Binki`,kvk:`95326618`,btw:`NL005147077B88`,address:`Magalhaensplein 22-3, 1075 VG Amsterdam`,email:`info@hanglief.nl`,contact:`Jan Binkhorst`,phone:``,shipping:`Standaardverzending is gratis (binnen 5 werkdagen verzonden). Spoed kost € 5 extra (besteld vóór 17:00, de volgende werkdag verzonden). Altijd met track-and-trace via PostNL.`,returnAddress:`Westhavenweg 109a, Amsterdam`},t=[{href:`./`,label:`Ontwerp`},{href:`./verzending.html`,label:`Verzending en retour`},{href:`./contact.html`,label:`Contact`}],n=[{href:`./voorwaarden.html`,label:`Algemene voorwaarden`},{href:`./privacy.html`,label:`Privacy`},{href:`./verzending.html`,label:`Verzending en retour`},{href:`./contact.html`,label:`Contact`}],r=e=>`<span class="blank">${e}</span>`;function i(t=document){t.querySelectorAll(`[data-co]`).forEach(t=>{let n=t.dataset.co,i=e[n];i?n===`email`?t.innerHTML=`<a href="mailto:${i}">${i}</a>`:t.textContent=i:t.innerHTML=r(t.dataset.label||n)})}function a(){let e=new Date().getFullYear();return`<footer class="foot">
    <div class="foot-in">
      <div>
        <a class="logo" href="./" aria-label="Hanglief">HANGL<span class="i">I</span>EF</a>
        <p>Naamhangers in acryl, met de hand afgewerkt in Amsterdam.</p>
      </div>
      <nav aria-label="Informatie">${n.map(e=>`<a href="${e.href}">${e.label}</a>`).join(``)}</nav>
      <div class="co">
        <span data-co="legalName" data-label="bedrijfsnaam"></span>
        <span>KvK <span data-co="kvk" data-label="KvK-nummer"></span></span>
        <span>Btw <span data-co="btw" data-label="btw-nummer"></span></span>
        <span data-co="email" data-label="e-mailadres"></span>
      </div>
    </div>
    <p class="copy">© ${e} Hanglief · Betalen met iDEAL | Wero en creditcard via Mollie</p>
  </footer>`}export{i as n,a as r,t};