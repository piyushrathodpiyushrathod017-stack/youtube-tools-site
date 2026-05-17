// Animations - Counter, Scroll Reveal, Floating Gradients, Interactive Effects

(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {
    initCounters();
    initScrollReveal();
    initFloatingGradients();
    initCardAnimations();
    initAccordion();
    initTabs();
    initToolAnimations();
  });

  // Animated Counters
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.dataset.count) || 0;
          const duration = parseInt(counter.dataset.duration) || 2000;
          const prefix = counter.dataset.prefix || '';
          const suffix = counter.dataset.suffix || '';
          
          animateCounter(counter, target, duration, prefix, suffix);
          observer.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
  }

  function animateCounter(element, target, duration, prefix, suffix) {
    let start = 0;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easeOut * target);

      element.textContent = prefix + current.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // Scroll Reveal
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal, .reveal-up, .reveal-down, .reveal-left, .reveal-right');
    if (!elements.length) return;

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    elements.forEach(el => {
      el.style.opacity = '0';
      el.style.transition = 'all 0.6s ease';
      
      if (el.classList.contains('reveal-up')) {
        el.style.transform = 'translateY(30px)';
      } else if (el.classList.contains('reveal-down')) {
        el.style.transform = 'translateY(-30px)';
      } else if (el.classList.contains('reveal-left')) {
        el.style.transform = 'translateX(30px)';
      } else if (el.classList.contains('reveal-right')) {
        el.style.transform = 'translateX(-30px)';
      }
      
      observer.observe(el);
    });

    // Add revealed class styles
    const style = document.createElement('style');
    style.textContent = `
      .revealed {
        opacity: 1 !important;
        transform: translate(0) !important;
      }
    `;
    document.head.appendChild(style);
  }

  // Floating Gradients
  function initFloatingGradients() {
    const container = document.querySelector('.hero-gradient, .floating-gradients');
    if (!container) return;

    for (let i = 0; i < 3; i++) {
      const orb = document.createElement('div');
      orb.className = `gradient-orb orb-${i + 1}`;
      orb.style.cssText = `
        position: absolute;
        border-radius: 50%;
        filter: blur(80px);
        opacity: 0.4;
        animation: floatOrb ${8 + i * 2}s ease-in-out infinite;
        animation-delay: ${i * 2}s;
        pointer-events: none;
      `;
      
      const colors = ['#16a34a', '#2563eb', '#f59e0b'];
      orb.style.background = colors[i];
      orb.style.width = `${200 + i * 100}px`;
      orb.style.height = orb.style.width;
      
      container.appendChild(orb);
    }

    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
      @keyframes floatOrb {
        0%, 100% { transform: translate(0, 0) scale(1); }
        25% { transform: translate(20px, -20px) scale(1.1); }
        50% { transform: translate(-10px, 20px) scale(0.9); }
        75% { transform: translate(20px, 10px) scale(1.05); }
      }
    `;
    document.head.appendChild(style);
  }

  // Card Hover Animations - handled by CSS :hover
  function initCardAnimations() {
    // CSS handles card hover transforms
  }

  // Accordion
  function initAccordion() {
    const accordions = document.querySelectorAll('.accordion-header');
    
    accordions.forEach(header => {
      header.addEventListener('click', function() {
        const item = this.parentElement;
        const content = item.querySelector('.accordion-content');
        const isActive = item.classList.contains('active');
        
        // Close all
        document.querySelectorAll('.accordion-item').forEach(acc => {
          acc.classList.remove('active');
          acc.querySelector('.accordion-content')?.classList.remove('active');
        });

        // Toggle current
        if (!isActive) {
          item.classList.add('active');
          content?.classList.add('active');
        }
      });
    });
  }

  // Tabs
  function initTabs() {
    const tabButtons = document.querySelectorAll('[data-tab]');
    
    tabButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        const tabId = this.dataset.tab;
        
        // Update buttons
        document.querySelectorAll('[data-tab]').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        // Update content
        document.querySelectorAll('.tab-content').forEach(content => {
          content.classList.add('hidden');
        });
        
        const target = document.getElementById(tabId);
        if (target) {
          target.classList.remove('hidden');
          target.classList.add('animate-fade-in');
        }
      });
    });
  }

  // Tool-specific animations
  function initToolAnimations() {
    // Button click ripple effect
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        createRipple(e, this);
      });
    });

    // Input focus effects
    document.querySelectorAll('.input').forEach(input => {
      input.addEventListener('focus', function() {
        this.parentElement?.classList.add('ring-2', 'ring-primary');
      });
      
      input.addEventListener('blur', function() {
        this.parentElement?.classList.remove('ring-2', 'ring-primary');
      });
    });

    // Result items fade in
    document.querySelectorAll('.result-item').forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(10px)';
      item.style.transition = 'all 0.3s ease';
    });

    // Observe result items
    const resultObserver = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.result-item').forEach(item => {
      resultObserver.observe(item);
    });
  }

  // Ripple effect
  function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s ease-out;
      pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);

    // Add ripple animation
    if (!document.querySelector('#ripple-style')) {
      const style = document.createElement('style');
      style.id = 'ripple-style';
      style.textContent = `
        @keyframes ripple {
          to { transform: scale(4); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // Stagger animations for grid items
  function staggerAnimation(selector, delay = 100) {
    const items = document.querySelectorAll(selector);
    
    items.forEach((item, index) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      
      setTimeout(() => {
        item.style.transition = 'all 0.5s ease';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }, index * delay);
    });
  }

  // Initialize staggered animations on load (skips reveal-up elements)
  setTimeout(() => {
    if (document.querySelector('.grid-4')) {
      const items = document.querySelectorAll('.grid-4 > *:not(.reveal-up)');
      if (items.length) staggerAnimationForNodes(items, 80);
    }
    if (document.querySelector('.grid-3')) {
      const items = document.querySelectorAll('.grid-3 > *:not(.reveal-up)');
      if (items.length) staggerAnimationForNodes(items, 100);
    }
  }, 300);

  function staggerAnimationForNodes(items, delay = 100) {
    items.forEach((item, index) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      setTimeout(() => {
        item.style.transition = 'all 0.5s ease';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }, index * delay);
    });
  }

})();