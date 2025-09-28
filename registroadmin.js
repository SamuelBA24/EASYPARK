// Multi-step registration form
class RegistrationForm {
    constructor() {
        this.currentStep = 1;
        this.totalSteps = 4;
        this.formData = {};
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateStepCounter();
        this.updateProgressSteps();
    }

    bindEvents() {
        // Step navigation buttons
        document.getElementById('nextStep1')?.addEventListener('click', () => this.nextStep());
        document.getElementById('nextStep2')?.addEventListener('click', () => this.nextStep());
        document.getElementById('nextStep3')?.addEventListener('click', () => this.nextStep());
        
        document.getElementById('backStep2')?.addEventListener('click', () => this.previousStep());
        document.getElementById('backStep3')?.addEventListener('click', () => this.previousStep());
        document.getElementById('backStep4')?.addEventListener('click', () => this.previousStep());

        // Submit registration
        document.getElementById('submitRegistration')?.addEventListener('click', () => this.submitRegistration());

        // Progress step clicks
        document.querySelectorAll('.step').forEach((step, index) => {
            step.addEventListener('click', () => this.goToStep(index + 1));
        });

        // Password toggle
        document.getElementById('passwordToggle')?.addEventListener('click', this.togglePassword);

        // Password validation
        document.getElementById('password')?.addEventListener('input', this.validatePassword);

        // Form validation on input
        this.bindFormValidation();
    }

    bindFormValidation() {
        // Step 1 validation
        const step1Inputs = ['nombres', 'apellidos', 'email', 'telefono', 'password', 'confirmPassword'];
        step1Inputs.forEach(inputId => {
            const input = document.getElementById(inputId);
            if (input) {
                input.addEventListener('blur', () => this.validateStep1());
            }
        });

        // Step 2 validation
        const step2Inputs = ['nombreParqueadero', 'direccion', 'ciudad', 'codigoPostal', 'capacidadTotal', 'precioHora'];
        step2Inputs.forEach(inputId => {
            const input = document.getElementById(inputId);
            if (input) {
                input.addEventListener('blur', () => this.validateStep2());
            }
        });
    }

    nextStep() {
        if (this.validateCurrentStep()) {
            this.saveCurrentStepData();
            if (this.currentStep < this.totalSteps) {
                this.currentStep++;
                this.showStep(this.currentStep);
                this.updateStepCounter();
                this.updateProgressSteps();
            }
        }
    }

    previousStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.showStep(this.currentStep);
            this.updateStepCounter();
            this.updateProgressSteps();
        }
    }

    goToStep(stepNumber) {
        // Only allow going to completed steps or next step
        if (stepNumber <= this.currentStep || this.isStepCompleted(stepNumber - 1)) {
            this.currentStep = stepNumber;
            this.showStep(this.currentStep);
            this.updateStepCounter();
            this.updateProgressSteps();
        }
    }

    showStep(stepNumber) {
        // Hide all steps
        document.querySelectorAll('.step-content').forEach(step => {
            step.style.display = 'none';
        });

        // Show current step
        const currentStepElement = document.getElementById(`step${stepNumber}`);
        if (currentStepElement) {
            currentStepElement.style.display = 'block';
        }
    }

    updateStepCounter() {
        const counter = document.querySelector('.step-counter');
        if (counter) {
            counter.textContent = `Paso ${this.currentStep} de ${this.totalSteps}`;
        }
    }

    updateProgressSteps() {
        document.querySelectorAll('.step').forEach((step, index) => {
            const stepNumber = index + 1;
            step.classList.remove('active', 'completed');

            if (stepNumber === this.currentStep) {
                step.classList.add('active');
            } else if (stepNumber < this.currentStep) {
                step.classList.add('completed');
            }
        });
    }

    isStepCompleted(stepNumber) {
        // Check if step has been completed based on saved data
        switch (stepNumber) {
            case 1:
                return this.formData.nombres && this.formData.apellidos && this.formData.email;
            case 2:
                return this.formData.nombreParqueadero && this.formData.direccion && this.formData.ciudad;
            case 3:
                return this.formData.horaApertura && this.formData.horaCierre;
            default:
                return false;
        }
    }

    validateCurrentStep() {
        switch (this.currentStep) {
            case 1:
                return this.validateStep1();
            case 2:
                return this.validateStep2();
            case 3:
                return this.validateStep3();
            case 4:
                return true; // Verification step doesn't need validation
            default:
                return false;
        }
    }

    validateStep1() {
        const requiredFields = ['nombres', 'apellidos', 'email', 'telefono', 'password', 'confirmPassword'];
        let isValid = true;

        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field && !field.value.trim()) {
                this.showFieldError(field, 'Este campo es obligatorio');
                isValid = false;
            } else if (field) {
                this.clearFieldError(field);
            }
        });

        // Validate email
        const email = document.getElementById('email');
        if (email && email.value && !this.isValidEmail(email.value)) {
            this.showFieldError(email, 'Ingresa un email válido');
            isValid = false;
        }

        // Validate password match
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');
        if (password && confirmPassword && password.value !== confirmPassword.value) {
            this.showFieldError(confirmPassword, 'Las contraseñas no coinciden');
            isValid = false;
        }

        // Validate terms acceptance
        const terms = document.getElementById('terms');
        if (terms && !terms.checked) {
            this.showFieldError(terms, 'Debes aceptar los términos y condiciones');
            isValid = false;
        }

        return isValid;
    }

    validateStep2() {
        const requiredFields = ['nombreParqueadero', 'direccion', 'ciudad', 'codigoPostal', 'capacidadTotal', 'precioHora'];
        let isValid = true;

        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field && !field.value.trim()) {
                this.showFieldError(field, 'Este campo es obligatorio');
                isValid = false;
            } else if (field) {
                this.clearFieldError(field);
            }
        });

        return isValid;
    }

    validateStep3() {
        // Step 3 doesn't have required fields, all are optional
        return true;
    }

    showFieldError(field, message) {
        this.clearFieldError(field);
        field.style.borderColor = '#dc3545';
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.color = '#dc3545';
        errorDiv.style.fontSize = '12px';
        errorDiv.style.marginTop = '4px';
        
        field.parentNode.appendChild(errorDiv);
    }

    clearFieldError(field) {
        field.style.borderColor = '';
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    saveCurrentStepData() {
        const currentStepElement = document.getElementById(`step${this.currentStep}`);
        if (currentStepElement) {
            const form = currentStepElement.querySelector('form');
            if (form) {
                const formData = new FormData(form);
                for (let [key, value] of formData.entries()) {
                    this.formData[key] = value;
                }
            }
        }
    }

    generateSummary() {
        // Personal data summary
        const personalSummary = document.getElementById('personalSummary');
        if (personalSummary) {
            personalSummary.innerHTML = `
                <div class="summary-item">
                    <span class="summary-label">Nombre:</span>
                    <span class="summary-value">${this.formData.nombres} ${this.formData.apellidos}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Email:</span>
                    <span class="summary-value">${this.formData.email}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Teléfono:</span>
                    <span class="summary-value">${this.formData.telefono}</span>
                </div>
            `;
        }

        // Parking data summary
        const parkingSummary = document.getElementById('parkingSummary');
        if (parkingSummary) {
            parkingSummary.innerHTML = `
                <div class="summary-item">
                    <span class="summary-label">Nombre:</span>
                    <span class="summary-value">${this.formData.nombreParqueadero}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Dirección:</span>
                    <span class="summary-value">${this.formData.direccion}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Ciudad:</span>
                    <span class="summary-value">${this.formData.ciudad}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Capacidad:</span>
                    <span class="summary-value">${this.formData.capacidadTotal} vehículos</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Precio por hora:</span>
                    <span class="summary-value">$${this.formData.precioHora}</span>
                </div>
            `;
        }

        // Configuration summary
        const configSummary = document.getElementById('configSummary');
        if (configSummary) {
            const servicios = [];
            if (this.formData.servicioLavado) servicios.push('Lavado');
            if (this.formData.servicioMantenimiento) servicios.push('Mantenimiento');
            if (this.formData.servicioVigilancia) servicios.push('Vigilancia 24/7');
            if (this.formData.servicioCobro) servicios.push('Cobro Automático');

            const metodosPago = [];
            if (this.formData.pagoEfectivo) metodosPago.push('Efectivo');
            if (this.formData.pagoTarjeta) metodosPago.push('Tarjeta');
            if (this.formData.pagoTransferencia) metodosPago.push('Transferencia');

            configSummary.innerHTML = `
                <div class="summary-item">
                    <span class="summary-label">Horario:</span>
                    <span class="summary-value">${this.formData.horaApertura} - ${this.formData.horaCierre}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Servicios:</span>
                    <span class="summary-value">${servicios.length > 0 ? servicios.join(', ') : 'Ninguno'}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Métodos de pago:</span>
                    <span class="summary-value">${metodosPago.length > 0 ? metodosPago.join(', ') : 'Ninguno'}</span>
                </div>
            `;
        }
    }

    submitRegistration() {
        // Save all form data
        this.saveCurrentStepData();
        
        // Generate summary
        this.generateSummary();
        
        // Show success message
        alert('¡Registro completado exitosamente!');
        
        // Here you would typically send the data to a server
        console.log('Form data:', this.formData);
    }

    togglePassword() {
        const passwordInput = document.getElementById('password');
        const toggleButton = document.getElementById('passwordToggle');
        
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            toggleButton.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
            `;
        } else {
            passwordInput.type = 'password';
            toggleButton.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                </svg>
            `;
        }
    }

    validatePassword() {
        const password = document.getElementById('password');
        if (!password) return;

        const requirements = {
            length: password.value.length >= 8,
            uppercase: /[A-Z]/.test(password.value),
            number: /[0-9]/.test(password.value)
        };

        // Update requirement indicators
        const requirementsList = password.parentNode.nextElementSibling;
        if (requirementsList) {
            const requirementsItems = requirementsList.querySelectorAll('.requirement');
            requirementsItems.forEach((item, index) => {
                const isMet = Object.values(requirements)[index];
                item.style.color = isMet ? '#28a745' : '#dc3545';
                item.style.fontWeight = isMet ? '600' : '400';
            });
        }
    }
}

// Initialize the registration form when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new RegistrationForm();
});
