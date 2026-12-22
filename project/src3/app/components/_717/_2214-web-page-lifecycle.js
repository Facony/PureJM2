/*!
 * module 2214
 * deps: [651]
 */
export default function __module_2214__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const lang = r(d[0]).lang;

  // 启动/年龄确认页生命周期：友情链接随机展示、自动登录、广告加载与设置失败提示。
  const didUpdate = (ctx, prevProps, prevState) => {
    const links = ctx.state.exchange_link;
    if (prevState.exchange_link.length === 0 && links.length > 0) {
      const count = links.length;
      ctx.setState({
        randomSix: links.slice(0, count),
      });
    }
  };

  const didMount = (ctx) => {
    const Setting = ctx.props.Setting;
    ctx.checkLogin();
    ctx.getInitialURL();
    ctx.getAdData();
    setTimeout(() => {
      if (Setting.info.length === 0) {
        alert(lang("獲取數據失敗，請退回重新選擇線路"));
      }
    }, 3000);
    if (g.exchange_link) {
      ctx.setState({
        exchange_link: g.exchange_link,
      });
    }
  };

  e.didUpdate = didUpdate;
  e.didMount = didMount;
}
