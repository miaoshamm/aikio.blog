const ui = {
  backLink: '← 所有文章',
  readingTime: (n: number) => `阅读约 ${n} 分钟`,
  updated: '更新于',
  relatedPosts: '相关文章',
  allPosts: '所有文章 →',
  postsEyebrow: '归档',
  postsTitle: '所有文章',
  heroTitle: '记录所思。',
  heroTitleLine2: '',
  viewAll: '所有文章 →',
  readLink: '阅读 →',
  postFeed: {
    all: '全部',
    filterLabel: '按分类筛选文章',
    previousCategories: '向左滚动分类',
    nextCategories: '向右滚动分类',
    searchLabel: '搜索文章',
    empty: '没有符合当前筛选条件的文章。',
    more: '加载更多',
    read: '阅读',
  },
};

export function getUiText() {
  return ui;
}
