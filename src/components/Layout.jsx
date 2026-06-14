import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50">

      <nav className="bg-white shadow-sm border-b">

        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">

          <h1 className="text-2xl font-bold text-indigo-600">
            Xeno SmartReach AI
          </h1>

          <div className="flex gap-6">

            <Link to="/">
              Dashboard
            </Link>

            <Link to="/customers">
              Customers
            </Link>

            <Link to="/campaigns">
              Campaigns
            </Link>

            <Link to="/analytics">
              Analytics
            </Link>

            <Link to="/history">
              History
            </Link>

          </div>

        </div>

      </nav>

      <main className="max-w-7xl mx-auto p-8">
        {children}
      </main>

    </div>
  );
}