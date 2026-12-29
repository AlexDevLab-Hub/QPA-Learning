import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../i18n/useLanguage.js'

const nitrogenCellOutline = 'M167 44 H193 V196 C193 215 207 223 220 235 C244 258 246 284 232 304 C220 324 200 332 180 332 C157 332 136 321 126 303 C112 280 117 254 139 235 C153 222 167 215 167 196 Z'
const nitrogenGasSites = [
  [175, 68], [185, 89], [174, 112], [184, 134], [176, 155], [184, 178],
  [175, 199], [182, 218], [158, 239], [183, 242], [203, 244], [142, 257],
  [164, 262], [185, 261], [213, 263], [134, 278], [153, 280], [177, 278],
  [202, 282], [226, 282],
]
// Five of the 20 molecules adsorb initially; the other 15 remain gaseous.
const nitrogenSurfaceSites = nitrogenGasSites.map(([, gasY], index) => {
  const adsorbed = index >= 8 && index < 13
  const freeIndex = index < 8 ? index : index - 5
  // Reserve every fourth site for initial adsorption; cooling fills the gaps.
  const ringIndex = adsorbed ? (index - 8) * 4 : freeIndex + 1 + Math.floor(freeIndex / 3)
  const angle = ringIndex * Math.PI * 2 / nitrogenGasSites.length
  const radius = 18 + 3.2 // Particle edges touch the solid sample: one shared crown.
  // Arrivals fill the bulb first, then the tube, while gas still enters at the top.
  const entryRank = nitrogenGasSites.filter((site, otherIndex) =>
    site[1] > gasY || (site[1] === gasY && otherIndex < index)
  ).length
  const entryDuration = (gasY - 44) / 110
  const entryArrival = 2.2 + entryRank * 0.16
  const x = 180 + Math.cos(angle) * radius
  const y = 299 + Math.sin(angle) * radius
  return {
    adsorbed, entryDuration, entryArrival,
    entryDelay: entryArrival - entryDuration,
    coolingY: adsorbed ? y : gasY,
    x, y,
  }
})
// The lower bulb cools before the upper tube, including the already adsorbed gas.
const nitrogenCoolingOrder = [...nitrogenSurfaceSites].sort((a, b) => b.coolingY - a.coolingY)

export function NitrogenCellSequence() {
  const { tr } = useLanguage()
  const [step, setStep] = useState(0)
  const [replayKey, setReplayKey] = useState(0)
  const [inView, setInView] = useState(false)
  const sequenceRef = useRef(null)

  useEffect(() => {
    let wasVisible = false
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting && entry.intersectionRatio >= 0.15
      if (visible && !wasVisible) {
        setStep(0)
        setReplayKey((key) => key + 1)
      }
      wasVisible = visible
      setInView(visible)
    }, { threshold: 0.15 })
    if (sequenceRef.current) observer.observe(sequenceRef.current)
    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      title: tr('1. Cellule prête'),
      text: tr('Le matériau à analyser est placé dans la cellule. Le Dewar est encore en position basse.'),
    },
    {
      title: tr('2. Introduction de l’azote'),
      text: tr('L’azote entre dans la cellule sous forme gazeuse. Une petite partie s’adsorbe à la surface et dans la porosité du matériau, tandis que le reste demeure libre dans la cellule.'),
    },
    {
      title: tr('3. Refroidissement'),
      text: tr('Le Dewar monte, la cellule se refroidit. Les molécules d’azote se condensent progressivement et viennent s’adsorber à la surface et dans la porosité du matériau.'),
    },
  ]

  return (
    <div className="simGrid nitrogenCellGrid" ref={sequenceRef}>
      <div className="controlPanel sequencePanel">
        <label className="bigValue sequenceBigValue nitrogenCellTitle" htmlFor="nitrogen-cell-step">
          {/* Shared grid cells reserve the longest copy without a fixed panel height. */}
          {steps.map((item, index) => (
            <span key={index} className={index === step ? 'active' : ''} aria-hidden={index !== step}>
              {item.title}
            </span>
          ))}
        </label>
        <input
          id="nitrogen-cell-step"
          type="range"
          min="0"
          max="2"
          step="1"
          value={step}
          aria-label={tr('Introduction de l’azote')}
          aria-valuetext={`${tr('Étape')} ${step + 1}/3 : ${steps[step].title}`}
          onChange={(event) => setStep(Number(event.target.value))}
        />
        <div aria-live="polite">
          <div className="state">{tr('Étape')} {step + 1}/3</div>
          <div className="nitrogenCellCopy">
            {steps.map((item, index) => (
              <p key={index} className={index === step ? 'active' : ''} aria-hidden={index !== step}>
                {item.text}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`cleanSequence nitrogenCellVisual nitrogenCellStep${step} ${inView ? '' : 'nitrogenCellOffscreen'}`}
        role="img"
        aria-label={`${steps[step].title}. ${steps[step].text}`}
      >
        <div className="nitrogenCellDiagram" aria-hidden="true">
          <svg viewBox="0 0 360 560" fill="none">
            <defs>
              <linearGradient id="nitrogen-cell-glass" x1="116" y1="0" x2="244" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#a5dcec" stopOpacity="0.16" />
                <stop offset="0.5" stopColor="#dbeafe" stopOpacity="0.025" />
                <stop offset="1" stopColor="#a5dcec" stopOpacity="0.14" />
              </linearGradient>
              <linearGradient id="nitrogen-cell-bath" x1="180" y1="366" x2="180" y2="530" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7dd3fc" stopOpacity="0.18" />
                <stop offset="1" stopColor="#60a5fa" stopOpacity="0.05" />
              </linearGradient>
              <radialGradient id="nitrogen-cell-sample" cx="0.35" cy="0.3" r="0.75">
                <stop stopColor="#cbd5e1" />
                <stop offset="1" stopColor="#64748b" />
              </radialGradient>
              <clipPath id="nitrogen-cell-interior"><path d={nitrogenCellOutline} /></clipPath>
            </defs>

            <g className="nitrogenCellDewar">
              <path className="nitrogenDewarWall" d="M76 350 V512 Q76 540 104 540 H256 Q284 540 284 512 V350" />
              <path fill="url(#nitrogen-cell-bath)" d="M86 366 H274 V512 Q274 530 255 530 H105 Q86 530 86 512 Z" />
              <path className="nitrogenLiquidLevel" d="M86 366 Q132 362 180 366 T274 366" />
              <path className="nitrogenDewarRim" d="M76 350 H284" />
            </g>

            <g className="nitrogenCellBody" transform="translate(0 -16)">
              <path className="nitrogenCellGlass" d={nitrogenCellOutline} fill="url(#nitrogen-cell-glass)" />
              <path className="nitrogenCellRim" d="M163 44 H197" />
              <g clipPath="url(#nitrogen-cell-interior)">
                {step > 0 && (
                  <g key={`${step}-${replayKey}`} className="nitrogenCellParticles">
                    {nitrogenGasSites.map(([gasX, gasY], index) => {
                      const site = nitrogenSurfaceSites[index]
                      const coolDelay = 0.6 + nitrogenCoolingOrder.indexOf(site) * 0.18
                      const x = step === 2 && site.adsorbed ? site.x : gasX
                      const y = step === 2 && site.adsorbed ? site.y : gasY
                      return (
                        <g
                          key={index}
                          className="nitrogenCellEntry"
                          style={{
                            '--entry-x': `${180 - gasX}px`,
                            '--entry-y': `${44 - gasY}px`,
                            '--entry-mid-x': `${gasY > 196 ? 180 - gasX : (180 - gasX) * 0.35}px`,
                            '--entry-mid-y': `${gasY > 196 ? 196 - gasY : (44 - gasY) * 0.35}px`,
                            '--entry-duration': `${site.entryDuration}s`,
                            '--entry-delay': `${site.entryDelay}s`,
                            '--fall-x': `${site.x - x}px`,
                            '--fall-y': `${site.y - y}px`,
                            '--fall-mid-y': `${(site.y - y) / 2}px`,
                            '--adsorb-delay': `${site.entryArrival + 0.2}s`,
                            '--cool-delay': `${coolDelay}s`,
                            '--condense-delay': `${coolDelay + 0.8}s`,
                            '--drift-delay': `${-(index % 7) * 0.6}s`,
                            '--drift-duration': `${3.8 + (index % 4) * 0.4}s`,
                            '--drift-y': `${Math.hypot(gasX - 180, gasY - 299) < 25 ? 0 : 5}px`,
                          }}
                        >
                          <g className={`nitrogenCellParticle ${site.adsorbed ? 'adsorbed' : 'freeGas'} ${gasY < 196 ? 'fromTube' : ''}`}>
                            <g className="nitrogenGasMotion">
                              <circle cx={x} cy={y} r="3.2" />
                            </g>
                          </g>
                        </g>
                      )
                    })}
                  </g>
                )}
                <circle className="nitrogenSolidSample" cx="180" cy="299" r="18" fill="url(#nitrogen-cell-sample)" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </div>
  )
}
