import { useParams, useNavigate } from 'react-router-dom';
import { useMatch } from '@/hooks/useMatch';
import { useAuth } from '@/hooks/useAuth';
import { deleteMatch } from '@/services/firestore';
import { MatchHeader } from '@/components/match/MatchHeader';
import { SetDetail } from '@/components/match/SetDetail';
import { MatchTimeline } from '@/components/match/MatchTimeline';
import { MatchMetadataPanel } from '@/components/match/MatchMetadataPanel';
import { getSetSummary } from '@/utils/derived';
import { useState } from 'react';

export function MatchDetailPage() {
  const { matchId } = useParams<{ matchId: string }>();
  const navigate = useNavigate();
  const { match, loading, error } = useMatch(matchId);
  const { isAdmin } = useAuth();
  const [deleting, setDeleting] = useState(false);
  const [generatingPdf, setGeneratingPdf] = useState(false);

  const handleDownloadPdf = async () => {
    if (!match) return;
    setGeneratingPdf(true);
    try {
      const { downloadScoresheet } = await import('@/utils/pdfFill');
      await downloadScoresheet(match);
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert('PDF generation failed. See console for details.');
    } finally {
      setGeneratingPdf(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-slate-400">Loading match...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-red-400">Error: {error}</div>
      </div>
    );
  }

  if (!match) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-slate-400">Match not found.</div>
      </div>
    );
  }

  const handleDelete = async () => {
    if (!matchId || !confirm('Are you sure you want to delete this match?')) return;
    setDeleting(true);
    try {
      await deleteMatch(matchId);
      navigate('/');
    } catch {
      setDeleting(false);
    }
  };

  const setSummaries = Array.from(
    { length: match.currentSetIndex + 1 },
    (_, i) => getSetSummary(match, i)
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="text-sm text-slate-400 hover:text-slate-200 transition-colors"
        >
          &larr; Back to Dashboard
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadPdf}
            disabled={generatingPdf}
            className="px-3 py-1.5 text-sm bg-green-900/50 border border-green-700 text-green-300 hover:bg-green-800/50 disabled:opacity-50 rounded transition-colors"
          >
            {generatingPdf ? 'Generating...' : 'Scoresheet PDF'}
          </button>

          {isAdmin && (
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="px-3 py-1.5 text-sm bg-red-900/50 border border-red-700 text-red-300 hover:bg-red-800/50 disabled:opacity-50 rounded transition-colors"
            >
              {deleting ? 'Deleting...' : 'Delete Match'}
            </button>
          )}
        </div>
      </div>

      <MatchHeader match={match} />

      <div className="space-y-4">
        {setSummaries.map((summary) => (
          <SetDetail
            key={summary.setIndex}
            summary={summary}
            homeTeamName={match.homeTeam.name}
            awayTeamName={match.awayTeam.name}
          />
        ))}
      </div>

      <MatchTimeline match={match} />

      <MatchMetadataPanel metadata={match.metadata} />
    </div>
  );
}
