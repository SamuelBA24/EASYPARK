// Login System with Role Selection
class LoginSystem {
    constructor() {
        this.selectedRole = null;
        this.init();
    }

    init() {
        this.bindEvents();
        this.initializeForm();
    }

    bindEvents() {
        // Role selection
        document.querySelectorAll('.role-option').forEach(option => {
            option.addEventListener('click', (e) => this.selectRole(e));
        });

        // Radio button changes
        document.querySelectorAll('input[name="role"]').forEach(radio => {
            radio.addEventListener('change', (e) => this.handleRoleChange(e));
        });

        // Password toggle
        document.getElementById('passwordToggle').addEventListener('click', this.togglePassword);

        // Form submission
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));

        // Input validation
        document.getElementById('email').addEventListener('blur', (e) => this.validateEmail(e));
        document.getElementById('password').addEventListener('input', (e) => this.validatePassword(e));

        // Register link
        document.querySelector('.register-link-text').addEventListener('click', (e) => this.handleRegisterClick(e));

        // Forgot password link
        document.querySelector('.forgot-password').addEventListener('click', (e) => this.handleForgotPassword(e));
    }

    initializeForm() {
        // Set initial state
        this.updateLoginButton();
    }

    selectRole(e) {
        const roleOption = e.currentTarget;
        const role = roleOption.dataset.role;
        const radioButton = roleOption.querySelector('input[type="radio"]');

        // Update visual state
        document.querySelectorAll('.role-option').forEach(option => {
            option.classList.remove('selected');
        });
        roleOption.classList.add('selected');

        // Update radio button
        radioButton.checked = true;
        this.selectedRole = role;

        // Update login button state
        this.updateLoginButton();

        // Add animation
        roleOption.style.transform = 'scale(0.98)';
        setTimeout(() => {
            roleOption.style.transform = 'scale(1)';
        }, 150);
    }

    handleRoleChange(e) {
        const role = e.target.value;
        this.selectedRole = role;

        // Update visual state
        document.querySelectorAll('.role-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        const selectedOption = document.querySelector(`[data-role="${role}"]`);
        if (selectedOption) {
            selectedOption.classList.add('selected');
        }

        this.updateLoginButton();
    }

    updateLoginButton() {
        const loginBtn = document.getElementById('loginBtn');
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        if (this.selectedRole && email && password) {
            loginBtn.disabled = false;
            loginBtn.style.opacity = '1';
        } else {
            loginBtn.disabled = true;
            loginBtn.style.opacity = '0.6';
        }
    }

    togglePassword() {
        const passwordInput = document.getElementById('password');
        const toggleButton = document.getElementById('passwordToggle');
        const icon = toggleButton.querySelector('i');

        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            passwordInput.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }

    validateEmail(e) {
        const email = e.target;
        const emailValue = email.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        this.clearFieldError(email);

        if (emailValue && !emailRegex.test(emailValue)) {
            this.showFieldError(email, 'Ingresa un email válido');
            return false;
        }

        if (emailValue) {
            this.showFieldSuccess(email);
        }

        this.updateLoginButton();
        return true;
    }

    validatePassword(e) {
        const password = e.target;
        const passwordValue = password.value.trim();

        this.clearFieldError(password);

        if (passwordValue && passwordValue.length < 6) {
            this.showFieldError(password, 'La contraseña debe tener al menos 6 caracteres');
            return false;
        }

        if (passwordValue) {
            this.showFieldSuccess(password);
        }

        this.updateLoginButton();
        return true;
    }

    showFieldError(field, message) {
        this.clearFieldError(field);
        field.classList.add('error');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        
        field.parentNode.appendChild(errorDiv);
    }

    showFieldSuccess(field) {
        field.classList.remove('error');
        field.classList.add('success');
    }

    clearFieldError(field) {
        field.classList.remove('error', 'success');
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }

    async handleLogin(e) {
        e.preventDefault();

        if (!this.selectedRole) {
            this.showNotification('Por favor selecciona un rol', 'error');
            return;
        }

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const rememberMe = document.getElementById('rememberMe').checked;

        // Validate form
        if (!this.validateEmail({ target: { value: email } }) || 
            !this.validatePassword({ target: { value: password } })) {
            return;
        }

        // Show loading state
        this.setLoadingState(true);

        try {
            // Simulate API call
            await this.simulateLogin(email, password, this.selectedRole, rememberMe);
            
            // Success
            this.showNotification('¡Inicio de sesión exitoso!', 'success');
            
            // Redirect based on role
            setTimeout(() => {
                this.redirectToDashboard(this.selectedRole);
            }, 1500);

        } catch (error) {
            // Error
            this.showNotification(error.message, 'error');
        } finally {
            this.setLoadingState(false);
        }
    }

    async simulateLogin(email, password, role, rememberMe) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Simulate authentication logic
        const validCredentials = {
            'cliente': { email: 'cliente@test.com', password: '123456' },
            'administrador': { email: 'admin@test.com', password: 'admin123' }
        };

        const validCreds = validCredentials[role];
        
        if (email === validCreds.email && password === validCreds.password) {
            // Store user data
            const userData = {
                email,
                role,
                rememberMe,
                loginTime: new Date().toISOString()
            };

            if (rememberMe) {
                localStorage.setItem('userData', JSON.stringify(userData));
            } else {
                sessionStorage.setItem('userData', JSON.stringify(userData));
            }

            return userData;
        } else {
            throw new Error('Credenciales incorrectas. Intenta nuevamente.');
        }
    }

    setLoadingState(loading) {
        const loginBtn = document.getElementById('loginBtn');
        
        if (loading) {
            loginBtn.classList.add('loading');
            loginBtn.disabled = true;
            loginBtn.textContent = 'Iniciando sesión...';
        } else {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
            loginBtn.textContent = 'Iniciar Sesión';
        }
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 1000;
            animation: slideInRight 0.3s ease-out;
            max-width: 300px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        `;

        // Set background color based on type
        const colors = {
            success: '#28a745',
            error: '#dc3545',
            info: '#007bff',
            warning: '#ffc107'
        };
        notification.style.backgroundColor = colors[type] || colors.info;

        // Add to page
        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOutRight 0.3s ease-in';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }
        }, 5000);
    }

    redirectToDashboard(role) {
        // Simulate redirect based on role
        if (role === 'cliente') {
            window.location.href = 'index.html'; // Redirect to home page for clients
        } else if (role === 'administrador') {
            window.location.href = 'index.html'; // Redirect to home page for admins
        }
    }

    handleRegisterClick(e) {
        e.preventDefault();
        
        // Show role selection if not selected
        if (!this.selectedRole) {
            this.showNotification('Por favor selecciona un rol primero', 'warning');
            return;
        }

        // Redirect to appropriate registration page
        if (this.selectedRole === 'cliente') {
            window.location.href = 'Registro.html';
        } else if (this.selectedRole === 'administrador') {
            window.location.href = 'registroadmin.html';
        }
    }

    handleForgotPassword(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value.trim();
        
        if (!email) {
            this.showNotification('Por favor ingresa tu email primero', 'warning');
            document.getElementById('email').focus();
            return;
        }

        // Simulate password reset
        this.showNotification('Se ha enviado un enlace de recuperación a tu email', 'success');
        
        // In a real app, this would send an email
        console.log('Password reset requested for:', email);
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the login system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LoginSystem();
});
