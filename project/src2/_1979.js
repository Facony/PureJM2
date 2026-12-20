/*!
 * module 1979
 * deps: [1,58,155,156,157,159,162,55,2,1922,69]
 */
export default function __module_1979__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.BottomSheet = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  f = t(r(d[5])),
  c = t(r(d[6])),
  s = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = v(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var c = u ? Object.getOwnPropertyDescriptor(t, f) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, f, c) : l[f] = t[f];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[7])),
  p = r(d[8]),
  y = r(d[9]),
  h = t(r(d[10]));
function v(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (v = function (t) {
    return t ? o : n;
  })(t);
}
function b() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var w = function (t) {
  (0, u.default)(w, t);
  var y,
    h,
    v = (y = w, h = b(), function () {
      var t,
        n = (0, c.default)(y);
      if (h) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function w(t) {
    var n;
    return (0, o.default)(this, w), (n = v.call(this, t)).onLayout = function (t) {
      return n.setState({
        listHeight: t.nativeEvent.layout.height
      });
    }, n.state = {
      listHeight: void 0
    }, n;
  }
  return (0, l.default)(w, [{
    key: "render",
    value: function () {
      var t = this.state.listHeight,
        o = this.props,
        l = o.isVisible,
        u = o.modalProps,
        f = o.children,
        c = t < 300 ? t : 300;
      return s.default.createElement(p.Modal, (0, n.default)({
        animationType: "slide",
        transparent: !0,
        visible: l
      }, u), s.default.createElement(p.SafeAreaView, {
        style: P.safeAreaView
      }, s.default.createElement(p.View, {
        style: P.modalView
      }, s.default.createElement(p.View, {
        style: (P.listContainer, {
          maxHeight: c
        }),
        onLayout: this.onLayout
      }, s.default.createElement(p.ScrollView, null, f)))));
    }
  }]), w;
}(s.Component);
e.BottomSheet = w;
var P = p.StyleSheet.create({
  safeAreaView: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)'
  },
  modalView: {
    flex: 1,
    flexDirection: 'column-reverse'
  },
  listContainer: {
    backgroundColor: 'white'
  }
});
w.defaultProps = {
  modalProps: {},
  isVisible: !1
}, w.propTypes = {
  modalProps: h.default.object,
  isVisible: h.default.bool
};
var V = (0, y.withTheme)(w, 'BottomSheet');
e.default = V;
}
