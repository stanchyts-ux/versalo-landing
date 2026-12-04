window.dataLayer = window.dataLayer || [];

(function () {
  var form = document.getElementById('signup-form');
  var nameInput = document.getElementById('name');
  var emailInput = document.getElementById('email');
  var fieldName = document.getElementById('field-name');
  var fieldEmail = document.getElementById('field-email');
  var errorName = document.getElementById('error-name');
  var errorEmail = document.getElementById('error-email');
  var success = document.getElementById('success');
  var submitBtn = form.querySelector('button[type="submit"]');
  var btnText = submitBtn.textContent;

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // Allowed in Name: Latin and Cyrillic letters, spaces, hyphen, apostrophe.
  var NAME_RE = /^[A-Za-z\u0400-\u04FF'\- ]+$/;
  var NAME_INVALID_RE = /[^A-Za-z\u0400-\u04FF'\- ]/;

  function setLoading(isLoading) {
    if (isLoading) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner" aria-label="Sending"></span>';
    } else {
      submitBtn.textContent = btnText;
      updateSubmitState();
    }
  }

  function clearError(field, errorEl, input) {
    field.classList.remove('invalid');
    errorEl.textContent = '';
    input.removeAttribute('aria-invalid');
  }

  function setError(field, errorEl, input, message) {
    field.classList.add('invalid');
    errorEl.textContent = message;
    input.setAttribute('aria-invalid', 'true');
  }

  // Validate a single field and render its error. Returns true if valid.
  function validateName() {
    var value = nameInput.value;
    if (value.trim() === '') {
      setError(fieldName, errorName, nameInput, 'Please enter your name.');
      return false;
    }
    if (!NAME_RE.test(value)) {
      setError(fieldName, errorName, nameInput, 'Name may contain only Latin or Cyrillic letters, spaces, hyphens and apostrophes.');
      return false;
    }
    clearError(fieldName, errorName, nameInput);
    return true;
  }

  function validateEmail() {
    var value = emailInput.value.trim();
    if (value === '') {
      setError(fieldEmail, errorEmail, emailInput, 'Please enter your email address.');
      return false;
    }
    if (!EMAIL_RE.test(value)) {
      setError(fieldEmail, errorEmail, emailInput, 'Please enter a valid email address.');
      return false;
    }
    clearError(fieldEmail, errorEmail, emailInput);
    return true;
  }

  // Send stays disabled until both fields contain valid values.
  function updateSubmitState() {
    var ok = nameInput.value.trim() !== '' &&
             NAME_RE.test(nameInput.value) &&
             EMAIL_RE.test(emailInput.value.trim());
    submitBtn.disabled = !ok;
  }

  nameInput.addEventListener('input', function () {
    validateName();
    updateSubmitState();
  });

  emailInput.addEventListener('input', function () {
    validateEmail();
    updateSubmitState();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nameOk = validateName();
    var emailOk = validateEmail();

    if (!nameOk || !emailOk) {
      success.classList.remove('show');
      var firstInvalid = form.querySelector('.field.invalid input');
      if (firstInvalid) firstInvalid.focus();
      updateSubmitState();
      return;
    }

    setLoading(true);
    success.classList.remove('show');

    // Simulate async request; restore the button once a response arrives.
    setTimeout(function () {
      success.classList.add('show');
      window.dataLayer.push({ event: 'generate_lead', plan: 'starter' });
      form.reset();
      setLoading(false);
    }, 1200);
  });

  // Initial state: button disabled on an empty form.
  updateSubmitState();
})();
