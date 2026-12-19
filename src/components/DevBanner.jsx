// 개발 버전(/dev/)에서만 보이는 안내 띠. 공개 버전 빌드에는 나타나지 않음
export default function DevBanner() {
  if (import.meta.env.VITE_DEV_PREVIEW !== '1') return null
  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] border-t-2 border-amber-400 bg-amber-300 px-4 py-2 text-center text-sm font-semibold text-black">
      개발 버전(dev) 미리보기 · 공개 사이트가 아닙니다 · 확인 후 공개 버전(main)에 반영
      <a href="https://aipply-ahn.github.io/" className="ml-3 underline">공개 버전 보기</a>
    </div>
  )
}
