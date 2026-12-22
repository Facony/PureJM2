/*!
 * module 2203
 * deps: []
 */
export default function __module_2203__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });

  // 每日签到弹层生命周期：登录状态变化或首次挂载时加载签到数据。
  const didUpdate = (ctx, prevProps) => {
    const Member = ctx.props.Member;
    if (prevProps.Member.isLogin !== Member.isLogin) {
      ctx.getSignList();
    }
  };

  const didMount = (ctx) => {
    const Member = ctx.props.Member;
    if (Member.isLogin && ctx.state.signList.length === 0) {
      ctx.getSignList();
    }
  };

  e.didUpdate = didUpdate;
  e.didMount = didMount;
}
