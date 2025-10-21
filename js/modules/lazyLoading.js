/**
 * Lazy Loading Module
 * 이미지 지연 로딩 기능을 담당하는 모듈
 */

export class LazyLoading {
    constructor() {
        this.images = document.querySelectorAll('img[loading="lazy"]');
        this.imageObserver = null;
        this.loadedImages = new Set();
        
        this.init();
    }

    /**
     * 지연 로딩 모듈 초기화
     */
    init() {
        // Intersection Observer 지원 확인
        if ('IntersectionObserver' in window) {
            this.setupIntersectionObserver();
        } else {
            // 폴백: 모든 이미지 즉시 로드
            this.loadAllImages();
        }
        
        // 이미지 로드 이벤트 바인딩
        this.bindImageEvents();
    }

    /**
     * Intersection Observer 설정
     */
    setupIntersectionObserver() {
        const options = {
            root: null,
            rootMargin: '50px', // 뷰포트 밖 50px 전에 로딩 시작
            threshold: 0.1
        };

        this.imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.loadImage(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, options);

        // 모든 이미지 관찰 시작
        this.images.forEach(img => {
            this.imageObserver.observe(img);
        });
    }

    /**
     * 이미지 로드
     */
    loadImage(img) {
        if (this.loadedImages.has(img.src)) {
            return;
        }

        // 이미지가 이미 로드된 경우
        if (img.complete && img.naturalHeight !== 0) {
            this.onImageLoad(img);
            return;
        }

        // 로딩 상태 표시
        this.showLoadingState(img);

        // 이미지 로드 이벤트 리스너 추가
        img.addEventListener('load', () => this.onImageLoad(img));
        img.addEventListener('error', () => this.onImageError(img));

        // 이미지 소스 설정 (data-src가 있는 경우)
        if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        }

        // 이미지 로드 시작
        if (!img.src) {
            console.warn('이미지에 src 또는 data-src 속성이 없습니다:', img);
        }
    }

    /**
     * 이미지 로드 완료 처리
     */
    onImageLoad(img) {
        this.loadedImages.add(img.src);
        
        // 로딩 상태 제거
        this.hideLoadingState(img);
        
        // 페이드인 애니메이션
        this.fadeInImage(img);
        
        // 커스텀 이벤트 발생
        img.dispatchEvent(new CustomEvent('lazyLoaded', {
            detail: { image: img }
        }));
    }

    /**
     * 이미지 로드 에러 처리
     */
    onImageError(img) {
        console.error('이미지 로드 실패:', img.src);
        
        // 로딩 상태 제거
        this.hideLoadingState(img);
        
        // 에러 상태 표시
        this.showErrorState(img);
        
        // 커스텀 이벤트 발생
        img.dispatchEvent(new CustomEvent('lazyError', {
            detail: { image: img, error: 'Failed to load image' }
        }));
    }

    /**
     * 로딩 상태 표시
     */
    showLoadingState(img) {
        // 로딩 스피너 추가
        const spinner = document.createElement('div');
        spinner.className = 'image-loading-spinner';
        spinner.innerHTML = '<div class="loading-spinner"></div>';
        
        // 이미지 컨테이너에 추가
        const container = img.parentElement;
        if (container) {
            container.style.position = 'relative';
            container.appendChild(spinner);
        }
        
        // 이미지 투명도 설정
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease-in-out';
    }

    /**
     * 로딩 상태 숨김
     */
    hideLoadingState(img) {
        const container = img.parentElement;
        const spinner = container?.querySelector('.image-loading-spinner');
        
        if (spinner) {
            spinner.remove();
        }
    }

    /**
     * 에러 상태 표시
     */
    showErrorState(img) {
        // 에러 플레이스홀더 생성
        const placeholder = document.createElement('div');
        placeholder.className = 'image-error-placeholder';
        placeholder.innerHTML = `
            <div class="error-content">
                <span class="error-icon">🖼️</span>
                <span class="error-text">이미지를 불러올 수 없습니다</span>
            </div>
        `;
        
        // 이미지 대체
        const container = img.parentElement;
        if (container) {
            container.replaceChild(placeholder, img);
        }
    }

    /**
     * 이미지 페이드인 애니메이션
     */
    fadeInImage(img) {
        img.style.opacity = '1';
        
        // 애니메이션 완료 후 스타일 정리
        setTimeout(() => {
            img.style.transition = '';
        }, 300);
    }

    /**
     * 모든 이미지 즉시 로드 (폴백)
     */
    loadAllImages() {
        console.warn('IntersectionObserver를 지원하지 않아 모든 이미지를 즉시 로드합니다.');
        
        this.images.forEach(img => {
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            this.onImageLoad(img);
        });
    }

    /**
     * 이미지 이벤트 바인딩
     */
    bindImageEvents() {
        // 이미지 로드 성공 이벤트
        document.addEventListener('lazyLoaded', (event) => {
            const img = event.detail.image;
            this.handleImageLoaded(img);
        });
        
        // 이미지 로드 에러 이벤트
        document.addEventListener('lazyError', (event) => {
            const img = event.detail.image;
            this.handleImageError(img);
        });
    }

    /**
     * 이미지 로드 성공 처리
     */
    handleImageLoaded(img) {
        // 이미지 로드 성공 통계 업데이트
        this.updateLoadingStats('loaded');
        
        // 이미지 최적화 (필요한 경우)
        this.optimizeImage(img);
    }

    /**
     * 이미지 로드 에러 처리
     */
    handleImageError(img) {
        // 이미지 로드 에러 통계 업데이트
        this.updateLoadingStats('error');
        
        // 에러 리포팅 (필요한 경우)
        this.reportError(img);
    }

    /**
     * 이미지 최적화
     */
    optimizeImage(img) {
        // 이미지 크기 최적화
        if (img.naturalWidth > img.width * 2) {
            console.warn('이미지가 표시 크기보다 너무 큽니다:', img.src);
        }
        
        // WebP 형식 지원 확인 및 변환 (필요한 경우)
        if (this.supportsWebP() && !img.src.includes('.webp')) {
            // WebP 변환 로직 (서버 측에서 처리 권장)
        }
    }

    /**
     * WebP 지원 확인
     */
    supportsWebP() {
        const canvas = document.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;
        return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    }

    /**
     * 로딩 통계 업데이트
     */
    updateLoadingStats(type) {
        // 로딩 통계를 위한 커스텀 이벤트 발생
        window.dispatchEvent(new CustomEvent('lazyLoadingStats', {
            detail: { type, timestamp: Date.now() }
        }));
    }

    /**
     * 에러 리포팅
     */
    reportError(img) {
        // 에러 정보 수집
        const errorInfo = {
            src: img.src,
            alt: img.alt,
            timestamp: Date.now(),
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        // 에러 리포팅 (Google Analytics 등)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'image_load_error', {
                'custom_map': {
                    'image_src': img.src,
                    'image_alt': img.alt
                }
            });
        }
        
        console.error('이미지 로드 에러:', errorInfo);
    }

    /**
     * 동적으로 추가된 이미지 처리
     */
    observeNewImages() {
        const newImages = document.querySelectorAll('img[loading="lazy"]:not([data-lazy-observed])');
        
        newImages.forEach(img => {
            img.setAttribute('data-lazy-observed', 'true');
            
            if (this.imageObserver) {
                this.imageObserver.observe(img);
            } else {
                this.loadImage(img);
            }
        });
    }

    /**
     * 모든 이미지 강제 로드
     */
    forceLoadAllImages() {
        this.images.forEach(img => {
            this.loadImage(img);
        });
    }

    /**
     * 모듈 정리
     */
    destroy() {
        if (this.imageObserver) {
            this.imageObserver.disconnect();
        }
        
        // 이벤트 리스너 제거
        this.images.forEach(img => {
            img.removeEventListener('load', this.onImageLoad);
            img.removeEventListener('error', this.onImageError);
        });
    }
}
