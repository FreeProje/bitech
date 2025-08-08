document.getElementById('amountCopy').addEventListener('click', function () {
    const amountText = document.getElementById('amount').textContent.trim();
    navigator.clipboard.writeText(amountText).then(() => {
    Swal.fire('Copied!', 'Amount copied to clipboard.', 'success');
    });
});

document.getElementById('acctNumCopy').addEventListener('click', function () {
    const acctNumText = document.getElementById('acctNum').textContent.trim();
    navigator.clipboard.writeText(acctNumText).then(() => {
    Swal.fire('Copied!', 'Account number copied to clipboard.', 'success');
    });
});

document.querySelector('#payment').addEventListener('click', function(e) {
  e.preventDefault();

  const name = localStorage.getItem('fullName') || 'No Name';
  const email = localStorage.getItem('email') || 'No Email';

  const message = `Hello, I just completed my payment.%0A%0AFull Name: ${name}%0AEmail: ${email}`;
  const phoneNumber = '2349036407242'; // Replace with your WhatsApp number (no +, just country code and number)

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, '_blank');
});

