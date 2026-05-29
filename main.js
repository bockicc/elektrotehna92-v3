/* ============================================================
   ER ELEKTROTEHNA 92 — VANILLA JS
   Hamburger meni, FAQ harmonika, validacija forme, navbar scroll
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ─── NAVBAR SCROLL EFEKAT ─────────────────────────────── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  /* ─── AKTIVAN LINK U NAVBARU ───────────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
  navLinks.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ─── HAMBURGER MENI ───────────────────────────────────── */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    // Set aria-controls for accessibility
    hamburger.setAttribute('aria-controls', 'mobile-menu');
    
    hamburger.addEventListener('click', function () {
      const isOpen = hamburger.classList.toggle('open');
      const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
      
      // Update aria-expanded for accessibility
      hamburger.setAttribute('aria-expanded', !isExpanded);
      
      if (isOpen) {
        mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
      } else {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    // Zatvaranje klikom na link unutar mobilnog menija
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Zatvaranje klikom izvan menija
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ─── FAQ HARMONIKA (ACCORDION) ────────────────────────── */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    
    if (!question || !answer) return;

    // Set aria-controls and aria-expanded for accessibility
    const answerId = 'faq-answer-' + Math.random().toString(36).substr(2, 9);
    answer.setAttribute('id', answerId);
    question.setAttribute('aria-controls', answerId);
    question.setAttribute('aria-expanded', 'false');

    question.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');

      // Zatvori sve ostale otvorene stavke
      faqItems.forEach(function (other) {
        if (other !== item) {
          other.classList.remove('open');
          const otherAnswer = other.querySelector('.faq-answer');
          const otherQuestion = other.querySelector('.faq-question');
          if (otherAnswer) otherAnswer.style.maxHeight = null;
          if (otherQuestion) otherQuestion.setAttribute('aria-expanded', 'false');
        }
      });

      // Otvori/zatvori kliknutu stavku
      if (isOpen) {
        item.classList.remove('open');
        answer.style.maxHeight = null;
        question.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('open');
        // Dynamically calculate max-height based on content
        const answerHeight = answer.scrollHeight;
        answer.style.maxHeight = (answerHeight + 44) + 'px';
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ─── VALIDACIJA KONTAKT FORME ─────────────────────────── */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let isValid = true;

      // Polja za validaciju
      const fields = [
        { id: 'ime',     msg: 'Unesite vaše ime i prezime.' },
        { id: 'telefon', msg: 'Unesite broj telefona.' },
        { id: 'poruka',  msg: 'Unesite tekst poruke.' },
      ];

      // Opciono email polje — validira se samo ako je popunjeno
      const emailField = contactForm.querySelector('#email');

      // Resetuj prethodne greške
      contactForm.querySelectorAll('.error').forEach(function (el) {
        el.classList.remove('error');
      });
      contactForm.querySelectorAll('.error-msg').forEach(function (el) {
        el.classList.remove('show');
        el.textContent = '';
      });

      // Validiraj obavezna polja
      fields.forEach(function (f) {
        const input = contactForm.querySelector('#' + f.id);
        if (!input) return;
        const val = input.value.trim();
        if (!val) {
          isValid = false;
          input.classList.add('error');
          const msg = input.parentNode.querySelector('.error-msg');
          if (msg) { msg.textContent = f.msg; msg.classList.add('show'); }
        }
      });

      // Validiraj email ako je unet
      if (emailField && emailField.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value.trim())) {
          isValid = false;
          emailField.classList.add('error');
          const msg = emailField.parentNode.querySelector('.error-msg');
          if (msg) { msg.textContent = 'Unesite ispravnu email adresu.'; msg.classList.add('show'); }
        }
      }

      // Ako je validacija prošla
      if (isValid) {
        const submitBtn = contactForm.querySelector('.form-submit');
        const successMsg = document.getElementById('formSuccess');

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Šalje se...';
        }

        // Simulacija slanja (ovde bi se dodao fetch/XHR poziv)
        setTimeout(function () {
          contactForm.reset();
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Pošalji upit →';
          }
          if (successMsg) {
            successMsg.classList.add('show');
            setTimeout(function () { successMsg.classList.remove('show'); }, 6000);
          }
        }, 1200);
      }
    });

    // Ukloni error klasu pri unosu
    contactForm.querySelectorAll('input, textarea, select').forEach(function (input) {
      input.addEventListener('input', function () {
        this.classList.remove('error');
        const msg = this.parentNode.querySelector('.error-msg');
        if (msg) { msg.classList.remove('show'); }
      });
    });
  }

  /* ─── GLATKO SKROLOVANJE NA SIDRA ──────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement)
          .getPropertyValue('--nav-h')) || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - navH - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

});