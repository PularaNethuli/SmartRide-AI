
import {
  LayoutDashboard,
  ChartNoAxesCombined,
  BrainCircuit,
  Lightbulb,
  History,
} from 'lucide-react'

const pageDetails = {
  Overview: {
    description: 'Monitor bike-sharing demand and system performance.',
    icon: LayoutDashboard,
  },
  'Demand Analysis': {
    description: 'Explore rental patterns and demand trends.',
    icon: ChartNoAxesCombined,
  },
  'AI Forecasting': {
    description: 'Predict future bike rental demand using AI.',
    icon: BrainCircuit,
  },
  'Operational Insights': {
    description: 'Discover demand patterns for better planning.',
    icon: Lightbulb,
  },
  'Prediction History': {
    description: 'Review your previous AI predictions.',
    icon: History,
  },
}

function Header({ activePage }) {
  const currentPage = pageDetails[activePage] || pageDetails.Overview
  const PageIcon = currentPage.icon

  return (
    <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">

      {/* Page Title and Icon */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-teal-50 text-[#159C83] rounded-xl">
          <PageIcon size={23} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-[#111D2D]">
            {activePage}
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            {currentPage.description}
          </p>
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-5">

        {/* User Profile */}
        <div className="flex items-center gap-3 border-l pl-5 border-gray-200">
          <div className="w-9 h-9 rounded-full bg-[#159C83] text-white flex items-center justify-center font-semibold">
            S
          </div>

          <div>
            <p className="text-sm font-semibold text-[#111D2D]">
              SmartRide Admin
            </p>
            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>
        </div>

      </div>

    </header>
  )
}

export default Header
