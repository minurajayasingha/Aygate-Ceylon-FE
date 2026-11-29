import { useCallback, useState } from 'react'
import { certificates, qualityControlList, qualitySteps, traceServices } from '../data/content'
import { Button, Eyebrow, Icon, SlideIn, TypedHeading } from '../components/ui'
import { Hero } from '../components/sections/Hero'
import { CertificateModal, type Certificate } from '../components/sections/CertificateModal'
import { ServiceCard, ServiceCardMobile } from '../components/sections/ServiceCard'
import { pageSeo, useSeo } from '../seo'

export function QualityPage() {
  useSeo(pageSeo('/quality'))
  const [certificate, setCertificate] = useState<Certificate | null>(null)
  const closeCertificate = useCallback(() => setCertificate(null), [])
  return (
    <>
      <CertificateModal certificate={certificate} onClose={closeCertificate} />
      <Hero
        image="hero-quality"
        eyebrow="QUALITY & ASSURANCE"
        title="Quality You Can Trust"
        body="We ensure quality, compliance and transparent documentation throughout every export."
        titleWidth={984}
        bodyWidth={542}
        desktop={{ height: 481, eyebrow: [67, 243], title: [59, 270], body: [64, 352] }}
        mobile={{ height: 495, eyebrow: [20, 184], title: [20, 209], body: [18, 318] }}
      />

      {/* Figma "Quality" 652:150 (2026-11-25): certificate cards replace the old list; Testing became Quality Control. */}
      <section className="relative mx-auto max-w-[1440px] lg:h-[705px] max-lg:px-[18px] max-lg:pt-[29px] max-lg:pb-[40px]">
        <div className="lg:absolute lg:top-[92px] lg:left-[65px]">
          <SlideIn>
            <Eyebrow mobileSize="md" className="text-gold">CERTIFICATIONS &amp; COMPLIANCE</Eyebrow>
            <h2 className="mt-[4px] font-serif text-h2 font-medium lg:-ml-px lg:whitespace-nowrap max-lg:mt-[5px] max-lg:w-[362px] max-lg:max-w-full max-lg:text-h3 max-lg:leading-[34.9px]">Our Credentials. Your Confidence.</h2>
          </SlideIn>
          <SlideIn i={2}>
            <p className="mt-[17px] ml-[2px] w-[625px] text-p3 font-light max-lg:mt-[15px] max-lg:ml-0 max-lg:w-[350px] max-lg:max-w-full max-lg:text-p8">We maintain transparent business practices through verified business registration and relevant quality, safety and regulatory certifications.</p>
          </SlideIn>
        </div>

        <div className="flex gap-[24px] lg:absolute lg:top-[245px] lg:left-[67px] max-lg:mt-[22px] max-lg:justify-center">
          {certificates.map((c, i) => (
            <SlideIn key={c.label} i={3 + i} kind="card">
              <button type="button" onClick={() => setCertificate(c.certificate)} aria-label={`View ${c.label}`} className="group relative block h-[351px] w-[300px] overflow-hidden rounded-[24px] bg-white text-left shadow-feature transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[4px] hover:shadow-[0_10px_18px_rgb(0_0_0/0.15)] max-lg:h-[293px] max-lg:w-[250px]">
                <img src={`/images/${c.certificate.image}.webp`} alt="" loading="lazy" className="absolute inset-x-0 top-0 h-[281px] w-full object-cover object-top blur-[1.5px] transition-[filter] duration-500 group-hover:blur-none max-lg:h-[235px]" />
                <span className="absolute inset-x-0 bottom-0 flex h-[70px] items-center justify-center bg-[#f4e7d7] px-[40px] text-center font-serif text-[21px] leading-[21px] max-lg:h-[58px] max-lg:text-[18px] max-lg:leading-[18px]">{c.label}</span>
              </button>
            </SlideIn>
          ))}
        </div>

        <SlideIn from="right" i={1} className="lg:absolute lg:top-[54px] lg:left-[964px] max-lg:mt-[30px] max-lg:flex max-lg:justify-center">
        <aside className="relative w-[409px] rounded-panel border border-gold bg-ivory pt-[27px] pb-[44px] pl-[44px] lg:h-[481px] max-lg:w-[335px] max-lg:pt-[24px] max-lg:pb-[24px] max-lg:pl-0">
          <h2 className="font-serif text-h3 font-medium uppercase max-lg:text-center max-lg:text-[24px] max-lg:leading-[24px]">Quality Control</h2>
          <ul className="mt-[30px] -ml-[8px] list-disc pl-[35px] text-[23px] leading-[44.4px] font-light marker:text-[14px] max-lg:mt-[20px] max-lg:ml-[60px] max-lg:pl-0 max-lg:text-[14px] max-lg:leading-[28px] max-lg:marker:text-[10px]">
            {qualityControlList.map((t) => <li key={t} className="whitespace-nowrap">{t}</li>)}
          </ul>
          <Button to="/contact" className="mt-[24px] w-[321px] max-lg:mx-auto max-lg:mt-[20px] max-lg:!flex max-lg:!h-[46px] max-lg:w-[160px] max-lg:!text-[12px]">Contact Us</Button>
        </aside>
        </SlideIn>
      </section>

      <section className="relative overflow-hidden shadow-soft lg:h-[484px] max-lg:h-[468px]">
        <img src="/images/bg-leaf-484.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover max-lg:hidden" />
        <img src="/images/bg-leaf-m-468.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover lg:hidden" />
        <div className="relative mx-auto max-w-[1440px] pt-[60px] pl-[64px] max-lg:px-[18px] max-lg:pt-[38px]">
          <SlideIn className="pl-px"><Eyebrow>SUPPLIER CHECKS</Eyebrow></SlideIn>
          <TypedHeading className="mt-[4px] font-serif text-h2 font-medium max-lg:text-h3">A simple, <br className="lg:hidden" />visible quality workflow.</TypedHeading>
          <SlideIn i={1}><p className="mt-[7px] text-p4 max-lg:mt-[5px] max-lg:w-[350px] max-lg:max-w-full max-lg:text-p8">From source to shipment, we follow a clear process to ensure consistent quality and reliable supply for our buyers.</p></SlideIn>
          <div className="mt-[48px] ml-[63px] hidden gap-[36px] lg:flex">
            {qualitySteps.map((s, i) => (
              <SlideIn key={s.n} from="right" i={2 + i} kind="card" className="shrink-0">
              <article className="relative h-[228px] w-[371px] rounded-panel border border-gold bg-cream">
                                <span className="absolute top-[74px]" style={{ left: s.iconX }}><Icon name="doc-accept" size={94} className="text-gold" /></span>
                <div className="absolute top-[20px]" style={{ left: s.textX }}>
                  <span className="flex size-[54px] items-center justify-center rounded-full border-2 border-gold text-[32px] leading-[41.1px] text-gold">{s.n}</span>
                  <h3 className="mt-[6px] text-[32px] leading-[41.1px]">{s.title}</h3>
                  <p className="mt-[7px] w-[194px] text-p4">{s.text}</p>
                </div>
              </article>
              </SlideIn>
            ))}
          </div>
          <div className="mt-[20px] ml-[10px] grid grid-cols-[repeat(2,170px)] gap-x-[8px] gap-y-[17px] lg:hidden">
            {qualitySteps.map((s, i) => (
              <SlideIn key={s.n} from="right" i={1 + i} kind="card" className="grid">
              <article className="relative h-[128px] rounded-panel border border-gold bg-cream">
                <Icon name="doc-accept" size={32} className="absolute top-[10px] left-[13px] text-gold" />
                <span className="absolute top-[10px] right-[11px] flex size-[28px] items-center justify-center rounded-full border-[1.5px] border-gold text-p2 text-gold">{s.n}</span>
                <h3 className="absolute top-[41px] left-[17px] text-p3">{s.title}</h3>
                <p className="absolute top-[62px] left-[17px] w-[142px] text-p8">{s.text}</p>
              </article>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-[64px] pt-[92px] pb-[106px] max-lg:px-[52px] max-lg:pt-[21px] max-lg:pb-[39px]">
        <SlideIn className="pl-px max-lg:pl-[10px]"><Eyebrow>TRACEABILITY</Eyebrow></SlideIn>
        <TypedHeading className="mt-[4px] font-serif text-h2 font-medium max-lg:ml-[10px] max-lg:text-h3">From <br className="lg:hidden" />Source to Shipment.</TypedHeading>
        <SlideIn i={1}><p className="mt-[10px] pl-px text-p4 max-lg:ml-[12px] max-lg:mt-[3px] max-lg:w-[281px] max-lg:text-p8">We maintain product traceability through our sourcing network, processing partners and export documentation, giving our buyers confidence in origin and consistency.</p></SlideIn>
        <div className="mt-[41px] hidden max-w-[1311px] grid-cols-3 gap-[21px] lg:grid">
          {traceServices.map((s, i) => <SlideIn key={s.title} from="right" i={2 + i} kind="card" className="grid"><ServiceCard service={s} veilTop={244} textClass="text-p4" /></SlideIn>)}
        </div>
        <div className="mt-[25px] space-y-[10px] lg:hidden">
          {traceServices.map((s, i) => <SlideIn key={s.title} from="right" i={i} kind="card"><ServiceCardMobile service={s} textClass="font-normal" /></SlideIn>)}
        </div>
      </section>
    </>
  )
}
