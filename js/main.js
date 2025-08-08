import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const supabase = createClient('https://roznfrkmxdipevlipndl.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvem5mcmtteGRpcGV2bGlwbmRsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyNDkwOTIsImV4cCI6MjA2OTgyNTA5Mn0.P1vQtFQIs_L0o1YjaOxiecQSHiJr3hHcrigXT9HvMD0');

const loginBtn = document.getElementById('loginBtn');
const emailInput = document.getElementById('loginEmail');
const passwordInput = document.getElementById('loginPassword');

function hashPassword(password) {
  return btoa(password); // Match how it was stored during registration
}


loginBtn.addEventListener('click', async (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    return Swal.fire('Email and Password are required', '', 'warning');
  }

  try {
    const hashed = hashPassword(password);

    const { data, error } = await supabase
      .from('bitech')
      .select('*')
      .eq('email', email)
      .eq('password', password)
      .single();

    if (error || !data) {
      return Swal.fire('Login Failed', 'Invalid credentials', 'error');
    }

    Swal.fire({
      icon: 'success',
      title: 'Login successful!',
      confirmButtonText: 'OK'
    }).then(() => {
      document.querySelector('.loading').style.display = 'block';
      setTimeout(() => {
        document.querySelector('.loading').style.display = 'none';
        window.location.href = 'dashboard'; // 🔁 Redirect to your actual dashboard
      }, 4000);
    });

  } catch (err) {
    Swal.fire('Error', err.message, 'error');
  }

  localStorage.setItem('userId', email);
});

document.querySelector('#next').addEventListener('click', function(e) {
    e.preventDefault();

    document.querySelector('.loading').style.display = 'block';
    setTimeout(() => {
        window.location.href = 'sign up';
        document.querySelector('.loading').style.display = 'none';
    },4000);
});