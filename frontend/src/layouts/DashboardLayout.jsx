import Sidebar from './Sidebar'
import Header from '../components/Header'

function DashboardLayout({ activePage, onNavigate, children }) {
  return (
    <div className="min-h-screen bg-[#F3F6F8] flex">

      {/* Left Sidebar */}
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
      />

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">

        {/* Top Header */}
        <Header activePage={activePage} />

        {/* Page Content */}
        <main className="p-8">
          {children}
        </main>

      </div>
    </div>
  )
}

export default DashboardLayout