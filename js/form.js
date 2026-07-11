document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('quoteForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form inputs
            const nameInput = document.getElementById('fullName');
            const phoneInput = document.getElementById('phone');
            const categorySelect = document.getElementById('category');
            const messageInput = document.getElementById('message');
            
            let isValid = true;
            
            // Helper function to show/hide errors
            const setValidationError = (inputElement, errorMessage) => {
                const group = inputElement.closest('.form-group');
                let errorLabel = group.querySelector('.error-message');
                
                if (errorMessage) {
                    isValid = false;
                    inputElement.classList.add('input-error');
                    
                    if (!errorLabel) {
                        errorLabel = document.createElement('span');
                        errorLabel.className = 'error-message';
                        group.appendChild(errorLabel);
                    }
                    errorLabel.textContent = errorMessage;
                } else {
                    inputElement.classList.remove('input-error');
                    if (errorLabel) {
                        errorLabel.remove();
                    }
                }
            };
            
            // Name validation
            if (!nameInput.value.trim()) {
                setValidationError(nameInput, 'Full Name is required.');
            } else if (nameInput.value.trim().length < 3) {
                setValidationError(nameInput, 'Name must be at least 3 characters.');
            } else {
                setValidationError(nameInput, null);
            }
            
            // Phone validation
            const phoneVal = phoneInput.value.trim();
            let cleanPhone = phoneVal.replace(/\D/g, '');
            if (cleanPhone.length === 11 && cleanPhone.startsWith('0')) {
                cleanPhone = cleanPhone.substring(1);
            } else if (cleanPhone.length === 12 && cleanPhone.startsWith('91')) {
                cleanPhone = cleanPhone.substring(2);
            }
            
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneVal) {
                setValidationError(phoneInput, 'Phone Number is required.');
            } else if (!phoneRegex.test(cleanPhone)) {
                setValidationError(phoneInput, 'Please enter a valid 10-digit mobile number.');
            } else {
                setValidationError(phoneInput, null);
            }
            
            // Category validation
            if (!categorySelect.value || categorySelect.value === '') {
                setValidationError(categorySelect, 'Please select a product category.');
            } else {
                setValidationError(categorySelect, null);
            }
            
            // Message validation
            if (!messageInput.value.trim()) {
                setValidationError(messageInput, 'Please describe your requirement.');
            } else if (messageInput.value.trim().length < 10) {
                setValidationError(messageInput, 'Requirement description must be at least 10 characters.');
            } else {
                setValidationError(messageInput, null);
            }
            
            // If validation passes, show animated success state
            if (isValid) {
                const card = form.closest('.form-card');
                
                // Save original HTML structure of the card content
                const originalContent = card.innerHTML;
                
                // Inject premium success message with micro-animation
                card.innerHTML = `
                    <div class="form-success-wrapper" style="text-align: center; padding: 40px 10px; animation: fadeIn 0.4s ease-out;">
                        <div class="success-icon-badge" style="display: inline-flex; align-items: center; justify-content: center; width: 64px; height: 64px; border-radius: 50%; background-color: rgba(46, 139, 87, 0.1); color: var(--accent); font-size: 2rem; margin-bottom: 20px; animation: successBounce 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
                            <i class="ti ti-circle-check"></i>
                        </div>
                        <h3 style="color: var(--dark); font-family: 'Space Grotesk', sans-serif; font-size: 1.5rem; font-weight: 700; margin-bottom: 12px;">Inquiry Sent!</h3>
                        <p style="color: var(--muted); font-size: 0.95rem; line-height: 1.5; margin-bottom: 24px; max-width: 280px; margin-left: auto; margin-right: auto;">Thank you for reaching out, <strong>${nameInput.value.trim()}</strong>. Our team will contact you shortly.</p>
                        <button id="resetFormBtn" class="btn btn-outline" style="font-size: 0.85rem; padding: 8px 16px;">Send Another Inquiry</button>
                    </div>
                `;
                
                // Add event listener to reset the form card
                document.getElementById('resetFormBtn').addEventListener('click', () => {
                    card.innerHTML = originalContent;
                    // Re-bind submit event since innerHTML resets elements
                    document.dispatchEvent(new Event('DOMContentLoaded'));
                });
            }
        });
    }

    // Contact Quote Form Validation
    const contactForm = document.getElementById('contactQuoteForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('contactFullName');
            const phoneInput = document.getElementById('contactPhone');
            const emailInput = document.getElementById('contactEmail');
            const categorySelect = document.getElementById('contactCategory');
            const messageInput = document.getElementById('contactMessage');
            
            let isValid = true;
            
            const setValidationError = (inputElement, errorMessage) => {
                const group = inputElement.closest('.form-group');
                let errorLabel = group.querySelector('.error-message');
                
                if (errorMessage) {
                    isValid = false;
                    inputElement.classList.add('input-error');
                    
                    if (!errorLabel) {
                        errorLabel = document.createElement('span');
                        errorLabel.className = 'error-message';
                        group.appendChild(errorLabel);
                    }
                    errorLabel.textContent = errorMessage;
                } else {
                    inputElement.classList.remove('input-error');
                    if (errorLabel) {
                        errorLabel.remove();
                    }
                }
            };
            
            // Name validation
            if (!nameInput.value.trim()) {
                setValidationError(nameInput, 'Full Name is required.');
            } else if (nameInput.value.trim().length < 3) {
                setValidationError(nameInput, 'Name must be at least 3 characters.');
            } else {
                setValidationError(nameInput, null);
            }
            
            // Phone validation
            const phoneVal = phoneInput.value.trim();
            let cleanPhone = phoneVal.replace(/\D/g, '');
            if (cleanPhone.length === 11 && cleanPhone.startsWith('0')) {
                cleanPhone = cleanPhone.substring(1);
            } else if (cleanPhone.length === 12 && cleanPhone.startsWith('91')) {
                cleanPhone = cleanPhone.substring(2);
            }
            
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneVal) {
                setValidationError(phoneInput, 'Phone Number is required.');
            } else if (!phoneRegex.test(cleanPhone)) {
                setValidationError(phoneInput, 'Please enter a valid 10-digit mobile number.');
            } else {
                setValidationError(phoneInput, null);
            }
            
            // Email validation
            const emailVal = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailVal) {
                setValidationError(emailInput, 'Email Address is required.');
            } else if (!emailRegex.test(emailVal)) {
                setValidationError(emailInput, 'Please enter a valid email address.');
            } else {
                setValidationError(emailInput, null);
            }
            
            // Category validation
            if (!categorySelect.value || categorySelect.value === '') {
                setValidationError(categorySelect, 'Please select a product category.');
            } else {
                setValidationError(categorySelect, null);
            }
            
            // Message validation
            if (!messageInput.value.trim()) {
                setValidationError(messageInput, 'Please describe your requirement.');
            } else {
                setValidationError(messageInput, null);
            }
            
            if (isValid) {
                const card = contactForm.closest('.form-card');
                const originalContent = card.innerHTML;
                
                card.innerHTML = `
                    <div class="form-success-wrapper" style="text-align: center; padding: 40px 10px; animation: fadeIn 0.4s ease-out;">
                        <div class="success-icon-badge" style="display: inline-flex; align-items: center; justify-content: center; width: 64px; height: 64px; border-radius: 50%; background-color: rgba(46, 139, 87, 0.1); color: var(--accent); font-size: 2rem; margin-bottom: 20px;">
                            <i class="ti ti-circle-check"></i>
                        </div>
                        <h3 style="color: var(--dark); font-family: 'Space Grotesk', sans-serif; font-size: 1.5rem; font-weight: 700; margin-bottom: 12px;">Inquiry Sent!</h3>
                        <p style="color: var(--muted); font-size: 0.95rem; line-height: 1.5; margin-bottom: 24px; max-width: 280px; margin-left: auto; margin-right: auto;">Thank you for reaching out, <strong>${nameInput.value.trim()}</strong>. Our team will contact you shortly.</p>
                        <button id="resetContactFormBtn" class="btn btn-outline" style="font-size: 0.85rem; padding: 8px 16px;">Send Another Inquiry</button>
                    </div>
                `;
                
                document.getElementById('resetContactFormBtn').addEventListener('click', () => {
                    card.innerHTML = originalContent;
                    document.dispatchEvent(new Event('DOMContentLoaded'));
                });
            }
        });
    }

    // Restrict phone input fields to maximum 10 digits only
    const restrictPhoneField = (inputId) => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('input', (e) => {
                // Keep only digits
                let val = e.target.value.replace(/\D/g, '');
                // Max length 10
                if (val.length > 10) {
                    val = val.substring(0, 10);
                }
                e.target.value = val;
            });
        }
    };
    restrictPhoneField('phone');
    restrictPhoneField('contactPhone');
});
