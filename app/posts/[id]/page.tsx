import { getPost, getPosts } from '@/lib/notion';
import PostComments from '@/components/PostComments';

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ id: p.id }));
}

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return (
      <div className="page-shell" style={{ maxWidth: '820px' }}>
        <article className="prose" style={{ paddingTop: 0 }}>
          <h1>文章不存在</h1>
          <p>可能已被删除，或链接有误。</p>
        </article>
      </div>
    );
  }

  return (
    <div className="page-shell" style={{ maxWidth: '820px' }}>
      <article className="prose panel post-panel">
        {post.cover && <img src={post.cover} alt={post.title} className="post-cover" />}
        <h1>{post.title}</h1>
        <div className="post-meta">
          {post.date && <span>{post.date.slice(0, 10)}</span>}
          {post.tags.length > 0 && (
            <span className="post-meta-tags">
              {post.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </span>
          )}
        </div>
        <div dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
      </article>
      <PostComments postId={post.id} />
    </div>
  );
}
