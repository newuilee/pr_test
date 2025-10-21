/**
 * Form Validation Module
 * 폼 검증 기능을 담당하는 모듈
 */

export class FormValidation {
    constructor() {
        this.forms = document.querySelectorAll('form');
        this.validationRules = new Map();
        this.errorMessages = new Map();
        
        this.init();
    }

    /**
     * 폼 검증 모듈 초기화
     */
    init() {
        this.setupValidationRules();
        this.setupErrorMessages();
        this.bindFormEvents();
    }

    /**
     * 검증 규칙 설정
     */
    setupValidationRules() {
        // 이름 검증 규칙
        this.validationRules.set('name', {
            required: true,
            minLength: 2,
            maxLength: 50,
            pattern: /^[가-힣a-zA-Z\s]+$/,
            customValidation: (value) => {
                return value.trim().length >= 2;
            }
        });

        // 이메일 검증 규칙
        this.validationRules.set('email', {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            customValidation: (value) => {
                return this.isValidEmail(value);
            }
        });

        // 메시지 검증 규칙
        this.validationRules.set('message', {
            required: true,
            minLength: 10,
            maxLength: 1000,
            customValidation: (value) => {
                return value.trim().length >= 10;
            }
        });

        // 주제 검증 규칙
        this.validationRules.set('subject', {
            required: false,
            customValidation: (value) => {
                return true; // 선택사항이므로 항상 유효
            }
        });
    }

    /**
     * 에러 메시지 설정
     */
    setupErrorMessages() {
        this.errorMessages.set('name', {
            required: '이름을 입력해주세요.',
            minLength: '이름은 최소 2글자 이상 입력해주세요.',
            maxLength: '이름은 최대 50글자까지 입력 가능합니다.',
            pattern: '이름은 한글, 영문, 공백만 입력 가능합니다.',
            custom: '올바른 이름을 입력해주세요.'
        });

        this.errorMessages.set('email', {
            required: '이메일을 입력해주세요.',
            pattern: '올바른 이메일 형식을 입력해주세요.',
            custom: '유효한 이메일 주소를 입력해주세요.'
        });

        this.errorMessages.set('message', {
            required: '메시지를 입력해주세요.',
            minLength: '메시지는 최소 10글자 이상 입력해주세요.',
            maxLength: '메시지는 최대 1000글자까지 입력 가능합니다.',
            custom: '내용을 충분히 작성해주세요.'
        });
    }

    /**
     * 폼 이벤트 바인딩
     */
    bindFormEvents() {
        this.forms.forEach(form => {
            // 폼 제출 이벤트
            form.addEventListener('submit', (event) => {
                this.handleFormSubmit(event);
            });

            // 실시간 검증을 위한 입력 이벤트
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                // 포커스 아웃 시 검증
                input.addEventListener('blur', () => {
                    this.validateField(input);
                });

                // 입력 중 실시간 검증 (디바운스 적용)
                input.addEventListener('input', this.debounce(() => {
                    this.validateField(input);
                }, 300));

                // 키보드 이벤트
                input.addEventListener('keydown', (event) => {
                    this.handleKeydown(event, input);
                });
            });
        });
    }

    /**
     * 폼 제출 처리
     */
    handleFormSubmit(event) {
        event.preventDefault();
        
        const form = event.target;
        const isValid = this.validateForm(form);
        
        if (isValid) {
            this.submitForm(form);
        } else {
            this.showFormErrors(form);
            this.focusFirstError(form);
        }
    }

    /**
     * 폼 전체 검증
     */
    validateForm(form) {
        const inputs = form.querySelectorAll('input, textarea, select');
        let isFormValid = true;
        
        inputs.forEach(input => {
            const isValid = this.validateField(input);
            if (!isValid) {
                isFormValid = false;
            }
        });
        
        return isFormValid;
    }

    /**
     * 개별 필드 검증
     */
    validateField(field) {
        const fieldName = field.name;
        const fieldValue = field.value.trim();
        const rules = this.validationRules.get(fieldName);
        
        if (!rules) {
            return true; // 규칙이 없으면 유효한 것으로 처리
        }
        
        const errors = [];
        
        // 필수 입력 검증
        if (rules.required && !fieldValue) {
            errors.push('required');
        }
        
        // 값이 있는 경우에만 추가 검증 수행
        if (fieldValue) {
            // 최소 길이 검증
            if (rules.minLength && fieldValue.length < rules.minLength) {
                errors.push('minLength');
            }
            
            // 최대 길이 검증
            if (rules.maxLength && fieldValue.length > rules.maxLength) {
                errors.push('maxLength');
            }
            
            // 패턴 검증
            if (rules.pattern && !rules.pattern.test(fieldValue)) {
                errors.push('pattern');
            }
            
            // 커스텀 검증
            if (rules.customValidation && !rules.customValidation(fieldValue)) {
                errors.push('custom');
            }
        }
        
        // 검증 결과 처리
        if (errors.length > 0) {
            this.showFieldError(field, errors[0]);
            return false;
        } else {
            this.clearFieldError(field);
            return true;
        }
    }

    /**
     * 필드 에러 표시
     */
    showFieldError(field, errorType) {
        const fieldName = field.name;
        const errorMessages = this.errorMessages.get(fieldName);
        
        if (!errorMessages) {
            return;
        }
        
        const errorMessage = errorMessages[errorType] || '입력값이 올바르지 않습니다.';
        
        // 에러 메시지 요소 찾기 또는 생성
        let errorElement = field.parentElement.querySelector('.form__error');
        
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'form__error';
            errorElement.setAttribute('aria-live', 'polite');
            field.parentElement.appendChild(errorElement);
        }
        
        // 에러 메시지 설정
        errorElement.textContent = errorMessage;
        errorElement.style.display = 'block';
        
        // 필드 스타일 변경
        field.classList.add('form__input--error');
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', `${fieldName}-error`);
        
        // 애니메이션 효과
        field.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            field.style.animation = '';
        }, 500);
    }

    /**
     * 필드 에러 제거
     */
    clearFieldError(field) {
        const errorElement = field.parentElement.querySelector('.form__error');
        
        if (errorElement) {
            errorElement.style.display = 'none';
        }
        
        // 필드 스타일 복원
        field.classList.remove('form__input--error');
        field.setAttribute('aria-invalid', 'false');
        
        // 성공 상태 표시 (선택사항)
        if (field.value.trim()) {
            field.classList.add('form__input--success');
        }
    }

    /**
     * 폼 에러 표시
     */
    showFormErrors(form) {
        const invalidFields = form.querySelectorAll('.form__input--error');
        
        if (invalidFields.length > 0) {
            // 폼 상단에 에러 요약 표시
            this.showFormErrorSummary(form, invalidFields.length);
        }
    }

    /**
     * 폼 에러 요약 표시
     */
    showFormErrorSummary(form, errorCount) {
        let summaryElement = form.querySelector('.form__error-summary');
        
        if (!summaryElement) {
            summaryElement = document.createElement('div');
            summaryElement.className = 'form__error-summary error-message';
            form.insertBefore(summaryElement, form.firstChild);
        }
        
        summaryElement.textContent = `${errorCount}개의 입력 항목에 오류가 있습니다. 아래 항목들을 확인해주세요.`;
        summaryElement.style.display = 'block';
        
        // 5초 후 자동 숨김
        setTimeout(() => {
            summaryElement.style.display = 'none';
        }, 5000);
    }

    /**
     * 첫 번째 에러 필드에 포커스
     */
    focusFirstError(form) {
        const firstError = form.querySelector('.form__input--error');
        
        if (firstError) {
            firstError.focus();
            firstError.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    }

    /**
     * 폼 제출 처리
     */
    async submitForm(form) {
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // 제출 버튼 비활성화 및 로딩 상태 표시
        submitButton.disabled = true;
        submitButton.textContent = '전송 중...';
        submitButton.classList.add('btn--loading');
        
        try {
            // 폼 데이터 수집
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            
            // 제출 시뮬레이션 (실제로는 서버로 전송)
            const response = await this.simulateFormSubmission(data);
            
            if (response.success) {
                this.showSuccessMessage(form);
                form.reset();
                this.clearAllFieldErrors(form);
            } else {
                this.showErrorMessage(form, response.message);
            }
            
        } catch (error) {
            console.error('폼 제출 오류:', error);
            this.showErrorMessage(form, '전송 중 오류가 발생했습니다. 다시 시도해주세요.');
        } finally {
            // 제출 버튼 상태 복원
            submitButton.disabled = false;
            submitButton.textContent = originalText;
            submitButton.classList.remove('btn--loading');
        }
    }

    /**
     * 폼 제출 시뮬레이션
     */
    async simulateFormSubmission(data) {
        // 실제 구현에서는 fetch API를 사용하여 서버로 전송
        return new Promise((resolve) => {
            setTimeout(() => {
                // 성공 시뮬레이션
                resolve({
                    success: true,
                    message: '메시지가 성공적으로 전송되었습니다.'
                });
            }, 2000);
        });
    }

    /**
     * 성공 메시지 표시
     */
    showSuccessMessage(form) {
        const successElement = document.createElement('div');
        successElement.className = 'success-message';
        successElement.textContent = '커피챗 요청이 성공적으로 전송되었습니다! 곧 연락드리겠습니다.';
        
        form.insertBefore(successElement, form.firstChild);
        
        // 5초 후 자동 제거
        setTimeout(() => {
            successElement.remove();
        }, 5000);
    }

    /**
     * 에러 메시지 표시
     */
    showErrorMessage(form, message) {
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        
        form.insertBefore(errorElement, form.firstChild);
        
        // 5초 후 자동 제거
        setTimeout(() => {
            errorElement.remove();
        }, 5000);
    }

    /**
     * 모든 필드 에러 제거
     */
    clearAllFieldErrors(form) {
        const errorFields = form.querySelectorAll('.form__input--error');
        errorFields.forEach(field => {
            this.clearFieldError(field);
        });
        
        const errorSummary = form.querySelector('.form__error-summary');
        if (errorSummary) {
            errorSummary.remove();
        }
    }

    /**
     * 키보드 이벤트 처리
     */
    handleKeydown(event, field) {
        // Enter 키로 다음 필드로 이동
        if (event.key === 'Enter' && field.tagName !== 'TEXTAREA') {
            event.preventDefault();
            this.focusNextField(field);
        }
        
        // Escape 키로 에러 메시지 제거
        if (event.key === 'Escape') {
            this.clearFieldError(field);
        }
    }

    /**
     * 다음 필드로 포커스 이동
     */
    focusNextField(currentField) {
        const form = currentField.closest('form');
        const fields = form.querySelectorAll('input, textarea, select');
        const currentIndex = Array.from(fields).indexOf(currentField);
        
        if (currentIndex < fields.length - 1) {
            fields[currentIndex + 1].focus();
        }
    }

    /**
     * 이메일 유효성 검사
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * 디바운스 함수
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /**
     * 모듈 정리
     */
    destroy() {
        this.forms.forEach(form => {
            form.removeEventListener('submit', this.handleFormSubmit);
            
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                input.removeEventListener('blur', this.validateField);
                input.removeEventListener('input', this.debounce);
                input.removeEventListener('keydown', this.handleKeydown);
            });
        });
    }
}
