/*!
 * module 2257
 * deps: [55,2,1629,718]
 */
export default function __module_2257__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = (module) =>
    module && module.default ? module : { default: module };
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[1]);
  const AdBanner = interopDefault(r(d[2])).default;
  const Dimensions = interopDefault(r(d[3])).default;

  // 视频详情页底部广告位：左右横幅、中间横幅与下方横幅分组渲染。
  const renderMovieAds = ({ ctx }) =>
    React.createElement(
      React.Fragment,
      null,
      ctx.state.showAd &&
        React.createElement(
          ReactNative.View,
          null,
          React.createElement(
            ReactNative.View,
            {
              style: {
                flexDirection: "row",
              },
            },
            React.createElement(
              ReactNative.View,
              {
                style: {
                  width: "50%",
                },
              },
              React.createElement(AdBanner, {
                width: 0.5 * Dimensions.window.width,
                height: ((0.5 * Dimensions.window.width) / 300) * 250,
                group: "app_movie_bottom_left_1",
              })
            ),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  width: "50%",
                },
              },
              React.createElement(AdBanner, {
                width: 0.5 * Dimensions.window.width,
                height: ((0.5 * Dimensions.window.width) / 300) * 250,
                group: "app_movie_bottom_right_1",
              })
            )
          ),
          React.createElement(AdBanner, {
            width: Dimensions.window.width,
            height: (Dimensions.window.width / 728) * 90,
            group: "app_movie_bottom_center",
          }),
          React.createElement(
            ReactNative.View,
            {
              style: {
                flexDirection: "row",
              },
            },
            React.createElement(
              ReactNative.View,
              {
                style: {
                  width: "50%",
                },
              },
              React.createElement(AdBanner, {
                width: 0.5 * Dimensions.window.width,
                height: ((0.5 * Dimensions.window.width) / 300) * 250,
                group: "app_movie_bottom_left_2",
              })
            ),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  width: "50%",
                },
              },
              React.createElement(AdBanner, {
                width: 0.5 * Dimensions.window.width,
                height: ((0.5 * Dimensions.window.width) / 300) * 250,
                group: "app_movie_bottom_right_2",
              })
            )
          )
        ),
      ctx.state.showAd &&
        React.createElement(
          ReactNative.View,
          {
            style: {
              marginTop: 10,
            },
          },
          React.createElement(AdBanner, {
            width: Dimensions.window.width,
            height: (Dimensions.window.width / 300) * 250,
            group: "app_movie_bottom",
          })
        )
    );

  e.renderMovieAds = renderMovieAds;
}
