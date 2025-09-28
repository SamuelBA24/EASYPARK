// Password visibility toggle
document.getElementById('passwordToggle').addEventListener('click', function() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = this.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
});

// Password validation
document.getElementById('password').addEventListener('input', function() {
    const password = this.value;
    const requirements = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };

    // Update requirement indicators
    updateRequirement('req-length', requirements.length);
    updateRequirement('req-uppercase', requirements.uppercase);
    updateRequirement('req-special', requirements.special);
});

function updateRequirement(id, isValid) {
    const requirement = document.getElementById(id);
    const icon = requirement.querySelector('.requirement-icon');
    
    if (isValid) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-check');
        requirement.classList.add('valid');
    } else {
        icon.classList.remove('fa-check');
        icon.classList.add('fa-times');
        requirement.classList.remove('valid');
    }
}

// Form submission
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // Add your form submission logic here
    alert('Formulario enviado correctamente');
});
