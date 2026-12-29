import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/useLanguage.js'
import { GlobalNitrogen, HubBackLink, TextCard } from '../components/LessonComponents.jsx'

export default function EquipementsPage() {
  const { tr } = useLanguage()

  return (
    <main className="page">
      <GlobalNitrogen />

      <div className="lessonBackControls">
        <HubBackLink />
        <Link className="backButton" to="/determinations">
          {tr('← Retour')}
        </Link>
      </div>

      <section className="section">
        <TextCard
          title={tr('Des équipements adaptés à chaque niveau de caractérisation.')}
        >
          <p>
            {tr('Chaque analyse d’adsorption d’azote nécessite un équipement adapté à la précision recherchée. Notre laboratoire dispose de plusieurs instruments complémentaires permettant de réaliser des mesures de surface spécifique, de volume poreux total et de microporosité.')}
          </p>
        </TextCard>

        <div className="pageBadge">
          {tr('Nos appareils de mesure')}
        </div>

        <div className="equipmentCompareCard">
  <div className="pressureScale">
    <span>P/P₀ = 0</span>
    <div />
    <span>P/P₀ = 1</span>
  </div>

  <div className="deviceScale">
    <DeviceRange
      name="ASAP 2420"
      className="asap2420"
      text={tr("L’ASAP 2420 est principalement dédié aux analyses de routine et à la détermination des BET. Cet instrument est privilégié pour les échantillons susceptibles de contenir des composés pouvant polluer le circuit d’analyse, notamment certains produits chlorés ou issus d’unités de raffinage.")}
    />

    <DeviceRange
      name="ASAP 2425"
      className="asap2425"
      text={tr("Plus récent, l’ASAP 2425 offre de meilleures performances à faible P/P₀. Il est utilisé pour la détermination des BET, VPT ainsi que pour les isothermes nécessitant une visibilité sur la fin de la microporosité. Cet instrument est réservé aux produits ne présentant aucun risque de pollution.")}
    />

    <DeviceRange
      name="3Flex"
      className="threeFlex"
      text={tr("Cet appareil de haute précision, capable d’atteindre des vides très profonds, est principalement utilisé pour l’analyse micropore afin d’avoir une visibilité totale de la zone microporeuse.")}
    />
  </div>

  <p className="deviceHint">
    {tr('Survolez un appareil pour afficher ses caractéristiques')}
  </p>
</div>

        <div className="pageBadge">
          {tr('Contrôle qualité')}
        </div>

        <div className="qualityCard determinationCard">
          <p>
            {tr('Les performances de nos instruments sont régulièrement contrôlées à l’aide de références certifiées Micromeritics afin de garantir la justesse et la reproductibilité des résultats.')}
          </p>
        
        </div>

        <div className="pageBadge">
          {tr('Nos équipements')}
        </div>

        <div className="equipmentGrid">
          <EquipmentItem
            title={tr("Smart VacPrep")}
            text={tr("Dégazage sous vide de 6 échantillons simultanément, capable d’atteindre 450 °C et des niveaux de vide très profonds grâce à sa pompe turbomoléculaire.")}
          />

          <EquipmentItem
            title={tr("Pompe à vide hydraulique")}
            text={tr("Production du vide primaire utilisé lors des opérations de dégazage et d'analyse sur l'ASAP 2420.")}
          />

          <EquipmentItem
            title={tr("Pompe à vide à membrane")}
            text={tr("Production d’un vide primaire, propre et sans huile pour les opérations de dégazage et d'analyse sur l'ASAP 2425, Smart VacPrep et 3Flex.")}
          />

          <EquipmentItem
            title={tr("Pompe à vide turbomoléculaire")}
            text={tr("Obtention d’un vide secondaire très poussé indispensable aux analyses de haute précision. Ce type de pompe est utilisé sur l'ASAP 2425, Smart VacPrep et 3Flex.")}
          />

          <EquipmentItem
            title={tr("Balance de précision 0,0001 g")}
            text={tr("Pesée précise des échantillons afin de garantir la fiabilité des résultats.")}
          />

          <EquipmentItem
            title={tr("Unité antistatique")}
            text={tr("Réduction des charges électrostatiques susceptibles d’influencer les opérations de pesée.")}
          />
        </div>
      </section>
    </main>
  )
}

function DeviceRange({ name, className, text }) {
  return (
    <div className={`deviceFlip device-${className}`}>
      <div className="deviceFlipInner">
        <div className="deviceFlipFace deviceFlipFront">
          <div className={`deviceBar ${className}`}>
            <span>{name}</span>
          </div>
        </div>

        <div className="deviceFlipFace deviceFlipBack">
          <strong>{name}</strong>
          <p>{text}</p>
        </div>
      </div>
    </div>
  )
}

function EquipmentItem({ title, text }) {
  return (
    <div className="equipmentFlip">
      <div className="equipmentFlipInner">
        <div className="equipmentFlipFace equipmentFlipFront">
          <h3>{title}</h3>
        </div>

        <div className="equipmentFlipFace equipmentFlipBack">
          <p>{text}</p>
        </div>
      </div>
    </div>
  )
}
