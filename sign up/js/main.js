import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const supabase = createClient(
  'https://roznfrkmxdipevlipndl.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvem5mcmtteGRpcGV2bGlwbmRsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyNDkwOTIsImV4cCI6MjA2OTgyNTA5Mn0.P1vQtFQIs_L0o1YjaOxiecQSHiJr3hHcrigXT9HvMD0'
);

const registerBtn = document.querySelector('button');
const fullNameInput = document.querySelector('input[placeholder="Full Name"]');
const emailInput = document.querySelector('input[placeholder="Email address"]');
const passwordInput = document.querySelector('input[placeholder="Password"]');
const confirmPasswordInput = document.querySelector('input[placeholder="Confirm Password"]');

registerBtn.addEventListener('click', async (e) => {
  e.preventDefault();

  const fullName = fullNameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  if (!fullName || !email || !password || !confirmPassword) {
    return Swal.fire('All fields are required', '', 'warning');
  }

  if (password !== confirmPassword) {
    return Swal.fire('Passwords do not match', '', 'error');
  }

  try {
    // Check if email already exists
    const { data: existing, error: findError } = await supabase
      .from('bitech')
      .select('email')
      .eq('email', email)
      .maybeSingle();

    if (existing) {
      return Swal.fire('Email already registered', '', 'error');
    }

    // Insert new user with default balance
    const { error: insertError } = await supabase
      .from('bitech')
      .insert([
        {
          full_name: fullName,
          email: email,
          password: password, // ⚠️ Hash this in production
          balance: 3000
        }
      ]);

    if (insertError) throw insertError;

    localStorage.setItem('fullName', fullName);

    Swal.fire({
      icon: 'success',
      title: 'Account created successfully!',
      confirmButtonText: 'OK'
    }).then((result) => {
      if (result.isConfirmed) {
        document.querySelector('.loading').style.display = 'block';
        setTimeout(() => {
          window.location.href = '../';
        }, 4000);
      }
    });

  } catch (err) {
    Swal.fire('Error', err.message || 'Registration failed', 'error');
  }
});

// Optional NEXT button handler
document.querySelector('#next')?.addEventListener('click', function (e) {
  e.preventDefault();
  document.querySelector('.loading').style.display = 'block';
  setTimeout(() => {
    window.location.href = '../';
  }, 4000);
});
