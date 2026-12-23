/*!
 * module 2189
 * deps: [650]
 */
export default function __module_2189__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const endpoints = r(d[0]);

  // 搜索页排序：排序弹窗切换与按排序字段重新搜索。
  const toggleSortModal = (ctx) => {
    ctx.setState({
      showSortModal: !ctx.state.showSortModal,
    });
  };

  const confirmSort = (ctx, sortKey) => {
    if (ctx.pagination) ctx.pagination.page = 1;
    ctx.setState({
      sort: sortKey,
      isAllLoaded: false,
    });
    const searchText =
      ctx.props.route.params && ctx.props.route.params.searchText;
    ctx.props.search(
      endpoints.API_COMBIC_SEARCH,
      {
        search_query: searchText,
        page: 1,
        o: sortKey,
      },
      true,
      false,
      true
    );
  };

  e.toggleSortModal = toggleSortModal;
  e.confirmSort = confirmSort;
}
