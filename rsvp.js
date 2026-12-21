const rsvpForm = document.querySelector('#rsvpForm');
const rsvpGuests = document.querySelector('#rsvpGuests');
const rsvpStatus = document.querySelector('#rsvpStatus');
const rsvpSubmit = rsvpForm.querySelector('button[type="submit"]');

rsvpForm.addEventListener('change', () => {
  const attendance = rsvpForm.querySelector('input[name="attendance"]:checked');
  rsvpGuests.disabled = attendance?.value === 'no';
});

rsvpForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = new FormData(rsvpForm);
  const name = String(data.get('name') || '').trim();
  const attendance = data.get('attendance');
  const guests = attendance === 'no' ? 0 : Number(data.get('guests'));

  if (!name) {
    rsvpStatus.textContent = 'Please enter your name.';
    rsvpForm.querySelector('input[name="name"]').focus();
    return;
  }
  if (!['yes', 'no'].includes(attendance)) {
    rsvpStatus.textContent = 'Please let us know whether you can attend.';
    rsvpForm.querySelector('input[name="attendance"]').focus();
    return;
  }
  if (attendance === 'yes' && (!Number.isInteger(guests) || guests < 1 || guests > 10)) {
    rsvpStatus.textContent = 'Please select the number of guests attending.';
    rsvpGuests.focus();
    return;
  }
  if (!RSVP_ENDPOINT) {
    rsvpStatus.textContent = 'RSVP is not available right now. Please contact the family.';
    return;
  }

  rsvpSubmit.disabled = true;
  rsvpStatus.textContent = 'Sending your RSVP...';
  try {
    await fetch(RSVP_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ name, attendance, guests })
    });
    const message = attendance === 'yes'
      ? `We look forward to celebrating with you, ${name}!`
      : `We’re sorry you can’t join us, ${name}. We hope to see you soon!`;
    rsvpStatus.textContent = `${message}`;
    rsvpSubmit.textContent = 'RSVP sent';
  } catch {
    rsvpStatus.textContent = 'Your RSVP could not be sent. Please try again or contact the family.';
    rsvpSubmit.disabled = false;
  }
});