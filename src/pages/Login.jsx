
import { GitBranch } from 'lucide-react'

function Login() {
  const handleGithubLogin = () => {
    window.location.href =
      'http://localhost:8080/oauth2/authorization/github'
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-xl rounded-2xl bg-white p-10 text-center shadow-xl">
        <h1 className="text-3xl font-bold text-slate-900">
          PR Intelligence Platform
        </h1>

        <p className="mt-4 text-lg text-slate-600">
          AI-Powered GitHub Pull Request Reviews
        </p>

        <button
          onClick={handleGithubLogin}
          className="mt-8 inline-flex items-center gap-3 rounded-xl bg-slate-900 px-8 py-4 font-semibold text-white transition hover:bg-slate-800"
        >
          <GitBranch size={21} />
          Continue with GitHub
        </button>
      </div>
    </div>
  )
}

export default Login
