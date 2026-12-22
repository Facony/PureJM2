/*!
 * module 2145
 * deps: [1,155,156,157,159,162,55,2,729,2048,1629,1630,410,2141,650,805,651,829,810,825,1425,2062,718,730,2217,2218,2240]
 */
export default function __module_2145__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const reactRedux = r(d[12]);
  const gameActions = r(d[13]);
  const likeActions = r(d[20]);

  const { handleBackButtonClick, initData, didMount, willUnmount } = r(d[25]);
  const { renderGameDetail } = r(d[26]);

  // 游戏详情页：封面/标签/WebView 描述、下载链接、相关游戏横滑、四宫格与底部广告。
  class GameDetailScreen extends React.Component {
    constructor(props) {
      super(props);
      this.scroll = new ReactNative.Animated.Value(0);
      this.scrollViewRef = React.createRef({});
      this.handleBackButtonClick = () => handleBackButtonClick(this);
      this.initData = () => initData(this);
      this.onWebViewMessage = (event) => {
        this.setState({
          webViewHeight: Number(event.nativeEvent.data),
        });
      };
      this.injectJS = () =>
        "\n\n            setTimeout(function () {\n                window.ReactNativeWebView.postMessage(document.getElementById('blog_content').offsetHeight);\n            }, 500);\n            ";
      this.state = {
        showAd: true,
      };
    }

    componentDidMount() {
      didMount(this);
    }

    componentWillUnmount() {
      willUnmount(this);
    }

    render() {
      return renderGameDetail(this);
    }
  }

  const ConnectedGameDetailScreen = reactRedux.connect(
    (state) => {
      const Forum = state.Forum;
      return {
        Setting: state.Setting,
        Blogs: state.Blogs,
        Favorite: state.Favorite,
        Forum,
      };
    },
    {
      blog: gameActions.blog,
      like: likeActions.like,
      game: gameActions.game,
    }
  )(GameDetailScreen);
  e.default = ConnectedGameDetailScreen;
}
