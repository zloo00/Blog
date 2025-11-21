'use client';

import Link from 'next/link';
import { getCopy } from '@/lib/i18n';
import { posts } from '@/lib/posts';
import { useLanguageStore } from '@/lib/store';
import { formatDate } from '@/lib/date';

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const { language } = useLanguageStore();
  const copy = getCopy(language);

  const post = posts.find((p) => p.id === params.id);

  if (!post) {
    return (
      <section className="page-grid">
        <div className="card">
          <p className="muted">Post not found.</p>
          <Link href="/" className="control-btn" style={{ marginTop: 12, display: 'inline-flex' }}>
            {copy.back}
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-grid">
      <Link href="/" className="muted">
        {'<-'} {copy.back}
      </Link>
      <article className="card">
        <img
          src={post.image}
          alt={post.title}
          style={{ width: '100%', maxHeight: 360, objectFit: 'cover', borderRadius: 16, marginBottom: 14 }}
        />
        <div className="pill">{formatDate(post.date, language, 'long')}</div>
        <h1 className="heading" style={{ marginTop: 10 }}>
          {post.title}
        </h1>
        <div className="post-meta" style={{ margin: '14px 0' }}>
          <img className="avatar" src={post.authorAvatar} alt={post.author} />
          <div>
            <div>{post.author}</div>
            <div className="muted">{formatDate(post.date, language, 'long')}</div>
          </div>
        </div>
        <div className="stack">
          {post.content.split('\n\n').map((paragraph, idx) => (
            <p key={idx} className="muted" style={{ fontSize: 17 }}>
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </section>
  );
}
