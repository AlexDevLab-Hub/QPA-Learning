import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/useLanguage.js'

export function PP0Simulator() {
  const { tr } = useLanguage()
  const [value, setValue] = useState(0)
  const p = value / 100

  const microFill = clamp(p / 0.10, 0, 1) * 100
  const mesoFill = clamp((p - 0.11) / 0.70, 0, 1) * 100
  const macroFill = clamp((p - 0.75) / 0.30, 0, 1) * 60

  let state = tr('Pression nulle')
  let explanation = tr('Aucune molécule d’azote n’est adsorbée. La surface du matériau est libre.')

  if (p >= 0.01 && p < 0.11) {
    state = tr('Micropores')
    explanation = tr('À très faible P/P₀, les micropores commencent déjà à se remplir.')
  }

  if (p >= 0.11 && p < 0.55) {
    state = tr('Adsorption progressive')
    explanation = tr('Les micropores sont largement remplis. Les mésopores commencent à se remplir à leur tour.')
  }

  if (p >= 0.55 && p < 0.85) {
    state = tr('Condensation capillaire')
    explanation = tr('Les mésopores peuvent se remplir plus fortement par condensation capillaire.')
  }

  if (p >= 0.85) {
    state = tr('Proche de la saturation')
    explanation = tr('À l’approche de la saturation, l’azote atteint progressivement les plus grandes cavités du matériau.')
  }

  return (
<div className="simGrid">
  <div className="controlPanel">
    <div className="bigValue">
  P/P₀ = {p.toFixed(2)}
</div>

    <input
      type="range"
      min="0"
      max="100"
      value={value}
      onChange={(e) => setValue(Number(e.target.value))}
    />

    <div className="state">{state}</div>
    <p>{explanation}</p>
  </div>

  <div className="poreMachine">
    <PoreShape className="microPore a" fill={microFill} />
    <PoreShape className="microPore b" fill={microFill} />
    <PoreShape className="microPore c" fill={microFill} />
    <PoreShape className="mesoPore a" fill={mesoFill} />
    <PoreShape className="mesoPore b" fill={mesoFill} />
    <PoreShape className="macroPore a" fill={macroFill} />
  </div>
</div>
  )
}

function PoreShape({ className, fill }) {
  return (
    <div className={`poreShape ${className}`}>
      <motion.div
        className={`poreFill ${fill > 95 ? 'full' : ''}`}
        animate={{ height: `${fill}%` }}
        transition={{ duration: 0.35 }}
      />
    </div>
  )
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}
