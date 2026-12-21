/*!
 * module 718
 * deps: [2]
 */
export default function __module_718__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var ReactNative = r(d[0]),
    // 启动时缓存一次窗口尺寸；布局计算沿用初始尺寸（不监听旋转变化）。
    windowDimensions = {
      window: {
        width: ReactNative.Dimensions.get("window").width,
        height: ReactNative.Dimensions.get("window").height,
      },
    };
  e.default = windowDimensions;
}