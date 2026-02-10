export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  uploadTime: string;
  author: {
    name: string;
    avatar: string;
  };
  category: string;
}

export const videos: Video[] = [
  {
    id: '1',
    title: '赛博朋克 2077：夜之城探秘 - 完整版',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=640&h=360&fit=crop',
    duration: '45:32',
    views: '125.8万',
    uploadTime: '2天前',
    author: {
      name: '虚空游戏',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
    },
    category: '游戏',
  },
  {
    id: '2',
    title: '未来科技：AI如何改变我们的生活',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=640&h=360&fit=crop',
    duration: '18:45',
    views: '89.2万',
    uploadTime: '5小时前',
    author: {
      name: '科技前沿',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
    category: '科技',
  },
  {
    id: '3',
    title: '深海探索：未知生物的神秘世界',
    thumbnail: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?w=640&h=360&fit=crop',
    duration: '32:18',
    views: '256.3万',
    uploadTime: '1周前',
    author: {
      name: '自然纪录片',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    category: '纪录片',
  },
  {
    id: '4',
    title: '宇宙边缘：哈勃望远镜最新发现',
    thumbnail: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=640&h=360&fit=crop',
    duration: '28:50',
    views: '178.5万',
    uploadTime: '3天前',
    author: {
      name: '宇宙探索',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    },
    category: '科学',
  },
  {
    id: '5',
    title: '极简主义生活：断舍离的艺术',
    thumbnail: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=640&h=360&fit=crop',
    duration: '15:22',
    views: '67.4万',
    uploadTime: '1天前',
    author: {
      name: '生活方式',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
    category: '生活',
  },
  {
    id: '6',
    title: '量子计算：改变未来的计算革命',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=640&h=360&fit=crop',
    duration: '41:08',
    views: '94.7万',
    uploadTime: '4天前',
    author: {
      name: '科普频道',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    },
    category: '科技',
  },
  {
    id: '7',
    title: '东京夜景：霓虹灯下的都市漫步',
    thumbnail: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=640&h=360&fit=crop',
    duration: '22:35',
    views: '312.6万',
    uploadTime: '2周前',
    author: {
      name: '旅行日记',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    },
    category: '旅行',
  },
  {
    id: '8',
    title: '冥想指南：寻找内心的平静',
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=640&h=360&fit=crop',
    duration: '30:00',
    views: '45.2万',
    uploadTime: '6天前',
    author: {
      name: '心灵疗愈',
      avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop',
    },
    category: '健康',
  },
  {
    id: '9',
    title: '超跑评测：兰博基尼最新款试驾',
    thumbnail: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=640&h=360&fit=crop',
    duration: '19:47',
    views: '198.3万',
    uploadTime: '1天前',
    author: {
      name: '汽车世界',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    },
    category: '汽车',
  },
  {
    id: '10',
    title: '美食探店：隐藏在城市角落的美味',
    thumbnail: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=640&h=360&fit=crop',
    duration: '25:12',
    views: '78.9万',
    uploadTime: '3天前',
    author: {
      name: '美食猎人',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop',
    },
    category: '美食',
  },
  {
    id: '11',
    title: '建筑设计：未来城市的构想',
    thumbnail: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=640&h=360&fit=crop',
    duration: '36:55',
    views: '56.1万',
    uploadTime: '5天前',
    author: {
      name: '设计视野',
      avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
    },
    category: '设计',
  },
  {
    id: '12',
    title: '音乐制作：从零开始创作电子音乐',
    thumbnail: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=640&h=360&fit=crop',
    duration: '52:30',
    views: '34.8万',
    uploadTime: '1周前',
    author: {
      name: '音乐工坊',
      avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop',
    },
    category: '音乐',
  },
];

export const categories = [
  '全部',
  '游戏',
  '科技',
  '纪录片',
  '科学',
  '生活',
  '旅行',
  '健康',
  '汽车',
  '美食',
  '设计',
  '音乐',
];

export const comments = [
  {
    id: '1',
    user: {
      name: '科技爱好者',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    content: '这个视频质量真的太高了！画面和音效都超级棒，期待更多这样的内容。',
    time: '2小时前',
    likes: 1256,
    replies: 23,
  },
  {
    id: '2',
    user: {
      name: '夜之城居民',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
    content: '赛博朋克的氛围营造得太好了，仿佛真的置身于夜之城。',
    time: '5小时前',
    likes: 892,
    replies: 15,
  },
  {
    id: '3',
    user: {
      name: '未来探索者',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    },
    content: 'AI那段讲解得非常清晰，终于理解了神经网络的基本原理。',
    time: '1天前',
    likes: 2341,
    replies: 45,
  },
  {
    id: '4',
    user: {
      name: '星空观测者',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
    content: '宇宙相关的视频总是让我感叹人类的渺小，感谢UP主的精彩制作！',
    time: '2天前',
    likes: 1567,
    replies: 32,
  },
];
