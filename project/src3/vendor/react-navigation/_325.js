/*!
 * module 325
 * deps: [8,270,25,26,36,38,35,326,327,329,69,55,277,59,83]
 */
export default function __module_325__(g,r,i,a,m,e,d) {
var t,
  n = r(d[0]),
  o = n(r(d[1])),
  s = n(r(d[2])),
  l = n(r(d[3])),
  u = n(r(d[4])),
  p = n(r(d[5])),
  c = n(r(d[6])),
  f = n(r(d[7]));
function h() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
r(d[8]);
var v = r(d[9]),
  y = r(d[10]),
  S = r(d[11]),
  R = r(d[12]),
  C = r(d[13]),
  _ = r(d[14]),
  w = 0,
  T = function (t) {
    (0, u.default)(y, t);
    var n,
      o,
      v = (n = y, o = h(), function () {
        var t,
          s = (0, c.default)(n);
        if (o) {
          var l = (0, c.default)(this).constructor;
          t = Reflect.construct(s, arguments, l);
        } else t = s.apply(this, arguments);
        return (0, p.default)(this, t);
      });
    function y(t) {
      var n;
      return (0, s.default)(this, y), n = v.call(this, t), y._confirmProps(t), n._identifier = w++, n;
    }
    return (0, l.default)(y, [{
      key: "getChildContext",
      value: function () {
        return {
          virtualizedList: null
        };
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        null != this.props.onDismiss && this.props.onDismiss();
      }
    }, {
      key: "UNSAFE_componentWillReceiveProps",
      value: function (t) {
        y._confirmProps(t);
      }
    }, {
      key: "render",
      value: function () {
        if (!0 !== this.props.visible) return null;
        var t = {
            backgroundColor: this.props.transparent ? 'transparent' : 'white'
          },
          n = this.props.animationType || 'none',
          o = this.props.presentationStyle;
        o || (o = 'fullScreen', this.props.transparent && (o = 'overFullScreen'));
        var s = this.props.children;
        return S.createElement(f.default, {
          animationType: n,
          presentationStyle: o,
          transparent: this.props.transparent,
          hardwareAccelerated: this.props.hardwareAccelerated,
          onRequestClose: this.props.onRequestClose,
          onShow: this.props.onShow,
          statusBarTranslucent: this.props.statusBarTranslucent,
          identifier: this._identifier,
          style: x.modal,
          onStartShouldSetResponder: this._shouldSetResponder,
          supportedOrientations: this.props.supportedOrientations,
          onOrientationChange: this.props.onOrientationChange
        }, S.createElement(R.Context.Provider, {
          value: null
        }, S.createElement(_, {
          style: [x.container, t]
        }, s)));
      }
    }, {
      key: "_shouldSetResponder",
      value: function () {
        return !0;
      }
    }], [{
      key: "_confirmProps",
      value: function (t) {
        t.presentationStyle && 'overFullScreen' !== t.presentationStyle && t.transparent && console.warn("Modal with '" + t.presentationStyle + "' presentation style and 'transparent' value is not supported.");
      }
    }]), y;
  }(S.Component);
T.defaultProps = {
  visible: !0,
  hardwareAccelerated: !1
}, T.contextTypes = {
  rootTag: y.number
}, T.childContextTypes = {
  virtualizedList: y.object
};
var k = v.getConstants().isRTL ? 'right' : 'left',
  x = C.create({
    modal: {
      position: 'absolute'
    },
    container: (t = {}, (0, o.default)(t, k, 0), (0, o.default)(t, "top", 0), (0, o.default)(t, "flex", 1), t)
  });
m.exports = T;

}
