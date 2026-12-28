import { Link } from 'react-router-dom'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/useLanguage.js'

export function HubBackLink() {
  const { language } = useLanguage()
  return <Link className="qpa-back-home" to="/">{language === 'en' ? '← Back to hub' : '← Retour au HUB'}</Link>
}

export function GlobalNitrogen() {
  const [molecules] = useState(() => {
    return Array.from({ length: 95 }, (_, i) => ({
      id: i,
      left: -45 + Math.random() * 190,
      top: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 5 + Math.random() * 7,
      size: 5 + Math.random() * 7,
    }))
  })

  return (
    <div className="globalNitrogen">
      {molecules.map((m) => (
        <span
          key={m.id}
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animationDelay: `${m.delay}s`,
            animationDuration: `${m.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

export function TextCard({ title, children }) {
  return (
    <motion.div
      className="textCard"
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.35 }}
      transition={{ duration: 0.65 }}
    >
      <h2>{title}</h2>
      <div>{children}</div>
    </motion.div>
  )
}
