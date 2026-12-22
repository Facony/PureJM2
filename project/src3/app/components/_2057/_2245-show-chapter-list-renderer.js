/*!
 * module 2245
 * deps: [1,55,2,810,718,729,2058,2059,1653,829,1640,2060,651,1629,2158,2165,825,650,2258,2259]
 */
export default function __module_2245__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const Icon = interopDefault(r(d[3])).default;
  const colors = r(d[5]).colors;
  const Slider = interopDefault(r(d[6])).default;
  const Animatable = r(d[9]);
  const Toast = interopDefault(r(d[10])).default;
  const FavoriteButton = interopDefault(r(d[11])).default;
  const lang = r(d[12]).lang;
  const { styles } = r(d[15]);
  const navigationActions = r(d[16]);
  const endpoints = r(d[17]);
  const { renderReaderPanels } = r(d[18]);
  const { renderReaderSourceModal } = r(d[19]);

  // 漫画阅读器底部控制层渲染：进度/翻页滑块、章节列表、评论面板、图源切换、阅读方向、喜欢按钮与广告。
  const renderShowChapterList = (ctx) => {
    const props = ctx.props;
    const data = props.data;
    const like = props.like;
    const IsShow = props.IsShow;
    const onReadModeChange = props.onReadModeChange;
    const readMode = props.readMode;
    const totalPage = props.totalPage;
    const onPageChange = props.onPageChange;
    const setChangeVerticalPage = props.setChangeVerticalPage;
    const canHorizontal = props.canHorizontal;
    const Setting = props.Setting;
    const state = ctx.state;
    const footerShowPageNumber = state.footerShowPageNumber;
    const isVisible = state.isVisible;
    const currentShunt = state.currentShunt;
    const express = state.express;
    const currentSeriesIndex =
      data.series && data.series.length > 0
        ? Object.values(data.series).findIndex(
            (chapter) => parseInt(chapter.id, 10) === parseInt(data.id, 10)
          )
        : -1;
    const appShunts = Setting.info.app_shunts;
    return React.createElement(
      React.Fragment,
      null,
      renderReaderSourceModal({
        ctx,
        isVisible,
        Setting,
        express,
        currentShunt,
        appShunts,
      }),
      IsShow &&
        React.createElement(
          ReactNative.View,
          {
            style: {
              position: "absolute",
              bottom: ReactNative.Platform.OS === "android" ? 110 : 140,
              left: 10,
              zIndex: 999,
              elevation: 10,
            },
            pointerEvents: "box-none",
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              style: {
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: express === "on" ? "yellow" : colors.secondary,
                alignItems: "center",
                justifyContent: "center",
              },
              onPress: () =>
                ctx.setState({
                  isVisible: true,
                }),
            },
            React.createElement(Icon, {
              name: "bolt",
              color: express === "off" ? "white" : "black",
              size: 24,
            })
          )
        ),
      React.createElement(
        Animatable.View,
        {
          animation: IsShow ? "slideInUp" : "slideOutDown",
          duration: 100,
          useNativeDriver: true,
          style: [styles.container],
        },
        React.createElement(
          ReactNative.View,
          {
            animation: IsShow ? "slideInUp" : "slideOutDown",
            duration: 100,
            useNativeDriver: true,
            style: styles.pageContainer,
          },
          React.createElement(
            ReactNative.View,
            {
              style: styles.sliderContainer,
            },
            currentSeriesIndex > -1 &&
              data.series[currentSeriesIndex - 1] &&
              React.createElement(
                ReactNative.TouchableWithoutFeedback,
                {
                  style: {
                    flex: 1,
                  },
                  onPress: () => {
                    navigationActions.navigate("Chapter", {
                      id: data.series[currentSeriesIndex - 1].id,
                    });
                  },
                },
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      justifyContent: "center",
                      alignItems: "center",
                    },
                  },
                  React.createElement(Icon, {
                    name: "angle-double-left",
                    color: colors.primary,
                    size: 20,
                  })
                )
              ),
            React.createElement(
              ReactNative.View,
              {
                style: styles.pageBlock,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.pageText,
                },
                footerShowPageNumber + 1
              )
            ),
            React.createElement(
              ReactNative.View,
              {
                style: styles.sliderMainBlock,
              },
              React.createElement(Slider, {
                style: {
                  width: "100%",
                },
                minimumTrackTintColor: colors.secondary,
                thumbTintColor: colors.secondary,
                step: 1,
                onValueChange: (value) => {
                  ctx.setState({
                    footerShowPageNumber: value,
                  });
                },
                onSlidingStart: () => {
                  ctx.setState({
                    showCurrentPage: true,
                  });
                },
                onSlidingComplete: (value) => {
                  ctx.setState({
                    showCurrentPage: false,
                  });
                  if (setChangeVerticalPage) {
                    setChangeVerticalPage(true);
                  }
                  onPageChange(value);
                },
                minimumValue: 0,
                maximumValue: totalPage > 0 ? totalPage - 1 : totalPage,
                value: footerShowPageNumber,
                thumbStyle: {
                  width: 25,
                  height: 25,
                  borderRadius: 15,
                },
                trackStyle: {
                  height: 4,
                },
              })
            ),
            React.createElement(
              ReactNative.View,
              {
                style: styles.pageBlock,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.pageText,
                },
                totalPage
              )
            ),
            currentSeriesIndex > -1 &&
              data.series[currentSeriesIndex + 1] &&
              React.createElement(
                ReactNative.TouchableWithoutFeedback,
                {
                  style: {
                    flex: 1,
                  },
                  onPress: () => {
                    navigationActions.navigate("Chapter", {
                      id: data.series[currentSeriesIndex + 1].id,
                    });
                  },
                },
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      justifyContent: "center",
                      alignItems: "center",
                    },
                  },
                  React.createElement(Icon, {
                    name: "angle-double-right",
                    color: colors.primary,
                    size: 20,
                  })
                )
              )
          ),
          React.createElement(Toast, {
            ref: (node) => (ctx.toast = node),
          }),
          React.createElement(
            ReactNative.View,
            {
              style: [
                styles.tabsContainer,
                {
                  height:
                    (props.paddingTop != null ? props.paddingTop : 0) + 50 - 25,
                },
              ],
            },
            React.createElement(
              ReactNative.TouchableWithoutFeedback,
              {
                onPress: () => {
                  if (canHorizontal) {
                    onReadModeChange();
                  } else {
                    ctx.toast.show(lang("條漫無法使用左右閱讀"));
                  }
                },
              },
              React.createElement(
                ReactNative.View,
                {
                  style: styles.tabsItem,
                },
                React.createElement(Icon, {
                  name: readMode === "horizontal" ? "file" : "clone",
                  color: colors.primary,
                  size: 16,
                }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.tabsItemText,
                  },
                  readMode === "horizontal"
                    ? lang("垂直閱讀")
                    : lang("左右閱讀")
                )
              )
            ),
            React.createElement(
              ReactNative.TouchableWithoutFeedback,
              {
                onPress: () => {
                  ctx.setState(
                    {
                      showChapterList: true,
                    },
                    () => {
                      ctx.handleChapterListRef.animate("slideInBottomTab");
                    }
                  );
                },
              },
              React.createElement(
                ReactNative.View,
                {
                  style: styles.tabsItem,
                },
                React.createElement(Icon, {
                  name: "list-ol",
                  color: colors.primary,
                  size: 16,
                }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.tabsItemText,
                  },
                  lang("章節")
                )
              )
            ),
            React.createElement(
              ReactNative.TouchableWithoutFeedback,
              {
                onPress: () => {
                  ctx.setState(
                    {
                      showCommentList: true,
                    },
                    () => {
                      ctx.handleCommentListRef.animate("slideInBottomTab");
                    }
                  );
                },
              },
              React.createElement(
                ReactNative.View,
                {
                  style: styles.tabsItem,
                },
                React.createElement(Icon, {
                  name: "comment-dots",
                  color: colors.primary,
                  size: 16,
                }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.tabsItemText,
                  },
                  lang("評論")
                )
              )
            ),
            React.createElement(
              ReactNative.View,
              {
                style: [styles.tabsItem],
              },
              React.createElement(FavoriteButton, {
                data,
                containerStyle: [styles.tabsItem],
                textStyle: styles.tabsItemText,
                color: colors.primary,
                size: 16,
              })
            ),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                style: styles.tabsItem,
                onPress: () => {
                  like(
                    endpoints.API_LIKE_DATA,
                    {
                      id: data.id,
                    },
                    true
                  );
                },
              },
              React.createElement(
                ReactNative.View,
                {
                  style: styles.tabsItem,
                },
                ctx.state.isLiked
                  ? React.createElement(Icon, {
                      name: "heart",
                      color: colors.secondary,
                      size: 16,
                      solid: true,
                    })
                  : React.createElement(Icon, {
                      name: "heart",
                      color: "white",
                      size: 16,
                    }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.tabsItemText,
                  },
                  lang("喜歡")
                )
              )
            )
          )
        )
      ),
      renderReaderPanels({ ctx, data, g })
    );
  };

  e.renderShowChapterList = renderShowChapterList;
}
