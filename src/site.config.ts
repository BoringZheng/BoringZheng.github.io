export interface ProjectItem {
  name: string;
  tagline: string;
  description: string;
  status: 'active' | 'research' | 'archived';
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
  year: string;
}

export const SITE = {
  title: 'Boring Zheng',
  subtitle: '研究记录、工程项目与生活随笔',
  description: 'Boring Zheng 的个人主页与博客——记录网络与系统研究、开源项目和日常思考。',
  url: 'https://boring-zheng17.icu',
  author: 'Boring Zheng',
  locale: 'zh-CN',
  githubUrl: 'https://github.com/BoringZheng',
  email: '',
  hero: {
    eyebrow: 'Boring Zheng',
    headline: '你好，我是 Boring Zheng。',
    bio: '这里记录我的研究实验、工程折腾和生活日志。正在把过去的笔记、组会总结与新做的项目重新整理到一个更干净的空间里。',
    focus: ['网络与系统研究', '隐私通信与流量分析', '开发工具与 Agent 系统'],
  },
  nav: [
    { label: '首页', href: '/' },
    { label: '研究', href: '/research/' },
    { label: '生活', href: '/life/' },
    { label: '项目', href: '/projects/' },
    { label: '归档', href: '/archive/' },
  ],
  giscus: {
    enabled: true,
    repo: 'BoringZheng/BoringZheng.github.io',
    repoId: '',
    category: 'Announcements',
    categoryId: '',
    mapping: 'pathname',
    lang: 'zh-CN',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    name: 'Project Placeholder 01',
    tagline: '研究原型 / 系统实验项目占位卡片',
    description: '在这里填写你的第一个代表项目，例如研究相关的实验平台、协议原型或工具链，以及核心设计与结果亮点。',
    status: 'research',
    tags: ['Research', 'Systems'],
    repoUrl: 'https://github.com/BoringZheng',
    year: '2026',
  },
  {
    name: 'Project Placeholder 02',
    tagline: '开源工具 / 工程项目占位卡片',
    description: '在这里填写你日常维护的开源工具或效率项目，支持附上 GitHub 仓库链接与在线演示地址。',
    status: 'active',
    tags: ['Tooling', 'Open Source'],
    repoUrl: 'https://github.com/BoringZheng',
    year: '2026',
  },
  {
    name: 'Project Placeholder 03',
    tagline: '课程与早期作品占位卡片',
    description: '后续可以直接编辑 src/site.config.ts 中的 PROJECTS 数组，自由增删卡片或补充截图与详细说明。',
    status: 'archived',
    tags: ['Template'],
    year: '2025',
  },
];

export const SECTION_META = {
  research: {
    label: '研究',
    en: 'Research',
    description: '组会汇报、论文精读、源码剖析与实验推导记录。',
  },
  life: {
    label: '生活',
    en: 'Life',
    description: '日常日志、旅行游记、年度总结与私人回忆。',
  },
  archive: {
    label: '归档',
    en: 'Archive',
    description: '按年份浏览全部文章，包含早期课程笔记与历史归档。',
  },
} as const;
