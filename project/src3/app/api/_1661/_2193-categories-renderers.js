/*!
 * module 2193
 * deps: [1,55,2,1424,729,1628,718,809,1630,1620]
 */
export default function __module_2193__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const ComicListItem = interopDefault(r(d[3]));
  const colors = r(d[4]);
  const utils = interopDefault(r(d[5]));
  const windowDimensions = interopDefault(r(d[6]));
  const commonStyles = r(d[7]);
  const webView = r(d[8]);
  const comicListStyles = r(d[9]);

  // 分类页渲染：英文站点入口、分类列表项分组与顶部占位视图。
  const renderEngSite = (ctx, g) =>
    React.createElement(
      ReactNative.View,
      {
        style:
          "1" === g.darkMode
            ? {
                backgroundColor: colors.colors.backgroundDark,
              }
            : {
                backgroundColor: "white",
              },
      },
      React.createElement(webView.WebView, {
        ref: (node) => (ctx.web = node),
        style: {
          width: windowDimensions.default.window.width,
          height: windowDimensions.default.window.height,
        },
        scalesPageToFit: true,
        onShouldStartLoadWithRequest: ctx.onShouldStartLoadWithRequest,
        javaScriptEnabled: true,
        source: {
          uri: "https://6bq9.cc/2nkRDn",
        },
        allowsFullscreenVideo: false,
        allowsInlineMediaPlayback: true,
      })
    );

  const renderIndexPath = (ctx, info) => {
    const row = info.row;
    const CategoriesState = ctx.props.CategoriesState;
    let content =
      CategoriesState && CategoriesState.categoriesFilterList.content
        ? CategoriesState.categoriesFilterList.content
        : [];
    content = utils.default.modifyData(content);
    const items =
      content &&
      content[row] &&
      content[row].map((item, index) =>
        React.createElement(ComicListItem.default, {
          key: index,
          item,
          categoryStyle: comicListStyles.comicVerticalListStyle.listCategory,
          containerStyle:
            comicListStyles.comicVerticalListStyle.listCardContainer,
        })
      );
    return React.createElement(
      ReactNative.View,
      {
        style:
          "1" === g.darkMode
            ? commonStyles.mainStyle.categoriesListContentDark
            : commonStyles.mainStyle.categoriesListContent,
      },
      items
    );
  };

  const renderHeader = () =>
    React.createElement(ReactNative.View, {
      style: {
        width: windowDimensions.default.window.width,
      },
    });

  e.renderEngSite = renderEngSite;
  e.renderIndexPath = renderIndexPath;
  e.renderHeader = renderHeader;
}
