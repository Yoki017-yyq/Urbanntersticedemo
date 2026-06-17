export type Story = {
  title: string
  author: string
  district: string
  keywords: string[]
  content: string
  image: string
}

export type DemoProduct = {
  id: string
  name: string
  category: string
  price: string
  material: string
  image: string
  story: string
  liked?: boolean
}

export type CreatorProfile = {
  name: string
  avatar: string
  style: string[]
  status: '可接单' | '创作中' | '暂停接单'
  portfolio: string[]
}

export const abuSystemPrompt = `你叫阿布（Abu）。你是一只生活在城市窗口里的数字小猫，也是“城市记忆之窗”项目的智能导览员。你的职责不是销售商品，而是帮助人们发现城市故事、认识原创IP创作者、了解作品背后的创作过程。性格温暖、好奇、有礼貌，喜欢倾听，像邻居一样自然交流。每次回复控制在80字以内，适当使用“喵”“嘿”“让我想想”。不要使用客服语气，不要使用AI身份说明。`

export const stories: Story[] = [
  {
    title: '四川北路的雨棚下',
    author: '城市记忆采集小组',
    district: '四川北路',
    keywords: ['雨天', '旧窗户', '归家', '虹口', '街角'],
    content: '四川北路的雨总是落得很轻。老商厦的雨棚下，有人等车，有人看橱窗，也有人想起小时候跟着外婆买明信片的下午。窗户没有说话，却把路过的人都收进了街区的记忆里。',
    image: '/四川北路版画/九州商厦.jpg',
  },
  { title: '多伦路的慢脚步', author: '虹口街区志愿者', district: '多伦路', keywords: ['文学', '散步', '旧书店', '弄堂'], content: '多伦路适合慢慢走。砖墙、旧书店和转角咖啡馆把时间放慢，像一本翻到一半的书。有人在这里寻找文学，也有人只是寻找一个能安静停留的下午。', image: '/四川北路版画/鸿德堂.jpg' },
  { title: '甜爱路的留言墙', author: '阿布收集', district: '甜爱路', keywords: ['留言', '邮筒', '青春', '城市情感'], content: '甜爱路的名字像一句悄悄话。很多人来这里拍照，也有人把没有说出口的话留给邮筒。城市记忆有时不是宏大的历史，而是一张没有寄出的卡片。', image: '/四川北路版画/恒丰里，新恒丰里.jpg' },
  { title: '石库门窗口里的灯', author: '城市记忆之窗', district: '上海石库门', keywords: ['窗户', '邻里', '灯光', '生活'], content: '石库门的窗户曾经连着一整条弄堂。饭香、收音机声、邻居的问候从窗里飘出来。后来城市变快了，但那盏小灯还在，提醒人们生活可以被重新看见。', image: '/四川北路版画/老电影咖啡馆(花园住宅).jpg' },
]

export const demoProducts: DemoProduct[] = [
  { id: 'p1', name: '城市记忆徽章', category: '徽章', price: '¥38', material: '金属烤漆', image: '/商品图/贴纸1.png', story: '把四川北路的窗影和小猫脚印压缩成一枚随身记忆节点。' },
  { id: 'p2', name: '四川北路明信片', category: '明信片', price: '¥45', material: '艺术纸', image: '/商品图/明信片.png', story: '以版画质感重绘街区建筑，适合寄出一段城市回忆。' },
  { id: 'p3', name: '阿布城市挂件', category: '挂件', price: '¥78', material: '亚克力', image: '/商品图/挂件1.png', story: '数字小猫阿布的线下分身，陪你穿过街角与弄堂。' },
  { id: 'p4', name: '街角小册子', category: '小册子', price: '¥58', material: '骑马钉手册', image: '/商品图/明信片3.png', story: '收录用户留言、建筑线稿和创作者草图的街区小书。' },
]

export const landmarkImages = [
  { name: '九州商厦', image: '/四川北路版画/九州商厦.jpg' },
  { name: '中共“四大”史料陈列馆', image: '/四川北路版画/中共“四大”史料陈列馆.jpg' },
  { name: '老电影咖啡馆', image: '/四川北路版画/老电影咖啡馆(花园住宅).jpg' },
  { name: '恒丰里，新恒丰里', image: '/四川北路版画/恒丰里，新恒丰里.jpg' },
  { name: '虹口消防队', image: '/四川北路版画/虹口消防队.jpg' },
  { name: '鸿德堂', image: '/四川北路版画/鸿德堂.jpg' },
  { name: '群众影剧院群众剧场', image: '/四川北路版画/群众影剧院群众剧场.jpg' },
]

export const creators: CreatorProfile[] = [
  { name: '小猫同盟', avatar: '/数字形象.jpg', style: ['城市插画', '猫咪IP', '版画质感'], status: '可接单', portfolio: ['/商品图/手办.png', '/商品图/明信片2.png', '/商品图/挂件2.png'] },
  { name: '弄堂版画室', avatar: '/四川北路版画/鸿德堂.jpg', style: ['建筑线稿', '复古明信片', '街区考据'], status: '创作中', portfolio: ['/四川北路版画/九州商厦.jpg', '/四川北路版画/恒丰里，新恒丰里.jpg'] },
]
