/*!
 * module 2144
 * deps: [55,410,2141,1425,2185,2195,2242]
 */
export default function __module_2144__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const reactRedux = r(d[1]);
  const blogActions = r(d[2]);
  const likeAction = r(d[3]).like;
  const {
    handleBackButtonClick,
    initData,
    handleWebViewMessage,
    handleWebViewLoadEnd,
    injectJS,
    updateBlogDetail,
  } = r(d[4]);

  const { didMount, willUnmount } = r(d[5]);
  const { renderBlogDetail } = r(d[6]);

  // 博客文章详情：WebView 正文渲染与高度测量、喜欢/评论数、相关文章/漫画、评论区与广告位。
  class BlogDetailPage extends React.Component {
    constructor(props) {
      super(props);
      this.scrollViewRef = React.createRef({});
      this.state = {
        loadMore: false,
        showAd: true,
        height: 0,
        isLiked: false,
        reload: false,
        webViewHeight: 0,
      };
      this.handleBackButtonClick = () => handleBackButtonClick(this);
      this.initData = () => initData(this);
      this.handleWebViewMessage = (event) => handleWebViewMessage(this, event);
      this.handleWebViewLoadEnd = () => handleWebViewLoadEnd(this);
      this.injectJS = () => injectJS();
    }

    componentDidUpdate(prevProps) {
      updateBlogDetail(this, g, prevProps);
    }

    componentDidMount() {
      didMount(this);
    }

    componentWillUnmount() {
      willUnmount(this);
    }

    render() {
      return renderBlogDetail(this);
    }
  }

  const ConnectedBlogDetailPage = reactRedux.connect(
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
      blog: blogActions.blog,
      like: likeAction,
    }
  )(BlogDetailPage);
  e.default = ConnectedBlogDetailPage;
}
