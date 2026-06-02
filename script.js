document.addEventListener('DOMContentLoaded', function() {
  const header = document.querySelector('header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  const toggleSwitch = document.querySelector('.toggle-switch');
  const pricingToggleSpans = document.querySelectorAll('.pricing-toggle span');

  window.addEventListener('scroll', function() {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  mobileMenuBtn.addEventListener('click', function() {
    mobileMenuBtn.classList.toggle('active');
    nav.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      mobileMenuBtn.classList.remove('active');
      nav.classList.remove('active');
    });
  });

  if (toggleSwitch) {
    let isAnnual = false;
    
    toggleSwitch.addEventListener('click', function() {
      isAnnual = !isAnnual;
      
      if (isAnnual) {
        pricingToggleSpans[0].classList.remove('active');
        pricingToggleSpans[1].classList.add('active');
      } else {
        pricingToggleSpans[0].classList.add('active');
        pricingToggleSpans[1].classList.remove('active');
      }
    });
  }
});