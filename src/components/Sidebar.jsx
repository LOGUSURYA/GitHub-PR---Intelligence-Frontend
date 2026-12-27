
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  GitBranch,
  GitPullRequest,
  Code2,
  LogOut,
} from 'lucide-react'
import api from '../services/api'

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Repositories', path: '/repositories', icon: GitBranch },
  { name: 'Pull Requests', path: '/pull-requests', icon: GitPullRequest },
  { name: 'AI Reviews', path: '/reviews', icon: Code2 },
]

function Sidebar() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await api.post('/api/logout')
      navigate('/', { replace: true })
    } catch (error) {
      console.error('Logout failed:', error)
      alert('Logout failed. Please try again.')
    }
  }

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-slate-800 bg-[#0F172A] text-white">
      <div className="border-b border-slate-700 p-6">
        <h1 className="text-xl font-bold tracking-tight">
          PR <span className="text-blue-400">Intelligence</span>
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          AI Code Review Platform
        </p>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-slate-700 p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
