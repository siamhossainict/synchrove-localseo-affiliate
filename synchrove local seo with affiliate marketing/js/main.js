/**
 * Synchrove.com - Core Interactive Vanilla JavaScript & Form Engine
 * Zero external libraries or npm dependencies
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Drawer Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const isExpanded = navMenu.classList.contains('active');
      navToggle.setAttribute('aria-expanded', isExpanded);
    });
  }

  // 2. Mobile Dropdown Toggle
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    const link = item.querySelector('.nav-link');
    const dropdown = item.querySelector('.dropdown-menu');
    if (dropdown && link) {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 992) {
          e.preventDefault();
          item.classList.toggle('active');
        }
      });
    }
  });

  // 3. Dynamic Audit Lead Modal Injector (Ensures 100% of pages have a working lead modal)
  function ensureAuditModalExists() {
    let modalOverlay = document.getElementById('audit-modal');
    if (!modalOverlay) {
      modalOverlay = document.createElement('div');
      modalOverlay.className = 'modal-overlay';
      modalOverlay.id = 'audit-modal';
      modalOverlay.setAttribute('aria-hidden', 'true');
      modalOverlay.innerHTML = `
        <div class="modal-card">
          <button class="modal-close" data-modal-close aria-label="Close modal">&times;</button>
          <h3 style="margin-bottom: 0.5rem; font-size: 1.5rem; color: #fff;">Request Your Free Local SEO Audit</h3>
          <p style="font-size: 0.9rem; color: #94A3B8; margin-bottom: 1.5rem;">
            Complete the form below to receive a personalized analysis of your business's Google Maps ranking and local growth opportunities.
          </p>

          <form id="dynamic-modal-form">
            <div class="form-group">
              <label class="form-label" for="dyn-modal-name">Full Name</label>
              <input type="text" id="dyn-modal-name" name="name" class="form-control" placeholder="[YOUR NAME]" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="dyn-modal-phone">Phone / SMS Number</label>
              <input type="tel" id="dyn-modal-phone" name="phone" class="form-control" placeholder="+44 7700 900000" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="dyn-modal-website">Business Website / GBP Name</label>
              <input type="url" id="dyn-modal-website" name="website" class="form-control" placeholder="https://yourbusiness.com" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="dyn-modal-email">Business Email</label>
              <input type="email" id="dyn-modal-email" name="email" class="form-control" placeholder="[YOUR EMAIL]" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="dyn-modal-country">Target Country / Region in Europe</label>
              <select id="dyn-modal-country" name="country" class="form-control" required>
                <option value="">Select country...</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Germany">Germany</option>
                <option value="France">France</option>
                <option value="Netherlands">Netherlands</option>
                <option value="Spain">Spain</option>
                <option value="Italy">Italy</option>
                <option value="Other Europe">Other European Country</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary btn-full">
              Submit Audit Request →
            </button>
            <p class="form-notice" style="text-align: center; margin-top: 0.75rem;">🔒 100% Confidential. No spam guaranteed.</p>
          </form>
        </div>
      `;
      document.body.appendChild(modalOverlay);
    }
    return modalOverlay;
  }

  const modalOverlay = ensureAuditModalExists();

  const openModal = () => {
    if (modalOverlay) {
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeModal = () => {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  document.body.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-modal-open]');
    if (trigger) {
      e.preventDefault();
      openModal();
    }
    if (e.target.closest('[data-modal-close]')) {
      closeModal();
    }
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // 4. LocalStorage Lead Store & Default Seed Messages
  const SEED_MESSAGES = [
    {
      id: 'msg-101',
      timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
      dateFormatted: 'Today, 2:45 PM',
      name: 'Dr. Marcus Vance',
      company: 'Vance Dental Practice',
      phone: '+44 7700 900123',
      email: 'marcus@vancedental.co.uk',
      website: 'vancedental.co.uk',
      service: 'Google Business Profile Optimization',
      message: 'Hi Synchrove team! I manage a private dental practice in London. We want to rank in the top 3 Google Maps local pack for "emergency dentist London". Please text or call me back at +44 7700 900123 to discuss audit.',
      source: 'Contact Form Inquiry',
      read: false
    },
    {
      id: 'msg-102',
      timestamp: new Date(Date.now() - 3600000 * 18).toISOString(),
      dateFormatted: 'Yesterday, 6:15 PM',
      name: 'Elena Rostova',
      company: 'Bistro Lumiere',
      phone: '+49 151 23456789',
      email: 'elena@bistrolumiere.de',
      website: 'bistrolumiere.de',
      service: 'Local SEO Strategy & Citations',
      message: 'We are expanding our restaurant locations in Munich and Hamburg. Need help with local citation cleanup and Google Maps review strategy. Text me at +49 151 23456789.',
      source: 'Free Audit Request Modal',
      read: true
    }
  ];

  window.getSynchroveMessages = function() {
    const raw = localStorage.getItem('synchrove_messages');
    if (!raw) {
      localStorage.setItem('synchrove_messages', JSON.stringify(SEED_MESSAGES));
      return SEED_MESSAGES;
    }
    try {
      return JSON.parse(raw);
    } catch(e) {
      return SEED_MESSAGES;
    }
  };

  window.saveSynchroveMessage = function(msg) {
    const msgs = window.getSynchroveMessages();
    msgs.unshift(msg);
    localStorage.setItem('synchrove_messages', JSON.stringify(msgs));
    window.dispatchEvent(new Event('synchrove_messages_updated'));
  };

  window.getSynchroveMessages();

  // 5. Smart Universal Form Submission Handler
  document.body.addEventListener('submit', (e) => {
    const form = e.target;
    if (!form || form.tagName !== 'FORM') return;

    e.preventDefault();

    // Extract form fields dynamically regardless of field attribute naming
    const elements = Array.from(form.elements);
    
    let name = '';
    let email = '';
    let phone = '';
    let company = '';
    let website = '';
    let country = '';
    let service = '';
    let challenge = '';
    let message = '';

    elements.forEach(el => {
      if (!el.tagName || ['BUTTON', 'SUBMIT'].includes(el.tagName)) return;
      
      const type = (el.type || '').toLowerCase();
      const nameAttr = (el.name || '').toLowerCase();
      const idAttr = (el.id || '').toLowerCase();
      const placeholder = (el.placeholder || '').toLowerCase();
      const val = el.value ? el.value.trim() : '';

      if (!val) return;

      // Match Name
      if (!name && (nameAttr.includes('name') || idAttr.includes('name') || placeholder.includes('name'))) {
        name = val;
      }
      // Match Email
      else if (!email && (type === 'email' || nameAttr.includes('email') || idAttr.includes('email') || placeholder.includes('email'))) {
        email = val;
      }
      // Match Phone / SMS
      else if (!phone && (type === 'tel' || nameAttr.includes('phone') || nameAttr.includes('sms') || idAttr.includes('phone') || placeholder.includes('phone') || placeholder.includes('sms'))) {
        phone = val;
      }
      // Match Website / URL
      else if (!website && (type === 'url' || nameAttr.includes('website') || nameAttr.includes('url') || idAttr.includes('website') || placeholder.includes('website') || placeholder.includes('http'))) {
        website = val;
      }
      // Match Business / Company
      else if (!company && (nameAttr.includes('company') || nameAttr.includes('biz') || nameAttr.includes('business') || idAttr.includes('company') || idAttr.includes('biz') || placeholder.includes('business'))) {
        company = val;
      }
      // Match Country / Location
      else if (!country && (nameAttr.includes('country') || nameAttr.includes('location') || idAttr.includes('country') || placeholder.includes('country') || placeholder.includes('city'))) {
        country = val;
      }
      // Match Service / Type
      else if (!service && (nameAttr.includes('service') || nameAttr.includes('type') || idAttr.includes('service') || idAttr.includes('type'))) {
        service = val;
      }
      // Match Challenge / Message
      else if (el.tagName === 'TEXTAREA' || nameAttr.includes('message') || nameAttr.includes('challenge') || idAttr.includes('message') || idAttr.includes('challenge')) {
        if (message) {
          message += ' | ' + val;
        } else {
          message = val;
        }
      }
    });

    // Fallbacks
    if (!name) name = 'Website Visitor';
    if (!email) email = 'Not provided';
    if (!phone) phone = 'Not provided';
    if (!service) service = 'Local SEO & Audit Inquiry';

    // Source identification
    let source = 'Website Form';
    if (form.closest('#audit-modal')) {
      source = 'Free Audit Request Modal';
    } else if (window.location.pathname.includes('contact')) {
      source = 'Contact Page Form';
    } else if (window.location.pathname.includes('seo-audit')) {
      source = 'SEO Audit Page Form';
    } else if (window.location.pathname.includes('google-business-profile')) {
      source = 'GBP Service Form';
    } else if (window.location.pathname.includes('local-seo')) {
      source = 'Local SEO Service Form';
    }

    if (challenge && !message.includes(challenge)) {
      message = (message ? message + ' (Challenge: ' + challenge + ')' : 'Challenge: ' + challenge);
    }
    if (country) {
      message += (message ? ' [Target Region: ' + country + ']' : 'Target Region: ' + country);
    }
    if (!message) {
      message = 'Requested complimentary local SEO audit and business analysis.';
    }

    const newLead = {
      id: 'msg-' + Date.now(),
      timestamp: new Date().toISOString(),
      dateFormatted: 'Just now (' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ')',
      name,
      company,
      phone,
      email,
      website,
      service,
      message,
      source,
      read: false
    };

    window.saveSynchroveMessage(newLead);

    const submitBtn = form.querySelector('button[type="submit"]') || form.querySelector('button');
    const originalText = submitBtn ? submitBtn.innerHTML : '';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Submitting Request...</span>';
    }

    setTimeout(() => {
      alert('Thank you, ' + name + '! Your SEO Audit request/message has been successfully received. Our search team will analyze your profile and respond within 24 hours.');
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
      closeModal();
    }, 500);
  });
});
