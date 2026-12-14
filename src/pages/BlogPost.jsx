import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { Crumbs, CtaBand } from '@/components/ui';
import { site } from '@/config/site';
import { postBySlug, posts } from '@/data/posts';
import { postBodies } from '@/data/postBodies';
import { formatDate } from '@/lib/date';
import { absoluteUrl } from '@/lib/paths';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const post = postBySlug(slug);
  const Body = postBodies[slug];
  if (!post || !Body) return <NotFound />;
  const other = posts.find((p) => p.slug !== post.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: `${post.photo.src}?auto=compress&cs=tinysrgb&w=1200`,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name },
  };

  return (
    <>
      <Seo title={post.title} description={post.excerpt} type="article" jsonLd={jsonLd} image={`${post.photo.src}?auto=compress&cs=tinysrgb&w=1200`} />

      <article aria-labelledby="post-title">
        <header className="pb-12 pt-[132px] md:pt-[168px]">
          <div className="frame">
            <Crumbs items={[{ label: 'Home', to: '/' }, { label: 'Journal', to: '/blog' }, { label: post.topic }]} />
            <div className="mx-auto mt-10 max-w-4xl text-center">
              <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[0.95rem] text-muted">
                <span className="eyebrow text-loam">{post.topic}</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" aria-hidden="true" /> {post.readMinutes} min read
                </span>
              </p>
              <h1 id="post-title" className="mt-6 text-headline">
                {post.title}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-[1.18rem] text-muted">{post.excerpt}</p>
            </div>
          </div>
        </header>
        <div className="frame">
          <Img {...post.photo} priority sizes="(min-width:1312px) 1232px, 100vw" className="clip-cut-lg aspect-[21/9] w-full" />
        </div>
        <div className="frame grid gap-12 py-16 md:py-20 lg:grid-cols-[1fr_minmax(0,40rem)_1fr]">
          <aside className="hidden lg:block" aria-label="Article details">
            <div className="sticky top-32 border-t-2 border-loam pt-4 text-[0.92rem] text-muted">
              <p className="font-display font-bold text-loam">{site.shortName} Journal</p>
              <p className="mt-1">Lawn notes for Queens</p>
              <Link to="/blog" className="mt-4 inline-flex items-center gap-1.5 font-semibold text-loam hover:text-fern">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All articles
              </Link>
            </div>
          </aside>
          <div className="prose-tindal min-w-0">
            <Body />
          </div>
        </div>
      </article>

      {other && (
        <nav aria-label="Next article" className="border-t border-rule bg-paper">
          <Link to={`/blog/${other.slug}`} className="frame group flex items-center justify-between gap-6 py-10">
            <span>
              <span className="eyebrow text-muted">Read next</span>
              <span className="mt-2 block font-display text-[1.5rem] font-bold leading-tight group-hover:text-fern sm:text-[2rem]">{other.title}</span>
            </span>
            <span className="btn-primary pointer-events-none !px-4" aria-hidden="true">
              <ArrowRight className="arrow" />
            </span>
          </Link>
        </nav>
      )}
      <CtaBand variant="fern" title="Prefer to leave it to us?" text="Weekly mowing, aeration, overseeding and the rest, across southeast Queens." />
    </>
  );
}
