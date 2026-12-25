
import { Outlet } from 'react-router-dom'
import { Bell, UserCircle } from 'lucide-react'
import Sidebar from '../components/Sidebar'

function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b bg-white px-8">
          <h2 className="text-lg font-semibold text-slate-800">
            AI Code Review Workspace
          </h2>

          <div className="flex items-center gap-5 text-slate-600">
            <Bell size={20} />
            <div className="flex items-center gap-2">
              <UserCircle size={25} />
              <span className="text-sm font-medium">User</span>
            </div>
          </div>
        </header>

        <main className="min-w-0 flex-1 overflow-x-hidden p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
