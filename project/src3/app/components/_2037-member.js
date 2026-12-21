/*!
 * module 2037
 * deps: [1,155,156,157,159,162,55,2,410,1653,651,718]
 */
export default function __module_2037__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    reactRedux = r(d[8]),
    MemberComments = interopDefault(r(d[9])),
    lang = r(d[10]).lang,
    windowDimensions = interopDefault(r(d[11]));

  // 个人主页内嵌的会员评论区：已登录时展示评论组件，否则提示先登录。
  class MemberCommentsPanel extends React.Component {
    componentDidMount() {}

    render() {
      var member = this.props.Member;
      if (member.isLogin) {
        return React.createElement(MemberComments.default, {
          scrollEnabled: false,
          hideReplyInput: true,
          hideFooter: true,
          uid: member.memberInfo.uid,
          commentOpenModal: true,
          isMemberSite: true,
        });
      }
      return React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            height: 0.4 * windowDimensions.default.window.height,
            backgroundColor: "white",
          },
        },
        React.createElement(
          ReactNative.Text,
          {
            style: {
              fontSize: 16,
            },
          },
          lang("請先登入")
        )
      );
    }
  }

  var MemberCommentsPanelContainer = reactRedux.connect(function (state) {
    return {
      Member: state.Member,
    };
  }, {})(MemberCommentsPanel);
  e.default = MemberCommentsPanelContainer;
}