/*!
 * module 2236
 * deps: [1,55,2,809,1628,1424,1620,651,1420,582,825,730,718,1422,1599,729,810,1629,1651,1598]
 */
export default function __module_2236__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const mainStyle = r(d[3]).mainStyle;
  const listUtils = interopDefault(r(d[4])).default;
  const ComicListItem = interopDefault(r(d[5])).default;
  const comicVerticalListStyle = r(d[6]).comicVerticalListStyle;
  const lang = r(d[7]).lang;
  const HeaderTopComponent = interopDefault(r(d[8])).default;
  const touchables = r(d[9]);
  const navigation = r(d[10]);
  const BannerImage = interopDefault(r(d[11])).default;
  const windowDimensions = interopDefault(r(d[12])).default;
  const NormalEntry = interopDefault(r(d[13])).default;
  const LibraryEntry = interopDefault(r(d[19])).default;
  const randomUtils = interopDefault(r(d[14])).default;
  const colors = r(d[15]).colors;
  const Icon = interopDefault(r(d[16])).default;
  const AdBanner = interopDefault(r(d[17])).default;
  const homeBannerAsset = r(d[18]);

  // 首页渲染 helper：最新上传三列列表、“最新上傳”标题、顶部运营位，以及捐赠/抽签/回顶/随机悬浮按钮。
  const renderIndexPath = (ctx, indexPath) => {
    const row = indexPath.row;
    const Main = ctx.props.Main;
    const groupedList = listUtils.modifyData(Main.latestList);
    const cards =
      groupedList &&
      groupedList[row] &&
      groupedList[row].map((item, index) =>
        React.createElement(ComicListItem, {
          key: index,
          item,
          categoryStyle: comicVerticalListStyle.listCategory,
          containerStyle: comicVerticalListStyle.listCardContainer,
        })
      );
    const isDarkMode = g.darkMode === "1";
    return React.createElement(
      React.Fragment,
      null,
      row === 0 &&
        React.createElement(
          ReactNative.View,
          {
            style: isDarkMode ? mainStyle.newestDark : mainStyle.newest,
          },
          React.createElement(
            ReactNative.Text,
            {
              style: isDarkMode
                ? mainStyle.newestTitleDark
                : mainStyle.newestTitle,
            },
            lang("最新上傳")
          )
        ),
      React.createElement(
        ReactNative.View,
        {
          style: isDarkMode
            ? mainStyle.newestColumnDark
            : mainStyle.newestColumn,
        },
        cards
      )
    );
  };

  const renderHeader = (ctx) => {
    const Main = ctx.props.Main;
    const mainList = Main && Main.mainList;
    return React.createElement(
      ReactNative.View,
      null,
      React.createElement(ReactNative.View, {
        style: {
          height: 50,
          backgroundColor: "#ffffff",
        },
      }),
      React.createElement(HeaderTopComponent, null),
      React.createElement(
        touchables.TouchableOpacity,
        {
          style: {
            marginBottom: 10,
          },
          onPress: () => {
            navigation.navigate("Week");
          },
        },
        React.createElement(BannerImage, {
          source: homeBannerAsset,
          style: {
            width: windowDimensions.window.width,
            height: 0.123 * windowDimensions.window.width,
          },
        })
      ),
      mainList &&
        mainList
          .filter(
            (entry) => entry.title !== "禁漫書庫" && entry.title !== "禁漫书库"
          )
          .map((entry, index) =>
            entry.type === "library"
              ? React.createElement(LibraryEntry, {
                  key: index,
                  item: entry,
                })
              : React.createElement(NormalEntry, {
                  key: index,
                  item: entry,
                })
          )
    );
  };

  const renderFloatButtons = (ctx) => {
    const opacityTop = ctx.scroll.interpolate({
      inputRange: [0, 400],
      outputRange: [1, 0],
    });
    const opacityBottom = ctx.scroll.interpolate({
      inputRange: [400, 500],
      outputRange: [0, 1],
    });
    const props = ctx.props;
    const Setting = props.Setting;
    const Main = props.Main;
    const visible = ctx.state.visible;
    const hasLatestList = Main.latestList && Main.latestList.length > 0;
    const randomComic = hasLatestList
      ? Main.latestList[randomUtils.getRandom(0, Main.latestList.length)]
      : undefined;
    const randomComicId = hasLatestList
      ? randomComic == null
        ? undefined
        : randomComic.id
      : 10000;
    const hasFloatAd = Setting.info.float_ad;
    return React.createElement(
      ReactNative.View,
      {
        style: {
          position: "absolute",
          right: 10,
          bottom: 70,
        },
      },
      hasFloatAd &&
        React.createElement(
          ReactNative.View,
          {
            style: [
              {
                top: 50,
                width: 50,
              },
              visible
                ? {}
                : {
                    display: "none",
                  },
            ],
          },
          React.createElement(AdBanner, {
            width: 50,
            height: 50,
            group: "app_home_float",
          })
        ),
      React.createElement(
        ReactNative.Animated.View,
        {
          style: {
            flexDirection: "column",
            justifyContent: "center",
            opacity: opacityTop,
            zIndex: opacityTop,
            top: 60,
          },
        },
        React.createElement(
          touchables.TouchableWithoutFeedback,
          {
            style: {
              width: 51,
              height: 51,
              borderRadius: 25,
              backgroundColor: colors.secondary,
              alignItems: "center",
              justifyContent: "center",
            },
            onPress: () => {
              const donateUrl =
                Setting.info == null ? undefined : Setting.info.donate_url;
              return ReactNative.Linking.openURL(
                donateUrl ||
                  "https://payment.tianyijulebu.com/payments/order/6aa86c8520484331b19d9e7dfd1078cb"
              );
            },
          },
          React.createElement(Icon, {
            name: "coffee",
            color: "white",
            size: 24,
          })
        ),
        Setting.info.newYearEvent &&
          React.createElement(
            touchables.TouchableWithoutFeedback,
            {
              style: {
                marginTop: 10,
                width: 51,
                height: 51,
                borderRadius: 25,
                backgroundColor: colors.secondary,
                alignItems: "center",
                justifyContent: "center",
              },
              onPress: () => {
                return ctx.setState({
                  signListVisible: true,
                });
              },
            },
            React.createElement(Icon, {
              name: "calendar",
              color: "white",
              size: 24,
            })
          )
      ),
      React.createElement(
        ReactNative.Animated.View,
        {
          style: {
            flexDirection: "column",
            justifyContent: "center",
            opacity: opacityBottom,
            zIndex: opacityBottom,
          },
        },
        React.createElement(
          touchables.TouchableWithoutFeedback,
          {
            onPress: () => {
              return ctx.FlatListRef.scrollTo({
                x: 0,
                y: 0,
              });
            },
            style: {
              marginTop: 10,
              width: 51,
              height: 51,
              borderRadius: 25,
              backgroundColor: colors.main,
              alignItems: "center",
              justifyContent: "center",
            },
          },
          React.createElement(Icon, {
            name: "angle-double-up",
            color: colors.primary,
            size: 22,
          })
        ),
        React.createElement(
          touchables.TouchableWithoutFeedback,
          {
            disabled: !visible,
            onPress: () => {
              return navigation.navigate("Detail", {
                id: randomComicId,
              });
            },
            style: {
              marginTop: 10,
              width: 51,
              height: 51,
              borderRadius: 25,
              backgroundColor: colors.main,
              alignItems: "center",
              justifyContent: "center",
            },
          },
          React.createElement(Icon, {
            name: "dice",
            color: colors.primary,
            size: 22,
          })
        )
      )
    );
  };

  e.renderIndexPath = renderIndexPath;
  e.renderHeader = renderHeader;
  e.renderFloatButtons = renderFloatButtons;
}
