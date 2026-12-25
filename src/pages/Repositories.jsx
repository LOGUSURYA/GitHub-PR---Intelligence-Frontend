
function Repositories() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold text-slate-900">
        GitHub Repositories
      </h1>

      <p className="mt-2 text-slate-600">
        View and manage your connected GitHub repositories.
      </p>

      <div className="mt-8 rounded-xl bg-white p-6 shadow">
        <p className="text-gray-500">
          No repositories loaded yet.
        </p>
      </div>
    </div>
  )
}

export default Repositories
