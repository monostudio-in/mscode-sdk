import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DS } from '@site/src/components/publisher/_ds';
import { isSupabaseConfigured, supabase, useAuth } from '@site/src/hooks/useAuth';
import { parseSafeReviewMarkdown } from '@site/src/utils/nlsResolver';

interface ReviewRow {
  id: string;
  ext_id: string;
  user_id: string;
  user_name: string;
  avatar_url: string;
  rating: number;
  body: string | null;
  version: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  hidden_at: string | null;
  extension_replies?: ReplyRow[];
}

interface ReplyRow {
  id: string;
  review_id: string;
  parent_id: string | null;
  depth: number;
  user_id: string;
  user_name: string;
  avatar_url: string;
  body: string;
  is_publisher_reply: boolean;
  is_verified_publisher: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  hidden_at: string | null;
}

type SortMode = 'newest' | 'highest' | 'lowest';
type ReportReasonValue = 'spam' | 'harassment' | 'misleading' | 'malicious' | 'copyright' | 'other';

const REPORT_REASONS: Array<{ value: ReportReasonValue; label: string }> = [
  { value: 'spam', label: 'Spam or self-promotion' },
  { value: 'harassment', label: 'Abuse or harassment' },
  { value: 'misleading', label: 'Misleading or fake review' },
  { value: 'malicious', label: 'Malware / security concern' },
  { value: 'copyright', label: 'Copyright or impersonation' },
  { value: 'other', label: 'Other' },
];

function SafeMarkdownBody({ text }: { text: string }) {
  const lines = useMemo(() => parseSafeReviewMarkdown(text), [text]);
  return (
    <div style={{ fontSize: '13px', lineHeight: 1.6, color: DS.text, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
      {lines.map((tokens, lineIdx) => (
        <React.Fragment key={lineIdx}>
          {lineIdx > 0 && <br />}
          {tokens.map((tok, tokIdx) => {
            if (tok.type === 'code') {
              return (
                <code
                  key={tokIdx}
                  style={{
                    fontFamily: DS.fontMono,
                    fontSize: '12px',
                    background: DS.bg,
                    border: `1px solid ${DS.border}`,
                    borderRadius: '4px',
                    padding: '1px 5px',
                  }}
                >
                  {tok.text}
                </code>
              );
            }
            if (tok.type === 'bold') return <strong key={tokIdx} style={{ color: DS.textStrong }}>{tok.text}</strong>;
            if (tok.type === 'italic') return <em key={tokIdx}>{tok.text}</em>;
            if (tok.type === 'link') {
              return (
                <a
                  key={tokIdx}
                  href={tok.href}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  style={{ color: DS.accent, textDecoration: 'underline' }}
                >
                  {tok.text}
                </a>
              );
            }
            return <React.Fragment key={tokIdx}>{tok.text}</React.Fragment>;
          })}
        </React.Fragment>
      ))}
    </div>
  );
}

function StarPicker({
  value,
  onChange,
  readOnly = false,
  size = 16,
}: {
  value: number;
  onChange?: (rating: number) => void;
  readOnly?: boolean;
  size?: number;
}) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }} role={readOnly ? 'img' : 'radiogroup'} aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={readOnly}
          onClick={() => onChange?.(n)}
          onMouseEnter={() => !readOnly && setHover(n)}
          onMouseLeave={() => !readOnly && setHover(0)}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
          style={{
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: readOnly ? 'default' : 'pointer',
            color: n <= shown ? DS.warning : DS.textFaint,
            fontSize: `${size}px`,
            lineHeight: 1,
          }}
        >
          {n <= shown ? '★' : '☆'}
        </button>
      ))}
    </div>
  );
}

export const StoreReviewsSection: React.FC<{
  extId: string;
  ownerId?: string | null;
  ratingAvg?: number;
  ratingCount?: number;
  onSummaryChange?: (avg: number, count: number) => void;
}> = ({ extId, ownerId, ratingAvg = 0, ratingCount = 0, onSummaryChange }) => {
  const { user, profile, signInWithGitHub } = useAuth();
  const [reviews, setReviews] = useState<ReviewRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sort, setSort] = useState<SortMode>('newest');

  const [draftRating, setDraftRating] = useState(5);
  const [draftBody, setDraftBody] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState(5);
  const [editBody, setEditBody] = useState('');

  const [replyTarget, setReplyTarget] = useState<{ reviewId: string; parentId: string | null } | null>(null);
  const [replyBody, setReplyBody] = useState('');
  const [editingReplyId, setEditingReplyId] = useState<string | null>(null);
  const [editReplyBody, setEditReplyBody] = useState('');

  const [reportTarget, setReportTarget] = useState<{ type: 'review' | 'reply'; id: string } | null>(null);
  const [reportReason, setReportReason] = useState<ReportReasonValue>('spam');
  const [reportDetails, setReportDetails] = useState('');
  const [reportFeedback, setReportFeedback] = useState<string | null>(null);

  const mountedRef = useRef(true);

  const currentUserName =
    profile?.display_name ||
    user?.user_metadata?.full_name ||
    user?.user_metadata?.user_name ||
    'Mono Studio User';
  const currentAvatarUrl = profile?.avatar_url || user?.user_metadata?.avatar_url || '';

  const fetchReviews = useCallback(async () => {
    if (!isSupabaseConfigured || !extId) {
      setLoading(false);
      return;
    }
    try {
      const { data, error: revErr } = await supabase
        .from('extension_reviews')
        .select(
          'id, ext_id, user_id, user_name, avatar_url, rating, body, version, created_at, updated_at, deleted_at, hidden_at, extension_replies(id, review_id, parent_id, depth, user_id, user_name, avatar_url, body, is_publisher_reply, is_verified_publisher, created_at, updated_at, deleted_at, hidden_at)',
        )
        .eq('ext_id', extId)
        .is('deleted_at', null)
        .is('hidden_at', null)
        .order('created_at', { ascending: false });

      if (revErr) throw revErr;

      const hydrated = ((data || []) as ReviewRow[]).map((rev) => ({
        ...rev,
        extension_replies: (rev.extension_replies || [])
          .filter((r) => !r.deleted_at && !r.hidden_at)
          .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()),
      }));

      if (!mountedRef.current) return;
      setReviews(hydrated);
      setError(null);

      const count = hydrated.length;
      const avg = count > 0 ? hydrated.reduce((s, r) => s + r.rating, 0) / count : 0;
      onSummaryChange?.(avg, count);
    } catch (err: any) {
      if (mountedRef.current) setError(err?.message || 'Unable to load reviews.');
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  }, [extId, onSummaryChange]);

  // Refetch-on-focus + scoped Realtime subscribed ONLY while Reviews tab is mounted
  useEffect(() => {
    mountedRef.current = true;
    fetchReviews();

    const onFocus = () => {
      if (document.visibilityState === 'visible') fetchReviews();
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onFocus);

    let channel: ReturnType<typeof supabase.channel> | null = null;
    if (isSupabaseConfigured && extId) {
      channel = supabase
        .channel(`web-reviews:${extId}`)
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'extension_reviews', filter: `ext_id=eq.${extId}` },
          () => {
            fetchReviews();
          },
        )
        .on('postgres_changes', { event: '*', schema: 'public', table: 'extension_replies' }, () => {
          fetchReviews();
        })
        .subscribe();
    }

    return () => {
      mountedRef.current = false;
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onFocus);
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [extId, fetchReviews]);

  const myExistingReview = useMemo(
    () => (user ? reviews.find((r) => r.user_id === user.id && !r.deleted_at) || null : null),
    [reviews, user],
  );

  const sortedReviews = useMemo(() => {
    return [...reviews].sort((a, b) => {
      if (sort === 'highest') return b.rating - a.rating || new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      if (sort === 'lowest') return a.rating - b.rating || new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }, [reviews, sort]);

  const computedCount = reviews.length || ratingCount;
  const computedAvg =
    reviews.length > 0 ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length : ratingAvg;

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isSupabaseConfigured || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const { error: insErr } = await supabase.from('extension_reviews').insert({
        ext_id: extId,
        user_id: user.id,
        user_name: currentUserName,
        avatar_url: currentAvatarUrl,
        rating: draftRating,
        body: draftBody.trim() || null,
      });
      if (insErr) throw insErr;
      setDraftBody('');
      await fetchReviews();
    } catch (err: any) {
      setError(err?.message || 'Could not submit review.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateReview = async (reviewId: string) => {
    if (!user || submitting) return;
    setSubmitting(true);
    try {
      const { error: err } = await supabase
        .from('extension_reviews')
        .update({ rating: editRating, body: editBody.trim() || null })
        .eq('id', reviewId)
        .eq('user_id', user.id);
      if (err) throw err;
      setEditingReviewId(null);
      await fetchReviews();
    } catch (err: any) {
      setError(err?.message || 'Failed to update review.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!user) return;
    try {
      const { error: err } = await supabase
        .from('extension_reviews')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', reviewId)
        .eq('user_id', user.id);
      if (err) throw err;
      await fetchReviews();
    } catch (err: any) {
      setError(err?.message || 'Failed to delete review.');
    }
  };

  const handlePostReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !replyTarget || !replyBody.trim() || submitting) return;
    setSubmitting(true);
    try {
      const { error: err } = await supabase.from('extension_replies').insert({
        review_id: replyTarget.reviewId,
        parent_id: replyTarget.parentId,
        user_id: user.id,
        user_name: currentUserName,
        avatar_url: currentAvatarUrl,
        body: replyBody.trim(),
      });
      if (err) throw err;
      setReplyBody('');
      setReplyTarget(null);
      await fetchReviews();
    } catch (err: any) {
      setError(err?.message || 'Failed to post reply.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateReply = async (replyId: string) => {
    if (!user || !editReplyBody.trim() || submitting) return;
    setSubmitting(true);
    try {
      const { error: err } = await supabase
        .from('extension_replies')
        .update({ body: editReplyBody.trim() })
        .eq('id', replyId)
        .eq('user_id', user.id);
      if (err) throw err;
      setEditingReplyId(null);
      await fetchReviews();
    } catch (err: any) {
      setError(err?.message || 'Failed to update reply.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReply = async (replyId: string) => {
    if (!user) return;
    try {
      const { error: err } = await supabase
        .from('extension_replies')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', replyId)
        .eq('user_id', user.id);
      if (err) throw err;
      await fetchReviews();
    } catch (err: any) {
      setError(err?.message || 'Failed to delete reply.');
    }
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !reportTarget) return;
    try {
      const { error: err } = await supabase.from('review_reports').insert({
        reporter_id: user.id,
        target_type: reportTarget.type,
        target_id: reportTarget.id,
        reason: reportReason,
        details: reportDetails.trim() || null,
      });
      if (err) throw err;
      setReportFeedback('Report submitted. Thank you for helping keep Mono Studio safe.');
      setTimeout(() => {
        setReportTarget(null);
        setReportDetails('');
        setReportFeedback(null);
      }, 1500);
    } catch (err: any) {
      setReportFeedback(err?.message || 'Could not submit report (you may have already reported this post).');
    }
  };

  const renderReplyTree = (replies: ReplyRow[], reviewId: string, parentId: string | null, depth: number): React.ReactNode => {
    const children = replies.filter((r) => r.parent_id === parentId);
    if (children.length === 0) return null;

    return (
      <div
        style={{
          marginTop: '10px',
          marginLeft: depth > 0 ? '20px' : '14px',
          paddingLeft: '14px',
          borderLeft: `1px solid ${DS.border}`,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {children.map((rep) => {
          const isOwn = user?.id === rep.user_id;
          const isPublisher = rep.is_publisher_reply || (ownerId && rep.user_id === ownerId);
          return (
            <div key={rep.id} style={{ padding: '10px 12px', background: DS.bg, border: `1px solid ${DS.border}`, borderRadius: DS.radius }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
                  <strong style={{ color: DS.textStrong }}>{rep.user_name || 'Mono Studio User'}</strong>
                  {isPublisher && <span style={{ color: DS.accent, fontWeight: 600, fontSize: '11px' }}>Publisher</span>}
                  {rep.is_verified_publisher && <span style={{ color: DS.success, fontWeight: 600, fontSize: '11px' }}>Verified</span>}
                  <span style={{ color: DS.textFaint, fontFamily: DS.fontMono, fontSize: '11px' }}>
                    {new Date(rep.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '10px', fontSize: '11px' }}>
                  {user && rep.depth < 3 && (
                    <button
                      type="button"
                      onClick={() => {
                        setReplyTarget({ reviewId, parentId: rep.id });
                        setReplyBody('');
                      }}
                      style={{ background: 'none', border: 'none', color: DS.textMuted, cursor: 'pointer', padding: 0 }}
                    >
                      Reply
                    </button>
                  )}
                  {isOwn && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingReplyId(rep.id);
                          setEditReplyBody(rep.body);
                        }}
                        style={{ background: 'none', border: 'none', color: DS.textMuted, cursor: 'pointer', padding: 0 }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteReply(rep.id)}
                        style={{ background: 'none', border: 'none', color: DS.danger, cursor: 'pointer', padding: 0 }}
                      >
                        Delete
                      </button>
                    </>
                  )}
                  {user && !isOwn && (
                    <button
                      type="button"
                      onClick={() => setReportTarget({ type: 'reply', id: rep.id })}
                      style={{ background: 'none', border: 'none', color: DS.textFaint, cursor: 'pointer', padding: 0 }}
                    >
                      Report
                    </button>
                  )}
                </div>
              </div>

              {editingReplyId === rep.id ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <textarea
                    className="ds-input"
                    rows={2}
                    maxLength={2000}
                    value={editReplyBody}
                    onChange={(e) => setEditReplyBody(e.target.value)}
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button type="button" onClick={() => handleUpdateReply(rep.id)} className="ds-btn ds-btn-primary" style={{ padding: '5px 12px', fontSize: '12px' }}>
                      Save
                    </button>
                    <button type="button" onClick={() => setEditingReplyId(null)} className="ds-btn ds-btn-ghost" style={{ padding: '5px 12px', fontSize: '12px' }}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <SafeMarkdownBody text={rep.body} />
              )}

              {replyTarget?.reviewId === reviewId && replyTarget.parentId === rep.id && (
                <form onSubmit={handlePostReply} style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <textarea
                    className="ds-input"
                    rows={2}
                    maxLength={2000}
                    placeholder="Write a reply (supports **bold**, *italic*, `code`, https:// links)..."
                    value={replyBody}
                    onChange={(e) => setReplyBody(e.target.value)}
                    required
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button type="submit" disabled={submitting} className="ds-btn ds-btn-primary" style={{ padding: '5px 12px', fontSize: '12px' }}>
                      Post Reply
                    </button>
                    <button type="button" onClick={() => setReplyTarget(null)} className="ds-btn ds-btn-ghost" style={{ padding: '5px 12px', fontSize: '12px' }}>
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {renderReplyTree(replies, reviewId, rep.id, depth + 1)}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '14px',
          paddingBottom: '16px',
          borderBottom: `1px solid ${DS.border}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '28px', fontWeight: 800, color: DS.textStrong, fontVariantNumeric: 'tabular-nums' }}>
            {computedCount > 0 ? computedAvg.toFixed(1) : '—'}
          </span>
          <div>
            <StarPicker value={Math.round(computedAvg)} readOnly size={15} />
            <div style={{ fontSize: '12px', color: DS.textMuted, fontVariantNumeric: 'tabular-nums' }}>
              {computedCount} {computedCount === 1 ? 'review' : 'reviews'}
            </div>
          </div>
        </div>

        <select
          aria-label="Sort reviews"
          className="ds-input"
          style={{ width: '165px', padding: '6px 10px', fontSize: '12px' }}
          value={sort}
          onChange={(e) => setSort(e.target.value as SortMode)}
        >
          <option value="newest">Newest first</option>
          <option value="highest">Highest rated</option>
          <option value="lowest">Lowest rated</option>
        </select>
      </div>

      {error && (
        <div style={{ padding: '10px 14px', background: DS.dangerDim, border: `1px solid ${DS.danger}`, borderRadius: DS.radius, color: DS.danger, fontSize: '13px' }}>
          {error}
        </div>
      )}

      {!user ? (
        <div
          style={{
            padding: '16px 18px',
            background: DS.bg,
            border: `1px solid ${DS.border}`,
            borderRadius: DS.radius2,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: DS.textStrong, marginBottom: '2px' }}>
              Sign in with Mono Studio to write a review or reply
            </div>
            <div style={{ fontSize: '12px', color: DS.textMuted }}>
              Reviews sync automatically between the Mono Studio app and the web store.
            </div>
          </div>
          <button type="button" onClick={signInWithGitHub} className="ds-btn ds-btn-primary">
            Sign in with GitHub
          </button>
        </div>
      ) : !myExistingReview ? (
        <form
          onSubmit={handleSubmitReview}
          style={{
            padding: '16px 18px',
            background: DS.bg,
            border: `1px solid ${DS.border}`,
            borderRadius: DS.radius2,
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: DS.textStrong }}>Rate this extension</span>
            <StarPicker value={draftRating} onChange={setDraftRating} size={20} />
          </div>
          <textarea
            className="ds-input"
            rows={3}
            maxLength={4000}
            placeholder="Share your experience (optional — supports **bold**, *italic*, `code`, and https:// links)..."
            value={draftBody}
            onChange={(e) => setDraftBody(e.target.value)}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" disabled={submitting} className="ds-btn ds-btn-primary">
              {submitting ? 'Posting...' : 'Post Review'}
            </button>
          </div>
        </form>
      ) : null}

      {loading ? (
        <div style={{ padding: '24px 0', color: DS.textMuted, fontSize: '13px' }}>Loading reviews...</div>
      ) : sortedReviews.length === 0 ? (
        <div style={{ padding: '28px 0', textAlign: 'center', color: DS.textMuted, fontSize: '13px' }}>
          No reviews yet. Be the first to rate this extension.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {sortedReviews.map((rev) => {
            const isOwn = user?.id === rev.user_id;
            const isPublisher = ownerId && rev.user_id === ownerId;
            const replies = rev.extension_replies || [];

            return (
              <article
                key={rev.id}
                style={{
                  padding: '16px 18px',
                  background: DS.surface2,
                  border: `1px solid ${DS.border}`,
                  borderRadius: DS.radius2,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '13px', color: DS.textStrong }}>{rev.user_name || 'Mono Studio User'}</strong>
                    {isPublisher && <span style={{ color: DS.accent, fontWeight: 600, fontSize: '11px' }}>Publisher</span>}
                    <StarPicker value={rev.rating} readOnly size={13} />
                    {rev.version && (
                      <span style={{ fontFamily: DS.fontMono, fontSize: '11px', color: DS.textMuted }}>v{rev.version}</span>
                    )}
                    <span style={{ fontFamily: DS.fontMono, fontSize: '11px', color: DS.textFaint }}>
                      {new Date(rev.created_at).toLocaleDateString()}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '12px', fontSize: '12px' }}>
                    {user && (
                      <button
                        type="button"
                        onClick={() => {
                          setReplyTarget({ reviewId: rev.id, parentId: null });
                          setReplyBody('');
                        }}
                        style={{ background: 'none', border: 'none', color: DS.textMuted, cursor: 'pointer', padding: 0 }}
                      >
                        Reply
                      </button>
                    )}
                    {isOwn && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingReviewId(rev.id);
                            setEditRating(rev.rating);
                            setEditBody(rev.body || '');
                          }}
                          style={{ background: 'none', border: 'none', color: DS.textMuted, cursor: 'pointer', padding: 0 }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteReview(rev.id)}
                          style={{ background: 'none', border: 'none', color: DS.danger, cursor: 'pointer', padding: 0 }}
                        >
                          Delete
                        </button>
                      </>
                    )}
                    {user && !isOwn && (
                      <button
                        type="button"
                        onClick={() => setReportTarget({ type: 'review', id: rev.id })}
                        style={{ background: 'none', border: 'none', color: DS.textFaint, cursor: 'pointer', padding: 0 }}
                      >
                        Report
                      </button>
                    )}
                  </div>
                </div>

                {editingReviewId === rev.id ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <StarPicker value={editRating} onChange={setEditRating} size={18} />
                    <textarea
                      className="ds-input"
                      rows={3}
                      maxLength={4000}
                      value={editBody}
                      onChange={(e) => setEditBody(e.target.value)}
                    />
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button type="button" onClick={() => handleUpdateReview(rev.id)} className="ds-btn ds-btn-primary" style={{ padding: '6px 12px', fontSize: '12px' }}>
                        Save Changes
                      </button>
                      <button type="button" onClick={() => setEditingReviewId(null)} className="ds-btn ds-btn-ghost" style={{ padding: '6px 12px', fontSize: '12px' }}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : rev.body ? (
                  <SafeMarkdownBody text={rev.body} />
                ) : null}

                {replyTarget?.reviewId === rev.id && replyTarget.parentId === null && (
                  <form onSubmit={handlePostReply} style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <textarea
                      className="ds-input"
                      rows={2}
                      maxLength={2000}
                      placeholder="Write a reply..."
                      value={replyBody}
                      onChange={(e) => setReplyBody(e.target.value)}
                      required
                    />
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button type="submit" disabled={submitting} className="ds-btn ds-btn-primary" style={{ padding: '5px 12px', fontSize: '12px' }}>
                        Post Reply
                      </button>
                      <button type="button" onClick={() => setReplyTarget(null)} className="ds-btn ds-btn-ghost" style={{ padding: '5px 12px', fontSize: '12px' }}>
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {renderReplyTree(replies, rev.id, null, 0)}
              </article>
            );
          })}
        </div>
      )}

      {reportTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Report post"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            zIndex: 999,
          }}
        >
          <form
            onSubmit={handleSubmitReport}
            style={{
              width: '100%',
              maxWidth: '420px',
              background: DS.surface,
              border: `1px solid ${DS.borderBright}`,
              borderRadius: DS.radius3,
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: DS.textStrong }}>
              Report {reportTarget.type === 'review' ? 'Review' : 'Reply'}
            </h3>
            <div>
              <label className="ds-label" htmlFor="web-report-reason">Reason</label>
              <select
                id="web-report-reason"
                className="ds-input"
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value as ReportReasonValue)}
              >
                {REPORT_REASONS.map((r) => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="ds-label" htmlFor="web-report-details">Additional context (optional)</label>
              <textarea
                id="web-report-details"
                className="ds-input"
                rows={2}
                maxLength={1000}
                value={reportDetails}
                onChange={(e) => setReportDetails(e.target.value)}
              />
            </div>
            {reportFeedback && <div style={{ fontSize: '12px', color: DS.accent }}>{reportFeedback}</div>}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button
                type="button"
                onClick={() => {
                  setReportTarget(null);
                  setReportFeedback(null);
                }}
                className="ds-btn ds-btn-ghost"
              >
                Cancel
              </button>
              <button type="submit" className="ds-btn ds-btn-danger">
                Submit Report
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
