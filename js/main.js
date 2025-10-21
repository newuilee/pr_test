/**
 * Main JavaScript Entry Point
 * 개인 브랜딩 웹사이트 메인 JavaScript 파일
 */

import { Navigation } from './modules/navigation.js';
import { ScrollProgress } from './modules/scrollProgress.js';
import { LazyLoading } from './modules/lazyLoading.js';
import { FormValidation } from './modules/formValidation.js';
import { Animations } from './modules/animations.js';

/**
 * Application Class
 * 웹사이트의 모든 기능을 관리하는 메인 클래스
 */
class App {
    constructor() {
        this.modules = {};
        this.init();
    }

    /**
     * 애플리케이션 초기화
     */
    init() {
        // DOM이 완전히 로드된 후 실행
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeModules());
        } else {
            this.initializeModules();
        }
    }

    /**
     * 모든 모듈 초기화
     */
    initializeModules() {
        try {
            // 네비게이션 모듈 초기화
            this.modules.navigation = new Navigation();
            
            // 스크롤 진행률 모듈 초기화
            this.modules.scrollProgress = new ScrollProgress();
            
            // 이미지 지연 로딩 모듈 초기화
            this.modules.lazyLoading = new LazyLoading();
            
            // 폼 검증 모듈 초기화
            this.modules.formValidation = new FormValidation();
            
            // 애니메이션 모듈 초기화
            this.modules.animations = new Animations();

            // 페이지 로드 완료 이벤트 발생
            this.onPageLoad();
            
        } catch (error) {
            console.error('모듈 초기화 중 오류 발생:', error);
        }
    }

    /**
     * 페이지 로드 완료 후 실행될 함수
     */
    onPageLoad() {
        // 페이지 로드 애니메이션 트리거
        document.body.classList.add('page-load--loaded');
        
        // 커스텀 이벤트 발생
        window.dispatchEvent(new CustomEvent('pageLoaded', {
            detail: { modules: this.modules }
        }));
        
        console.log('✅ 웹사이트가 성공적으로 로드되었습니다.');
    }

    /**
     * 특정 모듈에 접근하는 getter 메서드
     * @param {string} moduleName - 모듈 이름
     * @returns {Object|null} 해당 모듈 인스턴스
     */
    getModule(moduleName) {
        return this.modules[moduleName] || null;
    }

    /**
     * 애플리케이션 종료 및 정리
     */
    destroy() {
        // 모든 모듈의 destroy 메서드 호출
        Object.values(this.modules).forEach(module => {
            if (module && typeof module.destroy === 'function') {
                module.destroy();
            }
        });
        
        this.modules = {};
    }
}

// 전역 에러 핸들러 설정
window.addEventListener('error', (event) => {
    console.error('전역 에러 발생:', event.error);
});

// 전역 Promise rejection 핸들러 설정
window.addEventListener('unhandledrejection', (event) => {
    console.error('처리되지 않은 Promise rejection:', event.reason);
});

// 애플리케이션 인스턴스 생성
const app = new App();

// 전역 접근을 위한 export (개발 환경에서만)
if (typeof window !== 'undefined') {
    window.app = app;
}

// 모듈 시스템을 위한 export
export default app;
