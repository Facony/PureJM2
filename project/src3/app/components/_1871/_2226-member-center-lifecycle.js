/*!
 * module 2226
 * deps: []
 */
export default function __module_2226__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });

  // 会员中心页生命周期：滚动值监听、focus 状态栏刷新、未登录自动登录、未读通知跳 Tab、拖拽时禁用视差滚动。
  const didMount = (ctx) => {
    ctx.state.scroll.addListener((event) => {
      const value = event.value;
      return (ctx._value = value);
    });
    const nav = ctx.props.navigation;
    ctx._unsubscribe = nav.addListener("focus", ctx.toggleStatusBar);
    if (!ctx.props.Member.isLogin) {
      ctx.initData();
    }
    const Notifications = ctx.props.Notifications;
    const followCount =
      Notifications == null || Notifications.notifications == null
        ? undefined
        : Notifications.notifications.comic_follow;
    const noticeCount =
      Notifications == null || Notifications.notifications == null
        ? undefined
        : Notifications.notifications.site_notice;
    const unreadCount = followCount + noticeCount || 0;
    setTimeout(() => {
      if (unreadCount > 0) {
        ctx.stickyParallax.goToPage(2);
      }
    }, 1000);
  };

  const willUnmount = (ctx) => {
    ctx._unsubscribe();
  };

  const didUpdate = (ctx) => {
    if (ctx.parallax != null) {
      ctx.parallax.setNativeProps({
        scrollEnabled: !ctx.state.isDragging,
      });
    }
  };

  e.didMount = didMount;
  e.willUnmount = willUnmount;
  e.didUpdate = didUpdate;
}
