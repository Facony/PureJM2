/*!
 * module 2177
 * deps: [2,650,648,825]
 */
export default function __module_2177__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const endpoints = r(d[1]);
  const apiUtils = r(d[2]).default;
  const navigation = r(d[3]);

  // 搜索页数据与输入交互：初始化、刷新、分页、提交及搜索历史。
  const initData = (ctx, showLoading = false) => {
    const { search, randomRecommend, route } = ctx.props;
    randomRecommend(endpoints.API_COMBIC_RANDOM_RECOMMEND, {}, true);
    const searchText = route.params && route.params.searchText;
    if (ctx.pagination) ctx.pagination.page = 1;
    ctx.setState({
      text: searchText != null ? searchText : "",
      sort: "",
      isAllLoaded: false,
    });
    search(
      endpoints.API_COMBIC_SEARCH,
      {
        search_query: searchText != null ? searchText : "",
        page: 1,
      },
      true,
      false,
      showLoading
    );
    ReactNative.AsyncStorage.getItem("searchHistory").then((raw) => {
      let searchHistory = [];
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) searchHistory = parsed;
        } catch (e) {
          // 忽略损坏的搜索历史缓存。
        }
      }
      ctx.setState(
        {
          searchHistory,
        },
        () => {
          if (searchText) {
            ctx.setHistory(searchText);
          }
        }
      );
    });
    apiUtils.fetchSkipEc(
      endpoints.API_COMBIC_HOT_TAGS,
      {},
      (response) => {
        if (response.data && response.data.length > 0) {
          ctx.setState({
            hotTags: response.data,
          });
        }
      },
      () => {}
    );
  };

  const onRefresh = (ctx, pagination) => {
    const { search, route } = ctx.props;
    const searchText = route.params && route.params.searchText;
    ctx.setState({
      text: searchText != null ? searchText : "",
      sort: "",
      isAllLoaded: false,
    });
    pagination.page = 1;
    search(
      endpoints.API_COMBIC_SEARCH,
      {
        search_query: searchText != null ? searchText : "",
        page: 1,
      },
      true,
      false,
      true
    );
  };

  const onClear = (ctx) => {
    ctx.setState({
      text: "",
    });
    navigation.setParams({
      searchText: "",
    });
  };

  const searchSubmit = (ctx) => {
    navigation.setParams({
      searchText: ctx.state.text,
    });
  };

  const onPressTag = (ctx, tag) => {
    ctx.setState(
      {
        text: tag,
      },
      () => {
        ctx.searchSubmit();
      }
    );
  };

  const onChangeText = (ctx, text) => {
    ctx.setState({
      text,
    });
  };

  const setHistory = (ctx, keyword) => {
    if (keyword !== "") {
      const history = Array.isArray(ctx.state.searchHistory)
        ? ctx.state.searchHistory.slice()
        : [];
      if (history.filter((item) => item.title === keyword).length === 0) {
        if (history.length >= 5) {
          history.pop();
        }
        history.unshift({
          title: keyword,
        });
        ctx.setState({
          searchHistory: history,
        });
        ReactNative.AsyncStorage.setItem(
          "searchHistory",
          JSON.stringify(history)
        );
      }
    }
  };

  const delHistory = (ctx, keyword) => {
    if (keyword !== "") {
      let history = Array.isArray(ctx.state.searchHistory)
        ? ctx.state.searchHistory
        : [];
      history = history.filter((item) => item.title !== keyword);
      ctx.setState({
        searchHistory: history,
      });
      ReactNative.AsyncStorage.setItem(
        "searchHistory",
        JSON.stringify(history)
      );
    }
  };

  const cleanHistory = (ctx) => {
    ctx.setState({
      searchHistory: [],
    });
    ReactNative.AsyncStorage.setItem("searchHistory", JSON.stringify([]));
  };

  const onEndReach = (ctx, pagination) => {
    const search = ctx.props.search;
    const Search = ctx.props.Search;
    setTimeout(() => {
      ctx.FlatListRef.endLoading();
      if (
        (Search.searchList == null
          ? undefined
          : Search.searchList.content.length) >=
        parseInt(Search.searchList.total)
      ) {
        ctx.setState({
          isAllLoaded: true,
        });
        return false;
      }
      pagination.page += 1;
      search(
        endpoints.API_COMBIC_SEARCH,
        {
          search_query: ctx.state.text,
          page: pagination.page,
          o: ctx.state.sort,
        },
        false,
        true
      );
    }, 1000);
  };

  e.initData = initData;
  e.onRefresh = onRefresh;
  e.onClear = onClear;
  e.searchSubmit = searchSubmit;
  e.onPressTag = onPressTag;
  e.onChangeText = onChangeText;
  e.setHistory = setHistory;
  e.delHistory = delHistory;
  e.cleanHistory = cleanHistory;
  e.onEndReach = onEndReach;
}
