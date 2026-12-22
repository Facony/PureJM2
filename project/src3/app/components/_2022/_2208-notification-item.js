/*!
 * module 2208
 * deps: [1,55,2,729,655,651,730,810,852,718]
 */
export default function __module_2208__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const theme = r(d[4]);
  const lang = r(d[5]).lang;
  const FastImage = interopDefault(r(d[6])).default;
  const Icon = interopDefault(r(d[7])).default;
  const HtmlContent = interopDefault(r(d[8])).default;
  const windowDimensions = interopDefault(r(d[9])).default;

  // 站内通知条目渲染：类型标题、展开内容、已读切换、漫画更新列表与站内公告 HTML/图片。
  const renderNotification = (renderProps) => {
    const item = renderProps.item;
    const isExpanded = renderProps.expandedMap[item.id];
    const typeLabels = {
      comic_follow: lang("漫畫追蹤通知．"),
      site_notice: lang("站內通知．"),
    };
    const notificationTitle =
      item.type === "comic_follow"
        ? lang("[連載更新]你追蹤的漫畫有" + item.content.length + "本更新")
        : item.title || "";
    const isDarkMode = theme.isDarkMode();
    return React.createElement(
      ReactNative.TouchableOpacity,
      {
        onPress: () => renderProps.toggleExpand(item.id),
        style: [
          renderProps.styles.notificationItem,
          isDarkMode && {
            backgroundColor: colors.backgroundDark,
          },
        ],
      },
      React.createElement(FastImage, {
        source: renderProps.imageSource,
        style: {
          width: 50,
          height: 50,
          borderRadius: 50,
          marginRight: 15,
        },
      }),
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
            style: renderProps.styles.flexRow,
          },
          React.createElement(
            ReactNative.Text,
            {
              style: [
                renderProps.styles.date,
                isDarkMode && renderProps.styles.darkFont,
              ],
            },
            typeLabels[item.type] + item.date
          ),
          React.createElement(
            ReactNative.Pressable,
            {
              onPress: () => renderProps.toggleRead(item.id),
            },
            React.createElement(Icon, {
              name: renderProps.readMap[item.id] ? "envelope-open" : "envelope",
              size: 20,
              color: colors.secondary,
              style: {
                marginLeft: 10,
              },
            })
          )
        ),
        React.createElement(
          ReactNative.Text,
          {
            style: [
              renderProps.styles.title,
              isDarkMode && renderProps.styles.darkFont,
            ],
          },
          notificationTitle
        ),
        (() => {
          if (item.type === "comic_follow") {
            return (
              isExpanded &&
              React.createElement(
                ReactNative.View,
                null,
                item.content.map((comic) =>
                  React.createElement(
                    ReactNative.Pressable,
                    {
                      key: comic.comicId,
                      onPress: () =>
                        renderProps.navigation.navigate("Detail", {
                          id: comic.comicId,
                        }),
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: renderProps.styles.details,
                      },
                      "． ",
                      comic.updateDate
                    ),
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: {
                          marginTop: 5,
                          color: colors.secondary,
                        },
                      },
                      comic.comicTitle
                    )
                  )
                )
              )
            );
          }
          if (item.type === "site_notice") {
            const html = item.content;
            const renderers = {
              img: (node) => {
                const domNode = node.tnode.domNode;
                const attribs = domNode == null ? undefined : domNode.attribs;
                const imageUrl = attribs == null ? undefined : attribs.src;
                const styleString = attribs == null ? undefined : attribs.style;
                const imageStyle = styleString
                  ? styleString.split(";").reduce((acc, declaration) => {
                      const parts = declaration
                        .split(":")
                        .map((value) => value.trim());
                      const property = parts[0];
                      const value = parts[1];
                      if (!property || !value) {
                        return acc;
                      }
                      const camelProperty = property.replace(/-./g, (match) =>
                        match[1].toUpperCase()
                      );
                      const parsedValue = value.endsWith("px")
                        ? parseInt(value, 10)
                        : value;
                      acc[camelProperty] = parsedValue;
                      return acc;
                    }, {})
                  : {};
                if (!imageUrl || renderProps.brokenImages[imageUrl]) {
                  return null;
                }
                return React.createElement(FastImage, {
                  source: {
                    uri: imageUrl,
                  },
                  style: Object.assign({}, imageStyle, {
                    maxWidth: windowDimensions.window.width - 100,
                    aspectRatio: imageStyle.width / imageStyle.height,
                  }),
                  resizeMode: "contain",
                  onError: () => renderProps.markImageBroken(imageUrl),
                });
              },
            };
            return (
              isExpanded &&
              React.createElement(HtmlContent, {
                contentWidth: windowDimensions.window.width,
                source: {
                  html: "<p>" + html + "</p>",
                },
                tagsStyles: {
                  strong: {
                    color: "#999",
                  },
                  p: {
                    color: "#999",
                  },
                },
                renderers,
              })
            );
          }
          return null;
        })(),
        React.createElement(
          ReactNative.View,
          {
            style: renderProps.styles.markBtn,
          },
          React.createElement(
            ReactNative.Pressable,
            {
              onPress: () => renderProps.toggleRead(item.id),
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [isDarkMode && renderProps.styles.darkFont],
              },
              renderProps.readMap[item.id]
                ? lang("標記未讀．")
                : lang("標記已讀．")
            )
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: renderProps.styles.readBtn,
            },
            isExpanded ? lang("縮小訊息") : lang("查看更多")
          )
        )
      )
    );
  };

  e.renderNotification = renderNotification;
}
