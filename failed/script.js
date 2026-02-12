document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const button = this.querySelector('.login-button');
    const originalText = button.textContent;

    // Simulate loading state
    button.disabled = true;
    button.textContent = 'Signing in...';
    button.style.opacity = '0.7';

    setTimeout(() => {
        alert('Login successful! \nWelcome: ' + email);
        button.disabled = false;
        button.textContent = originalText;
        button.style.opacity = '1';
    }, 1500);
});

// Add subtle input interaction
const inputs = document.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.querySelector('label').style.color = 'var(--primary)';
    });

    input.addEventListener('blur', () => {
        input.parentElement.querySelector('label').style.color = 'var(--text-muted)';
    });
});
