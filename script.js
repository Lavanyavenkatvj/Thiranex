// ============================================
// Footer year (small touch, avoids a hardcoded date going stale)
// ============================================
document.querySelectorAll('#year').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// ============================================
// Mobile nav toggle
// ============================================
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });
}

// ============================================
// Accessible contact form validation
// ============================================
const form = document.getElementById('contact-form');

if (form) {
  const statusRegion = document.getElementById('form-status');

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('name-error'),
      validate: (value) => value.trim().length > 0
        ? ''
        : 'Please enter your name.'
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: (value) => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value.trim().length === 0) return 'Please enter your email address.';
        if (!emailPattern.test(value)) return 'Please enter a valid email address.';
        return '';
      }
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate: (value) => value.trim().length > 0
        ? ''
        : 'Please enter a message.'
    }
  };

  function validateField(key) {
    const field = fields[key];
    const errorMessage = field.validate(field.input.value);
    field.error.textContent = errorMessage;
    field.input.setAttribute('aria-invalid', errorMessage ? 'true' : 'false');
    return errorMessage === '';
  }

  // Validate on blur, so errors appear as the user moves through the form
  // (not while they're still typing -- that's a common accessibility complaint)
  Object.keys(fields).forEach(key => {
    fields[key].input.addEventListener('blur', () => validateField(key));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const results = Object.keys(fields).map(validateField);
    const allValid = results.every(Boolean);

    if (allValid) {
      statusRegion.textContent = 'Thanks! Your message has been sent successfully.';
      statusRegion.className = 'form-status success';
      form.reset();
      Object.values(fields).forEach(f => {
        f.error.textContent = '';
        f.input.removeAttribute('aria-invalid');
      });
    } else {
      statusRegion.textContent = 'There was a problem with your submission. Please check the highlighted fields.';
      statusRegion.className = 'form-status error';

      // Move focus to the first invalid field -- critical for keyboard/screen-reader users
      const firstInvalidKey = Object.keys(fields).find((key, i) => !results[i]);
      if (firstInvalidKey) {
        fields[firstInvalidKey].input.focus();
      }
    }
  });
}
