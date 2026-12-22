/*!
 * module 2210
 * deps: [1,55,2,729,718,651,2158,1418,2142,2143]
 */
export default function __module_2210__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const windowDimensions = interopDefault(r(d[4])).default;
  const lang = r(d[5]).lang;
  const uiHelper = r(d[6]);
  const BannerCarousel = interopDefault(r(d[7])).default;
  const BlogCard = interopDefault(r(d[8])).default;
  const InlineAdSlot = interopDefault(r(d[9])).default;

  // 博客/游戏文库列表页：顶部横幅标题与列表条目/广告位渲染。
  const renderHeader = (ctx) => {
    const blogType = ctx.state.blog_type;
    const searchQuery = ctx.state.search_query;
    return React.createElement(
      ReactNative.View,
      null,
      React.createElement(BannerCarousel, {
        imageStyle: {
          height: (windowDimensions.window.width / 300) * 250,
        },
        data: {
          type: "img",
          group: "app_blogs_top_banner",
          v: g.ad_cache_version,
        },
      }),
      React.createElement(
        ReactNative.Text,
        {
          style: [
            {
              marginTop: 10,
              marginBottom: 0,
              borderLeftWidth: 4,
              paddingLeft: 7,
              borderLeftColor: colors.secondary,
            },
            uiHelper.getDarkTextStyle(g, colors),
          ],
        },
        (blogType === "dinner" ? lang("紳夜食堂") : lang("遊戲文庫")) +
          (searchQuery ? " - " + searchQuery : "")
      )
    );
  };

  const renderIndexPath = (ctx, indexPath) => {
    const row = indexPath.row;
    const props = ctx.props;
    const Setting = props.Setting;
    const blog = props.Blogs.blogs.list[row];
    const isDarkMode = g.darkMode === "1";
    const rowStyle = {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 10,
    };
    return row > 0 && row % 5 == 0
      ? React.createElement(
          ReactNative.View,
          {
            style: rowStyle,
          },
          React.createElement(InlineAdSlot, {
            Setting,
          })
        )
      : React.createElement(
          ReactNative.View,
          {
            style: rowStyle,
          },
          React.createElement(BlogCard, {
            Setting,
            data: blog,
            blog_type: ctx.state.blog_type,
            containerStyle: isDarkMode
              ? {
                  backgroundColor: colors.backgroundDark,
                }
              : {},
            titleStyle: isDarkMode
              ? {
                  color: colors.textPrimaryDark,
                }
              : {},
          })
        );
  };

  e.renderHeader = renderHeader;
  e.renderIndexPath = renderIndexPath;
}
