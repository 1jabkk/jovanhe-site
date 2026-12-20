export interface Friend {
  name: string;
  url: string;
  avatar: string;
  description: string;
}

// 友链列表：在这里往下添加即可。
// avatar 请用能直接外链的图片地址（对方站点头像 / 图床）。
// 示例（去掉下面两行注释即可用）：
// { name: '示例站', url: 'https://example.com', avatar: 'https://example.com/avatar.png', description: '一句话简介' },
export const friends: Friend[] = [];
