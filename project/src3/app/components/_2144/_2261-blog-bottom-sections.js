/*!
 * module 2261
 * deps: [1,55,2,729,651,1424,829,810,2142,655,1653]
 */
export default function __module_2261__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const lang = r(d[4]).lang;
  const ComicCard = interopDefault(r(d[5])).default;
  const Animatable = r(d[6]);
  const Icon = interopDefault(r(d[7])).default;
  const RelatedBlogCard = interopDefault(r(d[8])).default;
  const utils = r(d[9]);
  const CommentList = interopDefault(r(d[10])).default;

  // 博客文章详情页关联区块：相关文章、文章推荐漫画。
  const renderBlogRelatedSections = ({ Blogs, blogType, Setting }) =>
    React.createElement(
      React.Fragment,
      null,
      Blogs.blog.related_blogs &&
        Blogs.blog.related_blogs.length > 0 &&
        React.createElement(
          ReactNative.View,
          {
            style: [
              {
                backgroundColor: "white",
                marginTop: 10,
                padding: 10,
              },
              utils.isDarkMode() && {
                backgroundColor: colors.backgroundDark,
              },
            ],
          },
          React.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  fontSize: 14,
                },
                utils.isDarkMode() && {
                  color: colors.textPrimaryDark,
                },
              ],
            },
            lang("相關文章")
          ),
          React.createElement(
            ReactNative.ScrollView,
            {
              horizontal: true,
              showsHorizontalScrollIndicator: false,
              style: {
                paddingBottom: 10,
                paddingRight: 10,
              },
            },
            Blogs.blog.related_blogs.map((item, index) =>
              React.createElement(RelatedBlogCard, {
                key: index,
                isPushStack: true,
                Setting,
                data: item,
                blog_type: blogType,
                containerStyle: [
                  {
                    width: 300,
                    height: 250,
                    marginRight: 10,
                  },
                  utils.isDarkMode() && {
                    backgroundColor: colors.backgroundDark,
                  },
                ],
                titleStyle: utils.isDarkMode() && {
                  color: colors.textPrimaryDark,
                },
              })
            )
          ),
          React.createElement(
            Animatable.View,
            {
              useNativeDriver: true,
              animation: "slideInRight",
              iterationCount: "infinite",
              direction: "alternate",
              style: {
                position: "absolute",
                right: 10,
                top: "50%",
              },
            },
            React.createElement(Icon, {
              name: "angle-right",
              size: 25,
              color: colors.secondary,
            })
          )
        ),
      Blogs.blog.related_comics &&
        React.createElement(
          ReactNative.View,
          {
            style: [
              {
                backgroundColor: "white",
                marginTop: 10,
                padding: 10,
              },
              utils.isDarkMode() && {
                backgroundColor: colors.backgroundDark,
              },
            ],
          },
          React.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  fontSize: 14,
                },
                utils.isDarkMode() && {
                  color: colors.textPrimaryDark,
                },
              ],
            },
            lang("文章推薦漫畫")
          ),
          React.createElement(
            ReactNative.ScrollView,
            {
              horizontal: true,
              showsHorizontalScrollIndicator: false,
              style: {
                paddingBottom: 10,
              },
            },
            Blogs.blog.related_comics &&
              Blogs.blog.related_comics.map((item, index) =>
                React.createElement(ComicCard, {
                  key: index,
                  item,
                  hideCategory: true,
                })
              )
          ),
          React.createElement(
            Animatable.View,
            {
              useNativeDriver: true,
              animation: "slideInRight",
              iterationCount: "infinite",
              direction: "alternate",
              style: {
                position: "absolute",
                right: 10,
                top: "50%",
              },
            },
            React.createElement(Icon, {
              name: "angle-right",
              size: 25,
              color: colors.secondary,
            })
          )
        )
    );

  // 博客文章详情页评论区：留言列表、加载状态与“点击加载更多留言”。
  const renderBlogComments = ({ ctx, blogInfo, Forum }) =>
    React.createElement(
      ReactNative.View,
      {
        style: {
          marginTop: 10,
        },
      },
      React.createElement(CommentList, {
        isBlogView: true,
        commentOnEnd: ctx.state.loadMore,
        hideFooter: false,
        mode: "blog",
        bid: blogInfo.id,
        commentOpenModal: false,
      }),
      Forum.isLoading &&
        React.createElement(ReactNative.ActivityIndicator, {
          size: "small",
          style: {
            marginTop: 10,
            justifyContent: "center",
          },
          color: utils.isDarkMode() ? colors.primary : colors.main,
        }),
      React.createElement(
        ReactNative.Text,
        {
          style: [
            {
              marginTop: 10,
              padding: 10,
              paddingHorizontal: 20,
              marginLeft: "auto",
              marginRight: "auto",
              backgroundColor: "white",
            },
            utils.isDarkMode() && {
              backgroundColor: colors.backgroundDark,
              color: "white",
            },
          ],
          onPress: () => {
            ctx.setState(
              {
                loadMore: true,
              },
              () => {
                ctx.setState({
                  loadMore: false,
                });
              }
            );
          },
        },
        lang("點擊加載更多留言")
      )
    );

  e.renderBlogRelatedSections = renderBlogRelatedSections;
  e.renderBlogComments = renderBlogComments;
}
