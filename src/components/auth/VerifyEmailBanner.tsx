import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { resendVerificationEmail } from '@/services/auth';

export function VerifyEmailBanner() {
  const { user } = useAuth();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  if (!user || user.emailVerified) return null;

  const handleResend = async () => {
    try {
      await resendVerificationEmail(user);
      setSent(true);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send email');
    }
  };

  return (
    <div className="bg-amber-900/50 border border-amber-700 text-amber-200 px-4 py-3 text-sm flex items-center justify-between">
      <span>Please verify your email address. Check your inbox for a verification link.</span>
      <button
        onClick={handleResend}
        disabled={sent}
        className="ml-4 px-3 py-1 bg-amber-700 hover:bg-amber-600 disabled:opacity-50 rounded text-xs font-medium transition-colors"
      >
        {sent ? 'Sent!' : 'Resend'}
      </button>
      {error && <span className="ml-2 text-red-400 text-xs">{error}</span>}
    </div>
  );
}
