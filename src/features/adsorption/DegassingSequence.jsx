import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../i18n/useLanguage.js'

// Fourteen occupied sites per wall out of twenty possible sites: 70% coverage.
const degassingOccupiedSites = [0, 1, 2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 18, 19]
const degassingParticles = ['left', 'right'].flatMap((side, sideIndex) =>
  degassingOccupiedSites.map((site, index) => ({
    id: `${side}-${site}`,
    side,
    position: site / 19,
    kind: (index + sideIndex) % 3,
    // Six of twenty-eight particles (21%) leave during vacuum alone.
    weaklyHeld: index === 2 || index === 7 || index === 12,
    delay: ((index * 5 + sideIndex * 3) % 14) * 0.14,
    duration: 2.6 + (index % 3) * 0.2,
    drift: (side === 'left' ? 1 : -1) * (22 + (index * 7) % 20),
  }))
)

export function DegassingSequence() {
  const { tr } = useLanguage()
  const [step, setStep] = useState(0)
  const [replayKey, setReplayKey] = useState(0)
  const [inView, setInView] = useState(false)
  const sequenceRef = useRef(null)

  useEffect(() => {
    let wasVisible = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.15
        if (visible && !wasVisible) {
          setStep(0)
          setReplayKey((key) => key + 1)
        }
        wasVisible = visible
        setInView(visible)
      },
      // The stacked mobile panel should enter before its slider is used.
      { threshold: 0.15 }
    )

    if (sequenceRef.current) observer.observe(sequenceRef.current)
    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      title: tr('1. Surface encombrée'),
      paragraphs: [
        tr('Avant le dégazage, la surface et les pores peuvent contenir de l’eau, des solvants ou d’autres molécules adsorbées.'),
        tr('Ces molécules occupent une partie de la surface, ce qui empêchera ensuite l’azote de s’y déposer.'),
      ],
    },
    {
      title: tr('2. Mise sous vide'),
      paragraphs: [
        tr('Le vide permet d’évacuer progressivement une partie des molécules piégées dans la porosité.'),
        tr('Les molécules les moins fortement retenues quittent d’abord la surface.'),
      ],
    },
    {
      title: tr('3. Chauffe + dégazage'),
      paragraphs: [
        tr('La chauffe accélère la désorption des molécules encore retenues.'),
        tr('Combinée au vide, elle permet de nettoyer complètement la surface avant l’analyse.'),
      ],
    },
  ]
  const currentStep = steps[step]

  return (
    <div className="simGrid degassingGrid" ref={sequenceRef}>
      <div className="controlPanel sequencePanel">
        <label className="bigValue sequenceBigValue" htmlFor="degassing-step">
          {currentStep.title}
        </label>
        <input
          id="degassing-step"
          type="range"
          min="0"
          max="2"
          step="1"
          value={step}
          aria-label={tr('Dégazage')}
          aria-valuetext={`${tr('Étape')} ${step + 1}/3 : ${currentStep.title}`}
          onChange={(event) => setStep(Number(event.target.value))}
        />
        <div aria-live="polite">
          <div className="state">{tr('Étape')} {step + 1}/3</div>
          {currentStep.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>

      <div
        className={`cleanSequence degassingVisual ${step === 2 ? 'heating' : ''} ${inView ? '' : 'degassingOffscreen'}`}
        role="img"
        aria-label={`${tr('Vue simplifiée du dégazage')} : ${currentStep.title}`}
      >
        <div className="seqTitle">{tr('Vue simplifiée du dégazage')}</div>
        <div className="seqPore" aria-hidden="true">
          <div className="seqWall left" />
          <div className="seqWall right" />

          <div key={`${step}-${replayKey}`} className="degassingParticles">
            {['left', 'right'].map((side) => (
              <div key={side} className={`seqMono degassingMono ${side}`}>
                {degassingParticles.filter((particle) => particle.side === side).map((particle) => {
                  const evacuated = step === 2 && particle.weaklyHeld
                  const departing = !evacuated && (step === 2 || (step === 1 && particle.weaklyHeld))
                  return (
                    <span
                      key={particle.id}
                      className={`degassingParticle contaminant${particle.kind} ${evacuated ? 'evacuated' : departing ? 'departing' : ''}`}
                      style={{
                        '--site-position': particle.position,
                        '--escape-delay': `${particle.delay}s`,
                        '--escape-duration': `${particle.duration}s`,
                        '--escape-drift': `${particle.drift}px`,
                      }}
                    />
                  )
                })}
              </div>
            ))}

          </div>

          {step > 0 && (
            <div className="degassingVacuum">
              <svg viewBox="0 0 48 320" preserveAspectRatio="none" fill="none">
                <path
                  className="degassingFlowLine"
                  d="M24 302 C16 280 16 258 24 236 S32 192 24 170 S16 126 24 104 S32 60 24 20"
                />
                <path
                  className="degassingFlowHighlight"
                  pathLength="100"
                  d="M24 302 C16 280 16 258 24 236 S32 192 24 170 S16 126 24 104 S32 60 24 20"
                />
                <path className="degassingArrowHead" d="M24 14 L20 23 L24 20 L28 23 Z" />
              </svg>
            </div>
          )}
        </div>

        {step === 2 && (
          <svg className="degassingHeat" viewBox="0 0 64 40" fill="none" aria-hidden="true">
            <path d="M16 27 C26 20 6 16 16 8 M32 27 C42 20 22 16 32 8 M48 27 C58 20 38 16 48 8 M12 34 H52" />
          </svg>
        )}
      </div>
    </div>
  )
}
