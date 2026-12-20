export interface Friend {
  name: string;
  url: string;
  avatar: string;
  description: string;
}

// 本站信息：显示在友链页顶部，方便别人来交换时复制。
// 想改站名/网址/头像/简介，直接改这里即可。
export const siteInfo = {
  name: 'Jovan He',
  url: 'https://jovanhe.com',
  avatar: '/images/avatar.jpg',
  description: '我总向往远方，想亲眼见见书本里的世界。',
};

// 友链列表：在这里往下添加即可。
// avatar 请用能直接外链的图片地址（对方站点头像 / 图床）。
// 示例（去掉下面两行注释即可用）：
// { name: '示例站', url: 'https://example.com', avatar: 'https://example.com/avatar.png', description: '一句话简介' },
export const friends: Friend[] = [];
