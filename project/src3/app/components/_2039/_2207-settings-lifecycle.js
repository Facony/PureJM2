/*!
 * module 2207
 * deps: []
 */
export default function __module_2207__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });

  // 设置页生命周期：挂载标记、图源与广告数据加载、退出登录完成同步会员信息。
  const didMount = (ctx) => {
    ctx._isMounted = true;
    ctx.getShunt();
    ctx.getAdData({
      type: "link",
      group: "exchange_link",
      v: g.ad_cache_version,
    });
  };

  const willUnmount = (ctx) => {
    ctx._isMounted = false;
  };

  const didUpdate = (ctx, prevProps) => {
    const Logout = ctx.props.Logout;
    const setMemberInfo = ctx.props.setMemberInfo;
    if (prevProps.Logout.isLoading === true && Logout.isLoading) {
      setMemberInfo({});
    }
  };

  e.didMount = didMount;
  e.willUnmount = willUnmount;
  e.didUpdate = didUpdate;
}
