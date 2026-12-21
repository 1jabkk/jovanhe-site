// 数据模型定义

export interface Post {
  id: string;
  title: string;
  tags: string[];
  summary: string;
  cover: string | null;
  date: string | null;
  contentHtml: string;
}

export interface Moment {
  id: string;
  content: string;
  date: string | null;
}
