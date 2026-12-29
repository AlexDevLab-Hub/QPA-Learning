import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../i18n/useLanguage.js'

// Generate fresh animation parameters at mount, replay or slider change.
// Reading stable state during render prevents unrelated renders from restarting particles.
function createParticleStyles() {
  return Array.from({ length: 5 }, () =>
    Array.from({ length: 12 }, () => ({
      '--dropDelay': `${Math.random() * 0.9}s`,
      '--fallDuration': `${2.8 + Math.random() * 0.9}s`,
      '--swayA': `${(Math.random() - 0.5) * 30}px`,
    }))
  )
}

export function AdsorptionSequence() {
  const { tr } = useLanguage()
  const [step, setStep] = useState(0)
  const [replayKey, setReplayKey] = useState(0)
  const [particleStyles, setParticleStyles] = useState(createParticleStyles)
  const sequenceRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStep(0)
          setParticleStyles(createParticleStyles())
          setReplayKey((key) => key + 1)
        }
      },
      { threshold: 0.45 }
    )

    if (sequenceRef.current) {
      observer.observe(sequenceRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      title: tr('1. Remplissage des micropores'),
      text: tr('Les micropores se remplissent en premier : c’est un remplissage de volume très étroit. (environ P/P0 = 0,1)'),
    },
    {
      title: tr('2. Monocouche'),
      text: tr('Une première couche d’azote se forme sur les parois internes accessibles. C’est a ce moment là que nous relevont la BET. (environ P/P0 = 0,3)'),
    },
    {
      title: tr('3. Multicouche'),
      text: tr('À mesure que l’adsorption progresse, les molécules d’azote s’empilent et forment plusieurs couches sur la surface du matériau.'),
    },
    {
      title: tr('4. Condensation capillaire'),
      text: tr('À l’approche de la pression de saturation, l’azote commence à se condenser dans les pores. La porosité accessible se remplit progressivement jusqu’à permettre l’estimation du volume poreux total. (environ P/P₀ = 0,995)'),
    },
  ]

  return (
    <div className="simGrid" ref={sequenceRef}>
      <div className="controlPanel sequencePanel">
        <div className="bigValue sequenceBigValue">{steps[step].title}</div>

        <input
          type="range"
          min="0"
          max="3"
          value={step}
          onChange={(e) => {
            setParticleStyles(createParticleStyles())
            setStep(Number(e.target.value))
          }}
        />

        <div className="state">{tr('Étape')} {step + 1}/4</div>
        <p>{steps[step].text}</p>
      </div>

      <div key={`${step}-${replayKey}`} className={`cleanSequence step${step}`}>
        <div className="seqTitle">
  {step === 0
    ? tr('Vue simplifiée dans un micropore')
    : step === 3
    ? tr('Vue simplifiée dans un macropore')
    : tr('Vue simplifiée dans un mésopore')}
</div>

        <div className="seqPore">
          <div className="seqWall left" />
          <div className="seqWall right" />

          <div className="seqMicroFill">
  {(step === 0 || step === 3) && (
    <div className="microStack">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          style={particleStyles[0][i]}
        />
      ))}
    </div>
  )}
</div>

{step >= 1 && (
  <>
    <div className="seqMono left">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          style={particleStyles[1][i]}
        />
      ))}
    </div>

    <div className="seqMono right">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          style={particleStyles[2][i]}
        />
      ))}
    </div>
  </>
)}

{step >= 2 && (
  <>
    <div className="seqMulti left">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          style={particleStyles[3][i]}
        />
      ))}
    </div>

    <div className="seqMulti right">
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          style={particleStyles[4][i]}
        />
      ))}
    </div>
  </>
)}

          <div className="seqCondensed" />
        </div>

        <div className="seqCaption">
          {tr("Micropore → monocouche → multicouche → condensation de l'azote")}
        </div>
      </div>
    </div>
  )
}
