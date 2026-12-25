
function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="bg-white p-10 rounded-2xl text-center shadow-xl">
        <h1 className="text-3xl font-bold text-gray-900">
          PR Intelligence Platform
        </h1>

        <p className="mt-3 text-gray-600">
          AI-Powered GitHub Pull Request Reviews
        </p>

        <button className="mt-6 rounded-lg bg-gray-900 px-6 py-3 text-white hover:bg-gray-700">
          Continue with GitHub
        </button>
      </div>
    </div>
  )
}

export default Login
