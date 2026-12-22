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

  // 搜索页数据与输入交互：初始化、刷新、分页、提交、跳转及搜索历史。
  const initData = (ctx, showLoading = false) => {
    const { search, randomRecommend, route } = ctx.props;
    randomRecommend(endpoints.API_COMBIC_RANDOM_RECOMMEND, {}, true);
    const searchText = route.params && route.params.searchText;
    ctx.setState({
      text: searchText != null ? searchText : "",
      sort: "",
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
      const searchHistory = raw ? JSON.parse(raw) : [];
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
    const state = ctx.state;
    const searchSelection = state.searchSelection;
    const text = state.text;
    if (searchSelection === "comic") {
      navigation.setParams({
        searchText: ctx.state.text,
      });
    }
    if (searchSelection === "video") {
      navigation.navigate("VideoList", {
        search_query: text,
        video_type: "video",
      });
    }
    if (searchSelection === "movie") {
      navigation.navigate("VideoList", {
        search_query: text,
        video_type: "movie",
      });
    }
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
      const history = ctx.state.searchHistory;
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
      let history = ctx.state.searchHistory;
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
          page: 1,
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
