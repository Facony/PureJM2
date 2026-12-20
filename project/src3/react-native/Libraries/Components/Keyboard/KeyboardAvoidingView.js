/*!
 * module 322
 * deps: [12,53,25,26,36,38,35,287,289,49,55,59,83]
 */
export default function __module_322__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  s = r(d[3]),
  u = r(d[4]),
  c = r(d[5]),
  l = r(d[6]);
function f() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var h = r(d[7]),
  y = r(d[8]),
  v = (r(d[9]), r(d[10])),
  b = r(d[11]),
  p = r(d[12]),
  _ = function (_) {
    u(w, _);
    var k,
      L,
      R = (k = w, L = f(), function () {
        var t,
          n = l(k);
        if (L) {
          var o = l(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return c(this, t);
      });
    function w(t) {
      var n;
      return o(this, w), (n = R.call(this, t))._frame = null, n._subscriptions = [], n._initialFrameHeight = 0, n._onKeyboardChange = function (t) {
        if (null != t) {
          var o = t.duration,
            s = t.easing,
            u = t.endCoordinates,
            c = n._relativeKeyboardHeight(u);
          n.state.bottom !== c && (o && s && y.configureNext({
            duration: o > 10 ? o : 10,
            update: {
              duration: o > 10 ? o : 10,
              type: y.Types[s] || 'keyboard'
            }
          }), n.setState({
            bottom: c
          }));
        } else n.setState({
          bottom: 0
        });
      }, n._onLayout = function (t) {
        n._frame = t.nativeEvent.layout, n._initialFrameHeight || (n._initialFrameHeight = n._frame.height);
      }, n.state = {
        bottom: 0
      }, n.viewRef = v.createRef(), n;
    }
    return s(w, [{
      key: "_relativeKeyboardHeight",
      value: function (t) {
        var n = this._frame;
        if (!n || !t) return 0;
        var o = t.screenY - this.props.keyboardVerticalOffset;
        return Math.max(n.y + n.height - o, 0);
      }
    }, {
      key: "componentDidMount",
      value: function () {
        this._subscriptions = [h.addListener('keyboardDidHide', this._onKeyboardChange), h.addListener('keyboardDidShow', this._onKeyboardChange)];
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        this._subscriptions.forEach(function (t) {
          t.remove();
        });
      }
    }, {
      key: "render",
      value: function () {
        var o = this.props,
          s = o.behavior,
          u = o.children,
          c = o.contentContainerStyle,
          l = o.enabled,
          f = (o.keyboardVerticalOffset, o.style),
          h = n(o, ["behavior", "children", "contentContainerStyle", "enabled", "keyboardVerticalOffset", "style"]),
          y = l ? this.state.bottom : 0;
        switch (s) {
          case 'height':
            var _;
            return null != this._frame && this.state.bottom > 0 && (_ = {
              height: this._initialFrameHeight - y,
              flex: 0
            }), v.createElement(p, t({
              ref: this.viewRef,
              style: b.compose(f, _),
              onLayout: this._onLayout
            }, h), u);
          case 'position':
            return v.createElement(p, t({
              ref: this.viewRef,
              style: f,
              onLayout: this._onLayout
            }, h), v.createElement(p, {
              style: b.compose(c, {
                bottom: y
              })
            }, u));
          case 'padding':
            return v.createElement(p, t({
              ref: this.viewRef,
              style: b.compose(f, {
                paddingBottom: y
              }),
              onLayout: this._onLayout
            }, h), u);
          default:
            return v.createElement(p, t({
              ref: this.viewRef,
              onLayout: this._onLayout,
              style: f
            }, h), u);
        }
      }
    }]), w;
  }(v.Component);
_.defaultProps = {
  enabled: !0,
  keyboardVerticalOffset: 0
}, m.exports = _;

}
