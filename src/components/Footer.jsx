import Icons from './ui/Icons'
import { useContent } from '../i18n/LanguageProvider'

/**
 * FOOTER — nombre gigante en contorno que se desliza al llegar al final.
 * AJUSTE: `@keyframes footer-name` en index.css es cuánto se desplaza.
 */
export default function Footer() {
  const { nav, profile, ui } = useContent()

  return (
    <footer className="footer relative overflow-hidden border-t border-bone/15 pt-14">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-6 sm:px-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight text-bone">
            {profile.name}
          </p>
          <p className="label mt-2 text-ash">{profile.role}</p>
        </div>

        <ul className="grid grid-cols-2 gap-x-10 sm:flex sm:gap-8">
          {nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="label inline-flex min-h-11 items-center text-ash transition-colors duration-300 hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {[
            { href: profile.github, label: 'GitHub', Icon: Icons.github },
            { href: profile.linkedin, label: 'LinkedIn', Icon: Icons.linkedin },
            { href: `mailto:${profile.email}`, label: ui.footer.email, Icon: Icons.mail },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-bone/25 text-ash transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Nombre en contorno */}
      <p
        aria-hidden="true"
        className="footer-name mt-14 select-none whitespace-nowrap font-display text-[clamp(4rem,19vw,19rem)] font-semibold uppercase leading-[0.8] tracking-[-0.05em] text-outline"
      >
        Daniel RC
      </p>

      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 sm:px-10">
        <p className="label text-ash">
          © {new Date().getFullYear()}
        </p>
        <a
          href="#inicio"
          className="label group flex min-h-11 items-center gap-2 text-ash transition-colors duration-300 hover:text-accent"
        >
          {ui.footer.backToTop}
          <Icons.arrowDown className="h-3.5 w-3.5 rotate-180 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  )
}
