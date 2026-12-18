(() => {
  const section = document.querySelector('#prijzen');
  const cards = [...document.querySelectorAll('.price-card')];
  const cta = document.querySelector('.pricing-cta');
  const browser = document.querySelector('.desktop-browser');
  const closeBrowser = browser?.querySelector('.browser-dot-close');
  const aboutHotspot = document.querySelector('.desktop-icon-about');
  const aboutWindow = document.querySelector('.about-window');
  const closeAbout = aboutWindow?.querySelector('.about-window-close');
  const faqHotspot = document.querySelector('.desktop-icon-faq');
  const faqWindow = document.querySelector('.faq-window');
  const closeFaq = faqWindow?.querySelector('.faq-window-close');
  const portfolioHotspot = document.querySelector('.desktop-icon-portfolio');
  const portfolioWindow = document.querySelector('.portfolio-window');
  const closePortfolio = portfolioWindow?.querySelector('.portfolio-window-close');
  const rebrandButton = portfolioWindow?.querySelector('.portfolio-case-button');
  const caseWindow = document.querySelector('.case-window');
  const closeCase = caseWindow?.querySelector('.case-window-close');
  const logoButton = portfolioWindow?.querySelector('.portfolio-logo-button');
  const logoWindow = document.querySelector('.logo-window');
  const closeLogo = logoWindow?.querySelector('.logo-window-close');
  const portfolioArchiveTrigger = document.querySelector('.legal-portfolio-link');
  const portfolioArchive = document.querySelector('.portfolio-archive-window');
  const closePortfolioArchive = portfolioArchive?.querySelector('.portfolio-archive-close');
  const mobileWindowTriggers = [...document.querySelectorAll('[data-open-window]')];
  const mobileFakeSite = document.querySelector('.mobile-fake-site');
  const mobileBackTop = document.querySelector('.mobile-back-top');
  const portfolioNavLink = document.querySelector('.nav a[href="#portfolio"]');
  const aboutNavLink = document.querySelector('.nav a[href="#over-mij"]');
  const portfolioCarousel = portfolioWindow?.querySelector('.portfolio-carousel');
  const portfolioSlides = portfolioCarousel ? [...portfolioCarousel.querySelectorAll('.portfolio-slide')] : [];
  const portfolioPrev = portfolioCarousel?.querySelector('.portfolio-carousel-prev');
  const portfolioNext = portfolioCarousel?.querySelector('.portfolio-carousel-next');
  if (!section) return;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const rotations = [-9, 7, -5];
  const starts = [0, .18, .36];
  let syncLineFromPointer = () => {};
  const update = () => {
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(section.offsetHeight - window.innerHeight, 1);
    const rawProgress = (window.scrollY - sectionTop + window.innerHeight * .5) / travel;
    const progress = clamp(rawProgress, 0, 1);
    // The desktop scene should be fully present as soon as the next section
    // starts, rather than fading in over another scroll sequence.
    const sceneProgress = window.scrollY > sectionTop ? 1 : 0;
    // Keep the desktop scene in place for the whole section once it has arrived.
    section.style.setProperty('--screen-exit', 0);
    if (progress <= .01) browser?.classList.remove('is-closed');
    section.classList.toggle('scene-mode', sceneProgress > .05);
    section.style.setProperty('--scene-opacity', sceneProgress);
    section.style.setProperty('--scene-preview-opacity', clamp((sceneProgress - .12) / .88, 0, 1));
    const browserProgress = clamp(sceneProgress / .9, 0, 1);
    section.style.setProperty('--browser-left', `${50 - browserProgress * 19}%`);
    section.style.setProperty('--browser-top', `${50 + browserProgress * 19}%`);
    section.style.setProperty('--browser-scale', `${1.08 - browserProgress * .08}`);
    section.style.setProperty('--browser-opacity', clamp(sceneProgress / .16, 0, 1));
    section.style.setProperty('--deck-opacity', 1 - clamp(sceneProgress * 1.35, 0, 1));
    section.style.setProperty('--scene-scale', 1 - sceneProgress * .52);
    section.style.setProperty('--scene-x', `${-6 * sceneProgress}vw`);
    section.style.setProperty('--scene-y', `${49 * sceneProgress}vh`);
    cta?.classList.toggle('is-released', progress >= .98);
    syncLineFromPointer();
    cards.forEach((card, index) => {
      const local = clamp((progress - starts[index]) / .3, 0, 1);
      card.style.setProperty('--card-opacity', local);
      card.style.setProperty('--card-y', `${(1 - local) * 72}vh`);
      card.style.setProperty('--card-rotate', `${rotations[index] * (1 - local)}deg`);
    });
  };
  window.addEventListener('scroll', update, {passive:true});
  window.addEventListener('resize', update);
  update();

  closeBrowser?.addEventListener('click', () => {
    browser.classList.add('is-closed');
  });

  const openAboutWindow = () => {
    aboutWindow?.classList.add('is-open');
    aboutWindow?.setAttribute('aria-hidden', 'false');
  };
  aboutHotspot?.addEventListener('click', openAboutWindow);
  aboutNavLink?.addEventListener('click', (event) => {
    if (!window.matchMedia('(min-width: 801px)').matches) return;
    event.preventDefault();
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const targetY = Math.max(sectionTop + 140, window.scrollY);
    window.scrollTo({top: targetY, behavior: 'smooth'});
    window.setTimeout(openAboutWindow, 850);
  });
  closeAbout?.addEventListener('click', () => {
    aboutWindow?.classList.remove('is-open');
    aboutWindow?.setAttribute('aria-hidden', 'true');
  });
  faqHotspot?.addEventListener('click', () => {
    faqWindow?.classList.add('is-open');
    faqWindow?.setAttribute('aria-hidden', 'false');
  });
  closeFaq?.addEventListener('click', () => {
    faqWindow?.classList.remove('is-open');
    faqWindow?.setAttribute('aria-hidden', 'true');
  });
  const openPortfolioWindow = () => {
    portfolioWindow?.classList.add('is-open');
    portfolioWindow?.setAttribute('aria-hidden', 'false');
  };
  portfolioHotspot?.addEventListener('click', openPortfolioWindow);
  portfolioNavLink?.addEventListener('click', (event) => {
    if (!window.matchMedia('(min-width: 801px)').matches) return;
    event.preventDefault();
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const targetY = Math.max(sectionTop + 140, window.scrollY);
    window.scrollTo({top: targetY, behavior: 'smooth'});
    window.setTimeout(openPortfolioWindow, 850);
  });
  closePortfolio?.addEventListener('click', () => {
    portfolioWindow?.classList.remove('is-open');
    portfolioWindow?.setAttribute('aria-hidden', 'true');
  });
  rebrandButton?.addEventListener('click', () => {
    caseWindow?.classList.add('is-open');
    caseWindow?.setAttribute('aria-hidden', 'false');
  });
  closeCase?.addEventListener('click', () => {
    caseWindow?.classList.remove('is-open');
    caseWindow?.setAttribute('aria-hidden', 'true');
  });
  logoButton?.addEventListener('click', () => {
    const targetContent = logoWindow?.querySelector('.about-window-content');
    if (targetContent) targetContent.scrollTop = 0;
    logoWindow?.classList.add('is-open');
    logoWindow?.setAttribute('aria-hidden', 'false');
  });
  closeLogo?.addEventListener('click', () => {
    logoWindow?.classList.remove('is-open');
    logoWindow?.setAttribute('aria-hidden', 'true');
  });
  const openPortfolioArchive = () => {
    const archiveContent = portfolioArchive?.querySelector('.portfolio-archive-content');
    if (archiveContent) archiveContent.scrollTop = 0;
    portfolioArchive?.classList.add('is-open');
    portfolioArchive?.setAttribute('aria-hidden', 'false');
    document.body.classList.add('portfolio-archive-open');
  };
  const closePortfolioArchiveWindow = () => {
    portfolioArchive?.classList.remove('is-open');
    portfolioArchive?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('portfolio-archive-open');
  };
  portfolioArchiveTrigger?.addEventListener('click', openPortfolioArchive);
  closePortfolioArchive?.addEventListener('click', closePortfolioArchiveWindow);
  const mobileWindows = { about: aboutWindow, faq: faqWindow, portfolio: portfolioWindow };
  mobileWindowTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const target = mobileWindows[trigger.dataset.openWindow];
      const targetContent = target?.querySelector('.about-window-content');
      if (targetContent) targetContent.scrollTop = 0;
      if (target) target.scrollTop = 0;
      target?.classList.add('is-open');
      target?.setAttribute('aria-hidden', 'false');
    });
  });
  mobileBackTop?.addEventListener('click', () => {
    mobileFakeSite?.scrollTo({top: 0, behavior: 'smooth'});
  });
  if (portfolioCarousel && portfolioSlides.length) {
    let activeProject = 1;
    const renderPortfolio = () => {
      portfolioSlides.forEach((slide, index) => {
        const offset = (index - activeProject + portfolioSlides.length) % portfolioSlides.length;
        slide.classList.toggle('is-active', offset === 0);
        slide.classList.toggle('is-prev', offset === portfolioSlides.length - 1);
        slide.classList.toggle('is-next', offset === 1);
        slide.classList.toggle('is-hidden', offset > 1 && offset < portfolioSlides.length - 1);
      });
      portfolioCarousel.dataset.activeProject = String(activeProject);
    };
    portfolioPrev?.addEventListener('click', () => {
      activeProject = (activeProject + portfolioSlides.length - 1) % portfolioSlides.length;
      renderPortfolio();
    });
    portfolioNext?.addEventListener('click', () => {
      activeProject = (activeProject + 1) % portfolioSlides.length;
      renderPortfolio();
    });
    renderPortfolio();
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && aboutWindow?.classList.contains('is-open')) {
      closeAbout?.click();
    }
    if (event.key === 'Escape' && faqWindow?.classList.contains('is-open')) {
      closeFaq?.click();
    }
    if (event.key === 'Escape' && portfolioWindow?.classList.contains('is-open')) {
      closePortfolio?.click();
    }
    if (event.key === 'Escape' && caseWindow?.classList.contains('is-open')) {
      closeCase?.click();
    }
    if (event.key === 'Escape' && logoWindow?.classList.contains('is-open')) {
      closeLogo?.click();
    }
    if (event.key === 'Escape' && portfolioArchive?.classList.contains('is-open')) {
      closePortfolioArchiveWindow();
    }
  });

  const line = document.querySelector('.pricing-cta-line');
  const circle = line?.querySelector('.pricing-cta-circle');
  let hideTimer;
  if (line && circle) {
    let pointerPosition = null;
    syncLineFromPointer = () => {
      if (!pointerPosition) return;
      const bounds = line.getBoundingClientRect();
      const isOver = pointerPosition.clientX >= bounds.left
        && pointerPosition.clientX <= bounds.right
        && pointerPosition.clientY >= bounds.top
        && pointerPosition.clientY <= bounds.bottom;
      if (!isOver) {
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => line.classList.remove('is-active'), 450);
        return;
      }
      clearTimeout(hideTimer);
      line.classList.add('is-active');
      const x = Math.min(bounds.width, Math.max(0, pointerPosition.clientX - bounds.left));
      line.style.setProperty('--line-x', `${(x / bounds.width) * 100}%`);
    };
    window.addEventListener('pointermove', (event) => {
      pointerPosition = {clientX: event.clientX, clientY: event.clientY};
      syncLineFromPointer();
    }, {passive:true});
    line.addEventListener('pointerenter', () => {
      clearTimeout(hideTimer);
      line.classList.add('is-active');
    });
    line.addEventListener('pointermove', (event) => {
      const bounds = line.getBoundingClientRect();
      const x = Math.min(bounds.width, Math.max(0, event.clientX - bounds.left));
      line.style.setProperty('--line-x', `${(x / bounds.width) * 100}%`);
    });
    line.addEventListener('pointerleave', () => {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => line.classList.remove('is-active'), 450);
    });
  }
})();
