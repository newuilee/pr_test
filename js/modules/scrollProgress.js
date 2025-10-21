/**
 * Scroll Progress Module
 * 스크롤 진행률 표시 기능을 담당하는 모듈
 */

export class ScrollProgress {
    constructor() {
        this.progressBar = document.querySelector('.scroll-progress');
        this.isVisible = false;
        
        this.init();
    }

    /**
     * 스크롤 진행률 모듈 초기화
     */
    init() {
        if (!this.progressBar) {
            console.warn('스크롤 진행률 바 요소를 찾을 수 없습니다.');
            return;
        }

        this.bindEvents();
        this.updateProgress();
    }

    /**
     * 이벤트 바인딩
     */
    bindEvents() {
        // 스크롤 이벤트
        window.addEventListener('scroll', this.throttle(this.handleScroll.bind(this), 16));
        
        // 리사이즈 이벤트
        window.addEventListener('resize', this.debounce(this.handleResize.bind(this), 250));
        
        // 페이지 로드 이벤트
        window.addEventListener('load', this.updateProgress.bind(this));
    }

    /**
     * 스크롤 이벤트 처리
     */
    handleScroll() {
        this.updateProgress();
        this.toggleVisibility();
    }

    /**
     * 진행률 업데이트
     */
    updateProgress() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;
        
        // 진행률 바 너비 업데이트
        this.progressBar.style.width = `${Math.min(100, Math.max(0, scrollPercent))}%`;
        
        // ARIA 속성 업데이트
        this.progressBar.setAttribute('aria-valuenow', Math.round(scrollPercent));
        this.progressBar.setAttribute('aria-valuetext', `페이지 스크롤 진행률: ${Math.round(scrollPercent)}%`);
        
        // 진행률에 따른 색상 변경
        this.updateProgressColor(scrollPercent);
    }

    /**
     * 진행률에 따른 색상 업데이트
     */
    updateProgressColor(scrollPercent) {
        // 기본 그라디언트에서 진행률에 따라 색상 변경
        if (scrollPercent < 25) {
            this.progressBar.style.background = 'linear-gradient(90deg, #2563eb, #3b82f6)';
        } else if (scrollPercent < 50) {
            this.progressBar.style.background = 'linear-gradient(90deg, #2563eb, #f59e0b)';
        } else if (scrollPercent < 75) {
            this.progressBar.style.background = 'linear-gradient(90deg, #f59e0b, #ef4444)';
        } else {
            this.progressBar.style.background = 'linear-gradient(90deg, #ef4444, #dc2626)';
        }
    }

    /**
     * 진행률 바 표시/숨김 토글
     */
    toggleVisibility() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const shouldShow = scrollTop > 100;
        
        if (shouldShow && !this.isVisible) {
            this.showProgressBar();
        } else if (!shouldShow && this.isVisible) {
            this.hideProgressBar();
        }
    }

    /**
     * 진행률 바 표시
     */
    showProgressBar() {
        this.progressBar.style.opacity = '1';
        this.progressBar.style.visibility = 'visible';
        this.isVisible = true;
        
        // 애니메이션 효과
        this.progressBar.style.transform = 'translateY(0)';
    }

    /**
     * 진행률 바 숨김
     */
    hideProgressBar() {
        this.progressBar.style.opacity = '0';
        this.progressBar.style.visibility = 'hidden';
        this.isVisible = false;
        
        // 애니메이션 효과
        this.progressBar.style.transform = 'translateY(-3px)';
    }

    /**
     * 윈도우 리사이즈 처리
     */
    handleResize() {
        // 리사이즈 후 진행률 재계산
        setTimeout(() => {
            this.updateProgress();
        }, 100);
    }

    /**
     * 진행률 바 애니메이션 효과 추가
     */
    addAnimationEffects() {
        // 호버 효과
        this.progressBar.addEventListener('mouseenter', () => {
            if (this.isVisible) {
                this.progressBar.style.height = '6px';
                this.progressBar.style.transform = 'translateY(0)';
            }
        });
        
        this.progressBar.addEventListener('mouseleave', () => {
            if (this.isVisible) {
                this.progressBar.style.height = '3px';
            }
        });
        
        // 클릭으로 페이지 상단으로 이동
        this.progressBar.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // 접근성을 위한 키보드 이벤트
        this.progressBar.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    }

    /**
     * 진행률 바 커스터마이징 옵션
     */
    customize(options = {}) {
        const defaultOptions = {
            height: '3px',
            color: 'linear-gradient(90deg, #2563eb, #f59e0b)',
            position: 'top',
            zIndex: '1060',
            showOnScroll: 100,
            smoothTransition: true
        };
        
        const config = { ...defaultOptions, ...options };
        
        // 스타일 적용
        this.progressBar.style.height = config.height;
        this.progressBar.style.background = config.color;
        this.progressBar.style.zIndex = config.zIndex;
        
        if (config.smoothTransition) {
            this.progressBar.style.transition = 'all 0.3s ease-in-out';
        }
    }

    /**
     * 진행률 바 상태 가져오기
     */
    getProgress() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;
        
        return {
            scrollTop,
            scrollHeight,
            scrollPercent: Math.min(100, Math.max(0, scrollPercent)),
            isVisible: this.isVisible
        };
    }

    /**
     * 특정 위치로 스크롤
     */
    scrollToPosition(percent) {
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const targetScrollTop = (percent / 100) * scrollHeight;
        
        window.scrollTo({
            top: targetScrollTop,
            behavior: 'smooth'
        });
    }

    /**
     * 스크롤 이벤트 최적화를 위한 throttle 함수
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
     * 모듈 정리
     */
    destroy() {
        window.removeEventListener('scroll', this.handleScroll);
        window.removeEventListener('resize', this.handleResize);
        window.removeEventListener('load', this.updateProgress);
        
        // 이벤트 리스너 제거
        this.progressBar.removeEventListener('mouseenter', this.showProgressBar);
        this.progressBar.removeEventListener('mouseleave', this.hideProgressBar);
        this.progressBar.removeEventListener('click', this.scrollToTop);
        this.progressBar.removeEventListener('keydown', this.handleKeydown);
    }
}
