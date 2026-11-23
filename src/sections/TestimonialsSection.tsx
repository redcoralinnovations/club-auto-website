import { useEffect, useId, useRef, useState } from 'react'
import { brand, getEnquiryHref } from '../data/brand'

type Testimonial = {
  quote: string
  name: string
  club: string
}

const testimonials: Testimonial[] = []

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const characters = Array.from(testimonial.quote)
  const isLong = characters.length > 180
  const preview = characters.slice(0, 180).join('')
  const lastSpace = preview.lastIndexOf(' ')
  const excerpt = (lastSpace > 0 ? preview.slice(0, lastSpace) : preview).trimEnd()

  return (
    <figure className="testimonial-card">
      <blockquote>{isLong ? `${excerpt}…` : testimonial.quote}</blockquote>
      {isLong && (
        <>
          <button
            type="button"
            className="testimonial-read-more"
            aria-label={`Read full testimonial from ${testimonial.name}`}
            aria-haspopup="dialog"
            onClick={() => dialogRef.current?.showModal()}
          >
            Read full testimonial
          </button>
          <dialog className="testimonial-dialog" ref={dialogRef} aria-labelledby={titleId}>
            <div className="testimonial-dialog-header">
              <h3 id={titleId}>Testimonial from {testimonial.name}</h3>
              <button type="button" className="testimonial-dialog-close" aria-label="Close testimonial" onClick={() => dialogRef.current?.close()} autoFocus>
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <blockquote>{testimonial.quote}</blockquote>
            <p><strong>{testimonial.name}</strong><br />{testimonial.club}</p>
          </dialog>
        </>
      )}
      <figcaption>
        <strong>{testimonial.name}</strong>
        <span>{testimonial.club}</span>
      </figcaption>
    </figure>
  )
}

export function TestimonialsSection() {
  const enquiryHref = getEnquiryHref('I would like to know more about ClubAuto for my club.')
  const viewportRef = useRef<HTMLDivElement>(null)
  const [canScrollPrevious, setCanScrollPrevious] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const updateScrollButtons = () => {
    const viewport = viewportRef.current
    if (!viewport) return

    setCanScrollPrevious(viewport.scrollLeft > 1)
    setCanScrollNext(viewport.scrollLeft < viewport.scrollWidth - viewport.clientWidth - 1)
  }

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const observer = new ResizeObserver(() => {
      setCanScrollPrevious(viewport.scrollLeft > 1)
      setCanScrollNext(viewport.scrollLeft < viewport.scrollWidth - viewport.clientWidth - 1)
    })
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [])

  const scrollTestimonials = (direction: -1 | 1) => {
    const viewport = viewportRef.current
    const card = viewport?.querySelector<HTMLElement>('.testimonial-card')
    if (!viewport || !card) return

    const gap = Number.parseFloat(window.getComputedStyle(viewport).columnGap)
    viewport.scrollBy({ left: direction * (card.offsetWidth + gap) })
  }

  return (
    testimonials.length > 0 &&
    <section id="testimonials" className="testimonials-section">
      <div className="section section-inner">
        <div className="section-heading">
          <p className="eyebrow">Club stories</p>
          <h2>Testimonials</h2>
          {testimonials.length === 0 && <p>We're gathering feedback from clubs. Get in touch to learn how <span className="brand-highlight">{brand.productName}</span> could work for yours.</p>}
        </div>
        {testimonials.length > 0 ? (
          <div className="testimonials-carousel">
            <button type="button" className="testimonials-arrow" aria-label="Previous testimonials" disabled={!canScrollPrevious} onClick={() => scrollTestimonials(-1)}>
              <span aria-hidden="true">←</span>
            </button>
            <div
              className="testimonials-grid"
              ref={viewportRef}
              onScroll={updateScrollButtons}
              role="region"
              aria-label="Testimonials"
              tabIndex={0}
            >
              {testimonials.map((testimonial) => (
                <TestimonialCard testimonial={testimonial} key={`${testimonial.name}-${testimonial.club}`} />
              ))}
            </div>
            <button type="button" className="testimonials-arrow" aria-label="Next testimonials" disabled={!canScrollNext} onClick={() => scrollTestimonials(1)}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : enquiryHref && (
          <div className="testimonials-action">
            <a className="button button-outline" href={enquiryHref}>Talk to us <span aria-hidden="true">↗</span></a>
          </div>
        )}
      </div>
    </section>
  )
}
