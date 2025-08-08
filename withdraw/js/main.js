import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

document.addEventListener('DOMContentLoaded', () => {
  // ✅ Initialize Supabase
  const supabase = createClient(
    'https://roznfrkmxdipevlipndl.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvem5mcmtteGRpcGV2bGlwbmRsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyNDkwOTIsImV4cCI6MjA2OTgyNTA5Mn0.P1vQtFQIs_L0o1YjaOxiecQSHiJr3hHcrigXT9HvMD0'
  );

  const userEmail = localStorage.getItem('userId'); // stored as email in login script
  if (!userEmail) {
    Swal.fire({ icon: 'error', title: 'No User Found', text: 'Please log in first.' });
    return;
  }

  const balanceDisplay = document.querySelector('#balance2');
  const form = document.querySelector('#form');
  const amountInput = document.querySelector('#amount');
  let currentBalance = 0;

  // 🔹 Load balance from Supabase
  async function loadBalance() {
    try {
      const { data, error } = await supabase
        .from('bitech')
        .select('balance')
        .eq('email', userEmail)
        .single();

      if (error) {
        console.error('Supabase fetch error:', error);
        Swal.fire({ icon: 'error', title: 'Error', text: 'Could not load balance from database.' });
        return;
      }

      currentBalance = parseFloat(data?.balance) || 0;
      updateUIBalance();
    } catch (err) {
      console.error('Unexpected error loading balance:', err);
      Swal.fire({ icon: 'error', title: 'Error', text: 'Something went wrong while loading balance.' });
    }
  }

  // 🔹 Update balance display
  function updateUIBalance() {
    balanceDisplay.textContent = currentBalance.toLocaleString();
  }

  // 🔹 Save balance to Supabase
  async function saveBalanceToSupabase(newBalance) {
    const { error } = await supabase
      .from('bitech')
      .update({ balance: newBalance })
      .eq('email', userEmail);

    if (error) {
      console.error('Supabase update error:', error);
      Swal.fire({ icon: 'error', title: 'Error', text: 'Could not update balance in database.' });
      return false;
    }
    return true;
  }

  // 🔹 Handle Withdrawals
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const pinCode = document.querySelector('#pin').value.trim();
    const requestedAmount = parseFloat(amountInput.value.trim());

    if (pinCode !== '12345') {
      Swal.fire({ icon: 'error', title: 'Incorrect Pin Code' });
      return;
    }
    if (isNaN(requestedAmount) || requestedAmount <= 0) {
      Swal.fire({ icon: 'error', title: 'Invalid Amount' });
      return;
    }

    // Fetch latest balance before withdrawal
    const { data, error } = await supabase
      .from('bitech')
      .select('balance')
      .eq('email', userEmail)
      .single();

    if (error) {
      Swal.fire({ icon: 'error', title: 'Error fetching balance' });
      return;
    }

    currentBalance = parseFloat(data?.balance) || 0;

    if (requestedAmount > currentBalance) {
      Swal.fire({ icon: 'error', title: 'Insufficient Balance' });
      return;
    }

    const newBalance = currentBalance - requestedAmount;

    if (!(await saveBalanceToSupabase(newBalance))) return;

    currentBalance = newBalance;
    updateUIBalance();

    Swal.fire({
      icon: 'success',
      title: 'Withdrawal Successful',
      text: `You have withdrawn ₦${requestedAmount.toLocaleString()}`,
    });

    form.reset();
  });

  // Load balance on page load
  loadBalance();
});
