import { useState } from 'react';
import { Bookmark, Heart, Search, Share2 } from 'lucide-react';
import { blog } from '../../data';
import { Cover, TopBar } from '../../components/ui';

export function BlogScreen({ onBack }: { onBack: () => void }) {
  const [savedIds, setSavedIds] = useState<string[]>(['b1']);
  const [likedIds, setLikedIds] = useState<string[]>(['b2']);
  const [onlySaved, setOnlySaved] = useState(false);
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleSave = (id: string) =>
    setSavedIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const toggleLike = (id: string) =>
    setLikedIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const openPost = blog.find((b) => b.id === openId);

  if (openPost) {
    return (
      <>
        <TopBar title="Article" onBack={() => setOpenId(null)} />
        <div className="screen-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <strong style={{ display: 'block', fontSize: 14 }}>{openPost.author}</strong>
              <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>2 Days Ago · {openPost.read} read</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="icon-btn" onClick={() => toggleSave(openPost.id)} aria-label="Bookmark">
                <Bookmark size={18} fill={savedIds.includes(openPost.id) ? 'var(--primary)' : 'none'} color="var(--primary)" />
              </button>
              <button className="icon-btn" onClick={() => toggleLike(openPost.id)} aria-label="Like">
                <Heart size={18} fill={likedIds.includes(openPost.id) ? '#e8625b' : 'none'} color="#e8625b" />
              </button>
              <button className="icon-btn" aria-label="Share"><Share2 size={18} /></button>
            </div>
          </div>

          <div style={{ borderRadius: 18, overflow: 'hidden', height: 170, marginBottom: 14 }}>
            <Cover kind={openPost.img} />
          </div>
          <h2 style={{ margin: '0 0 10px', fontSize: 20, lineHeight: 1.25 }}>{openPost.title}</h2>
          <p style={{ fontSize: 13.5, lineHeight: 1.65, color: 'var(--ink-2)' }}>
            Consistent home hygiene paired with remote 3D scan check-ins helps patients spot gum inflammation and enamel wear months earlier than annual visits alone.
          </p>
          <h4 style={{ margin: '16px 0 8px', fontSize: 15 }}>Daily checklist</h4>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.7, color: 'var(--ink-2)' }}>
            <li>Brush twice daily for 2 full minutes with a soft-bristled brush.</li>
            <li>Clean interdental spaces before bed using floss or water flosser.</li>
            <li>Upload a 3D home camera scan every two weeks during active aligner care.</li>
          </ul>
        </div>
      </>
    );
  }

  const list = blog.filter((b) => {
    if (onlySaved && !savedIds.includes(b.id)) return false;
    if (query && !b.title.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <>
      <TopBar
        title="Blog"
        onBack={onBack}
        right={
          <button
            onClick={() => setOnlySaved((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '6px 10px',
              borderRadius: 12,
              background: onlySaved ? 'var(--primary)' : '#eef4ff',
              color: onlySaved ? '#fff' : 'var(--primary)',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            <Bookmark size={14} /> {savedIds.length}
          </button>
        }
      />
      <div className="screen-body">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 14, padding: '10px 13px', border: '1px solid var(--line)', marginBottom: 14 }}>
          <Search size={16} color="var(--muted)" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dental articles..."
            style={{ border: 0, outline: 0, width: '100%', fontSize: 13.5 }}
          />
        </div>

        {list.map((b) => (
          <div key={b.id} className="card" style={{ marginBottom: 14, padding: 14 }}>
            <button style={{ width: '100%', textAlign: 'left' }} onClick={() => setOpenId(b.id)}>
              <div style={{ borderRadius: 14, overflow: 'hidden', height: 130, marginBottom: 10 }}>
                <Cover kind={b.img} />
              </div>
              <span className="tag" style={{ padding: '3px 9px', fontSize: 11 }}>{b.tag}</span>
              <h3 style={{ margin: '7px 0 4px', fontSize: 16, lineHeight: 1.3 }}>{b.title}</h3>
            </button>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>{b.author} · {b.read}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button onClick={() => toggleSave(b.id)} aria-label="Bookmark">
                  <Bookmark size={16} fill={savedIds.includes(b.id) ? 'var(--primary)' : 'none'} color="var(--primary)" />
                </button>
                <button
                  onClick={() => toggleLike(b.id)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--ink-2)' }}
                >
                  <Heart size={15} fill={likedIds.includes(b.id) ? '#e8625b' : 'none'} color="#e8625b" />
                  {b.likes + (likedIds.includes(b.id) ? 1 : 0)}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
