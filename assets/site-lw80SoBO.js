(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={brand:`Blijfhangen`,legalName:`Studio Binki`,kvk:`95326618`,btw:`NL005147077B88`,address:`Magalhaensplein 22-3, 1075 VG Amsterdam`,email:`info@blijfhangen.nl`,contact:`Jan Binkhorst`,phone:``,shipping:`Standaardverzending is gratis (binnen 5 werkdagen verzonden). Spoed kost € 5 extra (besteld vóór 17:00, de volgende werkdag verzonden). Altijd met track-and-trace via PostNL.`,returnAddress:`Westhavenweg 109a, Amsterdam`},t=[{href:`./`,label:`Ontwerp`},{href:`./naamketting.html`,label:`Naamketting`},{href:`./lettertypes.html`,label:`Lettertypes`},{href:`./veelgestelde-vragen.html`,label:`Vragen`},{href:`./contact.html`,label:`Contact`}],n=[{href:`./naamketting.html`,label:`Naamketting laten maken`},{href:`./lettertypes.html`,label:`Alle 27 lettertypes`},{href:`./valentijnscadeau.html`,label:`Valentijnscadeau met naam`},{href:`./moederdag-cadeau.html`,label:`Moederdagcadeau met naam`},{href:`./veelgestelde-vragen.html`,label:`Veelgestelde vragen`},{href:`./over-blijfhangen.html`,label:`Over Blijfhangen`}],r=[{href:`./voorwaarden.html`,label:`Algemene voorwaarden`},{href:`./privacy.html`,label:`Privacy`},{href:`./verzending.html`,label:`Verzending en retour`},{href:`./contact.html`,label:`Contact`}],i=e=>`<span class="blank">${e}</span>`;function a(t=document){t.querySelectorAll(`[data-co]`).forEach(t=>{let n=t.dataset.co,r=e[n];r?n===`email`?t.innerHTML=`<a href="mailto:${r}">${r}</a>`:t.textContent=r:t.innerHTML=i(t.dataset.label||n)})}function o(){let e=new Date().getFullYear();return`<footer class="foot">
    <div class="foot-in">
      <div>
        <a class="logo" href="./" aria-label="Blijfhangen"><img src="./logo-merk.png" alt="Blijfhangen" width="480" height="303"></a>
        <p>Naamhangers in acryl, met de hand afgewerkt in Amsterdam.</p>
      </div>
      <nav aria-label="Gidsen">${n.map(e=>`<a href="${e.href}">${e.label}</a>`).join(``)}</nav>
      <nav aria-label="Informatie">${r.map(e=>`<a href="${e.href}">${e.label}</a>`).join(``)}</nav>
      <div class="co">
        <span data-co="legalName" data-label="bedrijfsnaam"></span>
        <span>KvK <span data-co="kvk" data-label="KvK-nummer"></span></span>
        <span>Btw <span data-co="btw" data-label="btw-nummer"></span></span>
        <span data-co="email" data-label="e-mailadres"></span>
      </div>
    </div>
    <p class="copy">© ${e} Blijfhangen · Betalen met iDEAL | Wero en creditcard via Mollie</p>
  </footer>`}export{a as n,o as r,t};