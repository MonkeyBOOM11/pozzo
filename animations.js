// Enhanced animations and interactions
document.addEventListener('DOMContentLoaded', function() {
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons({ attrs: { stroke: "currentColor", strokeWidth: 1.5 } });
  }

  // Mobile menu functionality
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      
      // Animate menu items
      const menuItems = mobileMenu.querySelectorAll('a');
      menuItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('animate-fade-in-up');
      });
    });
  }

  // Set current year
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        
        // Add staggered animation to child elements
        const children = entry.target.querySelectorAll('.stagger-child');
        children.forEach((child, index) => {
          setTimeout(() => {
            child.classList.add('animate-fade-in-up');
          }, index * 100);
        });
      }
    });
  }, observerOptions);

  // Observe elements for scroll animations
  const animateElements = document.querySelectorAll('.text-reveal, .card-hover, .hover-lift');
  animateElements.forEach(el => observer.observe(el));

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Parallax effect for hero section
  const heroSection = document.querySelector('section.relative');
  if (heroSection) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      const heroImage = heroSection.querySelector('img');
      if (heroImage) {
        heroImage.style.transform = `translateY(${rate}px)`;
      }
    });
  }

  // Enhanced hover effects for property cards
  const propertyCards = document.querySelectorAll('a[href="#"]');
  propertyCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px) scale(1.02)';
      this.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
      this.style.boxShadow = '';
    });
  });

  // Form enhancements
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
      // Add focus effects
      input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
      });
      
      input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
      });
      
      // Add floating label effect
      input.addEventListener('input', function() {
        if (this.value) {
          this.classList.add('has-value');
        } else {
          this.classList.remove('has-value');
        }
      });
    });
    
    // Form submission handling
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Add loading state to submit button
      const submitBtn = this.querySelector('button[type="submit"], button:not([type])');
      if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i data-lucide="loader-2" class="h-4 w-4 animate-spin"></i> Enviando...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
          submitBtn.innerHTML = '<i data-lucide="check" class="h-4 w-4"></i> Enviado';
          setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            if (typeof lucide !== 'undefined') {
              lucide.createIcons({ attrs: { stroke: "currentColor", strokeWidth: 1.5 } });
            }
          }, 2000);
        }, 1500);
      }
    });
  });

  // Stats counter animation
  const statsElements = document.querySelectorAll('.text-3xl');
  const animateStats = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        const text = element.textContent;
        const number = parseInt(text.replace(/[^\d]/g, ''));
        
        if (!isNaN(number) && number > 0) {
          let current = 0;
          const increment = number / 50;
          const timer = setInterval(() => {
            current += increment;
            if (current >= number) {
              element.textContent = text;
              clearInterval(timer);
            } else {
              const suffix = text.replace(/[\d,]/g, '');
              element.textContent = Math.floor(current).toLocaleString() + suffix;
            }
          }, 30);
        }
        
        statsObserver.unobserve(element);
      }
    });
  };
  
  const statsObserver = new IntersectionObserver(animateStats, { threshold: 0.5 });
  statsElements.forEach(el => {
    if (el.textContent.match(/\d/)) {
      statsObserver.observe(el);
    }
  });

  // Image lazy loading with fade-in effect
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('load', function() {
      this.style.opacity = '0';
      this.style.transition = 'opacity 0.5s ease';
      setTimeout(() => {
        this.style.opacity = '1';
      }, 100);
    });
  });

  // Add floating animation to trust marks
  const trustMarks = document.querySelectorAll('.flex.items-center.gap-1\\.5');
  trustMarks.forEach((mark, index) => {
    mark.style.animationDelay = `${index * 0.5}s`;
    mark.classList.add('animate-float');
  });

  // Enhanced button interactions
  const buttons = document.querySelectorAll('button, .btn-primary');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Ripple effect
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Add scroll indicator
  const scrollIndicator = document.createElement('div');
  scrollIndicator.className = 'fixed top-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 z-50 transition-all duration-300';
  scrollIndicator.style.width = '0%';
  document.body.appendChild(scrollIndicator);

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.offsetHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollIndicator.style.width = scrollPercent + '%';
  });

  // Add typing effect to main heading
  const mainHeading = document.querySelector('h1');
  if (mainHeading) {
    const text = mainHeading.textContent;
    mainHeading.textContent = '';
    let i = 0;
    
    const typeWriter = () => {
      if (i < text.length) {
        mainHeading.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    };
    
    // Start typing effect after a delay
    setTimeout(typeWriter, 1000);
  }
});

// CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
    pointer-events: none;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  .focused {
    transform: scale(1.02);
  }
  
  .has-value + label {
    transform: translateY(-20px) scale(0.8);
    color: #6366f1;
  }
`;
document.head.appendChild(style);

