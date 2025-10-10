const STORAGE_KEY = 'feedback-form-state';
let formData = { email: '', message: '' };

const refs = {
  form: document.querySelector('.feedback-form'),
  email: document.querySelector('.feedback-form [name="email"]'),
  message: document.querySelector('.feedback-form [name="message"]'),
};

// Створюємо елемент для помилки
const errorEl = document.createElement('p');
errorEl.className = 'error-message';
errorEl.style.color = 'red';
errorEl.style.marginTop = '10px';
errorEl.style.display = 'none';
refs.form.appendChild(errorEl);

if (refs.form && refs.email && refs.message) {
  const { form, email, message } = refs;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      return {
        email: typeof saved?.email === 'string' ? saved.email : '',
        message: typeof saved?.message === 'string' ? saved.message : '',
      };
    } catch {
      return null;
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function clearState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    formData = { email: '', message: '' };
  }

  (function init() {
    const saved = loadState();
    if (saved) {
      formData = { ...formData, ...saved };
      email.value = formData.email;
      message.value = formData.message;
    }
  })();

  // Делегування input
  form.addEventListener('input', evt => {
    const el = evt.target;
    if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement))
      return;

    const { name, value } = el;
    if (name in formData) {
      formData[name] = value.trim();
      saveState(formData);
    }

    if (errorEl.style.display === 'block') {
      hideError();
    }
    el.classList.remove('input-error');
  });

  // Показати / сховати помилку
  function showError(messageText) {
    errorEl.textContent = messageText;
    errorEl.style.display = 'block';
  }

  function hideError() {
    errorEl.style.display = 'none';
    errorEl.textContent = '';
  }

  form.addEventListener('submit', evt => {
    evt.preventDefault();

    const current = {
      email: email.value.trim(),
      message: message.value.trim(),
    };

    // Перевірка на заповненість
    if (!current.email || !current.message) {
      showError('Fill please all fields');

      // Підсвітка незаповнених полів
      if (!current.email) email.classList.add('input-error');
      if (!current.message) message.classList.add('input-error');
      return;
    }

    console.log(current);

    clearState();
    form.reset();
    hideError();
    email.classList.remove('input-error');
    message.classList.remove('input-error');
  });
}
