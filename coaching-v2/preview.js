const form = document.querySelector('#campaign-inquiry-form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('.v2-form-status').textContent =
      'Simulasi berhasil. Data contoh tidak dikirim.';
  });
  form.querySelector('button[type="submit"]').disabled = false;
}

const profile = document.querySelector('#profile-dialog');
const profileTrigger = document.querySelector('.profile-trigger');
if (profile && profileTrigger) {
  const closeButton = profile.querySelector('.profile-close');
  const close = (restoreFocus = true) => {
    profile.hidden = true;
    document.body.classList.remove('modal-open');
    if (restoreFocus) profileTrigger.focus();
  };
  profileTrigger.addEventListener('click', () => {
    profile.hidden = false;
    document.body.classList.add('modal-open');
    closeButton.focus();
  });
  closeButton.addEventListener('click', () => close());
  profile.querySelector('a[href="#inquiry"]').addEventListener('click', () => close(false));
  profile.addEventListener('click', event => {
    if (event.target === profile) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !profile.hidden) close();
  });
}
