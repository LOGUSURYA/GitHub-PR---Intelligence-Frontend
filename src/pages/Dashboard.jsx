
import {
  GitBranch,
  GitPullRequest,
  ShieldCheck,
  Clock,
  ArrowUpRight,
} from 'lucide-react'

const stats = [
  {
    title: 'Repositories',
    value: '—',
    description: 'Connected repositories',
    icon: GitBranch,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Pull Requests',
    value: '—',
    description: 'Total pull requests',
    icon: GitPullRequest,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'AI Reviews',
    value: '—',
    description: 'Completed code reviews',
    icon: ShieldCheck,
    color: 'bg-green-100 text-green-600',
  },
]

function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-blue-600">
          OVERVIEW
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Welcome to PR Intelligence
        </h1>

        <p className="mt-2 text-slate-500">
          Monitor your repositories and AI-powered code reviews.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>

                <ArrowUpRight size={18} className="text-slate-400" />
              </div>

              <h2 className="mt-5 text-sm font-medium text-slate-500">
                {stat.title}
              </h2>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                {stat.value}
              </p>

              <p className="mt-2 text-xs text-slate-400">
                {stat.description}
              </p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Activity
            </h2>

            <Clock size={19} className="text-slate-400" />
          </div>

          <div className="mt-8 flex flex-col items-center justify-center py-8 text-center">
            <div className="rounded-full bg-slate-100 p-4">
              <Clock size={26} className="text-slate-500" />
            </div>

            <p className="mt-4 font-medium text-slate-700">
              No recent activity
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Your repository and review activity will appear here.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Platform Status
          </h2>

          <div className="mt-6 flex items-center gap-3">
            <div className="rounded-lg bg-green-100 p-3">
              <ShieldCheck size={22} className="text-green-600" />
            </div>

            <div>
              <p className="font-medium text-slate-800">
                AI Review Platform
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Dashboard interface loaded
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
