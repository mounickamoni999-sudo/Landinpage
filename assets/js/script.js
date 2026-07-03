const newsletterForm = document.querySelector('#newsletterForm');
const newsletterMessage = document.querySelector('#newsletterMessage');

newsletterForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const emailInput = newsletterForm.querySelector('input[type="email"]');
  const email = emailInput.value.trim();

  if (!email) {
    newsletterMessage.textContent = 'Please enter your email address.';
    return;
  }

  newsletterMessage.textContent = 'Thank you. You are added to the newsletter.';
  newsletterForm.reset();
});
