'use client';

import { useEffect, useState } from 'react';
import { useLocale } from '../locale-provider';

type Sector = 'MARKETING' | 'IT' | 'FULLSTACK';
type FeedItem = {
  id: string;
  title: string;
  summary: string;
  destinationUrl: string;
  source: string;
  publishedAt: string;
  sector: Sector;
  isDemo: boolean;
};
type FeedResponse = { items: FeedItem[]; onlineAvailable: boolean; mode: string };

const filters: Array<{ value: Sector | 'ALL'; key: 'feedAll' | 'feedMarketing' | 'feedIT' | 'feedFullstack' }> = [
  { value: 'ALL', key: 'feedAll' },
  { value: 'MARKETING', key: 'feedMarketing' },
  { value: 'IT', key: 'feedIT' },
  { value: 'FULLSTACK', key: 'feedFullstack' },
];

export function PreviewFeed() {
  const { locale, t } = useLocale();
  const [sector, setSector] = useState<Sector | 'ALL'>('ALL');
  const [retry, setRetry] = useState(0);
  const [items, setItems] = useState<FeedItem[]>([]);
  const [onlineAvailable, setOnlineAvailable] = useState(false);
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);
    setUnavailable(false);
    const query = sector === 'ALL' ? '' : `?sector=${sector}`;
    fetch(`/api/preview-content${query}`, { signal: controller.signal, cache: 'no-store' })
      .then(async (response) => {
        if (response.status === 404) {
          setUnavailable(true);
          return null;
        }
        if (!response.ok) throw new Error('feed-request-failed');
        return response.json() as Promise<FeedResponse>;
      })
      .then((data) => {
        if (!data) return;
        setItems(Array.isArray(data.items) ? data.items : []);
        setOnlineAvailable(Boolean(data.onlineAvailable));
      })
      .catch((cause: unknown) => {
        if (cause instanceof Error && cause.name === 'AbortError') return;
        setError(true);
        setItems([]);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [sector, retry]);

  return (
    <section className="section-block feed-section" aria-labelledby="preview-feed-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{t('feedEyebrow')}</p>
          <h2 id="preview-feed-title">{t('feedTitle')}</h2>
          <p className="hero-copy">{t('feedLead')}</p>
        </div>
        <span className="section-note">{onlineAvailable ? t('feedOnline') : t('feedSample')}</span>
      </div>
      <div className="feed-filter-list" role="group" aria-label={t('feedTitle')}>
        {filters.map((filter) => (
          <button key={filter.value} type="button" className={sector === filter.value ? 'button button-primary' : 'button button-secondary'} aria-pressed={sector === filter.value} onClick={() => setSector(filter.value)}>
            {t(filter.key)}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-busy={loading}>
        {loading && <div className="feed-status-panel" role="status">{t('feedLoading')}</div>}
        {!loading && unavailable && <div className="feed-status-panel" role="status"><strong>{t('feedUnavailableTitle')}</strong><p>{t('feedUnavailableBody')}</p></div>}
        {!loading && error && <div className="feed-status-panel" role="alert"><strong>{t('feedErrorTitle')}</strong><p>{t('feedErrorBody')}</p><button className="button button-secondary" type="button" onClick={() => setRetry((value) => value + 1)}>{t('feedRetry')}</button></div>}
        {!loading && !error && !unavailable && items.length === 0 && <div className="feed-status-panel" role="status">{t('feedNoItems')}</div>}
        {!loading && !error && !unavailable && items.length > 0 && (
          <div className="module-grid">
            {items.map((item) => (
              <article className="module-card feed-category-card" key={item.id}>
                <div className="module-card-top"><span className="module-status">{item.sector}</span><span className="section-note">{item.isDemo ? t('feedSample') : t('feedOnline')}</span></div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <p><small>{t('feedSource')}: {item.source} · {new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(item.publishedAt))}</small></p>
                <a className="text-link" href={item.destinationUrl} target="_blank" rel="noopener noreferrer">{t('feedOpenArticle')} <span aria-hidden="true">↗</span></a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
