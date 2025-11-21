'use client';

import Link from 'next/link';
import { posts } from '@/lib/posts';
import { getCopy } from '@/lib/i18n';
import { useLanguageStore } from '@/lib/store';
import { formatDate } from '@/lib/date';

export default function HomePage() {
  const { language } = useLanguageStore();
  const copy = getCopy(language);

  return (
    <section className="page-grid">
      <div>
        <div className="pill">Blog</div>
        <h1 className="heading">{copy.blogHero}</h1>
        <p className="muted">{copy.blogSubtitle}</p>
      </div>

      <div className="post-grid">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.id}`}>
            <article className="card post-card">
              <img src={post.image} alt={post.title} />
              <div className="pill">{formatDate(post.date, language, 'short')}</div>
              <h3 style={{ fontSize: 22, margin: '10px 0' }}>{post.title}</h3>
              <p className="muted" style={{ marginBottom: 12 }}>
                {post.excerpt}
              </p>
              <div className="post-meta">
                <img className="avatar" src={post.authorAvatar} alt={post.author} />
                <div>
                  <div>{post.author}</div>
                  <div className="muted">{copy.readMore}</div>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
