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
  image: string | null;
  date: string | null;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  cover: string | null;
  stack: string[];
  link: string | null;
  repo: string | null;
  date: string | null;
}

export interface Message {
  id: number;
  name: string;
  content: string;
  created_at: string;
}
