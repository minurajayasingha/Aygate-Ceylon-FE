import { useOverlay } from '../../lib/useOverlay'
import { Icon } from '../ui'

export type Certificate = { title: string; image: string; width: number; height: number }

// Certificate viewer (Figma "Quality" 584:65, "popup view"). Desktop: 772px ivory panel with the leaf art and the
// certificate at 604px wide. Figma has no mobile frame, so mobile keeps the same panel with tighter padding.
export function CertificateModal({ certificate, onClose }: { certificate: Certificate | null; onClose: () => void }) {
  useOverlay(!!certificate, onClose)
  if (!certificate) return null

  return (
    <div role="dialog" aria-modal="true" aria-label={certificate.title} data-lenis-prevent className="fixed inset-0 z-50 overflow-y-auto bg-white/25 backdrop-blur-[10px]">
      {/* Centred when it fits the screen; scrolls from the top when it doesn't. */}
      <div className="flex min-h-full items-center justify-center px-4 py-10 max-lg:py-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="relative w-[772px] max-w-full rounded-panel bg-ivory px-[84px] pt-[136px] pb-[127px] shadow-soft max-lg:px-[16px] max-lg:pt-[60px] max-lg:pb-[24px]" style={{ backgroundImage: 'url(/images/bg-leaf-legal.webp)', backgroundSize: '100% 100%' }}>
        <button type="button" aria-label="Close" autoFocus onClick={onClose} className="absolute top-[62px] right-[62px] hover:text-gold max-lg:top-[18px] max-lg:right-[16px]"><Icon name="close" size={28} /></button>
        <img src={`/images/${certificate.image}.webp`} alt={certificate.title} width={certificate.width} height={certificate.height} className="mx-auto block h-auto w-full bg-white" />
      </div>
      </div>
    </div>
  )
}
