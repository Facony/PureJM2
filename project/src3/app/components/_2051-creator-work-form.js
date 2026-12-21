/*!
 * module 2051
 * deps: []
 */
export default function __module_2051__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[5]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[6]),
    AppHeader = interopDefault(r(d[7])).default,
    colors = r(d[8]).colors,
    lang = r(d[9]).lang,
    apiClient = interopDefault(r(d[10])).default,
    SearchBar = r(d[11]).SearchBar,
    endpoints = r(d[12]),
    windowDimensions = interopDefault(r(d[13])).default,
    reactRedux = r(d[14]),
    FastImage = interopDefault(r(d[15])).default,
    LoadingSpinner = interopDefault(r(d[16])).default,
    formLib = r(d[17]),
    theme = r(d[18]);

  var styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
    headerTitle: {
      color: colors.secondary,
      fontSize: 20,
    },
    topSpacer: {
      height: 10,
      backgroundColor: "black",
    },
    scrollViewContainer: {
      backgroundColor: colors.primary,
      paddingBottom: 20,
    },
    filterContainer: {
      width: "100%",
      flexDirection: "row",
      backgroundColor: colors.primary,
      marginLeft: 10,
      marginTop: 10,
    },
    filterPressable: {
      flexDirection: "row",
      alignItems: "center",
    },
    filterText: {
      marginRight: 10,
    },
    radioCircle: {
      backgroundColor: "white",
      height: 20,
      width: 20,
      borderRadius: 20,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 5,
    },
    radioInnerCircle: {
      backgroundColor: "black",
      height: 12,
      width: 12,
      borderRadius: 12,
    },
    searchBarContainer: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
      borderTopWidth: 0,
      borderBottomWidth: 0,
      height: 60,
      justifyContent: "center",
    },
    searchInputContainer: {
      backgroundColor: "white",
      borderRadius: 50,
      height: 40,
    },
    switchButtonsRow: {
      width: "100%",
      flexDirection: "row",
      marginBottom: 4,
    },
    switchButton: {
      flex: 1,
      paddingVertical: 12,
      borderBottomWidth: 3,
    },
    switchText: {
      fontSize: 16,
      fontWeight: "bold",
      textAlign: "center",
    },
    creatorContainer: {
      width: "100%",
      paddingVertical: 10,
      paddingHorizontal: 20,
    },
    authorOverlay: Object.assign({}, ReactNative.StyleSheet.absoluteFillObject, {
      backgroundColor: "rgba(0, 0, 0, 0.6)",
    }),
    authorCard: {
      marginVertical: 4,
      flexDirection: "row",
      alignItems: "center",
    },
    authorAvatar: {
      width: (windowDimensions.window.width / 400) * 120 - 16,
      aspectRatio: 1,
      marginVertical: 8,
      marginHorizontal: 16,
      borderRadius: 8,
    },
    authorInfo: {
      padding: 16,
      flex: 1,
    },
    authorName: {
      color: colors.secondary,
      fontSize: 22,
      fontWeight: "bold",
      marginVertical: 8,
    },
    authorDate: {
      color: colors.primary,
      marginVertical: 8,
    },
    authorBackgroundImage: {
      position: "absolute",
      width: windowDimensions.window.width,
      aspectRatio: 3.3333333333333335,
    },
    workCard: {
      flex: 1,
      margin: 8,
      backgroundColor: "white",
      overflow: "hidden",
    },
    workImage: {
      width: "100%",
      aspectRatio: 1,
    },
    workTitle: {
      padding: 8,
      fontSize: 16,
      fontWeight: "bold",
    },
    workAuthorName: {
      padding: 8,
      fontSize: 14,
      color: colors.secondary,
      textDecorationLine: "underline",
    },
    workPlatformName: {
      top: 8,
      right: 8,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 8,
      position: "absolute",
    },
    workPlatformNameText: {
      color: "white",
    },
    pickerContainer: {
      flexDirection: "row",
    },
    form: {
      flex: 1,
      flexDirection: "row",
      marginHorizontal: 10,
      alignItems: "center",
    },
    label: {
      marginBottom: 5,
      fontWeight: "bold",
    },
    footer: {
      width: "100%",
      alignItems: "center",
    },
    loadMoreButton: {
      padding: 10,
      backgroundColor: colors.secondary,
      borderRadius: 8,
      margin: 10,
    },
    loadMoreText: {
      color: "white",
    },
  });

  // 禁漫书库页：创作者/作品 Tab、关键字搜索、语系与来源筛选、分页加载及详情页跳转。
  function CreatorLibraryScreen(props) {
    var Setting = props.Setting;
    var navigation = props.navigation;
    var tabState = React.useState(0);
    var tab = tabState[0];
    var setTab = tabState[1];
    var initialLoadingState = React.useState(true);
    var initialLoading = initialLoadingState[0];
    var setInitialLoading = initialLoadingState[1];
    var loadingState = React.useState(false);
    var isLoading = loadingState[0];
    var setIsLoading = loadingState[1];
    var loadingMoreState = React.useState(false);
    var isLoadingMore = loadingMoreState[0];
    var setIsLoadingMore = loadingMoreState[1];
    var authorPageState = React.useState(1);
    var authorPage = authorPageState[0];
    var setAuthorPage = authorPageState[1];
    var authorDataState = React.useState([]);
    var authorData = authorDataState[0];
    var setAuthorData = authorDataState[1];
    var authorSearchState = React.useState("");
    var authorSearchText = authorSearchState[0];
    var setAuthorSearchText = authorSearchState[1];
    var authorSearchedState = React.useState(false);
    var isAuthorSearched = authorSearchedState[0];
    var setIsAuthorSearched = authorSearchedState[1];
    var workPageState = React.useState(1);
    var workPage = workPageState[0];
    var setWorkPage = workPageState[1];
    var workDataState = React.useState([]);
    var workData = workDataState[0];
    var setWorkData = workDataState[1];
    var selectedLangState = React.useState("all");
    var selectedLang = selectedLangState[0];
    var setSelectedLang = selectedLangState[1];
    var selectedSourceState = React.useState("all");
    var selectedSource = selectedSourceState[0];
    var setSelectedSource = selectedSourceState[1];
    var workSearchInputState = React.useState("");
    var workSearchInput = workSearchInputState[0];
    var setWorkSearchInput = workSearchInputState[1];
    var workSearchValueState = React.useState("");
    var workSearchValue = workSearchValueState[0];
    var setWorkSearchValue = workSearchValueState[1];
    var filters = workData == null ? undefined : workData.filters;
    var languageOptions = [];
    var sourceOptions = [];
    if (filters != null && filters.language) {
      languageOptions = filters.language;
    }
    if (filters != null && filters.source) {
      sourceOptions = filters.source;
    }
    var fetchAuthors = function (page, searchText) {
      setIsLoading(true);
      var params = {
        page: page != null ? page : 1,
      };
      if (searchText) {
        params.search_query = searchText;
      }
      return new Promise(function (resolve, reject) {
        apiClient.fetchGet(endpoints.API_CREATOR_AUTHOR, params, function (response) {
          if (response.code === 200) {
            resolve(response.data.data);
            setIsLoading(false);
          } else {
            reject("Failed to fetch authors data");
            setIsLoading(false);
          }
        });
      });
    };
    var fetchWorks = React.useCallback(
      function (page, searchText) {
        setIsLoading(true);
        var params = {
          page: page != null ? page : 1,
        };
        if (workSearchValue) {
          params.search_value = workSearchValue;
        }
        if (searchText) {
          params.search_value = searchText;
        }
        if (searchText === "") {
          params = {
            page: page != null ? page : 1,
          };
        }
        if (selectedLang !== "all") {
          params.lang = selectedLang;
        }
        if (selectedSource !== "all") {
          params.source = selectedSource;
        }
        return new Promise(function (resolve, reject) {
          apiClient.fetchGet(endpoints.API_CREATOR_WORK, params, function (response) {
            if (response.code === 200) {
              resolve(response.data.data);
              setIsLoading(false);
              if (response.data.status === 401) {
                ReactNative.Alert.alert(lang("提示"), lang("沒有找到相關作品"));
              }
            } else {
              reject("Failed to fetch works data");
              setIsLoading(false);
            }
          });
        });
      },
      [selectedLang, selectedSource]
    );

    React.useEffect(
      function () {
        var loadWorks = async function () {
          try {
            var data = await fetchWorks(workPage);
            setWorkData(data);
          } catch (error) {
            console.error("Failed to fetch initial data:", error);
          } finally {
            setInitialLoading(false);
          }
        };
        loadWorks();
      },
      [selectedSource, fetchWorks]
    );
    React.useEffect(function () {
      var loadAuthors = async function () {
        try {
          var data = await fetchAuthors(authorPage, "");
          setAuthorData(data);
        } catch (error) {
          console.error("Failed to fetch initial data:", error);
        } finally {
          setInitialLoading(false);
        }
      };
      loadAuthors();
    }, []);

    var loadMore = async function () {
      setIsLoadingMore(true);
      try {
        var nextPage = tab === 0 ? authorPage + 1 : workPage + 1;
        var data =
          tab === 0
            ? await fetchAuthors(nextPage, authorSearchText)
            : await fetchWorks(nextPage, workSearchValue);
        if (data) {
          if (tab === 0) {
            setAuthorData(function (previous) {
              return Object.assign({}, previous, {
                content: [].concat(previous.content, data.content),
              });
            });
            setAuthorPage(nextPage);
          } else {
            setWorkData(function (previous) {
              return Object.assign({}, previous, {
                content: [].concat(previous.content, data.content),
              });
            });
            setWorkPage(nextPage);
          }
        }
      } catch (error) {
        console.error("Failed to load more data:", error);
      } finally {
        setIsLoadingMore(false);
      }
    };
    var renderFooter = function (allLoaded) {
      return React.createElement(
        ReactNative.View,
        {
          style: styles.footer,
        },
        allLoaded
          ? React.createElement(ReactNative.Text, null, lang("已經到底啦"))
          : isLoadingMore
          ? React.createElement(FastImage, {
              source: r(d[19]),
              style: {
                width: 50,
                height: 50,
                alignSelf: "center",
                marginTop: 20,
              },
            })
          : React.createElement(
              ReactNative.Pressable,
              {
                onPress: loadMore,
                style: styles.loadMoreButton,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.loadMoreText,
                },
                lang("加載更多")
              )
            )
      );
    };
    var tabs = [
      {
        label: lang("創作者"),
        index: 0,
      },
      {
        label: lang("作品"),
        index: 1,
      },
    ];
    var switchButtonStyle = function (active) {
      return Object.assign({}, styles.switchButton, {
        backgroundColor: active
          ? theme.isDarkMode()
            ? colors.backgroundDark
            : "white"
          : theme.isDarkMode()
          ? colors.primaryDark
          : colors.primary,
        borderBottomColor: active
          ? colors.secondary
          : theme.isDarkMode()
          ? colors.primaryDark
          : colors.primary,
      });
    };
    var switchTextStyle = function (active) {
      return Object.assign({}, styles.switchText, {
        color: active ? colors.secondary : colors.tertiary,
      });
    };
    var platformColors = {
      patreon: "#c53e2c",
      fanbox: "#59bde8",
      fantia: "#3f751c",
      boosty: "#b27d0a",
      dlsite: "#0f1883",
      gumroad: "#ff90e8",
      subscribestar: "#56b8ae",
    };
    var navigateAuthor = function (authorId) {
      navigation.navigate("CreatorWork", {
        authorId,
      });
    };
    if (initialLoading && isLoading) {
      return React.createElement(LoadingSpinner, null);
    }
    var isAllLoaded = false;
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
    var isDarkMode = theme.isDarkMode();
    var renderSearchBar = function (searchProps) {
      return React.createElement(SearchBar, {
        value: searchProps.value,
        onChangeText: searchProps.onChangeText,
        onSubmitEditing: searchProps.onSubmitEditing,
        onClear: searchProps.onClear,
        placeholder: searchProps.placeholder,
        containerStyle: [
          styles.searchBarContainer,
          isDarkMode && {
            backgroundColor: colors.primaryDark,
          },
        ],
        inputContainerStyle: [
          styles.searchInputContainer,
          isDarkMode && {
            backgroundColor: colors.backgroundDark,
          },
        ],
        inputStyle: {
          fontSize: 14,
        },
      });
    };
    var renderTabs = function () {
      return React.createElement(
        ReactNative.View,
        {
          style: styles.switchButtonsRow,
        },
        tabs.map(function (tabItem) {
          var label = tabItem.label;
          var index = tabItem.index;
          return React.createElement(
            ReactNative.Pressable,
            {
              key: index,
              style: switchButtonStyle(tab === index),
              onPress: function () {
                return setTab(index);
              },
            },
            React.createElement(
              ReactNative.Text,
              {
                style: switchTextStyle(tab === index),
              },
              lang(label)
            )
          );
        })
      );
    };
    return React.createElement(
      ReactNative.SafeAreaView,
      {
        style: styles.AndroidSafeArea,
      },
      React.createElement(AppHeader, {
        handleBackButtonClick: function () {},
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
            keyExtractor: function (item, index) {
              return item.id.toString() + index;
            },
            ListFooterComponent:
              workData != null && workData.content
                ? function () {
                    return renderFooter(isAllLoaded);
                  }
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
                onChangeText: function (text) {
                  return setWorkSearchInput(text);
                },
                onSubmitEditing: function () {
                  if (workSearchInput.trim()) {
                    setWorkSearchValue(workSearchInput);
                    fetchWorks(1, workSearchInput).then(function (data) {
                      setWorkData(data);
                    });
                  }
                },
                onClear: function () {
                  setWorkPage(1);
                  setWorkSearchInput("");
                  setWorkSearchValue("");
                  fetchWorks(1, "").then(function (data) {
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
                      onValueChange: function (value) {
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
                    languageOptions.map(function (option) {
                      return React.createElement(formLib.Picker.Item, {
                        key: option.code,
                        label: option.name,
                        value: option.code,
                      });
                    })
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
                      onValueChange: function (value) {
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
                    sourceOptions.map(function (option) {
                      return React.createElement(formLib.Picker.Item, {
                        key: option.service,
                        label: option.name,
                        value: option.service,
                      });
                    })
                  )
                )
              )
            ),
            numColumns: 2,
            renderItem: function (renderProps) {
              var item = renderProps.item;
              var platformColor =
                platformColors[item.platform_name] || "transparent";
              return React.createElement(
                ReactNative.Pressable,
                {
                  onPress: function () {
                    return navigation.navigate("CreatorView", {
                      workId: item.id,
                    });
                  },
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
                    onPress: function () {
                      return navigateAuthor(item.author_id);
                    },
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
            keyExtractor: function (item, index) {
              return item.id.toString() + index;
            },
            ListFooterComponent: authorData
              ? function () {
                  return renderFooter(isAllLoaded);
                }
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
                onChangeText: function (text) {
                  return setAuthorSearchText(text);
                },
                onSubmitEditing: function () {
                  fetchAuthors(1, authorSearchText).then(function (data) {
                    setAuthorData(data);
                  });
                  setIsAuthorSearched(true);
                },
                onClear: function () {
                  if (isAuthorSearched) {
                    fetchAuthors(1).then(function (data) {
                      setAuthorData(data);
                    });
                    setIsAuthorSearched(false);
                  }
                },
                placeholder: lang("搜索創作者關鍵字"),
              }),
              renderTabs()
            ),
            renderItem: function (renderProps) {
              var item = renderProps.item;
              return React.createElement(
                ReactNative.Pressable,
                {
                  style: styles.authorCard,
                  onPress: function () {
                    return navigateAuthor(item.id);
                  },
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

  var ConnectedCreatorLibraryScreen = reactRedux.connect(function (state) {
    return {
      Setting: state.Setting,
    };
  })(CreatorLibraryScreen);
  e.default = ConnectedCreatorLibraryScreen;
}