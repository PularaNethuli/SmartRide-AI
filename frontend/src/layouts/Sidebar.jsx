import {
  LayoutDashboard,
  BarChart3,
  BrainCircuit,
  Lightbulb,
  History,
  Bike,
} from 'lucide-react'

// Navigation options for the dashboard
const navigationItems = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Demand Analysis', icon: BarChart3 },
  { name: 'AI Forecasting', icon: BrainCircuit },
  { name: 'Operational Insights', icon: Lightbulb },
  { name: 'Prediction History', icon: History },
]

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="w-64 min-h-screen bg-[#111D2D] text-white flex flex-col">

      {/* Dashboard Logo */}
      <div className="flex items-center gap-3 px-6 py-7">
        <div className="bg-[#159C83] p-2 rounded-lg">
          <Bike size={25} />
        </div>

        <div>
          <h1 className="text-xl font-bold">SmartRide AI</h1>
          <p className="text-xs text-gray-400">Bike Demand Intelligence</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-4">

        <p className="text-xs uppercase tracking-wider text-gray-400 mb-4 px-3">
          Main Menu
        </p>

        <div className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = activePage === item.name

            return (
              <button
                key={item.name}
                onClick={() => onNavigate(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-[#159C83] text-white'
                    : 'text-gray-300 hover:bg-slate-700'
                }`}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            )
          })}
        </div>

      </nav>

      {/* Sidebar Footer */}
      <div className="px-6 py-5 border-t border-slate-700">
        <p className="text-xs text-gray-400">
          SmartRide AI
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Demand Forecasting System
        </p>
      </div>

    </aside>
  )
}

export default Sidebar