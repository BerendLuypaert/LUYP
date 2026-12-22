const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open)})}if(nav){nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}))}

const mobileLogoVideo=document.querySelector('.logo-loader-video');
if(mobileLogoVideo){
  mobileLogoVideo.muted=true;
  mobileLogoVideo.setAttribute('muted','');
  mobileLogoVideo.setAttribute('playsinline','');
  mobileLogoVideo.setAttribute('webkit-playsinline','');
  const playLogo=()=>{const playAttempt=mobileLogoVideo.play();if(playAttempt?.catch)playAttempt.catch(()=>{});};
  playLogo();
  document.addEventListener('touchstart',playLogo,{once:true,passive:true});
}

const cookieConsent=(()=>{
  const banner=document.querySelector('#cookie-consent');
  if(!banner)return null;
  const storageKey='luyp_cookie_consent';
  const gaId='G-SRLM920NZW';
  const settingsPanel=banner.querySelector('[data-cookie-settings-panel]');
  const analyticsToggle=banner.querySelector('[data-cookie-analytics]');
  const readChoice=()=>{try{return localStorage.getItem(storageKey)}catch(error){return null}};
  const saveChoice=(choice)=>{try{localStorage.setItem(storageKey,choice)}catch(error){}};
  const hide=()=>{banner.hidden=true;settingsPanel.hidden=true};
  const loadAnalytics=()=>{
    if(window.__luypAnalyticsLoaded)return;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    window.gtag('js',new Date());
    window.gtag('config',gaId,{anonymize_ip:true,send_page_view:true});
    const script=document.createElement('script');
    script.async=true;
    script.src=`https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(script);
    window.__luypAnalyticsLoaded=true;
  };
  window.luypTrack=(eventName,parameters={})=>{if(typeof window.gtag==='function')window.gtag('event',eventName,parameters)};
  const applyChoice=(choice)=>{saveChoice(choice);if(choice==='accepted')loadAnalytics();hide()};
  const consentAction=(handler)=>(event)=>{event.preventDefault();event.stopPropagation();handler()};
  banner.querySelector('[data-cookie-accept]')?.addEventListener('click',consentAction(()=>applyChoice('accepted')));
  banner.querySelector('[data-cookie-reject]')?.addEventListener('click',consentAction(()=>applyChoice('rejected')));
  banner.querySelector('[data-cookie-settings]')?.addEventListener('click',consentAction(()=>{settingsPanel.hidden=!settingsPanel.hidden;analyticsToggle.checked=readChoice()==='accepted'}));
  banner.querySelector('[data-cookie-save]')?.addEventListener('click',consentAction(()=>applyChoice(analyticsToggle.checked?'accepted':'rejected')));
  const choice=readChoice();
  if(choice==='accepted')loadAnalytics();
  if(!choice)banner.hidden=false;
  return {loadAnalytics};
})();

const contactForm=document.querySelector('#contact-form');
if(contactForm){
  document.querySelectorAll('[data-select-service="LUYP Sprint"]').forEach((link)=>link.addEventListener('click',()=>{
    const sprintOption=contactForm.querySelector('input[value="LUYP Sprint"]');
    if(sprintOption) sprintOption.checked=true;
  }));
  contactForm.addEventListener('submit',async(event)=>{
    event.preventDefault();
    const status=contactForm.querySelector('.contact-form-status');
    const submitButton=contactForm.querySelector('button[type="submit"]');
    if(status) status.textContent='Je aanvraag wordt verstuurd…';
    if(submitButton){submitButton.disabled=true;submitButton.setAttribute('aria-busy','true');}
    try{
      const response=await fetch(contactForm.action,{method:'POST',body:new FormData(contactForm),headers:{Accept:'application/json'}});
      if(!response.ok) throw new Error('Formspree request failed');
      contactForm.reset();
      window.luypTrack?.('contact_form_success',{event_category:'lead',event_label:'contactformulier'});
      if(status) status.textContent='Bedankt — je aanvraag is goed aangekomen. Ik neem zo snel mogelijk contact met je op.';
    }catch(error){
      if(status) status.textContent='Er ging iets mis bij het versturen. Probeer opnieuw of mail rechtstreeks naar luypdesign@gmail.com.';
    }finally{
      if(submitButton){submitButton.disabled=false;submitButton.removeAttribute('aria-busy');}
    }
  });
}

document.addEventListener('click',(event)=>{
  const link=event.target.closest?.('a');
  if(!link)return;
  const href=link.getAttribute('href')||'';
  if(href.startsWith('mailto:'))window.luypTrack?.('email_click',{event_category:'contact',event_label:href.split('?')[0]});
  if(href.includes('#contact'))window.luypTrack?.('contact_click',{event_category:'lead',event_label:link.textContent.trim().slice(0,80)});
  if(href.includes('#portfolio')||href.includes('portfolio'))window.luypTrack?.('portfolio_click',{event_category:'portfolio',event_label:link.textContent.trim().slice(0,80)});
  if(link.matches('[data-select-service="LUYP Sprint"]'))window.luypTrack?.('sprint_interest',{event_category:'lead',event_label:'LUYP Sprint'});
});

document.querySelectorAll('.legal-detail-close').forEach((closeButton)=>{
  closeButton.addEventListener('click',()=>{
    closeButton.closest('.legal-detail')?.removeAttribute('open');
  });
});

const revealSection=document.querySelector('.intro');
const revealTitle=document.querySelector('.reveal-title');

if(revealSection&&revealTitle){
  const walker=document.createTreeWalker(revealTitle,NodeFilter.SHOW_TEXT);
  const textNodes=[];
  while(walker.nextNode())textNodes.push(walker.currentNode);
  const revealChars=[];
  textNodes.forEach(node=>{
    const fragment=document.createDocumentFragment();
    [...node.textContent].forEach(character=>{
      const span=document.createElement('span');
      span.className=character.trim()?'reveal-char':'reveal-space';
      span.textContent=character;
      fragment.appendChild(span);
      if(character.trim())revealChars.push(span);
    });
    node.parentNode.replaceChild(fragment,node);
  });

  const updateReveal=()=>{
    const distance=revealSection.offsetHeight-window.innerHeight;
    const progress=Math.max(0,Math.min(1,-revealSection.getBoundingClientRect().top/Math.max(1,distance)));
    const visibleCount=progress*revealChars.length;
    revealChars.forEach((character,index)=>{
      const amount=Math.max(0,Math.min(1,visibleCount-index));
      character.style.opacity=(.16+amount*.84).toFixed(3);
    });
  };

  window.addEventListener('scroll',updateReveal,{passive:true});
  window.addEventListener('resize',updateReveal);
  updateReveal();
}
