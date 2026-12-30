import { getPost, getPosts } from '@/lib/notion';
import PostComments from '@/components/PostComments';
import I18n from '@/components/I18n';
import CopyArticleLink from '@/components/CopyArticleLink';

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ id: p.id }));
}

// 按非空白字符数估算阅读时长（中文 ~400 字/分钟）
function readingMinutes(html: string): number {
  const text = html.replace(/<[^>]*>/g, '').replace(/\s/g, '');
  return Math.max(1, Math.ceil(text.length / 400));
}

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [post, posts] = await Promise.all([getPost(id), getPosts()]);

  if (!post) {
    return (
      <div className="article-page">
        <a className="back-link" href="/posts">
          <I18n zh="← 返回随笔列表" en="← Back to posts" />
        </a>
        <article className="article-content panel">
          <div className="prose">
            <h1>
              <I18n zh="文章不存在" en="Post not found" />
            </h1>
            <p>
              <I18n zh="可能已被删除，或链接有误。" en="It may have been removed, or the link is wrong." />
            </p>
          </div>
        </article>
      </div>
    );
  }

  const index = posts.findIndex((p) => p.id === post.id);
  const newer = index > 0 ? posts[index - 1] : null;
  const older = index >= 0 && index < posts.length - 1 ? posts[index + 1] : null;

  return (
    <div className="article-page">
      <a className="back-link" href="/posts">
        <I18n zh="← 返回随笔列表" en="← Back to posts" />
      </a>

      <header className="article-header">
        {post.tags.length > 0 && (
          <div className="article-tags">
            {post.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        )}
        <h1 className="article-title">{post.title}</h1>
        <div className="article-info">
          {post.date && (
            <span>
              <I18n zh="发布于" en="Posted" /> <time>{post.date.slice(0, 10)}</time>
            </span>
          )}
          <span className="dot" aria-hidden="true" />
          <span>
            {readingMinutes(post.contentHtml)} <I18n zh="分钟阅读" en="min read" />
          </span>
        </div>
      </header>

      {post.cover && (
        <div className="article-cover">
          <img src={post.cover} alt={post.title} />
        </div>
      )}

      <article className="article-content panel">
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
      </article>

      <CopyArticleLink />

      <PostComments postId={post.id} />

      {(newer || older) && (
        <nav className="post-nav" aria-label="上一篇与下一篇">
          {newer && (
            <a href={`/posts/${newer.id}`}>
              <small>
                <I18n zh="← 上一篇" en="← Newer" />
              </small>
              <strong>{newer.title}</strong>
            </a>
          )}
          {older && (
            <a href={`/posts/${older.id}`} className="next">
              <small>
                <I18n zh="下一篇 →" en="Older →" />
              </small>
              <strong>{older.title}</strong>
            </a>
          )}
        </nav>
      )}
    </div>
  );
}
