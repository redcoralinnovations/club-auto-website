import { useState } from 'react'
import { brand } from '../data/brand'

export function BrandLink() {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <a className="wordmark" href="#top" aria-label={`${brand.productName} home`}>
      <span className="wordmark-symbol" aria-hidden="true">
        {brand.logoSrc && !logoFailed ? (
          <img className="brand-logo" src={brand.logoSrc} alt="" onError={() => setLogoFailed(true)} />
        ) : brand.productName.slice(0, 1)}
      </span>
      <span>{brand.productName}</span>
    </a>
  )
}
