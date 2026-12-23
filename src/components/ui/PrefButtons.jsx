import Icons from './Icons'
import { useContent } from '../../i18n/LanguageProvider'
import { lite, sound, usePref } from '../../lib/prefs'
import { setSound } from '../../lib/sound'

/** Botones de sonido (apagado por defecto) y de pausar el movimiento. */
export default function PrefButtons() {
  const { ui } = useContent()
  const soundOn = usePref(sound)
  const paused = usePref(lite)

  const button = (label, Icon, onClick, active) => (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 hover:border-accent hover:text-accent ${
        active ? 'border-accent text-accent' : 'border-bone/25 text-ash'
      }`}
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
    </button>
  )

  return (
    <div className="flex items-center gap-2">
      {button(
        soundOn ? ui.sound.off : ui.sound.on,
        soundOn ? Icons.soundOn : Icons.soundOff,
        () => setSound(!soundOn),
        soundOn,
      )}
      {button(
        paused ? ui.motion.play : ui.motion.pause,
        paused ? Icons.play : Icons.pause,
        () => lite.set(!paused),
        paused,
      )}
    </div>
  )
}
