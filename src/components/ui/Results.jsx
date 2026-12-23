/** Resultados de un proyecto: cifra grande + qué significa. */
export default function Results({ items, className = '' }) {
  return (
    <ul className={`flex gap-x-5 sm:gap-x-8 ${className}`}>
      {items.map(({ value, label }) => (
        <li key={label} className="flex-1">
          <p className="whitespace-nowrap font-display text-2xl font-semibold leading-none tracking-tight text-accent lg:text-3xl">
            {value}
          </p>
          <p className="mt-2 text-xs leading-snug text-bone/70">{label}</p>
        </li>
      ))}
    </ul>
  )
}
