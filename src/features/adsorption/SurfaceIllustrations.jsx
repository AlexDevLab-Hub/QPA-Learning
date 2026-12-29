import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/useLanguage.js'

export function InfoCard({ title, text, type }) {
  return (
    <motion.div className="infoCard" whileHover={{ y: -8 }}>
      <div className={`sphere ${type}`} />
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.div>
  )
}

export function PoreTypes() {
  const { tr } = useLanguage()

  return (
    <div className="poreTypes">
      <PoreType name={tr('Micropore')} size="< 2 nm" type="micro" text={tr('Pore très étroit.')} />
      <PoreType name={tr('Mésopore')} size="2 à 50 nm" type="meso" text={tr('Pore de taille intermédiaire.')} />
      <PoreType name={tr('Macropore')} size="> 50 nm" type="macro" text={tr('Grande cavité.')} />
    </div>
  )
}

function PoreType({ name, size, type, text }) {
  return (
    <motion.div
      className="poreType"
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.4 }}
      transition={{ duration: 0.55 }}
    >
      <div className={`poreIcon ${type}`}>
        <span />
      </div>
      <div>
        <h3>{name}</h3>
        <b>{size}</b>
        <p>{text}</p>
      </div>
    </motion.div>
  )
}
