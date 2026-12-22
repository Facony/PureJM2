/*!
 * module 2036
 * deps: [1,155,156,157,159,162,55,2,1620,730,1424,1628,729,651,718,807]
 */
export default function __module_2036__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const verticalListStyle = r(d[8]).comicVerticalListStyle;
  const FastImage = interopDefault(r(d[9])).default;
  const ComicListItem = interopDefault(r(d[10])).default;
  const utils = interopDefault(r(d[11])).default;
  const colors = r(d[12]).colors;
  const lang = r(d[13]).lang;
  const windowDimensions = interopDefault(r(d[14])).default;

  // 三列纵向漫画列表区块：支持标题、右侧按钮、空/到底提示及触底回调。
  class ComicVerticalList extends React.Component {
    constructor(props) {
      super(props);
      this.FlatListRef = React.createRef({});
      this.renderLoadMore = () => {
        const isDarkMode = g.darkMode === "1";
        return React.createElement(
          ReactNative.View,
          {
            style: {
              flex: 1,
              paddingBottom: 20,
            },
          },
          this.props.isAllLoaded
            ? React.createElement(
                ReactNative.Text,
                {
                  style: [
                    {
                      flex: 1,
                      alignSelf: "center",
                      alignItems: "center",
                      justifyContent: "center",
                      marginTop: 20,
                    },
                    isDarkMode
                      ? {
                          color: colors.textPrimaryDark,
                        }
                      : {},
                  ],
                },
                lang("已經到底啦")
              )
            : React.createElement(FastImage, {
                source: r(d[15]),
                style: {
                  width: 50,
                  height: 50,
                  alignSelf: "center",
                  marginTop: 20,
                },
              })
        );
      };
      this.renderItem = (renderProps) => {
        const item = renderProps.item;
        const index = renderProps.index;
        return React.createElement(ComicListItem, {
          key: index,
          item,
          cardActionType:
            this.props.cardActionType != null
              ? this.props.cardActionType
              : null,
          categoryStyle: verticalListStyle.listCategory,
          containerStyle: verticalListStyle.listCardContainer,
        });
      };
      this.onEndReach = () => {
        setTimeout(() => {
          this.props.onEndReached();
        }, 2000);
      };
    }

    render() {
      const props = this.props;
      const list = props.list;
      const onEndReachedCalledDuringMomentum =
        props.onEndReachedCalledDuringMomentum;
      const onEndReached = props.onEndReached;
      const title = props.title;
      const rightButton = props.rightButton;
      const rightButtonFunction = props.rightButtonFunction;
      const isDarkMode = g.darkMode === "1";
      return React.createElement(
        ReactNative.View,
        {
          style: [
            verticalListStyle.listBlock,
            isDarkMode
              ? {
                  backgroundColor: colors.backgroundDark,
                }
              : {},
          ],
        },
        title &&
          React.createElement(
            ReactNative.View,
            null,
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  {
                    marginVertical: 10,
                    marginLeft: 15,
                  },
                  isDarkMode
                    ? {
                        color: colors.textPrimaryDark,
                      }
                    : {},
                ],
              },
              title
            )
          ),
        rightButton &&
          rightButtonFunction &&
          React.createElement(
            ReactNative.View,
            {
              style: {
                flex: 1,
                justifyContent: "flex-end",
                flexDirection: "row",
                paddingRight: 5,
              },
            },
            React.createElement(
              ReactNative.TouchableHighlight,
              {
                onPress: () => rightButtonFunction(),
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    color: "#333333",
                  },
                },
                rightButton
              )
            )
          ),
        React.createElement(
          ReactNative.View,
          {
            style: verticalListStyle.list,
          },
          React.createElement(ReactNative.FlatList, {
            style: [
              {
                paddingLeft:
                  (0.040000000000000036 * windowDimensions.window.width) / 2,
              },
              isDarkMode
                ? {
                    backgroundColor: colors.backgroundDark,
                  }
                : {},
            ],
            scrollEnabled: false,
            ref: (listRef) => (this.FlatListRef = listRef),
            data: list,
            numColumns: 3,
            renderItem: this.renderItem,
            keyExtractor: (item) => item.id,
            onEndReached: () => {
              if (onEndReached) {
                onEndReached();
              }
            },
            onEndReachedThreshold: 1,
            onEndReachedCalledDuringMomentum: () =>
              (onEndReachedCalledDuringMomentum &&
                onEndReachedCalledDuringMomentum(false)) ||
              null,
            maxToRenderPerBatchprop: 6,
            windowSize: 10,
            ListFooterComponent: () => this.renderLoadMore(),
          })
        )
      );
    }
  }

  e.default = ComicVerticalList;
}
