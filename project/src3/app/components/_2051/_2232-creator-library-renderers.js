/*!
 * module 2232
 * deps: [1,55,2,729,651,1920,730,807,2162,655]
 */
export default function __module_2232__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const lang = r(d[4]).lang;
  const SearchBar = r(d[5]).SearchBar;
  const FastImage = interopDefault(r(d[6])).default;
  const loadMoreGif = r(d[7]);
  const { styles } = r(d[8]);
  const theme = r(d[9]);

  // 禁漫书库页渲染 helper：列表底部加载更多、搜索栏与创作者/作品 Tab 切换按钮。
  const switchButtonStyle = (active) =>
    Object.assign({}, styles.switchButton, {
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

  const switchTextStyle = (active) =>
    Object.assign({}, styles.switchText, {
      color: active ? colors.secondary : colors.tertiary,
    });

  const renderFooter = (params) =>
    React.createElement(
      ReactNative.View,
      {
        style: styles.footer,
      },
      params.allLoaded
        ? React.createElement(ReactNative.Text, null, lang("已經到底啦"))
        : params.isLoadingMore
        ? React.createElement(FastImage, {
            source: loadMoreGif,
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
              onPress: params.loadMore,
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

  const renderSearchBar = (params) =>
    React.createElement(SearchBar, {
      value: params.value,
      onChangeText: params.onChangeText,
      onSubmitEditing: params.onSubmitEditing,
      onClear: params.onClear,
      placeholder: params.placeholder,
      containerStyle: [
        styles.searchBarContainer,
        params.isDarkMode && {
          backgroundColor: colors.primaryDark,
        },
      ],
      inputContainerStyle: [
        styles.searchInputContainer,
        params.isDarkMode && {
          backgroundColor: colors.backgroundDark,
        },
      ],
      inputStyle: {
        fontSize: 14,
      },
    });

  const renderTabs = (params) =>
    React.createElement(
      ReactNative.View,
      {
        style: styles.switchButtonsRow,
      },
      params.tabs.map((tabItem) => {
        const label = tabItem.label;
        const index = tabItem.index;
        return React.createElement(
          ReactNative.Pressable,
          {
            key: index,
            style: switchButtonStyle(params.tab === index),
            onPress: () => params.setTab(index),
          },
          React.createElement(
            ReactNative.Text,
            {
              style: switchTextStyle(params.tab === index),
            },
            lang(label)
          )
        );
      })
    );

  e.renderFooter = renderFooter;
  e.renderSearchBar = renderSearchBar;
  e.renderTabs = renderTabs;
}
