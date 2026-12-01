import { useState } from 'react'
import DashboardLayout from './layouts/DashboardLayout'
import Overview from './pages/Overview'
import DemandAnalysis from './pages/DemandAnalysis'
import AIForecasting from './pages/AIForecasting'
import OperationalInsights from './pages/OperationalInsights'
import PredictionHistory from './pages/PredictionHistory'

function App() {
  // Track the currently selected dashboard page
  const [activePage, setActivePage] = useState('Overview')

  return (
    <DashboardLayout
      activePage={activePage}
      onNavigate={setActivePage}
    >
      {activePage === 'Overview' && <Overview />}
      {activePage === 'Demand Analysis' && <DemandAnalysis />}
      {activePage === 'AI Forecasting' && <AIForecasting />}
      {activePage === 'Operational Insights' && <OperationalInsights />}
      {activePage === 'Prediction History' && <PredictionHistory />}
    </DashboardLayout>
  )
}

export default App