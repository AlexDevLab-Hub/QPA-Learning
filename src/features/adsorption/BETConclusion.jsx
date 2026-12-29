import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../i18n/useLanguage.js'

export function BETConclusion() {
  const { tr } = useLanguage()
  const [paused, setPaused] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const conclusionRef = useRef(null)

  useEffect(() => {
  let wasVisible = false

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !wasVisible) {
        wasVisible = true
        setPaused(false)
        setReplayKey((key) => key + 1)
      }

      if (!entry.isIntersecting) {
        wasVisible = false
      }
    },
    { threshold: 0.25 }
  )

  if (conclusionRef.current) {
    observer.observe(conclusionRef.current)
  }

  return () => observer.disconnect()
}, [])
  // Fixed arc-length positions keep molecules on the sample from the first frame.
  const smoothMolecules = [
    [68.242, 158.626], [89.786, 140.651], [114.313, 126.979], [140.655, 117.211], [168.037, 110.942], [195.97, 107.879],
    [224.049, 107.88], [251.982, 110.945], [279.363, 117.216], [305.703, 126.987], [330.228, 140.66], [351.769, 158.638],
  ]

  return (
    <div
  ref={conclusionRef}
  className={`betSummaryCard ${paused ? 'paused' : ''}`}
>
      <div key={replayKey} className="surfaceSceneBox">
        <button
  className="conclusionPauseButton"
  type="button"
  onClick={() => setPaused(!paused)}
  aria-label={paused ? tr('Reprendre l’animation') : tr('Mettre l’animation en pause')}
>
  {paused ? '▶' : '⏸'}
</button>
        <div className="surfaceSceneSvg">
          <svg viewBox="0 0 420 330" className="betSurfaceSvg">
            <path
              id="smoothSurfacePath"
              className="surfacePath smoothSurface"
              d="M55 185 C115 95, 305 95, 365 185"
            />

            <path
              id="porousSurfacePath"
              className="surfacePath porousSurface"
              d="M55 185 C92 130, 132 112, 168 118
                 C182 122, 188 138, 184 154
                 C178 182, 164 205, 174 220
                 C188 240, 218 238, 230 216
                 C244 190, 224 162, 236 140
                 C248 118, 282 122, 306 138
                 C330 154, 350 174, 365 185"
            />

            <g className="smoothMolecules">
  {smoothMolecules.map(([x, y]) => (
    <circle key={x} cx={x} cy={y} r="6.5" />
  ))}
</g>

<g className="porousMolecules">
  <circle cx="56" cy="172" r="6.5" />
  <circle cx="74" cy="148" r="6.5" />
  <circle cx="98" cy="131" r="6.5" />
  <circle cx="121" cy="116" r="6.5" />
  <circle cx="147" cy="108" r="6.5" />

  <circle cx="170" cy="110" r="6.5" />
  <circle cx="188" cy="127" r="6.5" />
  <circle cx="190" cy="154" r="6.5" />
  <circle cx="182" cy="181" r="6.5" />
  <circle cx="178" cy="208" r="6.5" />

  <circle cx="196" cy="225" r="6.5" />
  <circle cx="222" cy="217" r="6.5" />

  <circle cx="227" cy="195" r="6.5" />
  <circle cx="225" cy="169" r="6.5" />
  <circle cx="228" cy="142" r="6.5" />

  <circle cx="250" cy="120" r="6.5" />
  <circle cx="277" cy="119" r="6.5" />
  <circle cx="307" cy="130" r="6.5" />
  <circle cx="328" cy="145" r="6.5" />
  <circle cx="350" cy="164" r="6.5" />
</g>

            <text x="210" y="315" textAnchor="middle" className="betUpText">
              BET ↑
            </text>
          </svg>

          <div className="sceneLabel limited">{tr('Surface accessible limitée')}</div>
          <div className="sceneLabel internal">{tr('Surface interne accessible')}</div>
        </div>

        <p>
          {tr('Plus les molécules accèdent à des surfaces internes, plus la surface BET calculée augmente.')}
        </p>
      </div>
    </div>
  )
}
