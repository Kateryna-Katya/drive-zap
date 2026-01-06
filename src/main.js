document.addEventListener('DOMContentLoaded', () => {
  // 1. Icon Initialization
  lucide.createIcons();

  // 2. MOBILE MENU
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-nav__link');

  const toggleMenu = () => {
      burgerBtn.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.classList.toggle('no-scroll');
  };

  burgerBtn.addEventListener('click', toggleMenu);

  mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
          if (mobileMenu.classList.contains('active')) toggleMenu();
      });
  });

  // 3. GSAP ANIMATIONS
  gsap.registerPlugin(ScrollTrigger);

  // Hero Animation
  gsap.from(".hero__title", {
      opacity: 0,
      y: 50,
      duration: 1.5,
      ease: "power4.out"
  });

  // Section Appearance Animation on Scroll
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
      gsap.from(section, {
          scrollTrigger: {
              trigger: section,
              start: "top 80%",
          },
          opacity: 0,
          y: 30,
          duration: 1,
          ease: "power2.out"
      });
  });

  // 4. CAPTCHA LOGIC
  const captchaLabel = document.getElementById('captchaLabel');
  if (captchaLabel) {
      const n1 = Math.floor(Math.random() * 10);
      const n2 = Math.floor(Math.random() * 5);
      const result = n1 + n2;
      captchaLabel.innerText = `${n1} + ${n2} = ?`;

      // 5. FORM VALIDATION
      const contactForm = document.getElementById('mainForm');
      contactForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const captchaInput = document.getElementById('captchaInput').value;
          const status = document.getElementById('formStatus');

          if (parseInt(captchaInput) !== result) {
              alert("Error: Incorrect captcha answer.");
              return;
          }

          status.innerText = "Sending message...";
          status.className = "form-status active";

          // AJAX Imitation
          setTimeout(() => {
              status.innerText = "Your request has been successfully sent! The platform is already available in Europe.";
              status.classList.add('success');
              contactForm.reset();
          }, 2000);
      });
  }

  // 6. COOKIE POPUP
  const cookiePopup = document.getElementById('cookiePopup');
  const acceptCookies = document.getElementById('acceptCookies');

  // Updated localStorage key to match the new brand
  if (!localStorage.getItem('drivezap_cookies')) {
      setTimeout(() => {
          cookiePopup.style.display = 'block';
          gsap.from(cookiePopup, { y: 100, opacity: 0 });
      }, 3000);
  }

  acceptCookies.addEventListener('click', () => {
      localStorage.setItem('drivezap_cookies', 'true');
      cookiePopup.style.display = 'none';
  });
});