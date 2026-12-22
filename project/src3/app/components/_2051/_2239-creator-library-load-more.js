/*!
 * module 2239
 * deps: []
 */
export default function __module_2239__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });

  // 禁漫书库页分页加载：按当前 Tab 请求下一页并合并创作者/作品列表。
  const loadMore = async (params) => {
    params.setIsLoadingMore(true);
    try {
      const nextPage =
        params.tab === 0 ? params.authorPage + 1 : params.workPage + 1;
      const data =
        params.tab === 0
          ? await params.fetchAuthors(nextPage, params.authorSearchText)
          : await params.fetchWorks(nextPage, params.workSearchValue);
      if (data) {
        if (params.tab === 0) {
          params.setAuthorData((previous) =>
            Object.assign({}, previous, {
              content: [].concat(previous.content, data.content),
            })
          );
          params.setAuthorPage(nextPage);
        } else {
          params.setWorkData((previous) =>
            Object.assign({}, previous, {
              content: [].concat(previous.content, data.content),
            })
          );
          params.setWorkPage(nextPage);
        }
      }
    } catch (error) {
      console.error("Failed to load more data:", error);
    } finally {
      params.setIsLoadingMore(false);
    }
  };

  e.loadMore = loadMore;
}
