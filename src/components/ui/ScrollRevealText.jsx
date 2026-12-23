/**
 * <ScrollRevealText> — párrafo que se ilumina frase por frase con el scroll.
 * La animación está en index.css (`.about-phrase`); aquí solo se parte el texto.
 *
 * Marcado: lo que va entre *asteriscos* se pinta como énfasis (itálica serif
 * en color de acento).
 *
 * AJUSTE: WORDS = palabras por frase. Menos palabras = barrido más fino, pero
 * más elementos animados a la vez.
 */
const WORDS = 6

function parse(text) {
  return text.split('*').flatMap((chunk, i) => {
    const words = chunk.match(/\S+\s*|\s+/g) ?? []
    const phrases = []
    for (let w = 0; w < words.length; w += WORDS) {
      phrases.push({ text: words.slice(w, w + WORDS).join(''), em: i % 2 === 1 })
    }
    return phrases
  })
}

export default function ScrollRevealText({ text, className = '' }) {
  const phrases = parse(text)
  return (
    <p className={className} style={{ '--n': phrases.length }}>
      {phrases.map((phrase, i) => (
        <span
          key={i}
          style={{ '--i': i }}
          className={`about-phrase ${phrase.em ? 'font-serif italic text-accent' : ''}`}
        >
          {phrase.text}
        </span>
      ))}
    </p>
  )
}
