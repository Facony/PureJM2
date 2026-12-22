/*!
 * module 2139
 * deps: [55,410,2044,2184,2194,2243]
 */
export default function __module_2139__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const reactRedux = r(d[1]);
  const videoActions = r(d[2]);
  const { handleBackButtonClick, onPressHDBtn } = r(d[3]);

  const { didMount, willUnmount, didUpdate } = r(d[4]);
  const { renderMovieDetail } = r(d[5]);

  // 视频详情页：模板 WebView、高清播放入口、视频元信息与标签、系列影片、原作漫画、相关视频及广告位。
  class MovieDetailPage extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        showStatusBar: true,
        showBanner: true,
        showAd: true,
      };
      this.handleBackButtonClick = () => handleBackButtonClick(this);
      this.onPressHDBtn = (url) => onPressHDBtn(this, g, url);
    }

    componentDidMount() {
      didMount(this);
    }

    componentWillUnmount() {
      willUnmount(this);
    }

    componentDidUpdate(prevProps) {
      didUpdate(this, prevProps);
    }

    render() {
      return renderMovieDetail(this);
    }
  }

  const ConnectedMovieDetailPage = reactRedux.connect(
    (state) => ({
      Videos: state.Videos,
      Setting: state.Setting,
    }),
    {
      video: videoActions.video,
    }
  )(MovieDetailPage);
  e.default = ConnectedMovieDetailPage;
}
