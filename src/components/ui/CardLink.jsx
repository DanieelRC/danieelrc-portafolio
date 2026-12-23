import Icons from './Icons'

/** Enlace externo pequeño (demo o repositorio). */
export default function CardLink({ href, icon: Icon, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="group/link relative z-10 inline-flex min-h-11 items-center gap-2 text-sm text-bone transition-colors duration-300 hover:text-accent"
    >
      {Icon && <Icon aria-hidden="true" className="h-4 w-4" />}
      <span className="border-b border-bone/30 pb-0.5 group-hover/link:border-accent">
        {children}
      </span>
      <Icons.arrowUpRight
        aria-hidden="true"
        className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
      />
    </a>
  )
}
