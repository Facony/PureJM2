/*!
 * module 2051
 * deps: [1,440,448,58,459,55,2,2048,729,651,648,1920,650,718,410,730,805,1429,655,807,2162,2232,2238,2239]
 */
export default function __module_2051__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[5]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[6]);
  const AppHeader = interopDefault(r(d[7])).default;
  const colors = r(d[8]).colors;
  const lang = r(d[9]).lang;
  const reactRedux = r(d[14]);
  const FastImage = interopDefault(r(d[15])).default;
  const LoadingSpinner = interopDefault(r(d[16])).default;
  const formLib = r(d[17]);
  const theme = r(d[18]);

  const styles = r(d[20]).styles;
  const {
    renderFooter: renderFooterHelper,
    renderSearchBar: renderSearchBarHelper,
    renderTabs: renderTabsHelper,
  } = r(d[21]);
  const { fetchAuthors: fetchAuthorsAction, fetchWorks: fetchWorksAction } = r(
    d[22]
  );
  const { loadMore: loadMoreAction } = r(d[23]);

  // 禁漫书库页：创作者/作品 Tab、关键字搜索、语系与来源筛选、分页加载及详情页跳转。
  function CreatorLibraryScreen(props) {
    const Setting = props.Setting;
    const navigation = props.navigation;
    const [tab, setTab] = React.useState(0);
    const [initialLoading, setInitialLoading] = React.useState(true);
    const [isLoading, setIsLoading] = React.useState(false);
    const [isLoadingMore, setIsLoadingMore] = React.useState(false);
    const [authorPage, setAuthorPage] = React.useState(1);
    const [authorData, setAuthorData] = React.useState([]);
    const [authorSearchText, setAuthorSearchText] = React.useState("");
    const [isAuthorSearched, setIsAuthorSearched] = React.useState(false);
    const [workPage, setWorkPage] = React.useState(1);
    const [workData, setWorkData] = React.useState([]);
    const [selectedLang, setSelectedLang] = React.useState("all");
    const [selectedSource, setSelectedSource] = React.useState("all");
    const [workSearchInput, setWorkSearchInput] = React.useState("");
    const [workSearchValue, setWorkSearchValue] = React.useState("");
    const filters = workData == null ? undefined : workData.filters;
    let languageOptions = [];
    let sourceOptions = [];
    if (filters != null && filters.language) {
      languageOptions = filters.language;
    }
    if (filters != null && filters.source) {
      sourceOptions = filters.source;
    }
    const fetchAuthors = (page, searchText) =>
      fetchAuthorsAction({ page, searchText, setIsLoading });

    const fetchWorks = React.useCallback(
      (page, searchText) =>
        fetchWorksAction({
          page,
          searchText,
          workSearchValue,
          selectedLang,
          selectedSource,
          setIsLoading,
        }),
      // 沿用上游手动依赖：workSearchValue 变化由搜索提交触发刷新，不在此处自动重请求。
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [selectedLang, selectedSource]
    );

    React.useEffect(() => {
      const loadWorks = async () => {
        try {
          const data = await fetchWorks(workPage);
          setWorkData(data);
        } catch (error) {
          console.error("Failed to fetch initial data:", error);
        } finally {
          setInitialLoading(false);
        }
      };
      loadWorks();
      // 沿用上游手动依赖：workPage 由翻页逻辑管理，避免初始化 effect 重复触发。
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedSource, fetchWorks]);
    React.useEffect(() => {
      const loadAuthors = async () => {
        try {
          const data = await fetchAuthors(authorPage, "");
          setAuthorData(data);
        } catch (error) {
          console.error("Failed to fetch initial data:", error);
        } finally {
          setInitialLoading(false);
        }
      };
      loadAuthors();
      // 沿用上游逻辑：作者列表仅首次挂载时加载，不随 authorPage 变化重复请求。
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const loadMore = () =>
      loadMoreAction({
        tab,
        authorPage,
        workPage,
        authorSearchText,
        workSearchValue,
        fetchAuthors,
        fetchWorks,
        setIsLoadingMore,
        setAuthorData,
        setAuthorPage,
        setWorkData,
        setWorkPage,
      });
    const renderFooter = (allLoaded) =>
      renderFooterHelper({ allLoaded, isLoadingMore, loadMore });
    const tabs = [
      {
        label: lang("創作者"),
        index: 0,
      },
      {
        label: lang("作品"),
        index: 1,
      },
    ];
    const platformColors = {
      patreon: "#c53e2c",
      fanbox: "#59bde8",
      fantia: "#3f751c",
      boosty: "#b27d0a",
      dlsite: "#0f1883",
      gumroad: "#ff90e8",
      subscribestar: "#56b8ae",
    };
    const navigateAuthor = (authorId) => {
      navigation.navigate("CreatorWork", {
        authorId,
      });
    };
    if (initialLoading && isLoading) {
      return React.createElement(LoadingSpinner, null);
    }
    let isAllLoaded = false;
    if (tab === 1) {
      isAllLoaded =
        parseInt(workData == null ? undefined : workData.total, 10) <=
        (workData == null || workData.content == null
          ? undefined
          : workData.content.length);
    }
    if (tab === 0) {
      isAllLoaded =
        parseInt(authorData == null ? undefined : authorData.total, 10) <=
        (authorData == null || authorData.content == null
          ? undefined
          : authorData.content.length);
    }
    const isDarkMode = theme.isDarkMode();
    const renderSearchBar = (searchProps) =>
      renderSearchBarHelper({ ...searchProps, isDarkMode });

    const renderTabs = () => renderTabsHelper({ tabs, tab, setTab });
    return React.createElement(
      ReactNative.SafeAreaView,
      {
        style: styles.AndroidSafeArea,
      },
      React.createElement(AppHeader, {
        handleBackButtonClick: () => {},
        title: React.createElement(
          ReactNative.Text,
          {
            style: styles.headerTitle,
          },
          lang("禁漫書庫")
        ),
      }),
      tab === 1
        ? React.createElement(ReactNative.FlatList, {
            key: 1,
            data:
              workData == null || workData.content == null
                ? []
                : workData.content,
            keyExtractor: (item, index) => item.id.toString() + index,
            ListFooterComponent:
              workData != null && workData.content
                ? () => renderFooter(isAllLoaded)
                : React.createElement(
                    ReactNative.Text,
                    {
                      style: {
                        textAlign: "center",
                      },
                    },
                    lang("目前沒有資料")
                  ),
            ListHeaderComponent: React.createElement(
              React.Fragment,
              null,
              renderSearchBar({
                value: workSearchInput,
                onChangeText: (text) => setWorkSearchInput(text),
                onSubmitEditing: () => {
                  if (workSearchInput.trim()) {
                    setWorkSearchValue(workSearchInput);
                    fetchWorks(1, workSearchInput).then((data) => {
                      setWorkData(data);
                    });
                  }
                },
                onClear: () => {
                  setWorkPage(1);
                  setWorkSearchInput("");
                  setWorkSearchValue("");
                  fetchWorks(1, "").then((data) => {
                    setWorkData(data);
                  });
                },
                placeholder: lang("搜索作品關鍵字"),
              }),
              renderTabs(),
              React.createElement(
                formLib.Form,
                {
                  style: styles.pickerContainer,
                },
                React.createElement(
                  formLib.Form,
                  {
                    style: styles.form,
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [
                        styles.label,
                        isDarkMode && {
                          color: colors.textPrimaryDark,
                        },
                      ],
                    },
                    lang("語系:")
                  ),
                  React.createElement(
                    formLib.Picker,
                    {
                      note: true,
                      mode: "dropdown",
                      selectedValue: selectedLang,
                      onValueChange: (value) => {
                        if (value) {
                          setSelectedLang(value);
                          setWorkPage(1);
                        }
                        if (workSearchInput !== "" && workSearchValue === "") {
                          setWorkSearchInput("");
                        }
                        if (
                          workSearchInput !== workSearchValue &&
                          workSearchValue !== ""
                        ) {
                          setWorkSearchInput(workSearchValue);
                        }
                      },
                    },
                    React.createElement(formLib.Picker.Item, {
                      key: "all",
                      label: "All",
                      value: "all",
                    }),
                    languageOptions.map((option) =>
                      React.createElement(formLib.Picker.Item, {
                        key: option.code,
                        label: option.name,
                        value: option.code,
                      })
                    )
                  )
                ),
                React.createElement(
                  formLib.Form,
                  {
                    style: styles.form,
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [
                        styles.label,
                        isDarkMode && {
                          color: colors.textPrimaryDark,
                        },
                      ],
                    },
                    lang("來源:")
                  ),
                  React.createElement(
                    formLib.Picker,
                    {
                      note: true,
                      mode: "dropdown",
                      selectedValue: selectedSource,
                      onValueChange: (value) => {
                        setSelectedSource(value);
                        setWorkPage(1);
                        if (workSearchInput !== "" && workSearchValue === "") {
                          setWorkSearchInput("");
                        }
                        if (
                          workSearchInput !== workSearchValue &&
                          workSearchValue !== ""
                        ) {
                          setWorkSearchInput(workSearchValue);
                        }
                      },
                    },
                    React.createElement(formLib.Picker.Item, {
                      key: "all",
                      label: "All",
                      value: "all",
                    }),
                    sourceOptions.map((option) =>
                      React.createElement(formLib.Picker.Item, {
                        key: option.service,
                        label: option.name,
                        value: option.service,
                      })
                    )
                  )
                )
              )
            ),
            numColumns: 2,
            renderItem: (renderProps) => {
              const item = renderProps.item;
              const platformColor =
                platformColors[item.platform_name] || "transparent";
              return React.createElement(
                ReactNative.Pressable,
                {
                  onPress: () =>
                    navigation.navigate("CreatorView", {
                      workId: item.id,
                    }),
                  key: item.id,
                  style: [
                    styles.workCard,
                    isDarkMode && {
                      backgroundColor: colors.backgroundDark,
                    },
                  ],
                },
                React.createElement(FastImage, {
                  source: {
                    uri: Setting.info.img_host + "" + item.work_image,
                  },
                  style: styles.workImage,
                }),
                React.createElement(
                  ReactNative.View,
                  {
                    style: [
                      styles.workPlatformName,
                      {
                        backgroundColor: platformColor,
                      },
                    ],
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.workPlatformNameText,
                    },
                    item.platform_name
                  )
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    numberOfLines: 1,
                    style: [
                      styles.workTitle,
                      isDarkMode && {
                        color: colors.textPrimaryDark,
                      },
                    ],
                  },
                  item.work_title
                ),
                React.createElement(
                  ReactNative.Pressable,
                  {
                    onPress: () => navigateAuthor(item.author_id),
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.workAuthorName,
                    },
                    item.author_name
                  )
                )
              );
            },
            contentContainerStyle: [
              styles.scrollViewContainer,
              isDarkMode && {
                backgroundColor: colors.primaryDark,
              },
            ],
          })
        : React.createElement(ReactNative.FlatList, {
            key: 0,
            data:
              authorData == null || authorData.content == null
                ? []
                : authorData.content,
            keyExtractor: (item, index) => item.id.toString() + index,
            ListFooterComponent: authorData
              ? () => renderFooter(isAllLoaded)
              : React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      textAlign: "center",
                    },
                  },
                  lang("目前沒有資料")
                ),
            ListHeaderComponent: React.createElement(
              React.Fragment,
              null,
              renderSearchBar({
                value: authorSearchText,
                onChangeText: (text) => setAuthorSearchText(text),
                onSubmitEditing: () => {
                  fetchAuthors(1, authorSearchText).then((data) => {
                    setAuthorData(data);
                  });
                  setIsAuthorSearched(true);
                },
                onClear: () => {
                  if (isAuthorSearched) {
                    fetchAuthors(1).then((data) => {
                      setAuthorData(data);
                    });
                    setIsAuthorSearched(false);
                  }
                },
                placeholder: lang("搜索創作者關鍵字"),
              }),
              renderTabs()
            ),
            renderItem: (renderProps) => {
              const item = renderProps.item;
              return React.createElement(
                ReactNative.Pressable,
                {
                  style: styles.authorCard,
                  onPress: () => navigateAuthor(item.id),
                },
                React.createElement(FastImage, {
                  source: {
                    uri: Setting.info.img_host + "" + item.background_image,
                  },
                  style: styles.authorBackgroundImage,
                }),
                React.createElement(ReactNative.View, {
                  style: styles.authorOverlay,
                }),
                React.createElement(FastImage, {
                  source: {
                    uri: Setting.info.img_host + "" + item.author_avatar,
                  },
                  style: styles.authorAvatar,
                }),
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.authorInfo,
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      numberOfLines: 2,
                      style: styles.authorName,
                    },
                    item.author_name
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.authorDate,
                    },
                    item.update_date + lang("更新")
                  )
                )
              );
            },
            contentContainerStyle: [
              styles.scrollViewContainer,
              isDarkMode && {
                backgroundColor: colors.primaryDark,
              },
            ],
          }),
      isLoading &&
        !isLoadingMore &&
        React.createElement(
          ReactNative.View,
          {
            style: {
              position: "absolute",
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0,0,0,0.5)",
              justifyContent: "center",
              alignItems: "center",
            },
          },
          React.createElement(FastImage, {
            source: r(d[19]),
            style: {
              width: 100,
              height: 100,
              alignSelf: "center",
            },
          })
        )
    );
  }

  const ConnectedCreatorLibraryScreen = reactRedux.connect((state) => ({
    Setting: state.Setting,
  }))(CreatorLibraryScreen);
  e.default = ConnectedCreatorLibraryScreen;
}
