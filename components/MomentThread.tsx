'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import type { Moment } from '@/lib/types';
import RelativeTime from './RelativeTime';
import { useLang } from '@/components/LanguageProvider';
import { useHoneypot } from '@/lib/useHoneypot';

interface CommentRow {
  id: number;
  moment_id: string;
  parent_id: number | null;
  reply_to: string | null;
  name: string;
  content: string;
  created_at: string;
}

interface CommentNode extends CommentRow {
  children: CommentNode[];
}

type ReplyTarget = { kind: 'post' } | { kind: 'comment'; id: number; name: string };

function buildTree(rows: CommentRow[]): CommentNode[] {
  const map = new Map<number, CommentNode>();
  for (const r of rows) map.set(r.id, { ...r, children: [] });
  const roots: CommentNode[] = [];
  for (const node of map.values()) {
    if (node.parent_id != null && map.has(node.parent_id)) {
      map.get(node.parent_id)!.children.push(node);
    } else {
      roots.push(node);
    }
  }
  return roots;
}

function formatMomentDate(iso: string | null | undefined): string {
  if (!iso) return '';
  if (iso.includes('T')) return iso.slice(0, 16).replace('T', ' ');
  return iso.slice(0, 10);
}

export default function MomentThread({ moment }: { moment: Moment }) {
  const { lang } = useLang();
  const [rows, setRows] = useState<CommentRow[]>([]);
  const [target, setTarget] = useState<ReplyTarget | null>(null);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const { website, setWebsite, hit } = useHoneypot();
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from('moment_comments')
      .select('id, moment_id, parent_id, reply_to, name, content, created_at')
      .eq('moment_id', moment.id)
      .order('created_at', { ascending: true });
    if (error) {
      console.warn('[moments] 评论加载失败', error.message);
      setRows([]);
      return;
    }
    setRows((data ?? []) as CommentRow[]);
  }, [moment.id]);

  useEffect(() => {
    load();
  }, [load]);

  const submit = async () => {
    const text = content.trim();
    if (!text || hit) return;
    setSubmitting(true);
    setMsg('');
    const parentId = target && target.kind === 'comment' ? target.id : null;
    const replyTo = target && target.kind === 'comment' ? target.name : null;
    const { error } = await supabase.from('moment_comments').insert({
      moment_id: moment.id,
      parent_id: parentId,
      reply_to: replyTo,
      name: name.trim() || (lang === 'zh' ? '匿名' : 'Anonymous'),
      content: text,
    });
    if (error) {
      console.warn('[moments] 评论发布失败', error.message);
      setMsg(lang === 'zh' ? '发布失败，请稍后再试' : 'Failed to publish, try again later');
      setSubmitting(false);
      return;
    }
    setContent('');
    setName('');
    setWebsite('');
    setTarget(null);
    setSubmitting(false);
    setMsg(lang === 'zh' ? '已发布' : 'Published');
    await load();
  };

  const replyForm = (placeholder: string) => (
    <div className="reply-form">
      <input
        className="reply-name-input"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={24}
        placeholder={lang === 'zh' ? '昵称（可选）' : 'Name (optional)'}
      />
      <textarea
        className="reply-textarea"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        maxLength={500}
        placeholder={placeholder}
      />
      <input
        className="honeypot"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        placeholder="网址（请勿填写）"
      />
      <div className="reply-form-actions">
        <button className="reply-cancel" onClick={() => setTarget(null)} disabled={submitting}>
          {lang === 'zh' ? '取消' : 'Cancel'}
        </button>
        <button className="btn" onClick={submit} disabled={submitting || !content.trim()}>
          {submitting ? (lang === 'zh' ? '发布中…' : 'Publishing…') : lang === 'zh' ? '发布' : 'Publish'}
        </button>
      </div>
    </div>
  );

  const renderReplies = (nodes: CommentNode[], depth: number): ReactNode =>
    nodes.map((n) => {
      const isActive = target?.kind === 'comment' && target.id === n.id;
      return (
        <div
          key={n.id}
          className="thread-reply"
          style={{ marginLeft: `${Math.min(depth, 3) * 22}px` }}
        >
          <div className="reply-row">
            <span className="reply-avatar">{n.name.slice(0, 1)}</span>
            <span className="reply-name">{n.name}</span>
            <span className="reply-time">
              <RelativeTime iso={n.created_at} />
            </span>
            <button
              className="reply-link"
              onClick={() => setTarget({ kind: 'comment', id: n.id, name: n.name })}
            >
              {lang === 'zh' ? '回复' : 'Reply'}
            </button>
          </div>
          <p className="reply-content">
            {n.reply_to ? (
              <span className="reply-to">
                {lang === 'zh' ? '回复' : 'Reply to'} @{n.reply_to}：
              </span>
            ) : null}
            {n.content}
          </p>
          {isActive ? replyForm(`${lang === 'zh' ? '回复' : 'Reply to'} @${n.name}`) : null}
          {n.children.length > 0 ? renderReplies(n.children, depth + 1) : null}
        </div>
      );
    });

  const tree = buildTree(rows);

  return (
    <div className="thread">
      <div className="thread-post">
        <div className="thread-head">
          <img className="thread-avatar" src="/images/avatar.jpg" alt="Jovan He" />
          <div className="thread-meta">
            <div className="thread-name">
              Jovan He <span className="thread-badge">{lang === 'zh' ? '作者' : 'Author'}</span>
            </div>
            <div className="thread-time">{formatMomentDate(moment.date)}</div>
          </div>
        </div>

        {moment.content ? <p className="thread-content">{moment.content}</p> : null}

        <button className="reply-link reply-link--post" onClick={() => setTarget({ kind: 'post' })}>
          {lang === 'zh' ? '回复' : 'Reply'}
        </button>

        {target?.kind === 'post' ? replyForm(lang === 'zh' ? '写下你的评论…' : 'Write a comment…') : null}
      </div>

      {tree.length > 0 ? <div className="thread-replies">{renderReplies(tree, 0)}</div> : null}
      {msg ? <p className="comment-msg">{msg}</p> : null}
    </div>
  );
}
