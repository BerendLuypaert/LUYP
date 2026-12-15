const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open)})}if(nav){nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}))}

const mobileLogoVideo=document.querySelector('.logo-loader-video');
if(mobileLogoVideo&&window.matchMedia('(max-width:800px)').matches){
  const startMobileLogo=()=>{mobileLogoVideo.muted=true;mobileLogoVideo.setAttribute('muted','');mobileLogoVideo.setAttribute('playsinline','');const playAttempt=mobileLogoVideo.play();if(playAttempt?.catch)playAttempt.catch(()=>{});};
  startMobileLogo();
  document.addEventListener('touchstart',startMobileLogo,{once:true,passive:true});
}

const contactForm=document.querySelector('#contact-form');
if(contactForm){
  contactForm.addEventListener('submit',(event)=>{
    event.preventDefault();
    const formData=new FormData(contactForm);
    const services=[...contactForm.querySelectorAll('input[name="services"]:checked')].map((input)=>input.value).join(', ')||'Niet ingevuld';
    const subject=`Nieuw project via LUYP — ${formData.get('name')||'nieuwe aanvraag'}`;
    const body=[
      `Naam: ${formData.get('name')||''}`,
      `Bedrijfsnaam: ${formData.get('company')||'Niet ingevuld'}`,
      `E-mailadres: ${formData.get('email')||''}`,
      `Telefoonnummer: ${formData.get('phone')||'Niet ingevuld'}`,
      `Gezocht naar: ${services}`,
      `Geschat budget: ${formData.get('budget')||'Niet ingevuld'}`,
      `Gewenste deadline: ${formData.get('deadline')||'Niet ingevuld'}`,
      '',
      'Projectomschrijving:',
      `${formData.get('message')||''}`
    ].join('\n');
    const status=contactForm.querySelector('.contact-form-status');
    if(status) status.textContent='Je mailapp wordt geopend met je aanvraag ingevuld.';
    window.location.href=`mailto:luypdesign@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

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
