import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import CtaBanner from '../components/CtaBanner';
import NotFoundPage from './NotFoundPage';
import { BLOG_POSTS, getBlogBySlug } from '../data/blog';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);
  if (!post) return <NotFoundPage />;

  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <>
      <Seo
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        image={post.image}
      />
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { label: 'Blog', to: '/blog' },
          { label: post.title },
        ]}
      />

      <article className="bg-[#0E2244] py-11 sm:py-14">
        <div className="gx-container max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 text-xs text-body-muted">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
            <Link to="/blog" className="inline-flex items-center gap-1 font-semibold text-[#C8D4E6] hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All Articles
            </Link>
          </div>

          <img
            src={post.image}
            alt={post.title}
            className="mt-7 aspect-[16/9] w-full rounded-2xl border border-white/15 object-cover"
          />

          <div className="mt-8 space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-xl font-bold text-white sm:text-2xl">{sec.heading}</h2>
                {sec.paragraphs?.map((p) => (
                  <p key={p} className="mt-3 text-[15.5px] leading-relaxed text-body">{p}</p>
                ))}
                {sec.bullets && (
                  <ul className="mt-4 list-disc space-y-2.5 pl-5 marker:text-[#F2C230]">
                    {sec.bullets.map((b) => (
                      <li key={b} className="text-[15px] text-body">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {sec.table && (
                  <div className="mt-5 overflow-x-auto rounded-xl border border-white/15">
                    <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                      <thead className="bg-[#0E2244] text-white">
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-subtle">
                        {sec.table.rows.map((row) => (
                          <tr key={row[0]} className="bg-[#0E2244] even:bg-white/[0.045]">
                            {row.map((cell, i) => (
                              <td key={cell} className={`px-4 py-3 ${i === 0 ? 'font-bold text-white' : 'text-body'}`}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          <div className="mt-14 border-t border-white/15 pt-10">
            <h3 className="text-lg font-bold text-white">More Insights</h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  to={`/blog/${o.slug}`}
                  className="rounded-xl border border-white/15 bg-white/[0.045] p-5 transition-colors hover:border-white/40 hover:bg-white/[0.08]"
                >
                  <p className="text-xs font-semibold text-[#C8D4E6]">{o.category} · {o.date}</p>
                  <p className="mt-1.5 text-base font-bold text-white">{o.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CtaBanner title="Need Help Turning Traffic Into Real Enquiries?" />
    </>
  );
}
