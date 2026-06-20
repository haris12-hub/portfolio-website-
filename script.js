/* =========================================================
   script.js
   Handles: sticky navbar state, smooth scrolling, active
   nav-link highlighting, scroll-reveal animation, animated
   skill progress bars, contact form validation, and
   back-to-top button. Written using jQuery.
========================================================= */

$(function () {

    /* ---------- 1. Navbar background state on scroll ---------- */
    $(window).on('scroll', function () {
      if ($(window).scrollTop() > 30) {
        $('#mainNav').addClass('scrolled');
      } else {
        $('#mainNav').removeClass('scrolled');
      }
  
      // Toggle back-to-top button visibility
      if ($(window).scrollTop() > 400) {
        $('#backToTop').css('display', 'flex');
      } else {
        $('#backToTop').css('display', 'none');
      }
    });
  
    /* ---------- 2. Smooth scrolling for in-page navigation ---------- */
    $('a[href^="#"]').on('click', function (e) {
      const target = $(this).attr('href');
      if (target.length > 1 && $(target).length) {
        e.preventDefault();
        $('html, body').animate({
          scrollTop: $(target).offset().top - 80
        }, 700);
  
        // Collapse the mobile menu after a link is tapped
        const navCollapse = $('#navMenu');
        if (navCollapse.hasClass('show')) {
          navCollapse.collapse('hide');
        }
      }
    });
  
    /* ---------- 3. Back-to-top button ---------- */
    $('#backToTop').on('click', function () {
      $('html, body').animate({ scrollTop: 0 }, 700);
    });
  
    /* ---------- 4. Active nav-link highlighting on scroll ---------- */
    const sections = $('section, header');
    $(window).on('scroll', function () {
      let current = '';
      sections.each(function () {
        const top = $(this).offset().top - 110;
        if ($(window).scrollTop() >= top) {
          current = $(this).attr('id');
        }
      });
      $('.nav-link').removeClass('active');
      $('.nav-link[href="#' + current + '"]').addClass('active');
    });
  
    /* ---------- 5. Scroll-reveal animation + progress bar fill ---------- */
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
  
          const bar = entry.target.querySelector('.progress-bar');
          if (bar && !bar.dataset.animated) {
            bar.style.width = bar.getAttribute('data-width') + '%';
            bar.dataset.animated = 'true';
          }
        }
      });
    }, { threshold: 0.2 });
  
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  
    /* ---------- 6. Contact form validation (client-side only) ---------- */
    $('#contactForm').on('submit', function (e) {
      e.preventDefault();
  
      const name = $('#name').val().trim();
      const email = $('#email').val().trim();
      const subject = $('#subject').val().trim();
      const message = $('#message').val().trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
      if (!name || !email || !subject || !message) {
        $('#formStatus').css('color', '#8B5CF6').text('Please fill in all fields.');
        return;
      }
      if (!emailPattern.test(email)) {
        $('#formStatus').css('color', '#8B5CF6').text('Please enter a valid email address.');
        return;
      }
  
      // Simulated success message — wire this up to a real backend/API to send for real
      $('#formStatus').css('color', '#22D3EE').text('Message sent! I will get back to you soon.');
      this.reset();
  
      setTimeout(() => $('#formStatus').text(''), 4000);
    });
  
  });