/*!
 * module 2185
 * deps: [650,2158]
 */
export default function __module_2185__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const endpoints = r(d[0]);
  const uiHelper = r(d[1]);

  // 博客详情页逻辑：数据加载、WebView 高度同步、返回键广告位控制与状态更新。
  const handleBackButtonClick = (ctx) => {
    ctx.setState({
      showAd: false,
    });
  };

  const initData = (ctx) => {
    const props = ctx.props;
    const loadBlog = props.blog;
    const blogId = props.route.params.id;
    loadBlog(
      endpoints.API_BLOG_INFO,
      {
        id: blogId,
      },
      true
    );
  };

  const handleWebViewMessage = (ctx, event) => {
    const height = Number(event.nativeEvent.data);
    if (!isNaN(height) && height > 0) {
      ctx.setState({
        webViewHeight: height,
      });
    }
  };

  const handleWebViewLoadEnd = (ctx) => {
    ctx.webViewRef.injectJavaScript(
      "window.ReactNativeWebView.postMessage(document.body.scrollHeight)"
    );
    ctx.setState({
      loadEnd: true,
    });
  };

  const injectJS = () =>
    "\n            setTimeout(function () {\n                window.ReactNativeWebView.postMessage(document.getElementById('blog_content').offsetHeight);\n            }, 500);\n            ";

  const updateBlogDetail = (ctx, g, prevProps) => {
    const props = ctx.props;
    const Favorite = props.Favorite;
    const Blogs = props.Blogs;
    if (prevProps.Blogs.isBlogLoading && !props.Blogs.isBlogLoading) {
      ctx.setState({
        isLiked: Blogs.blog == null ? undefined : Blogs.blog.info.is_liked,
      });
    }
    if (
      prevProps.Favorite.isLikeLoading === true &&
      Favorite.isLikeLoading === false
    ) {
      const message =
        Favorite.likeResult.code === 200
          ? Favorite.likeResult.data.msg
          : Favorite.likeResult.errorMsg;
      const type = Favorite.likeResult.code !== 200 ? "danger" : "success";
      const toastOptions = uiHelper.createToastOptions(type);
      if (type === "success") {
        ctx.setState({
          isLiked: true,
        });
      }
      g.toastTop.show(message, toastOptions);
    }
  };

  e.handleBackButtonClick = handleBackButtonClick;
  e.initData = initData;
  e.handleWebViewMessage = handleWebViewMessage;
  e.handleWebViewLoadEnd = handleWebViewLoadEnd;
  e.injectJS = injectJS;
  e.updateBlogDetail = updateBlogDetail;
}
