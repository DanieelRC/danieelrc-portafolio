/**
 * EJECUCIONES REALES DE ARTICULIA (23 dic 2026), transcritas de la interfaz.
 * No edites las respuestas: la página las presenta como grabadas. Para agregar
 * otra, copia pregunta, párrafos y citas tal como aparecen en ArticulIA.
 */
export const runs = [
  {
    id: 'vacaciones',
    question: {
      es: 'Voy a cumplir un año en mi trabajo, ¿cuántos días de vacaciones me tocan?',
      en: "I'm about to complete a year at my job. How many vacation days do I get?",
    },
    answer: [
      {
        text: 'Las personas trabajadoras que tengan más de un año de servicios disfrutarán de un periodo anual de vacaciones pagadas, que en ningún caso podrá ser inferior a doce días laborables.',
        cite: 'LFT 76',
      },
      {
        text: 'Las vacaciones deberán concederse dentro de los seis meses siguientes al cumplimiento del año de servicios.',
        cite: 'LFT 81',
      },
      {
        text: 'Del total del periodo que le corresponda, la persona trabajadora disfrutará de doce días de vacaciones continuos, por lo menos.',
        cite: 'LFT 78',
      },
    ],
    article: {
      ref: 'LFT 76',
      text: [
        'Las personas trabajadoras que tengan más de un año de servicios disfrutarán de un periodo anual de vacaciones pagadas, que en ningún caso podrá ser inferior a doce días laborables, y que aumentará en dos días laborables, hasta llegar a veinte, por cada año subsecuente de servicios.',
        'A partir del sexto año, el periodo de vacaciones aumentará en dos días por cada cinco de servicios.',
      ],
    },
  },
  {
    id: 'isr',
    question: {
      es: '¿Cuánto ISR me retienen si gano 20 mil pesos al mes?',
      en: 'How much income tax is withheld if I earn 20,000 pesos a month?',
    },
    answer: [
      {
        text: 'Los artículos recuperados tratan sobre el salario mínimo, su integración y los descuentos permitidos en el salario, pero no mencionan nada sobre el Impuesto Sobre la Renta (ISR), las tablas de retención ni el cálculo de impuestos sobre ingresos mensuales.',
      },
      {
        text: 'ArticulIA prefiere no responder antes que citar un artículo que no respalda la afirmación.',
      },
    ],
  },
]
