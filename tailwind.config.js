/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0F1115',        // 배경 — 거의 검정에 가까운 차콜
        surface: '#1A1D24',   // 서피스
        border: '#2A2E37',    // 1px 구분선
        primary: '#7C9A92',   // 세이지 그린 — 차분한 포인트
        accent: '#E8B4B8',    // 뮤트 로즈 — 좋아요·하트 계열에만
        text: '#ECECEC',      // 본문 텍스트
        subtle: '#8A8F98',    // 보조 텍스트
      },
      fontFamily: {
        sans: ['Pretendard', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        modal: '24px',
      },
      letterSpacing: {
        heading: '-0.02em',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'heart-pop': {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.35)' },
          '100%': { transform: 'scale(1)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'sheet-up': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
        'heart-pop': 'heart-pop 0.35s ease-out',
        'fade-in': 'fade-in 0.25s ease-out',
        'sheet-up': 'sheet-up 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
