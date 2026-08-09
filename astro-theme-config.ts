type NavItem = {
  label: string;
  href: string;
};

/**
 * astro-theme-config.ts
 *
 * Central configuration for the Tone theme.
 * Most site-level customization should happen in this file.
 */

const config = {
  site: {
    /** Production origin, used for canonical links, sitemap, and Open Graph metadata. */
    url: 'https://aikio.blog/',
    /** Subpath such as '/repo-name'. Keep empty when deploying at a domain root. */
    base: '',
    lang: 'zh-CN',
    locale: 'zh_CN',
    dateLocale: 'zh-CN',
    title: '呲嗷大王',
    logoLabel: '呲嗷大王',
    description: '记录想法、经验与值得分享的内容。',
    author: '呲嗷大王',
    /** Optional absolute or root-relative image URL for homepage/search/about social previews. */
    defaultOgImage: '/og.png',
  },

  // The logo already links to `/`. Add items here if you want visible header links.
  // Example: [{ label: 'Posts', href: '/posts' }, { label: 'About', href: '/about' }]
  nav: [] as NavItem[],

  // Footer links stay visible by default so readers have a stable way to move around.
  footerNav: [
    { label: '文章', href: '/posts' },
    { label: '关于', href: '/about' },
    { label: '搜索', href: '/search' },
  ] as NavItem[],

  content: {
    categoryOrder: [
      '前端工程',
      'React',
      'TypeScript',
      'CSS',
      '性能优化',
      '用户体验',
    ],
  },

  behavior: {
    smoothScroll: true,
  },

  comments: {
    // One-line switch after you fill the giscus values:
    // mode: 'off'           -> no comments
    // mode: 'giscus'        -> original giscus theme
    // mode: 'giscus-custom' -> Tone custom giscus theme
    // Local preview can also use PUBLIC_GISCUS_MODE and PUBLIC_GISCUS_* in .env.local.
    mode: 'off',
    provider: 'giscus',
    giscus: {
      repo: '',
      repoId: '',
      category: '',
      categoryId: '',
      mapping: 'pathname',
      strict: '0',
      reactionsEnabled: '0',
      emitMetadata: '0',
      inputPosition: 'bottom',
      theme: 'preferred_color_scheme',
      customLightTheme: '/giscus-light.css',
      customDarkTheme: '/giscus-dark.css',
      lang: 'zh-CN',
      loading: 'eager',
    },
  },

  social: {
    website: 'https://hanityx.github.io/astro-tone/', // e.g. 'https://your-site.com'
    email: '', // e.g. 'hello@your-site.com'
    linkedin: '', // e.g. 'https://www.linkedin.com/in/yourhandle'
    github: 'https://github.com/miaoshamm', // e.g. 'https://github.com/yourhandle'
  },

  about: {
    /** Profile image URL. Leave empty to use the text-only About layout. */
    profileImage: '',
    name: '呲嗷大王',
    role: '分享技术、工具与生活中的思考。',
    location: '中国',
    focus: '写作、技术与实用工具',
    lead: '这里记录我的想法、经验，以及值得反复阅读的内容。',
    headline: ['保持好奇，', '持续记录。'],
    statementLabel: '创作',
    statementTitle: '认真记录有用的内容。',
    statement:
      '这是一个简单的个人空间，用来介绍我是谁、正在关注什么，以及近期的创作方向。',
    careerLabel: '经历',
    career: [
      {
        period: '现在',
        title: '独立探索',
        description:
          '持续学习、写作，并尝试制作真正有用的东西。',
      },
      {
        period: '关注',
        title: '产品与技术',
        description:
          '关注产品设计、开发工具和数字内容创作。',
      },
      {
        period: '日常',
        title: '写作与整理',
        description:
          '整理公开笔记、实践案例和值得再次阅读的资料。',
      },
    ],
    interests: [
      '简洁、易用的数字产品',
      '通过写作整理思路和经验',
      '让长期创作更容易坚持的工具与习惯',
    ],
    interestsLabel: '兴趣',
    interestsHeading: '我持续关注的方向',
  },
};

export default config;
