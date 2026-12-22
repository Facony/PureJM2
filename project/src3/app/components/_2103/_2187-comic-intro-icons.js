/*!
 * module 2187
 * deps: [1,55,2,810,650,2060,651,729,2158]
 */
export default function __module_2187__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const Icon = interopDefault(r(d[3])).default;
  const endpoints = r(d[4]);
  const ActionButton = interopDefault(r(d[5])).default;
  const lang = r(d[6]).lang;
  const colors = r(d[7]).colors;
  const uiHelper = r(d[8]);

  // 漫画简介图标操作区：点赞、评论、浏览、收藏、下载与连载通知。
  const renderIntroIcons = (ctx, g, styles) => {
    const data = ctx.props.data;
    const like = ctx.props.like;
    const state = ctx.state;
    const isSeries = state.isSeries;
    const isTrackLoading = state.isTrackLoading;
    const trackingState = state.tracking_state;
    return React.createElement(
      React.Fragment,
      null,
      React.createElement(
        ReactNative.TouchableOpacity,
        {
          style: {
            flex: 1,
          },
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
            style: styles.introIconRow,
          },
          React.createElement(Icon, {
            name: "heart",
            size: 17,
            solid: ctx.state.isLiked,
            color: "#7f7f7f",
          }),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.introIconText,
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            "" + ctx.fomatFloat(data.likes, 1)
          )
        )
      ),
      React.createElement(
        ReactNative.TouchableOpacity,
        {
          style: {
            flex: 1,
          },
          onPress: () => ctx.props.goToPage(),
        },
        React.createElement(
          ReactNative.View,
          {
            style: styles.introIconRow,
          },
          React.createElement(Icon, {
            name: "comment-dots",
            size: 17,
            solid: true,
            color: "#7f7f7f",
          }),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.introIconText,
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            "" + ctx.fomatFloat(data.comment_total, 1)
          )
        )
      ),
      React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 1,
          },
        },
        React.createElement(
          ReactNative.View,
          {
            style: styles.introIconRow,
          },
          React.createElement(Icon, {
            name: "eye",
            size: 17,
            solid: true,
            color: "#7f7f7f",
          }),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.introIconText,
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            "" + ctx.fomatFloat(data.total_views, 1)
          )
        )
      ),
      React.createElement(ActionButton, {
        style: {
          flex: 1,
        },
        containerStyle: styles.introIconRow,
        textStyle: [styles.introIconText, { textAlign: "center" }],
        iconStyle: {
          color: "#7f7f7f",
        },
        data,
      }),
      React.createElement(
        ReactNative.TouchableOpacity,
        {
          style: {
            flex: 1,
          },
          onPress: ctx.handleDownload,
        },
        React.createElement(
          ReactNative.View,
          {
            style: styles.introIconRow,
          },
          React.createElement(Icon, {
            name: "download",
            size: 17,
            solid: true,
            color: "#7f7f7f",
          }),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.introIconText,
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang("下載")
          )
        )
      ),
      isSeries &&
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            style: {
              flex: 1,
            },
            disabled: isTrackLoading,
            onPress: ctx.handleTracking,
          },
          isTrackLoading
            ? React.createElement(ReactNative.ActivityIndicator, {
                size: "small",
              })
            : React.createElement(
                ReactNative.View,
                {
                  style: styles.introIconRow,
                },
                React.createElement(Icon, {
                  name: "bell",
                  size: 17,
                  solid: trackingState,
                  color: trackingState ? colors.secondary : "#7f7f7f",
                }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.introIconText,
                      uiHelper.getDarkTextStyle(g, colors),
                    ],
                  },
                  trackingState ? lang("已追蹤") : lang("連載通知")
                )
              )
        )
    );
  };

  e.renderIntroIcons = renderIntroIcons;
}
