# 김코딩 - 개인 브랜딩 웹사이트

> 바이브 코딩과 커피챗을 통해 함께 성장하는 개발자 김코딩의 포트폴리오 사이트

## 🎯 프로젝트 개요

개인 브랜딩을 위한 현대적이고 반응형 웹사이트입니다. 사용자 경험(UX), 검색 최적화(SEO), 그리고 유지보수성을 고려하여 구축되었습니다.

## ✨ 주요 기능

### 🎨 사용자 경험 (UX)
- **Sticky Header**: 스크롤 시에도 주요 메뉴와 CTA 버튼이 상단에 고정
- **Scroll Progress Bar**: 페이지 스크롤 진행률을 시각적으로 표시
- **Lazy Loading**: 이미지 지연 로딩으로 초기 로딩 속도 최적화
- **접근성 (A11y)**: 키보드 접근성, ARIA 속성, 시맨틱 HTML5 태그 적용

### 🔍 검색 최적화 (SEO)
- **메타 태그**: 핵심 키워드, 제목, 설명 메타 태그 최적화
- **Open Graph**: SNS 공유 시 최적화된 미리보기
- **Google Analytics**: 방문자 분석 및 KPI 측정
- **Sitemap & Robots.txt**: 검색 엔진 친화적 구조

### 🛠️ 유지보수 및 코드 품질
- **BEM 방법론**: 체계적인 CSS 클래스 명명 규칙
- **모듈화된 JavaScript**: 기능별 파일 분리 및 ES6 모듈 시스템
- **파비콘**: 브랜딩 완성도를 높이는 고유 아이콘

## 🚀 기술 스택

- **HTML5**: 시맨틱 마크업 및 접근성
- **CSS3**: BEM 방법론, CSS 변수, Flexbox/Grid
- **JavaScript (ES6+)**: 모듈 시스템, Intersection Observer API
- **PWA**: Progressive Web App 지원

## 📁 프로젝트 구조

```
kimcoding-website/
├── index.html              # 메인 HTML 파일
├── manifest.json           # PWA 매니페스트
├── robots.txt              # 검색 엔진 크롤링 설정
├── sitemap.xml             # 사이트맵
├── css/                    # 스타일시트
│   ├── main.css           # 기본 스타일 및 CSS 변수
│   ├── components.css     # 컴포넌트 스타일 (BEM 방법론)
│   └── animations.css     # 애니메이션 및 트랜지션
├── js/                    # JavaScript 모듈
│   ├── main.js           # 메인 애플리케이션 진입점
│   └── modules/          # 기능별 모듈
│       ├── navigation.js # 네비게이션 기능
│       ├── scrollProgress.js # 스크롤 진행률
│       ├── lazyLoading.js # 이미지 지연 로딩
│       ├── formValidation.js # 폼 검증
│       └── animations.js # 애니메이션 효과
└── assets/               # 정적 자원
    ├── favicon.svg       # 파비콘
    ├── hero-image.jpg    # 히어로 이미지
    ├── about-image.jpg   # 소개 이미지
    └── portfolio-*.jpg   # 포트폴리오 이미지들
```

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary**: `#2563eb` (메인 브랜드 컬러)
- **Secondary**: `#64748b` (보조 컬러)
- **Accent**: `#f59e0b` (강조 컬러)
- **Success**: `#10b981` (성공 상태)
- **Error**: `#ef4444` (에러 상태)

### 타이포그래피
- **Primary Font**: Pretendard, -apple-system, BlinkMacSystemFont
- **Monospace Font**: JetBrains Mono, Fira Code, Consolas

## 🔧 설치 및 실행

### 로컬 개발 환경 설정

1. **저장소 클론**
```bash
git clone https://github.com/kimcoding/personal-branding-website.git
cd personal-branding-website
```

2. **로컬 서버 실행**
```bash
# Python 3
python -m http.server 8000

# Node.js (http-server)
npx http-server

# Live Server (VS Code Extension)
# Ctrl+Shift+P → "Live Server: Open with Live Server"
```

3. **브라우저에서 확인**
```
http://localhost:8000
```

## 📱 반응형 디자인

- **Desktop**: 1024px 이상
- **Tablet**: 768px - 1023px
- **Mobile**: 767px 이하

## ♿ 접근성 기능

- **키보드 네비게이션**: 모든 인터랙티브 요소에 키보드 접근 가능
- **스크린 리더 지원**: ARIA 속성 및 시맨틱 HTML 태그
- **고대비 모드**: 사용자 설정에 따른 자동 대응
- **애니메이션 감소**: `prefers-reduced-motion` 미디어 쿼리 지원

## 🔍 SEO 최적화

### 메타 태그
```html
<meta name="description" content="개발자 김코딩의 개인 브랜딩 사이트. 바이브 코딩, 커피챗 요청, 포트폴리오를 통해 함께 성장하는 개발 문화를 만들어갑니다.">
<meta name="keywords" content="개발자, 프론트엔드, 포트폴리오, 커피챗, 바이브코딩, 웹개발, JavaScript, React">
```

### Open Graph
```html
<meta property="og:title" content="김코딩 - 개발자 개인 브랜딩 사이트">
<meta property="og:description" content="바이브 코딩과 커피챗을 통해 함께 성장하는 개발자 김코딩의 포트폴리오">
<meta property="og:image" content="https://kimcoding.dev/assets/og-image.jpg">
```

## 📊 성능 최적화

- **이미지 지연 로딩**: Intersection Observer API 활용
- **CSS 최적화**: BEM 방법론으로 재사용성 극대화
- **JavaScript 모듈화**: 필요한 기능만 로드
- **압축**: Gzip/Brotli 압축 권장

## 🚀 배포

### GitHub Pages
1. 저장소 설정에서 Pages 활성화
2. Source를 "Deploy from a branch"로 설정
3. Branch를 "main"으로 선택

### Netlify
1. GitHub 저장소 연결
2. Build command: (비워둠)
3. Publish directory: `/`

### Vercel
1. GitHub 저장소 연결
2. Framework preset: "Other"
3. Build command: (비워둠)

## 📈 분석 및 모니터링

### Google Analytics 설정
```javascript
// GA_MEASUREMENT_ID를 실제 측정 ID로 교체
gtag('config', 'GA_MEASUREMENT_ID');
```

### 커스텀 이벤트 추적
- 바이브 코딩 시작 클릭
- 커피챗 요청 폼 제출
- 포트폴리오 프로젝트 클릭

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 연락처

- **이메일**: kimcoding@example.com
- **GitHub**: [@kimcoding](https://github.com/kimcoding)
- **LinkedIn**: [김코딩](https://linkedin.com/in/kimcoding)

## 🙏 감사의 말

- [Pretendard](https://github.com/orioncactus/pretendard) - 웹폰트
- [Heroicons](https://heroicons.com/) - 아이콘 (참고)
- [Unsplash](https://unsplash.com/) - 이미지 리소스

---

⭐ 이 프로젝트가 도움이 되었다면 Star를 눌러주세요!
