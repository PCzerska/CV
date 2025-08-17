// ===== Skill Bar Animation =====
document.addEventListener('DOMContentLoaded', function() {
  // Initialize skill bars
  const skillBars = document.querySelectorAll('.skill-progress');
  
  // Set initial width to 0 for all skill bars
  skillBars.forEach(bar => {
    bar.style.width = '0';
  });
  
  // Function to animate skill bars when they come into view
  function animateSkillBars() {
    skillBars.forEach(bar => {
      const progress = bar.getAttribute('data-progress');
      const rect = bar.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Check if the skill bar is in the viewport
      if (rect.top <= windowHeight && rect.bottom >= 0) {
        // Animate the width to the data-progress value
        bar.style.width = progress + '%';
      }
    });
  }
  
  // Run on scroll and on initial load
  window.addEventListener('scroll', animateSkillBars);
  animateSkillBars(); // Run once on page load
  
  // ===== Fade-in Animations =====
  const fadeElements = document.querySelectorAll('.fade-in');
  
  function fadeInOnScroll() {
    fadeElements.forEach(element => {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Check if the element is in the viewport
      if (rect.top <= windowHeight * 0.85 && rect.bottom >= 0) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }
    });
  }
  
  // Set initial state for fade elements
  fadeElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
  });
  
  // Run on scroll and on initial load
  window.addEventListener('scroll', fadeInOnScroll);
  fadeInOnScroll(); // Run once on page load
  
  // ===== Initialize Fade-in Elements with Delays =====
  const delayElements = document.querySelectorAll('[class*="delay-"]');
  
  delayElements.forEach(element => {
    const classes = element.className.split(' ');
    let delay = 0;
    
    classes.forEach(cls => {
      if (cls.startsWith('delay-')) {
        delay = parseInt(cls.split('-')[1]) * 0.1; // Convert delay-1 to 0.1s, delay-2 to 0.2s, etc.
      }
    });
    
    element.style.transitionDelay = delay + 's';
  });
  
  // ===== Header Animation on Load =====
  const header = document.querySelector('.header');
  if (header) {
    setTimeout(() => {
      header.style.transform = 'translateY(0)';
      header.style.opacity = '1';
    }, 300);
  }
  
  // ===== Hero Content Animation on Load =====
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    setTimeout(() => {
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'translateY(0)';
    }, 600);
  }
});

// ===== Custom Cursor Animation (Optional) =====
// This adds a subtle cursor effect for enhanced interactivity
document.addEventListener('DOMContentLoaded', function() {
  // Only add cursor effect on desktop devices
  if (window.innerWidth > 768) {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
    
    // Add styles for custom cursor
    const cursorStyle = document.createElement('style');
    cursorStyle.textContent = `
      .custom-cursor {
        width: 40px;
        height: 40px;
        border: 2px solid #f48fb1;
        border-radius: 50%;
        position: fixed;
        transform: translate(-50%, -50%);
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease, width 0.3s ease, height 0.3s ease;
      }
      
      .custom-cursor.hover {
        transform: translate(-50%, -50%) scale(1.5);
        width: 60px;
        height: 60px;
      }
    `;
    document.head.appendChild(cursorStyle);
    
    // Add hover effect to interactive elements
    const hoverElements = document.querySelectorAll('a, button, .btn, .nav-link, .skill-item, .project-card');
    hoverElements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
      });
      
      element.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
      });
    });
  }
});