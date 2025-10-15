document.addEventListener('DOMContentLoaded', () => {
    const userAnswers = {};
    const questionsContainer = document.getElementById('questions');

    if (questionsContainer) {
        questionsContainer.addEventListener('click', (event) => {
            if (event.target.classList.contains('answers-button')) {
                const questionDiv = event.target.closest('.question');
                if (questionDiv) {
                    const questionText = questionDiv.querySelector('.question-description span').textContent.trim();
                    const answerText = event.target.textContent.trim();
  
                    userAnswers[questionText] = answerText;
                }
            }
        });
    }

    const toCartButton = document.getElementById('toCart');
    if (toCartButton) {
        toCartButton.addEventListener('click', () => {
            console.log('--- Відповіді користувача на квіз ---');
            console.log(userAnswers);
        });
    }

    const form = document.getElementById('userDataForm');
    if (form) {
        const deliveryButton = document.getElementById('TO_DELIVERY');
        const inputsToValidate = form.querySelectorAll('input[data-validate]');

        const validationRules = {
            name: /^[a-zA-Zа-яА-ЯàâäéèêëîïôöùûüçÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ' -]{2,}$/,
            phone: /^\d{9,15}$/,
            email: /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
            city: /.{2,}/,
            zip: /^\d{5}$/,
            address: /.{5,}/
        };

        const validateInput = (input) => {
            const ruleName = input.dataset.validate;
            const rule = validationRules[ruleName];
            const errorElement = document.getElementById(`${input.id}Invalid`);

            if (!rule || !errorElement) return true;

            const isValid = rule.test(input.value.trim());

            errorElement.style.display = isValid ? 'none' : 'block';
            
            input.parentElement.classList.toggle('valid', isValid);
            input.parentElement.classList.toggle('invalid', !isValid);

            return isValid;
        };

        inputsToValidate.forEach(input => {
            input.addEventListener('input', () => validateInput(input));
        });

        deliveryButton.addEventListener('click', (event) => {
            event.preventDefault();

            let isFormValid = true;
            inputsToValidate.forEach(input => {
                if (!validateInput(input)) {
                    isFormValid = false;
                }
            });

            if (isFormValid) {
                const formData = {};
                const allFormInputs = form.querySelectorAll('input');
                allFormInputs.forEach(input => {
                    if (input.name) {
                        formData[input.name] = input.value;
                    }
                });

                console.log('--- Дані з форми доставки (успішна валідація) ---');
                console.log(formData);                
            } else {
                console.log('Форма містить помилки. Будь ласка, виправте їх.');
            }
        });
    }
});