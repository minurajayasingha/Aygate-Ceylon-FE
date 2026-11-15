import { legalDocs } from '../../data/content'
import { closeLegal, useLegal } from '../../lib/legal'
import { useOverlay } from '../../lib/useOverlay'
import { Button, Icon } from '../ui'

// Terms & Conditions / Privacy Policy popup (Figma "Popup Screen" 513:313 and 514:889). The panel is ivory with the
// leaf art at 10%, stretched (Figma "Rectangle 13" image fill), pre-blended into bg-leaf-legal.webp. Mobile has no frame,
// so it stacks the sections in one column with the mobile type scale.
export function LegalModal() {
  const open = useLegal()
  useOverlay(!!open, closeLegal)
  if (!open) return null
  const doc = legalDocs[open]

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="legal-title" data-lenis-prevent className="fixed inset-0 z-50 overflow-y-auto bg-white/25 backdrop-blur-[10px]" onClick={(e) => e.target === e.currentTarget && closeLegal()}>
      <div className="relative mx-auto my-10 w-[1244px] max-w-[calc(100%-32px)] rounded-panel bg-ivory px-[64px] pt-[45px] pb-[51px] shadow-soft max-lg:my-4 max-lg:px-[22px] max-lg:pt-[24px] max-lg:pb-[30px]" style={{ backgroundImage: 'url(/images/bg-leaf-legal.webp)', backgroundSize: '100% 100%' }}>
        <button type="button" aria-label="Close" onClick={closeLegal} className="absolute top-[45px] right-[44px] hover:text-gold max-lg:top-[26px] max-lg:right-[20px]"><Icon name="close" size={24} /></button>
        <h2 id="legal-title" className="font-serif text-h1 font-normal max-lg:pr-[30px] max-lg:text-[34px] max-lg:leading-[36px]">{doc.title}</h2>
        <p className="mt-[19px] text-p3 font-light max-lg:mt-[10px] max-lg:text-p6">{doc.intro}</p>
        <div className="mt-[62px] grid grid-cols-[minmax(0,506px)_minmax(0,519px)] gap-x-[45px] gap-y-[30px] pl-[7px] max-lg:mt-[26px] max-lg:grid-cols-1 max-lg:gap-y-[22px] max-lg:pl-0">
          {doc.sections.map((s) => (
            <section key={s.title}>
              <h3 className="flex items-center gap-[9px] font-serif text-h3 font-medium max-lg:gap-[8px] max-lg:text-[22px] max-lg:leading-[24px]">
                <Icon name={s.icon} size={28} className="text-[#b78035] max-lg:size-[22px]!" />
                {s.title}
              </h3>
              <p className="mt-[16px] text-p3 font-light max-lg:mt-[8px] max-lg:text-p6">{s.body}</p>
            </section>
          ))}
        </div>
        <div className="mt-[62px] text-center max-lg:mt-[30px]">
          <Button onClick={closeLegal} size="md" className="w-[328px] max-lg:!h-[46px] max-lg:w-[169px] max-lg:!text-[12px]">I Understand</Button>
        </div>
      </div>
    </div>
  )
}
