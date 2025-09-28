document.addEventListener('DOMContentLoaded', function () {
    // Estado actual del formulario
    let currentStep = 1;

    // Elementos del DOM para los pasos
    const stepContents = {
        1: document.getElementById('step-content-1'),
        2: document.getElementById('step-content-2'),
        3: document.getElementById('step-content-3'),
    };

    // Elementos del DOM para los indicadores de progreso
    const stepIndicators = {
        1: document.getElementById('step-indicator-1'),
        2: document.getElementById('step-indicator-2'),
        3: document.getElementById('step-indicator-3'),
    };
    const stepLabels = {
        1: document.getElementById('step-label-1'),
        2: document.getElementById('step-label-2'),
        3: document.getElementById('step-label-3'),
    };
    const stepLines = {
        1: document.getElementById('step-line-1'),
        2: document.getElementById('step-line-2'),
    };

    // Botones de navegación
    const nextButton1 = document.getElementById('next-step-1');
    const nextButton2 = document.getElementById('next-step-2');
    const nextButton3 = document.getElementById('next-step-3');

    // Función para actualizar la interfaz de usuario según el paso actual
    const updateUI = () => {
        // Ocultar todos los contenidos de los pasos
        Object.values(stepContents).forEach(content => content.classList.add('hidden'));
        
        // Mostrar el contenido del paso actual con una animación
        if (stepContents[currentStep]) {
            stepContents[currentStep].classList.remove('hidden');
            stepContents[currentStep].classList.add('fade-in');
        }

        // Actualizar los indicadores de progreso
        for (let i = 1; i <= 3; i++) {
            const indicator = stepIndicators[i];
            const label = stepLabels[i];
            const line = stepLines[i - 1];

            // Resetear clases
            indicator.classList.remove('active', 'completed');
            label.classList.remove('active', 'completed');
            if (line) line.classList.remove('completed');

            if (i < currentStep) {
                // Pasos completados
                indicator.classList.add('completed');
                label.classList.add('completed');
                if (line) line.classList.add('completed');
            } else if (i === currentStep) {
                // Paso actual
                indicator.classList.add('active');
                label.classList.add('active');
            }
        }
    };
    
    // Event Listeners para los botones
    nextButton1.addEventListener('click', (e) => {
        e.preventDefault();
        // Validar correo antes de pasar (opcional)
        currentStep = 2;
        updateUI();
    });

    nextButton2.addEventListener('click', (e) => {
        e.preventDefault();
        // Validar código antes de pasar (opcional)
        currentStep = 3;
        updateUI();
    });
    
    nextButton3.addEventListener('click', (e) => {
        e.preventDefault();
        // Validar contraseñas antes de finalizar (opcional)
        // Aquí iría la lógica para enviar el formulario final
        alert('¡Contraseña actualizada con éxito!');
        // Opcionalmente, redirigir al inicio de sesión
        // window.location.href = '/login.html';
    });

    // Inicializar la UI en el primer paso
    updateUI();
});
