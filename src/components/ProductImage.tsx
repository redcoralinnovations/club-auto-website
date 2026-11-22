import { useState } from 'react'

type ProductImageProps = {
  src: string
  alt: string
  className?: string
  loading?: 'eager' | 'lazy'
}

export function ProductImage({ src, alt, className = '', loading = 'lazy' }: ProductImageProps) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={`product-image ${className}`}>
      {failed ? (
        <div className="image-placeholder" role="img" aria-label={`${alt} screenshot placeholder`}>
          <span className="image-placeholder-mark" aria-hidden="true">CA</span>
          <span>Product screenshot coming soon</span>
        </div>
      ) : (
        <img src={src} alt={alt} loading={loading} decoding="async" onError={() => setFailed(true)} />
      )}
    </div>
  )
}
