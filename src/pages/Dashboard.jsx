
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  GitBranch,
  GitPullRequest,
  ShieldCheck,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  LoaderCircle,
  AlertCircle,
} from 'lucide-react'
import api from '../services/api'

function Dashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    repositories: 0,
    pullRequests: 0,
    aiReviews: 0,
  })

  const [recentActivity, setRecentActivity] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        setError('')

        const [
          repositoryResponse,
          pullRequestResponse,
          reviewStatsResponse,
          recentResponse,
        ] = await Promise.all([
          api.get('/api/github/repositories/saved'),
          api.get('/api/github/pull-requests'),
          api.get('/api/github/review-jobs/stats'),
          api.get('/api/github/review-jobs/recent'),
        ])

        setStats({
          repositories: repositoryResponse.data.length,
          pullRequests: pullRequestResponse.data.length,
          aiReviews: reviewStatsResponse.data.completed,
        })

        setRecentActivity(recentResponse.data)
      } catch (err) {
        console.error('Dashboard data loading failed:', err)
        setError('Unable to load dashboard information. Please refresh the page.')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const statCards = [
    {
      title: 'Repositories',
      value: stats.repositories,
      description: 'Connected repositories',
      icon: GitBranch,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Pull Requests',
      value: stats.pullRequests,
      description: 'Total pull requests',
      icon: GitPullRequest,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'AI Reviews',
      value: stats.aiReviews,
      description: 'Completed code reviews',
      icon: ShieldCheck,
      color: 'bg-green-100 text-green-600',
    },
  ]

  const getStatusStyle = (status) => {
    switch (status) {
      case 'COMPLETED':
        return 'bg-green-100 text-green-700'

      case 'FAILED':
        return 'bg-red-100 text-red-700'

      case 'PROCESSING':
        return 'bg-blue-100 text-blue-700'

      case 'PENDING':
        return 'bg-amber-100 text-amber-700'

      default:
        return 'bg-slate-100 text-slate-700'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'COMPLETED':
        return <CheckCircle2 size={15} />

      case 'FAILED':
        return <XCircle size={15} />

      case 'PROCESSING':
        return <LoaderCircle size={15} />

      case 'PENDING':
        return <Clock size={15} />

      default:
        return <AlertCircle size={15} />
    }
  }

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Date unavailable'
    }

    return parsedDate.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="space-y-8">

      {/* Page Heading */}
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

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {statCards.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-3 ${stat.color}`}>
                  <Icon size={22} />
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-slate-400"
                />
              </div>

              <h2 className="mt-5 text-sm font-medium text-slate-500">
                {stat.title}
              </h2>

              <p className="mt-2 text-3xl font-bold text-slate-900">
                {loading ? '...' : stat.value}
              </p>

              <p className="mt-2 text-xs text-slate-400">
                {stat.description}
              </p>
            </div>
          )
        })}
      </div>

      {/* Recent Activity and Platform Status */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* Recent Activity */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">

          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Activity
            </h2>

            <Clock size={19} className="text-slate-400" />
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <LoaderCircle
                size={25}
                className="animate-spin text-blue-600"
              />
              <span className="ml-3 text-sm text-slate-500">
                Loading activity...
              </span>
            </div>
          ) : recentActivity.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="rounded-full bg-slate-100 p-4">
                <Clock size={26} className="text-slate-500" />
              </div>

              <p className="mt-4 font-medium text-slate-700">
                No recent activity
              </p>

              <p className="mt-2 text-sm text-slate-400">
                Your review activity will appear here.
              </p>
            </div>
          ) : (
            <div className="mt-6 divide-y divide-slate-100">
              {recentActivity.map((activity) => (
              <div
  key={activity.id}
  onClick={() => navigate('/pull-requests')}
  role="button"
  tabIndex={0}
  onKeyDown={(event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      navigate('/pull-requests')
    }
  }}
  className="flex cursor-pointer flex-col gap-3 rounded-lg px-3 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
>
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-800">
                      {activity.title}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      {activity.repositoryName}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Pull Request #{activity.prNumber}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {formatDate(activity.createdAt)}
                    </p>
                  </div>

                  <span
                    className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(activity.status)}`}
                  >
                    {getStatusIcon(activity.status)}
                    {activity.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Platform Status */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

          <h2 className="text-lg font-semibold text-slate-900">
            Platform Status
          </h2>

          <div className="mt-6 flex items-center gap-3">
            <div className="rounded-lg bg-green-100 p-3">
              <ShieldCheck
                size={22}
                className="text-green-600"
              />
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

          <div className="mt-6 border-t border-slate-100 pt-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">
                Review jobs completed
              </span>

              <span className="font-semibold text-green-600">
                {loading ? '...' : stats.aiReviews}
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Dashboard
