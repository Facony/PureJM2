/*!
 * module 2182
 * deps: [1,55,2,2019,730,1424,729,651,2158,807]
 */
export default function __module_2182__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const favoriteStyles = r(d[3]);
  const FastImage = interopDefault(r(d[4])).default;
  const FavoriteCard = interopDefault(r(d[5])).default;
  const colors = r(d[6]).colors;
  const lang = r(d[7]).lang;
  const uiHelper = r(d[8]);

  // 收藏列表渲染：底部加载更多区域与收藏卡片项。
  const renderLoadMore = (ctx, g, styles) => {
    return React.createElement(
      ReactNative.View,
      {
        style: {
          flex: 1,
          paddingBottom: 20,
        },
      },
      ctx.state.isAllLoaded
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
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang("已經到底啦")
          )
        : ctx.props.Favorite.isLoading && ctx.props.Favorite.isLoadMore
        ? React.createElement(FastImage, {
            source: r(d[9]),
            style: {
              width: 50,
              height: 50,
              alignSelf: "center",
              marginTop: 20,
            },
          })
        : React.createElement(
            ReactNative.View,
            {
              style: {
                alignItems: "center",
              },
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                onPress: () => {
                  ctx.setState(
                    {
                      favOnEnd: true,
                    },
                    () => {
                      ctx.setState({
                        favOnEnd: false,
                      });
                    }
                  );
                },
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
          )
    );
  };

  const renderItem = (ctx, item, index) => {
    const cardActionType = ctx.props.cardActionType;
    return React.createElement(FavoriteCard, {
      isEdit: ctx.state.isEdit,
      is_favorite: true,
      key: index,
      item,
      cardActionType: cardActionType != null ? cardActionType : null,
      categoryStyle: favoriteStyles.comicFavoriteListStyle.listCategory,
      containerStyle: favoriteStyles.comicFavoriteListStyle.listCardContainer,
      setItemSelectedList: ctx.setItemSelectedList,
    });
  };

  e.renderLoadMore = renderLoadMore;
  e.renderItem = renderItem;
}
