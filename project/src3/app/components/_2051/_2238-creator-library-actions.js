/*!
 * module 2238
 * deps: [2,650,648,651]
 */
export default function __module_2238__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const endpoints = r(d[1]);
  const apiClient = r(d[2]).default || r(d[2]);
  const lang = r(d[3]).lang;

  // 禁漫书库页请求：创作者分页请求与作品分页/搜索/语系/来源筛选请求。
  const fetchAuthors = (args) => {
    args.setIsLoading(true);
    const params = {
      page: args.page != null ? args.page : 1,
    };
    if (args.searchText) {
      params.search_query = args.searchText;
    }
    return new Promise((resolve, reject) => {
      apiClient.fetchGet(endpoints.API_CREATOR_AUTHOR, params, (response) => {
        if (response.code === 200) {
          resolve(response.data.data);
          args.setIsLoading(false);
        } else {
          reject("Failed to fetch authors data");
          args.setIsLoading(false);
        }
      });
    });
  };

  const fetchWorks = (args) => {
    args.setIsLoading(true);
    let params = {
      page: args.page != null ? args.page : 1,
    };
    if (args.workSearchValue) {
      params.search_value = args.workSearchValue;
    }
    if (args.searchText) {
      params.search_value = args.searchText;
    }
    if (args.searchText === "") {
      params = {
        page: args.page != null ? args.page : 1,
      };
    }
    if (args.selectedLang !== "all") {
      params.lang = args.selectedLang;
    }
    if (args.selectedSource !== "all") {
      params.source = args.selectedSource;
    }
    return new Promise((resolve, reject) => {
      apiClient.fetchGet(endpoints.API_CREATOR_WORK, params, (response) => {
        if (response.code === 200) {
          resolve(response.data.data);
          args.setIsLoading(false);
          if (response.data.status === 401) {
            ReactNative.Alert.alert(lang("提示"), lang("沒有找到相關作品"));
          }
        } else {
          reject("Failed to fetch works data");
          args.setIsLoading(false);
        }
      });
    });
  };

  e.fetchAuthors = fetchAuthors;
  e.fetchWorks = fetchWorks;
}
