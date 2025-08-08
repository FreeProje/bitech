document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();

    const fullName = document.querySelector('#fullName').value;
    const email = document.querySelector('#email').value;

    localStorage.setItem('fullName', fullName);
    localStorage.setItem('email', email);

    document.querySelector('.loading').style.display = 'block';
    setTimeout(() => {
        window.location.href = 'details.html';
        document.querySelector('.loading').style.display = 'none';
    },3000);
});