/** Captura de proyecto: elige el tamaño según el ancho y carga al acercarse. */
export default function Shot({ shot, alt, sizes, className = '' }) {
  return (
    <img
      src={shot.src}
      srcSet={`${shot.small} 800w, ${shot.src} 1600w`}
      sizes={sizes}
      width={shot.width}
      height={shot.height}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}
