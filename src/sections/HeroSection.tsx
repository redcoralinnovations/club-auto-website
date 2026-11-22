import { useEffect, useState } from 'react'
import { ProductImage } from '../components/ProductImage'
import { getEnquiryHref,  brand } from '../data/brand'
import { screenshots } from '../data/screenshots'

const heroVideos = [
  '/videos/1.mp4',
  '/videos/2.mp4',
  '/videos/3.mp4',
]

export function HeroSection() {
  const enquiryHref = getEnquiryHref(`Hello, I would like to know more about ${brand.productName}.`)
  const enquiryLabel = 'Book a demo'
  const [videoEnabled, setVideoEnabled] = useState(false)
  const [videoIndex, setVideoIndex] = useState(0)
  const [videoFailed, setVideoFailed] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateVideoPreference = () => setVideoEnabled(!reducedMotion.matches)

    updateVideoPreference()
    reducedMotion.addEventListener('change', updateVideoPreference)
    return () => reducedMotion.removeEventListener('change', updateVideoPreference)
  }, [])

  const handleVideoError = () => {
    if (videoIndex < heroVideos.length - 1) {
      setVideoIndex(videoIndex + 1)
    } else {
      setVideoFailed(true)
    }
  }

  return (
    <section className="hero" id="top">
      {videoEnabled && !videoFailed && (
        <div className="hero-video-backdrop" aria-hidden="true">
          <video
            key={heroVideos[videoIndex]}
            className="hero-background-video"
            autoPlay
            muted
            playsInline
            preload="none"
            onEnded={() => setVideoIndex((current) => (current + 1) % heroVideos.length)}
            onError={handleVideoError}
          >
            <source src={heroVideos[videoIndex]} type="video/mp4" />
          </video>
        </div>
      )}
      <div className="hero-content">
        <p className="eyebrow">Club management for active communities</p>
        <h1>Martial Arts Club Management
          <p><em>all in one place.</em></p>
        </h1>
        <p className="hero-copy">
          Keep member records, attendance and club programmes together in one clear place.
        </p>
        <div className="hero-actions">
          {enquiryHref && <a className="button button-primary" href={enquiryHref}>{enquiryLabel} <span aria-hidden="true">↗</span></a>}
          <a className="button button-outline" href="#pricing">See pricing <span aria-hidden="true">↓</span></a>
        </div>
        <p className="hero-note">For independent sports clubs, martial arts schools and academies.</p>
      </div>
      <div className="hero-product" aria-label={`${brand.productName} product preview`}>
        <ProductImage {...screenshots.dashboard} className="hero-image" loading="eager" />
      </div>
      <a className="scroll-cue" href="#features"><span aria-hidden="true">↓</span> A clearer view of your club</a>
    </section>
  )
}
