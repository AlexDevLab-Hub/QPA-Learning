import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import './App.css'
import HubPage from './hub/HubPage.jsx'
import HomePage from './pages/AdsorptionPage.jsx'
import DeterminationsPage from './pages/DeterminationsPage.jsx'
import EquipementsPage from './pages/EquipementsPage.jsx'
import { LanguageProvider } from './i18n/LanguageProvider.jsx'
import { useLanguage } from './i18n/useLanguage.js'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = pathname === '/' ? 'QPA Learning' : "Comprendre l'adsorption d'azote"
  }, [pathname])

  return null
}

function HubRoute() {
  const { language, setLanguage } = useLanguage()
  return <HubPage language={language} setLanguage={setLanguage} />
}

function App() {
  return (
    <LanguageProvider>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<HubRoute />} />
        <Route path="/adsorption" element={<HomePage />} />
        <Route path="/determinations" element={<DeterminationsPage />} />
        <Route path="/equipements" element={<EquipementsPage />} />
      </Routes>
    </LanguageProvider>
  )
}

export default App
