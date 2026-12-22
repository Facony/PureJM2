/*!
 * module 2052
 * deps: [1,440,58,459,55,2,2048,729,651,648,650,718,410,730,805,1429,655,2163]
 */
export default function __module_2052__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[4]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[5]);
  const PageHeaderBar = interopDefault(r(d[6])).default;
  const colors = r(d[7]).colors;
  const lang = r(d[8]).lang;
  const apiClient = interopDefault(r(d[9])).default;
  const endpoints = r(d[10]);
  const windowDimensions = interopDefault(r(d[11])).default;
  const reactRedux = r(d[12]);
  const FastImage = interopDefault(r(d[13])).default;
  const LoadingSpinner = interopDefault(r(d[14])).default;
  const formLib = r(d[15]);
  const theme = r(d[16]);

  const PLATFORM_COLORS = {
    patreon: "#c53e2c",
    fanbox: "#59bde8",
    fantia: "#3f751c",
    boosty: "#b27d0a",
    dlsite: "#0f1883",
    gumroad: "#ff90e8",
    subscribestar: "#56b8ae",
  };

  const styles = r(d[17]).styles;

  // 创作者主页：展示作者信息与赞助平台，按语系/来源筛选作者作品列表。
  function CreatorWorksByAuthorScreen(props) {
    const Setting = props.Setting;
    const route = props.route;
    const navigation = props.navigation;
    const [works, setWorks] = React.useState([]);
    const [isLoading, setLoading] = React.useState(true);
    const [selectedLang, setSelectedLang] = React.useState("all");
    const [selectedSource, setSelectedSource] = React.useState("all");

    const filters = works == null ? undefined : works.filters;
    let languages = [];
    let sources = [];
    if (filters != null && filters.language) {
      languages = filters.language;
    }
    if (filters != null && filters.source) {
      sources = filters.source;
    }
    const authorId = route.params.authorId || "";

    const fetchWorks = () => {
      const params = {
        page: 1,
        id: authorId,
      };
      if (selectedLang !== "all") {
        params.lang = selectedLang;
      }
      if (selectedSource !== "all") {
        params.source = selectedSource;
      }
      return new Promise((resolve, reject) => {
        apiClient.fetchGet(
          endpoints.API_CREATOR_WORK_DETAIL,
          params,
          (response) => {
            if (response.code === 200) {
              resolve(response.data.data);
            } else {
              reject("Failed to fetch works data");
            }
          }
        );
      });
    };

    React.useEffect(() => {
      (async () => {
        try {
          setLoading(true);
          const data = await fetchWorks();
          setWorks(data);
        } catch (error) {
          console.error("Failed to fetch data:", error);
        } finally {
          setLoading(false);
        }
      })();
      // 沿用上游手动依赖：仅筛选条件变化时重新请求，fetchWorks 为每次渲染重建的普通函数。
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedLang, selectedSource]);

    const isDarkMode = theme.isDarkMode();
    return React.createElement(
      ReactNative.SafeAreaView,
      {
        style: styles.AndroidSafeArea,
      },
      React.createElement(PageHeaderBar, {
        handleBackButtonClick: () => {},
      }),
      isLoading &&
        React.createElement(LoadingSpinner, {
          customStyle: {
            top: 0,
            left: 0,
            width: windowDimensions.window.width,
            height: windowDimensions.window.height,
            backgroundColor: "rgba(0,0,0,0.3)",
            zIndex: 100,
          },
        }),
      React.createElement(ReactNative.FlatList, {
        key: 1,
        data:
          works != null &&
          works.related_works != null &&
          works.related_works.length > 0
            ? works.related_works
            : [],
        keyExtractor: (item) => item.id.toString(),
        ListHeaderComponent: () =>
          React.createElement(
            React.Fragment,
            null,
            React.createElement(
              ReactNative.View,
              {
                style: {
                  overflow: "hidden",
                },
              },
              React.createElement(FastImage, {
                source: {
                  uri:
                    Setting.info.img_host +
                    "" +
                    (works == null ? undefined : works.background_image),
                },
                style: styles.authorBackgroundImage,
              }),
              React.createElement(ReactNative.View, {
                style: styles.authorOverlay,
              }),
              React.createElement(
                ReactNative.View,
                {
                  style: styles.authorCard,
                },
                React.createElement(FastImage, {
                  source: {
                    uri:
                      Setting.info.img_host +
                      "" +
                      (works == null ? undefined : works.author_avatar),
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
                    works == null ? undefined : works.author_name
                  )
                )
              ),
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
                      style: styles.label,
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
                        }
                      },
                    },
                    React.createElement(formLib.Picker.Item, {
                      key: "all",
                      label: "All",
                      value: "all",
                    }),
                    languages.map((language) =>
                      React.createElement(formLib.Picker.Item, {
                        key: language,
                        label: language,
                        value: language,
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
                      style: styles.label,
                    },
                    lang("來源:")
                  ),
                  React.createElement(
                    formLib.Picker,
                    {
                      note: true,
                      mode: "dropdown",
                      selectedValue: selectedSource,
                      onValueChange: (value) => setSelectedSource(value),
                    },
                    React.createElement(formLib.Picker.Item, {
                      key: "all",
                      label: "All",
                      value: "all",
                    }),
                    sources.map((source) =>
                      React.createElement(formLib.Picker.Item, {
                        key: source.service,
                        label: source.name,
                        value: source.service,
                      })
                    )
                  )
                )
              )
            ),
            React.createElement(
              ReactNative.View,
              {
                style: styles.sponsorContainer,
              },
              works != null &&
                works.sponsor != null &&
                works.sponsor.length > 0 &&
                works.sponsor.map((sponsor, index) =>
                  React.createElement(
                    ReactNative.Pressable,
                    {
                      key: index,
                      onPress: () =>
                        ReactNative.Linking.openURL(sponsor.platform_url),
                      style: styles.sponsorPressable,
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: {
                          color: "white",
                        },
                      },
                      "支持作者 → " + sponsor.platform_name
                    )
                  )
                )
            )
          ),
        numColumns: 2,
        renderItem: (renderProps) => {
          const item = renderProps.item;
          const platformColor =
            PLATFORM_COLORS[item.platform_name] || "transparent";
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
              ReactNative.Text,
              {
                style: styles.workDate,
              },
              item.work_date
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
    );
  }

  const ConnectedCreatorWorksByAuthorScreen = reactRedux.connect((state) => ({
    Setting: state.Setting,
  }))(CreatorWorksByAuthorScreen);
  e.default = ConnectedCreatorWorksByAuthorScreen;
}
