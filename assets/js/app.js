/* ==========================================================================
   KRISHNA PRIYA | PORTFOLIO INTERACTION JAVASCRIPT
   Handles: Sticky Header, Mobile Drawer, Scroll Animations, Animated Counters,
   Skill Bar Fills, Portfolio Filter, Case Study Modal, Growth ROI Calculator,
   FAQ Accordion, Contact Form Toast, WhatsApp Link Generator.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initAnimatedCounters();
  initSkillBars();
  initPortfolioFilter();
  initCaseStudyModal();
  initRoiCalculator();
  initFaqAccordion();
  initContactForm();
});

/* 1. Navbar Scroll Effect & Active Link Highlight */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // ScrollSpy active link updates
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* 2. Mobile Menu Toggle */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = toggleBtn.querySelector('i');
    if (navMenu.classList.contains('active')) {
      icon.className = 'ri-close-line';
    } else {
      icon.className = 'ri-menu-3-line';
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const icon = toggleBtn.querySelector('i');
      if (icon) icon.className = 'ri-menu-3-line';
    });
  });
}

/* 3. Intersection Observer for Fade-Up Scroll Reveal */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal-fade-up');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* 4. Animated Number Counters */
function initAnimatedCounters() {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  let animated = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-target'));
          const prefix = stat.getAttribute('data-prefix') || '';
          const suffix = stat.getAttribute('data-suffix') || '';
          let count = 0;
          const duration = 2000;
          const step = Math.ceil(target / (duration / 20));

          const timer = setInterval(() => {
            count += step;
            if (count >= target) {
              count = target;
              clearInterval(timer);
            }
            stat.innerHTML = `${prefix}${count}<span>${suffix}</span>`;
          }, 20);
        });
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) counterObserver.observe(heroStats);
}

/* 5. Animated Skill Bars */
function initSkillBars() {
  const skillProgresses = document.querySelectorAll('.skill-progress');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const percentage = entry.target.getAttribute('data-width');
        entry.target.style.width = percentage;
      }
    });
  }, { threshold: 0.3 });

  skillProgresses.forEach(bar => skillObserver.observe(bar));
}

/* 6. Portfolio Category Filtering */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* 7. Portfolio Case Study Modal */
const projectData = {
  '1': {
    title: "Healthcare Brand SEO & Local Search Scaling",
    category: "SEO & Local Search",
    client: "Malappuram Multi-Specialty Clinic",
    timeline: "6 Months",
    results: "+340% Organic Traffic | #1 Google Maps Ranking",
    overview: "Formulated a comprehensive Technical & Local SEO overhaul for a leading clinic in Malappuram. Optimised Google Business Profile, target keywords for regional patient queries, and built high-authority local citations.",
    tools: ["Google Search Console", "Ahrefs", "SurferSEO", "Schema.org", "Google Maps API"],
    metrics: [
      { label: "Organic Monthly Visits", val: "14,500+" },
      { label: "Phone Call Inquiries", val: "+210%" },
      { label: "Target Keywords #1 Rank", val: "38 Keywords" }
    ]
  },
  '2': {
    title: "E-Commerce Luxury Footwear Growth Engine",
    category: "WordPress & Performance Ads",
    client: "Kerala Artisanal Leather Co.",
    timeline: "4 Months",
    results: "4.8x Meta Ads ROAS | 1.2s Site Load",
    overview: "Built a high-converting WooCommerce storefront with custom CSS styling and modern glassmorphic aesthetics. Paired with hyper-targeted Meta & Google Ads campaigns targeting high-intent buyers.",
    tools: ["WordPress", "WooCommerce", "Meta Ads Manager", "Google Analytics 4", "Klaviyo"],
    metrics: [
      { label: "Return on Ad Spend (ROAS)", val: "4.8x" },
      { label: "Average Order Value", val: "₹3,200" },
      { label: "Page Load Speed", val: "1.2s" }
    ]
  },
  '3': {
    title: "Educational Institute Student Lead Generation",
    category: "Google Ads & CRO",
    client: "Malappuram Tech & Career Academy",
    timeline: "3 Months",
    results: "450+ Qualified Admissions Leads",
    overview: "Designed high-converting landing pages built on WordPress and executed targeted Google Search & Performance Max ads for admissions in Malappuram and broader Kerala region.",
    tools: ["Google Ads", "Landing Page CRO", "GA4 Event Tracking", "Unbounce"],
    metrics: [
      { label: "Cost Per Lead (CPL)", val: "₹180 (-42%)" },
      { label: "Qualified Leads", val: "450+" },
      { label: "Conversion Rate", val: "12.8%" }
    ]
  },
  '4': {
    title: "Real Estate Luxury Villas Brand Positioning",
    category: "Brand Strategy & Meta Ads",
    client: "Calicut & Malappuram Heights",
    timeline: "5 Months",
    results: "₹4.2 Cr Project Sales Attributed",
    overview: "Created a premium brand identity, promotional video strategy, and retargeting funnels for premium residential villas across Kerala.",
    tools: ["Canva Pro", "Meta Ads", "Instagram Growth", "CRM Integration"],
    metrics: [
      { label: "Ad Impressions", val: "1.2M+" },
      { label: "High Net Worth Inquiries", val: "120+" },
      { label: "Attributed Revenue", val: "₹4.2 Cr" }
    ]
  }
};

function initCaseStudyModal() {
  const modalBackdrop = document.getElementById('caseStudyModal');
  const closeBtn = document.querySelector('.modal-close');
  const projectCards = document.querySelectorAll('.project-card');

  if (!modalBackdrop) return;

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      const data = projectData[id];
      if (data) {
        document.getElementById('modalTitle').innerText = data.title;
        document.getElementById('modalCategory').innerText = data.category;
        document.getElementById('modalOverview').innerText = data.overview;
        document.getElementById('modalClient').innerText = data.client;
        document.getElementById('modalTimeline').innerText = data.timeline;
        document.getElementById('modalResults').innerText = data.results;

        // Render Tools
        const toolsContainer = document.getElementById('modalTools');
        toolsContainer.innerHTML = data.tools.map(t => `<span class="tool-tag">${t}</span>`).join('');

        // Render Metrics
        const metricsContainer = document.getElementById('modalMetrics');
        metricsContainer.innerHTML = data.metrics.map(m => `
          <div class="highlight-box">
            <h4>${m.val}</h4>
            <p>${m.label}</p>
          </div>
        `).join('');

        modalBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  closeBtn.addEventListener('click', () => {
    modalBackdrop.classList.remove('active');
    document.body.style.overflow = 'auto';
  });

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
}

/* 8. Interactive Growth & ROI Calculator */
function initRoiCalculator() {
  const budgetInput = document.getElementById('calcBudget');
  const budgetValue = document.getElementById('budgetValue');
  const goalSelect = document.getElementById('calcGoal');
  const estTraffic = document.getElementById('estTraffic');
  const estLeads = document.getElementById('estLeads');
  const estRevenue = document.getElementById('estRevenue');

  if (!budgetInput) return;

  function updateCalculator() {
    const budget = parseInt(budgetInput.value);
    budgetValue.innerText = `₹${budget.toLocaleString('en-IN')}`;

    const goal = goalSelect.value;
    let multiplier = 1;
    if (goal === 'leads') multiplier = 1.2;
    if (goal === 'sales') multiplier = 1.5;

    const traffic = Math.round(budget * 0.45 * multiplier);
    const leads = Math.round(budget * 0.025 * multiplier);
    const revenueEst = Math.round(budget * 4.2 * multiplier);

    estTraffic.innerText = `${traffic.toLocaleString('en-IN')}+`;
    estLeads.innerText = `${leads.toLocaleString('en-IN')}+`;
    estRevenue.innerText = `₹${revenueEst.toLocaleString('en-IN')}`;
  }

  budgetInput.addEventListener('input', updateCalculator);
  goalSelect.addEventListener('change', updateCalculator);
  updateCalculator();
}

/* 9. FAQ Accordion Toggle */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items
      faqItems.forEach(other => other.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* 10. Contact Form Logic & Toast Notification */
function initContactForm() {
  const contactForm = document.getElementById('portfolioContactForm');
  const toast = document.getElementById('toastNotification');

  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contactName').value;
    const phone = document.getElementById('contactPhone').value;
    const service = document.getElementById('contactService').value;

    // Show custom toast notification
    if (toast) {
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 4000);
    }

    // Direct WhatsApp redirect helper
    const message = `Hello Krishna Priya! My name is ${name}. I am interested in ${service}. Please get back to me! Phone: ${phone}`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;

    // Reset form after short delay
    setTimeout(() => {
      contactForm.reset();
    }, 1000);
  });
}
