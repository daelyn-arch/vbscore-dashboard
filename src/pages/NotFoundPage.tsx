import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-slate-600 mb-4">404</h1>
        <p className="text-slate-400 mb-6">Page not found</p>
        <Link
          to="/"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded text-white font-medium transition-colors"
        >
          Back to ScoreDash
        </Link>
      </div>
    </div>
  );
}
