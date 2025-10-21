/**
 * Animations Module
 * 스크롤 애니메이션 및 인터랙션 효과를 담당하는 모듈
 */

export class Animations {
    constructor() {
        this.animationObserver = null;
        this.animatedElements = new Set();
        this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        this.init();
    }

    /**
     * 애니메이션 모듈 초기화
     */
    init() {
        // 사용자 애니메이션 설정 확인
        this.checkUserPreferences();
        
        // Intersection Observer 설정
        this.setupIntersectionObserver();
        
        // 애니메이션 대상 요소 설정
        this.setupAnimationTargets();
        
        // 이벤트 바인딩
        this.bindEvents();
    }

    /**
     * 사용자 애니메이션 설정 확인
     */
    checkUserPreferences() {
        // 애니메이션 감소 설정 확인
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        mediaQuery.addEventListener('change', (e) => {
            this.reducedMotion = e.matches;
            if (this.reducedMotion) {
                this.disableAllAnimations();
            } else {
                this.enableAllAnimations();
            }
        });
    }

    /**
     * Intersection Observer 설정
     */
    setupIntersectionObserver() {
        if (this.reducedMotion) {
            return; // 애니메이션 감소 설정 시 스크롤 애니메이션 비활성화
        }

        const options = {
            root: null,
            rootMargin: '0px 0px -50px 0px', // 요소가 뷰포트 하단 50px 지점에 도달하면 트리거
            threshold: 0.1
        };

        this.animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerAnimation(entry.target);
                }
            });
        }, options);
    }

    /**
     * 애니메이션 대상 요소 설정
     */
    setupAnimationTargets() {
        // 스크롤 애니메이션 대상 요소들
        const targets = {
            fadeInUp: document.querySelectorAll('.animate-on-scroll'),
            fadeInLeft: document.querySelectorAll('.animate-on-scroll--left'),
            fadeInRight: document.querySelectorAll('.animate-on-scroll--right'),
            scaleIn: document.querySelectorAll('.animate-on-scroll--scale')
        };

        // 각 대상 요소에 애니메이션 클래스 추가
        Object.entries(targets).forEach(([animationType, elements]) => {
            elements.forEach(element => {
                element.classList.add(animationType);
                if (this.animationObserver) {
                    this.animationObserver.observe(element);
                }
            });
        });

        // 페이지 로드 애니메이션
        this.setupPageLoadAnimations();
        
        // 호버 애니메이션
        this.setupHoverAnimations();
    }

    /**
     * 페이지 로드 애니메이션 설정
     */
    setupPageLoadAnimations() {
        // Hero 섹션 애니메이션
        const heroTitle = document.querySelector('.hero__title');
        const heroSubtitle = document.querySelector('.hero__subtitle');
        const heroActions = document.querySelector('.hero__actions');
        const heroImage = document.querySelector('.hero__image');

        if (heroTitle) {
            setTimeout(() => heroTitle.classList.add('animate-fade-in-down'), 100);
        }
        if (heroSubtitle) {
            setTimeout(() => heroSubtitle.classList.add('animate-fade-in-up'), 300);
        }
        if (heroActions) {
            setTimeout(() => heroActions.classList.add('animate-fade-in-up'), 500);
        }
        if (heroImage) {
            setTimeout(() => heroImage.classList.add('animate-fade-in-right'), 700);
        }
    }

    /**
     * 호버 애니메이션 설정
     */
    setupHoverAnimations() {
        // 포트폴리오 아이템 호버 효과
        const portfolioItems = document.querySelectorAll('.portfolio__item');
        portfolioItems.forEach(item => {
            item.classList.add('hover-lift');
        });

        // 버튼 호버 효과
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            if (!button.classList.contains('btn--text')) {
                button.classList.add('hover-lift');
            }
        });

        // 특징 아이템 호버 효과
        const featureItems = document.querySelectorAll('.feature__item');
        featureItems.forEach(item => {
            item.classList.add('hover-lift');
        });
    }

    /**
     * 애니메이션 트리거
     */
    triggerAnimation(element) {
        if (this.animatedElements.has(element)) {
            return; // 이미 애니메이션된 요소는 스킵
        }

        this.animatedElements.add(element);
        
        // 애니메이션 클래스에 따른 효과 적용
        if (element.classList.contains('animate-on-scroll')) {
            element.classList.add('animate-on-scroll--visible');
        } else if (element.classList.contains('animate-on-scroll--left')) {
            element.classList.add('animate-on-scroll--visible');
        } else if (element.classList.contains('animate-on-scroll--right')) {
            element.classList.add('animate-on-scroll--visible');
        } else if (element.classList.contains('animate-on-scroll--scale')) {
            element.classList.add('animate-on-scroll--visible');
        }

        // 커스텀 이벤트 발생
        element.dispatchEvent(new CustomEvent('animationTriggered', {
            detail: { element, animationType: this.getAnimationType(element) }
        }));
    }

    /**
     * 애니메이션 타입 확인
     */
    getAnimationType(element) {
        if (element.classList.contains('animate-on-scroll--left')) return 'fadeInLeft';
        if (element.classList.contains('animate-on-scroll--right')) return 'fadeInRight';
        if (element.classList.contains('animate-on-scroll--scale')) return 'scaleIn';
        return 'fadeInUp';
    }

    /**
     * 스태거 애니메이션 (순차적 애니메이션)
     */
    setupStaggerAnimation(container, selector, delay = 100) {
        const elements = container.querySelectorAll(selector);
        
        elements.forEach((element, index) => {
            element.style.animationDelay = `${index * delay}ms`;
        });
    }

    /**
     * 타이핑 애니메이션
     */
    createTypingAnimation(element, text, speed = 50) {
        element.textContent = '';
        let index = 0;
        
        const typeInterval = setInterval(() => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
            } else {
                clearInterval(typeInterval);
            }
        }, speed);
        
        return typeInterval;
    }

    /**
     * 카운터 애니메이션
     */
    createCounterAnimation(element, targetValue, duration = 2000) {
        const startValue = 0;
        const increment = targetValue / (duration / 16); // 60fps 기준
        let currentValue = startValue;
        
        const counterInterval = setInterval(() => {
            currentValue += increment;
            if (currentValue >= targetValue) {
                currentValue = targetValue;
                clearInterval(counterInterval);
            }
            element.textContent = Math.floor(currentValue);
        }, 16);
        
        return counterInterval;
    }

    /**
     * 패럴랙스 효과
     */
    setupParallaxEffect() {
        if (this.reducedMotion) return;

        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.parallax || 0.5;
            
            window.addEventListener('scroll', this.throttle(() => {
                const scrolled = window.pageYOffset;
                const rect = element.getBoundingClientRect();
                const elementTop = rect.top + scrolled;
                const elementHeight = rect.height;
                
                if (scrolled + window.innerHeight > elementTop && scrolled < elementTop + elementHeight) {
                    const yPos = -(scrolled - elementTop) * speed;
                    element.style.transform = `translateY(${yPos}px)`;
                }
            }, 16));
        });
    }

    /**
     * 마우스 팔로우 효과
     */
    setupMouseFollowEffect() {
        if (this.reducedMotion) return;

        const followElements = document.querySelectorAll('[data-mouse-follow]');
        
        followElements.forEach(element => {
            document.addEventListener('mousemove', (event) => {
                const rect = element.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const deltaX = (event.clientX - centerX) * 0.1;
                const deltaY = (event.clientY - centerY) * 0.1;
                
                element.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
            });
        });
    }

    /**
     * 모든 애니메이션 비활성화
     */
    disableAllAnimations() {
        document.body.classList.add('no-animations');
        
        // 모든 애니메이션 요소 즉시 표시
        const animatedElements = document.querySelectorAll('[class*="animate-"]');
        animatedElements.forEach(element => {
            element.style.opacity = '1';
            element.style.transform = 'none';
            element.style.animation = 'none';
        });
    }

    /**
     * 모든 애니메이션 활성화
     */
    enableAllAnimations() {
        document.body.classList.remove('no-animations');
    }

    /**
     * 이벤트 바인딩
     */
    bindEvents() {
        // 페이지 로드 완료 이벤트
        window.addEventListener('pageLoaded', () => {
            this.onPageLoaded();
        });
        
        // 윈도우 리사이즈 이벤트
        window.addEventListener('resize', this.debounce(() => {
            this.handleResize();
        }, 250));
    }

    /**
     * 페이지 로드 완료 처리
     */
    onPageLoaded() {
        // 추가 애니메이션 설정
        this.setupParallaxEffect();
        this.setupMouseFollowEffect();
        
        // 스태거 애니메이션 적용
        const portfolioGrid = document.querySelector('.portfolio__grid');
        if (portfolioGrid) {
            this.setupStaggerAnimation(portfolioGrid, '.portfolio__item', 150);
        }
        
        const featureContainer = document.querySelector('.vibe-coding__features');
        if (featureContainer) {
            this.setupStaggerAnimation(featureContainer, '.feature__item', 200);
        }
    }

    /**
     * 윈도우 리사이즈 처리
     */
    handleResize() {
        // 패럴랙스 요소 위치 재계산
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        parallaxElements.forEach(element => {
            element.style.transform = 'none';
        });
    }

    /**
     * 애니메이션 성능 최적화를 위한 throttle 함수
     */
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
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
     * 애니메이션 통계 수집
     */
    collectAnimationStats() {
        const stats = {
            totalAnimatedElements: this.animatedElements.size,
            reducedMotionEnabled: this.reducedMotion,
            observerActive: !!this.animationObserver
        };
        
        // 커스텀 이벤트로 통계 전달
        window.dispatchEvent(new CustomEvent('animationStats', {
            detail: stats
        }));
        
        return stats;
    }

    /**
     * 모듈 정리
     */
    destroy() {
        if (this.animationObserver) {
            this.animationObserver.disconnect();
        }
        
        // 모든 애니메이션 클래스 제거
        const animatedElements = document.querySelectorAll('[class*="animate-"]');
        animatedElements.forEach(element => {
            element.classList.remove(
                'animate-on-scroll',
                'animate-on-scroll--left',
                'animate-on-scroll--right',
                'animate-on-scroll--scale',
                'animate-on-scroll--visible'
            );
        });
        
        // 이벤트 리스너 제거
        window.removeEventListener('pageLoaded', this.onPageLoaded);
        window.removeEventListener('resize', this.handleResize);
    }
}
