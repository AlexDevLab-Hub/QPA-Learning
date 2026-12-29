import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { useLanguage } from '../i18n/useLanguage.js'
import { GlobalNitrogen, HubBackLink, TextCard } from '../components/LessonComponents.jsx'
import LanguageFlag from '../components/LanguageFlag.jsx'
import { NitrogenField } from '../features/adsorption/NitrogenField.jsx'
import { InfoCard, PoreTypes } from '../features/adsorption/SurfaceIllustrations.jsx'
import { PP0Simulator } from '../features/adsorption/PressureSimulator.jsx'
import { AdsorptionSequence } from '../features/adsorption/AdsorptionSequence.jsx'
import { DegassingSequence } from '../features/adsorption/DegassingSequence.jsx'
import { NitrogenCellSequence } from '../features/adsorption/NitrogenCellSequence.jsx'
import { BETConclusion } from '../features/adsorption/BETConclusion.jsx'

export default function AdsorptionPage() {
  const { language, setLanguage, tr } = useLanguage()

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }

    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="page">
      <GlobalNitrogen />
      <header className="adsorptionTopbar">
        <HubBackLink />
        <Nav />

    <div className="languageSwitcher">
  <button
    className={language === 'fr' ? 'active' : ''}
    aria-pressed={language === 'fr'}
    onClick={() => setLanguage('fr')}
  >
    <LanguageFlag lang="fr" />
    FR
  </button>

  <button
    className={language === 'en' ? 'active' : ''}
    aria-pressed={language === 'en'}
    onClick={() => setLanguage('en')}
  >
    <LanguageFlag lang="en" />
    EN
  </button>
</div>
      </header>

      <section id="intro" className="section hero heroFull">
  <NitrogenField />

  <div className="heroText heroTextWide">
    <h1>{tr("Comprendre l'adsorption d'azote")}</h1>
    <p className="lead">
      {tr("Une bille peut sembler petite, mais révéler une surface interne immense grâce à sa porosité.")}
      </p>
      </div>
      </section>

      <section className="journeyNav">
  <span className="journeyLabel">
    {tr('Explorer le parcours :')}
  </span>

  <div className="journeyLinks">
    <Link to="/adsorption" className="journeyLink active">
      {tr('Adsorption')}
    </Link>

    <Link to="/determinations" className="journeyLink">
      {tr('Déterminations')}
    </Link>

    <Link to="/equipements" className="journeyLink">
      {tr('Appareils')}
    </Link>
  </div>
</section>

      <section id="surface" className="section">
        <TextCard
  badge={tr('1. L’idée de base')}
  title={tr('Ce n’est pas le volume qui compte, c’est la surface accessible.')}
>
  <p>
    {tr('Imaginez une bille compacte : l’azote peut seulement toucher l’extérieur.')}
  </p>
  <p>
    {tr('Maintenant, imaginez une bille remplie de tunnels minuscules : l’azote peut entrer et toucher beaucoup plus de parois. La surface disponible augmente fortement.')}
  </p>
</TextCard>

        <div className="surfaceCards">
          <InfoCard title={tr('Compact')} text={tr('Peu de surface accessible.')} type="compact" />
          <InfoCard title={tr('Poreux')} text={tr('Des cavités ajoutent de la surface interne.')} type="porous" />
          <InfoCard title={tr('Microporeux')} text={tr('Beaucoup de petits pores créent une surface énorme.')} type="micro" />
        </div>
      </section>

      <section id="pores" className="section twoCols">
        <TextCard
          badge={tr('2. Les types de pores')}
          title={tr('Micropores, mésopores et macropores.')}
        >
          <p>
            {tr('Les micropores sont très étroits, les mésopores sont intermédiaires, et les macropores sont de grandes cavités.')}
          </p>
          <p>
          </p>
        </TextCard>

        <PoreTypes />
      </section>

      <section id="degassing" className="section">
        <TextCard title={tr('Le dégazage : nettoyer la surface avant l’analyse')}>
          <p>
            {tr('Avant toute analyse d’adsorption, l’échantillon doit être dégazé afin d’éliminer les molécules déjà présentes sur sa surface et dans sa porosité. Cette étape combine une mise sous vide et une chauffe contrôlée afin de libérer la surface avant l’introduction de l’azote.')}
          </p>
        </TextCard>

        <DegassingSequence />
      </section>

      <section id="nitrogen-cell" className="section">
        <TextCard title={tr('Introduction de l’azote')}>
          <p>
            {tr('Après le dégazage, l’azote est introduit dans la cellule. Le refroidissement de l’échantillon favorise ensuite son adsorption à la surface du matériau.')}
          </p>
        </TextCard>

        <NitrogenCellSequence />
      </section>

      <section id="pp0" className="section">
        <TextCard
          badge={tr('3. P/P₀')}
          title={tr('Fais varier P/P₀ et observe le remplissage.')}
        >
          <p>
            {tr("P représente la pression de l'azote gazeux autour du matériau analysé.")}
          </p>
          <p>
            {tr("P₀ est la pression de saturation de l’azote. C'est a dire la pression à laquelle il se liquéfie.")}
          </p>
          <p>
            {tr('P/P₀ indique à quel point on se rapproche de cette saturation.')}
          </p>

        </TextCard>

        <PP0Simulator />
      </section>

      <section id="sequence" className="section">
        <TextCard
          badge={tr('4. Séquence d’adsorption')}
          title={tr('Micropores, monocouche, multicouche, puis condensation.')}
        >
          <p>
            {tr('L’azote ne remplit pas tout d’un coup. Il commence par les zones les plus attractives, puis forme des couches sur la surface, avant de condenser dans certains pores.')}
          </p>
        </TextCard>

        <AdsorptionSequence />
      </section>

      <section id="conclusion" className="section twoCols">
  <TextCard
  badge={tr('5. Conclusion')}
  title={tr('L’adsorption d’azote révèle la surface cachée des matériaux.')}
>
  <p>
    {tr('Toute la mesure BET consiste à estimer combien de surface est accessible aux molécules d’azote.')}
  </p>

  <p>
    {tr('Plus les molécules peuvent accéder à des parois internes, plus la surface spécifique calculée est élevée.')}
  </p>

  <div className="standaloneNextButton">
    <Link className="nextPageButton" to="/determinations">
      {tr("Explorer les différentes déterminations à l'azote")}
    </Link>
  </div>
</TextCard>

  <BETConclusion />
</section>
    </main>
  )
}

function Nav() {
  const { tr } = useLanguage()

  return (
    <nav className="nav">
      <a href="#intro">{tr('Intro')}</a>
      <a href="#surface">{tr('Surface')}</a>
      <a href="#pores">{tr('Pores')}</a>
      <a href="#degassing">{tr('Dégazage')}</a>
      <a href="#nitrogen-cell">{tr('Introduction N2')}</a>
      <a href="#pp0">P/P₀</a>
      <a href="#sequence">{tr('Adsorption')}</a>
      <a href="#conclusion">{tr('Conclusion')}</a>
    </nav>
  )
}
