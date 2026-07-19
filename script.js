const form = document.getElementById('booking-form');
const message = document.getElementById('form-message');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const pickup = formData.get('pickup')?.toString().trim() || 'your pickup';
  const destination = formData.get('destination')?.toString().trim() || 'your destination';

  message.textContent = `Your ${formData.get('rideType')} ride from ${pickup} to ${destination} is being prepared.`;
  form.reset();
});
