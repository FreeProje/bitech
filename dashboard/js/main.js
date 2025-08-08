import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const supabase = createClient(
  'https://roznfrkmxdipevlipndl.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvem5mcmtteGRpcGV2bGlwbmRsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyNDkwOTIsImV4cCI6MjA2OTgyNTA5Mn0.P1vQtFQIs_L0o1YjaOxiecQSHiJr3hHcrigXT9HvMD0'
);

const amountEl = document.querySelector('#amount');
const noteEl = document.querySelector('#note');
const cancelNoteBtn = document.querySelector('#cancel');
const loadingEl = document.querySelector('.loading');

async function displayUserBalance() {
  // Get email from localStorage (no authentication required)
  const userEmail = localStorage.getItem('userId');

  if (!userEmail) {
    console.error("No user email found in localStorage.");
    return;
  }

  // Check if user exists in bitech table
  let { data, error } = await supabase
    .from('bitech')
    .select('balance')
    .eq('email', userEmail)
    .single();

  if (error && error.code !== 'PGRST116') {
    console.error("Error fetching user:", error.message);
    return;
  }

  if (!data) {
    // User not in table — insert with ₦3,000
    const { error: insertError } = await supabase
      .from('bitech')
      .insert([{ email: userEmail, balance: 3000 }]);

    if (insertError) {
      console.error("Failed to insert new user:", insertError.message);
      return;
    }

    amountEl.textContent = `₦${Number(3000).toLocaleString()}`;
  } else {
    // User exists
    if (data.balance === null || data.balance === undefined) {
      const { error: updateError } = await supabase
        .from('bitech')
        .update({ balance: 3000 })
        .eq('email', userEmail);

      if (updateError) {
        console.error("Failed to update balance:", updateError.message);
        return;
      }
      amountEl.textContent = `₦${Number(3000).toLocaleString()}`;
    } else {
      amountEl.textContent = `₦${Number(data.balance).toLocaleString()}`;
    }
  }
}

// Load on page
displayUserBalance();

// === Welcome Note Dismissal ===
if (localStorage.getItem('noteDismissed') === 'true') {
  noteEl?.style?.setProperty('display', 'none');
} else {
  noteEl?.style?.setProperty('display', 'block');
}

cancelNoteBtn?.addEventListener('click', (e) => {
  e.preventDefault();
  noteEl?.style?.setProperty('display', 'none');
  localStorage.setItem('noteDismissed', 'true');
});

// === Page Redirection ===
function setupRedirect(selector, destination, delay = 3000) {
  const button = document.querySelector(selector);
  button?.addEventListener('click', (e) => {
    e.preventDefault();
    if (loadingEl) loadingEl.style.display = 'block';
    setTimeout(() => {
      window.location.href = destination;
      if (loadingEl) loadingEl.style.display = 'none';
    }, delay);
  });
}

setupRedirect('.withdraw-btn', '../withdraw');
setupRedirect('#buy-pin', '../buy pin');
setupRedirect('#earn', '../buy pin');
setupRedirect('#group', 'https://whatsapp.com/channel/0029VbAvuOS9RZAQvbdhJs3F', 4000);
