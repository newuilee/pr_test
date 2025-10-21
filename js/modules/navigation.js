/**
 * Navigation Module
 * 네비게이션 기능을 담당하는 모듈
 */

export class Navigation {
    constructor() {
        this.header = document.querySelector('.header');
        this.navToggle = document.querySelector('.nav__toggle');
        this.navMenu = document.querySelector('.nav__menu');
        this.navLinks = document.querySelectorAll('.nav__link');
        this.isMenuOpen = false;
        
        this.init();
    }

    /**
     * 네비게이션 모듈 초기화
     */
    init() {
        this.bindEvents();
        this.handleScroll();
        this.setupSmoothScrolling();
        this.setupActiveLinks();
    }

    /**
     * 이벤트 바인딩
     */
    bindEvents() {
        // 스크롤 이벤트
        window.addEventListener('scroll', this.throttle(this.handleScroll.bind(this), 16));
        
        // 모바일 메뉴 토글
        if (this.navToggle) {
            this.navToggle.addEventListener('click', this.toggleMenu.bind(this));
        }
        
        // 네비게이션 링크 클릭
        this.navLinks.forEach(link => {
            link.addEventListener('click', this.handleNavLinkClick.bind(this));
        });
        
        // 외부 클릭으로 메뉴 닫기
        document.addEventListener('click', this.handleOutsideClick.bind(this));
        
        // ESC 키로 메뉴 닫기
        document.addEventListener('keydown', this.handleKeydown.bind(this));
        
        // 윈도우 리사이즈 이벤트
        window.addEventListener('resize', this.handleResize.bind(this));
    }

    /**
     * 스크롤 처리
     */
    handleScroll() {
        const scrollY = window.scrollY;
        
        // 헤더 스타일 변경
        if (scrollY > 50) {
            this.header.classList.add('header--scrolled');
        } else {
            this.header.classList.remove('header--scrolled');
        }
        
        // 현재 섹션 하이라이트
        this.highlightCurrentSection();
    }

    /**
     * 현재 섹션 하이라이트
     */
    highlightCurrentSection() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                // 모든 링크에서 active 클래스 제거
                this.navLinks.forEach(link => link.classList.remove('nav__link--active'));
                
                // 현재 섹션에 해당하는 링크에 active 클래스 추가
                if (correspondingLink) {
                    correspondingLink.classList.add('nav__link--active');
                }
            }
        });
    }

    /**
     * 모바일 메뉴 토글
     */
    toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
        
        // ARIA 속성 업데이트
        this.navToggle.setAttribute('aria-expanded', this.isMenuOpen);
        
        // 클래스 토글
        this.navMenu.classList.toggle('nav__menu--open');
        this.navToggle.classList.toggle('nav__toggle--open');
        
        // 스크롤 방지
        document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
        
        // 포커스 관리
        if (this.isMenuOpen) {
            this.navMenu.focus();
        }
    }

    /**
     * 네비게이션 링크 클릭 처리
     */
    handleNavLinkClick(event) {
        const href = event.target.getAttribute('href');
        
        // 앵커 링크인 경우
        if (href && href.startsWith('#')) {
            event.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // 부드러운 스크롤
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // 모바일 메뉴가 열려있으면 닫기
                if (this.isMenuOpen) {
                    this.closeMenu();
                }
                
                // 포커스 이동
                setTimeout(() => {
                    targetElement.focus();
                }, 300);
            }
        }
    }

    /**
     * 외부 클릭 처리
     */
    handleOutsideClick(event) {
        if (this.isMenuOpen && 
            !this.navMenu.contains(event.target) && 
            !this.navToggle.contains(event.target)) {
            this.closeMenu();
        }
    }

    /**
     * 키보드 이벤트 처리
     */
    handleKeydown(event) {
        // ESC 키로 메뉴 닫기
        if (event.key === 'Escape' && this.isMenuOpen) {
            this.closeMenu();
        }
        
        // Tab 키로 메뉴 내에서 포커스 순환
        if (event.key === 'Tab' && this.isMenuOpen) {
            this.handleMenuTabNavigation(event);
        }
    }

    /**
     * 메뉴 내 Tab 네비게이션 처리
     */
    handleMenuTabNavigation(event) {
        const focusableElements = this.navMenu.querySelectorAll('a[href], button');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (event.shiftKey) {
            // Shift + Tab
            if (document.activeElement === firstElement) {
                event.preventDefault();
                lastElement.focus();
            }
        } else {
            // Tab
            if (document.activeElement === lastElement) {
                event.preventDefault();
                firstElement.focus();
            }
        }
    }

    /**
     * 윈도우 리사이즈 처리
     */
    handleResize() {
        // 데스크톱 크기에서 메뉴 자동 닫기
        if (window.innerWidth > 768 && this.isMenuOpen) {
            this.closeMenu();
        }
    }

    /**
     * 메뉴 닫기
     */
    closeMenu() {
        this.isMenuOpen = false;
        this.navToggle.setAttribute('aria-expanded', 'false');
        this.navMenu.classList.remove('nav__menu--open');
        this.navToggle.classList.remove('nav__toggle--open');
        document.body.style.overflow = '';
        this.navToggle.focus();
    }

    /**
     * 부드러운 스크롤 설정
     */
    setupSmoothScrolling() {
        // CSS scroll-behavior가 지원되지 않는 브라우저를 위한 폴백
        if (!CSS.supports('scroll-behavior', 'smooth')) {
            document.documentElement.style.scrollBehavior = 'auto';
        }
    }

    /**
     * 활성 링크 설정
     */
    setupActiveLinks() {
        // 초기 활성 링크 설정
        this.highlightCurrentSection();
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
     * 모듈 정리
     */
    destroy() {
        window.removeEventListener('scroll', this.handleScroll);
        window.removeEventListener('resize', this.handleResize);
        document.removeEventListener('click', this.handleOutsideClick);
        document.removeEventListener('keydown', this.handleKeydown);
        
        if (this.navToggle) {
            this.navToggle.removeEventListener('click', this.toggleMenu);
        }
        
        this.navLinks.forEach(link => {
            link.removeEventListener('click', this.handleNavLinkClick);
        });
    }
}
