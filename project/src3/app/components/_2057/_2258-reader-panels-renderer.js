/*!
 * module 2258
 * deps: [1,55,2,729,810,829,2059,1653,651,2158,2165,718]
 */
export default function __module_2258__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const Icon = interopDefault(r(d[4])).default;
  const Animatable = r(d[5]);
  const ChapterListModal = interopDefault(r(d[6])).default;
  const CommentList = interopDefault(r(d[7])).default;
  const lang = r(d[8]).lang;
  const uiHelper = r(d[9]);
  const Dimensions = interopDefault(r(d[11])).default;

  // 漫画阅读器底部面板渲染：章节列表弹层与评论面板。
  const renderReaderPanels = ({ ctx, data, g }) =>
    React.createElement(
      React.Fragment,
      null,
      React.createElement(
        Animatable.View,
        {
          ref: (node) => (ctx.handleChapterListRef = node),
          useNativeDriver: true,
          style: [
            {
              position: "absolute",
              bottom: 150 - Dimensions.window.height,
              zIndex: -1,
              width: Dimensions.window.width,
              backgroundColor: "white",
              height: Dimensions.window.height - 80,
              opacity: 0,
            },
            uiHelper.getDarkBackgroundStyle(g, colors),
          ],
        },
        React.createElement(
          ReactNative.View,
          {
            style: {
              flex: 1,
              flexDirection: "row",
              paddingLeft: 15,
              paddingRight: 15,
              paddingTop: 10,
              paddingBottom: 0,
              backgroundColor: "#232323",
              maxHeight: 40,
            },
          },
          React.createElement(
            ReactNative.TouchableWithoutFeedback,
            {
              onPress: () => {
                ctx.setState(
                  {
                    showChapterList: false,
                  },
                  () => ctx.handleChapterListRef.animate("slideOutBottomTab")
                );
              },
            },
            React.createElement(Icon, {
              name: "times",
              style: {
                flex: 1,
              },
              size: 22,
              color: "white",
            })
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: {
                flex: 8,
                paddingRight: 30,
                color: "white",
              },
              numberOfLines: 1,
            },
            (data && data.name) || "",
            " - ",
            lang("章節")
          )
        ),
        React.createElement(
          ReactNative.ScrollView,
          {
            nestedScrollEnabled: true,
            style: {
              flex: 1,
              marginBottom: ReactNative.StatusBar.currentHeight,
            },
          },
          React.createElement(ChapterListModal, {
            currentChapterId: data.id,
            data,
          })
        )
      ),
      React.createElement(
        Animatable.View,
        {
          ref: (node) => (ctx.handleCommentListRef = node),
          useNativeDriver: true,
          style: {
            position: "absolute",
            bottom: 150 - Dimensions.window.height,
            zIndex: -1,
            width: Dimensions.window.width + 2,
            backgroundColor: "white",
            height: Dimensions.window.height - 80,
            paddingBottom: ReactNative.StatusBar.currentHeight,
            opacity: 0,
          },
        },
        React.createElement(
          ReactNative.View,
          {
            style: {
              flex: 1,
              flexDirection: "row",
              paddingLeft: 15,
              paddingRight: 15,
              paddingTop: 10,
              paddingBottom: 0,
              backgroundColor: "#232323",
              maxHeight: 40,
            },
          },
          React.createElement(
            ReactNative.TouchableWithoutFeedback,
            {
              onPress: () => {
                ctx.setState(
                  {
                    showCommentList: false,
                  },
                  () => {
                    ctx.handleCommentListRef.animate("slideOutBottomTab");
                  }
                );
              },
            },
            React.createElement(Icon, {
              name: "times",
              style: {
                flex: 1,
              },
              size: 22,
              color: "white",
            })
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: {
                flex: 8,
                paddingRight: 30,
                color: "white",
              },
              numberOfLines: 1,
            },
            (data && data.name) || "",
            " - ",
            lang("留言")
          )
        ),
        React.createElement(
          ReactNative.View,
          {
            style: {
              flex: 1,
            },
          },
          React.createElement(CommentList, {
            listHeaderComponent: React.createElement(
              ReactNative.View,
              {
                style: [
                  {
                    padding: 10,
                  },
                  uiHelper.getDarkBackgroundStyle(g, colors),
                ],
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: uiHelper.getDarkTextStyle(g, colors),
                },
                lang("請遵守"),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      color: colors.secondary,
                    },
                  },
                  lang("《社群規範》")
                ),
                lang(
                  "，劇透請開屏蔽。多次違規將永久刪除帳號。\n1.禁止任何政治話題\n2.禁止留個人聯絡資訊\n3.無意義評論管理員有權扣分/永BAN\n※何謂 【無意義評論】？5555,666,每日刷分,文不對題評論\n4.評論是自由的，但請互相尊重\n5.催更可以但口氣請注意(*重要)"
                )
              )
            ),
            style: {
              flex: 1,
            },
            mode: "all",
            aid: data.id,
          })
        )
      )
    );

  e.renderReaderPanels = renderReaderPanels;
}
