/*!
 * module 2036
 * deps: [1,155,156,157,159,162,55,2,1620,730,1424,1628,729,651,718,807]
 */
export default function __module_2036__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    verticalListStyle = r(d[8]).comicVerticalListStyle,
    FastImage = interopDefault(r(d[9])).default,
    ComicListItem = interopDefault(r(d[10])).default,
    utils = interopDefault(r(d[11])).default,
    colors = r(d[12]).colors,
    lang = r(d[13]).lang,
    windowDimensions = interopDefault(r(d[14])).default;

  // 三列纵向漫画列表区块：支持标题、右侧按钮、空/到底提示及触底回调。
  class ComicVerticalList extends React.Component {
    constructor(props) {
      super(props);
      this.FlatListRef = React.createRef({});
      this.renderLoadMore = () => {
        var isDarkMode = g.darkMode === "1";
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
        var item = renderProps.item;
        var index = renderProps.index;
        return React.createElement(ComicListItem, {
          key: index,
          item,
          cardActionType:
            this.props.cardActionType != null ? this.props.cardActionType : null,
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
      var self = this;
      var props = this.props;
      var list = props.list;
      var onEndReachedCalledDuringMomentum = props.onEndReachedCalledDuringMomentum;
      var onEndReached = props.onEndReached;
      var title = props.title;
      var rightButton = props.rightButton;
      var rightButtonFunction = props.rightButtonFunction;
      var isDarkMode = g.darkMode === "1";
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
                onPress: function () {
                  return rightButtonFunction();
                },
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
                paddingLeft: (0.040000000000000036 * windowDimensions.window.width) / 2,
              },
              isDarkMode
                ? {
                    backgroundColor: colors.backgroundDark,
                  }
                : {},
            ],
            scrollEnabled: false,
            ref: function (listRef) {
              return (self.FlatListRef = listRef);
            },
            data: list,
            numColumns: 3,
            renderItem: this.renderItem,
            keyExtractor: function (item) {
              return item.id;
            },
            onEndReached: function () {
              if (onEndReached) {
                onEndReached();
              }
            },
            onEndReachedThreshold: 1,
            onEndReachedCalledDuringMomentum: function () {
              return (
                (onEndReachedCalledDuringMomentum &&
                  onEndReachedCalledDuringMomentum(false)) ||
                null
              );
            },
            maxToRenderPerBatchprop: 6,
            windowSize: 10,
            ListFooterComponent: function () {
              return self.renderLoadMore();
            },
          })
        )
      );
    }
  }

  e.default = ComicVerticalList;
}