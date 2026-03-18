import { useAuth } from '@/hooks/useAuth';
import { signOutUser } from '@/services/auth';
import { useNavigate } from 'react-router-dom';

export function Navbar() {
  const { user, userProfile, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOutUser();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-800 border-b border-slate-700 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="text-lg font-bold tracking-[0.045em] hover:opacity-80 transition-opacity"
        >
          <span className="text-blue-500">S C O R E </span><span className="text-red-500">D A S H</span>
        </button>

        {user && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-400">
              {userProfile?.displayName ?? user.email}
            </span>
            {isAdmin && (
              <span className="px-2 py-0.5 bg-purple-900/50 border border-purple-700 text-purple-300 text-xs rounded-full font-medium">
                Admin
              </span>
            )}
            <button
              onClick={handleSignOut}
              className="px-3 py-1.5 text-sm bg-slate-700 hover:bg-slate-600 rounded text-slate-300 transition-colors"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
