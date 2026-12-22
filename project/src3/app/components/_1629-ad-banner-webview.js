/*!
 * module 1629
 * deps: [410]
 */
export default function __module_1629__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  // 横幅广告已下线（1.8.2-r7）：保留占位组件与 Redux 包装供现有调用点使用，始终不渲染内容。
  const reactRedux = r(d[0]);
  const AdBannerPlaceholder = () => null;
  const ConnectedAdBannerPlaceholder = reactRedux.connect(
    (state) => ({
      Member: state.Member,
      Setting: state.Setting,
    }),
    {}
  )(AdBannerPlaceholder);
  e.default = ConnectedAdBannerPlaceholder;
}
