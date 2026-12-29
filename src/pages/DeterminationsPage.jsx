import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useLanguage } from '../i18n/useLanguage.js'
import { GlobalNitrogen, HubBackLink, TextCard } from '../components/LessonComponents.jsx'

export default function DeterminationsPage() {
  const { tr } = useLanguage()

  return (
    <main className="page">
      <GlobalNitrogen />

      <div className="lessonBackControls">
        <HubBackLink />
        <Link className="backButton" to="/adsorption">
          {tr('← Retour')}
        </Link>
      </div>

      <section className="section">
        <TextCard
          title={tr("Que peut-on déterminer avec une analyse d'adsorption à l'azote ?")}
        >
          <p>
              {tr("L’adsorption d’azote ne sert pas uniquement à mesurer la surface spécifique BET. Différentes zones de l’isotherme permettent également d’obtenir des informations complémentaires sur la porosité du matériau analysé.")}
          </p>
        </TextCard>

        <div className="determinationGrid">
          <DeterminationCard
            title={tr("Surface BET")}
            text={tr("Dans cette zone de l’isotherme, les molécules d’azote recouvrent progressivement la surface du matériau sous forme de monocouche. L’analyse de cinq points de mesure permet alors de calculer la surface spécifique BET.")}
            highlight={tr("Zone BET : environ P/P₀ = 0,05 à 0,30")}
            type="bet"
          />

          <DeterminationCard
            title={tr("Volume poreux total")}
            text={tr("Lorsque P/P0 s'approche de 1, l’azote remplit progressivement l’ensemble de la porosité. La quantité totale de gaz adsorbée permet alors d’estimer le volume poreux total du matériau.")}
            highlight={tr("Lecture proche de P/P₀ = 1")}
            type="volume"
          />

          <DeterminationCard
            title={tr("Isotherme")}
            text={tr("Au-delà de la surface spécifique BET et du volume poreux total, l’analyse de l’isotherme complet apporte des informations précieuses, notamment sur la répartition de la porosité, la taille et la forme des pores.")}
            highlight={tr("Adsorption et désorption")}
            type="isotherm"
          />
          <DeterminationCard
            title={tr("Micropore")}
            text={tr("La microporosité s’observe à très faible P/P₀. Une forte adsorption dès les basses pressions indique la présence de pores très étroits. Sa mesure requiert une excellente précision de mesure et peut considérablement allonger la durée de l’analyse.")}
            highlight={tr("Zone micropore : P/P0 < 0,1")}
            type="micro"
          />
        </div>
      </section>
    </main>
  )
}

function DeterminationCard({ title, text, highlight, type }) {
  const { tr } = useLanguage()
  const [paused, setPaused] = useState(false)

  return (
    <div className="determinationCard">
      <button
        className="graphPauseButton"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? tr('Reprendre animation') : tr('Mettre en pause')}
      >
        {paused ? '▶' : '⏸'}
      </button>

      <div className={paused ? 'graphPaused' : ''}>
        <AnimatedGraph type={type} paused={paused} />
      </div>

      <h3>{title}</h3>
      <p>{text}</p>
      <span>{highlight}</span>
      {type === 'micro' && (
      <div className="equipmentButtonWrapper">
      <Link className="nextPageButton" to="/equipements">
      {tr("Découvrez nos appareils de mesure et équipements")}
    </Link>
  </div>
)}
    </div>
  )
}

function AnimatedGraph({ type, paused = false }) {
const { tr } = useLanguage()
const adsorptionPath =
type === 'micro'
    ? 'M40 182 C40 120, 42 110, 55 108 C75 108, 95 108, 118 108 C170 108, 210 108, 226 72 C242 38, 266 36, 290 34'
    : 'M40 182 C70 126, 104 112, 142 112 C180 112, 214 98, 236 70 C258 42, 274 34, 290 34'

const desorptionPath =
  type === 'micro'
    ? 'M290 34 C248 34, 228 36, 212 44 C190 58, 184 92, 160 108'
    : 'M290 34 C245 34, 225 36, 210 44 C188 58, 182 92, 160 110'

  return (
    <svg className={`animatedGraph ${type}`} viewBox="0 0 320 220">
      <line x1="38" y1="185" x2="292" y2="185" />
      <line x1="38" y1="185" x2="38" y2="28" />

<path
  className="graphLine graphAdsorption curveBlue"
  d={adsorptionPath}
/>

<path
  className="graphLine graphDesorption curveBlue"
  d={desorptionPath}
/>
{type === 'isotherm' && (
  <>
    <path
      className="graphIsoReplay graphIsoAdsorption"
      d={adsorptionPath}
      style={{ animationPlayState: paused ? 'paused' : 'running' }}
    />

    <path
      className="graphIsoReplay graphIsoDesorption"
      d={desorptionPath}
      style={{ animationPlayState: paused ? 'paused' : 'running' }}
    />
  </>
)}
      {type === 'bet' && (
  <path
    className="graphBetZone"
    d="M62 148.89331 C86.33773 120.15127, 113.0044 112, 142 112"
  />
)}

      {type === 'micro' && (
  <path
    className="graphMicroZone"
    d="M40 182 C40 122, 42 112, 50 108"
  />
)}

      {type === 'volume' && (
        <circle className="graphPoint" cx="288" cy="31" r="8" />
      )}
<text
  x="160"
  y="203"
  className="graphAxisLabel"
>
  P/P₀
</text>

<text
  x="-30"
  y="108"
  className="graphAxisLabel graphAxisLabelY"
>
  {tr('Quantité adsorbée')}
</text>
    </svg>
  )
}
