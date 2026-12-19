import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// aipply-ahn.github.io 는 Organization 루트 사이트이므로 공개 버전 base 는 '/'
// 개발 버전(미리보기)은 VITE_DEV_PREVIEW=1, --base=/dev/ 로 빌드해 /dev/ 에 올림 (검색 노출 막음)
const devPreview = process.env.VITE_DEV_PREVIEW === '1'

export default defineConfig({
  plugins: [
    react(),
    devPreview && {
      name: 'dev-preview-noindex',
      transformIndexHtml: (html) =>
        html.replace('<head>', '<head>\n    <meta name="robots" content="noindex, nofollow" />'),
    },
  ].filter(Boolean),
  base: '/',
})
