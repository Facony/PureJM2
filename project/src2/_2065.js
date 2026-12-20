/*!
 * module 2065
 * deps: [55,2]
 */
export default function __module_2065__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var c = o(n);
    if (c && c.has(t)) return c.get(t);
    var l = {},
      u = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var f in t) if ("default" !== f && Object.prototype.hasOwnProperty.call(t, f)) {
      var p = u ? Object.getOwnPropertyDescriptor(t, f) : null;
      p && (p.get || p.set) ? Object.defineProperty(l, f, p) : l[f] = t[f];
    }
    l.default = t, c && c.set(t, l);
    return l;
  }(r(d[0])),
  n = r(d[1]);
function o(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    c = new WeakMap();
  return (o = function (t) {
    return t ? c : n;
  })(t);
}
var c = n.StyleSheet.create({
  buttonText: {
    color: '#2c2c2c',
    textAlign: 'left',
    fontSize: 16,
    fontWeight: 'bold',
    textAlignVertical: 'center'
  },
  button: {
    height: 50,
    backgroundColor: 'white',
    padding: 10,
    flexDirection: 'row'
  },
  icon: {
    width: 28,
    height: 28,
    marginLeft: 10,
    marginRight: 30
  }
});
e.default = function (o) {
  var l = o.buttonStyle,
    u = o.onPress,
    f = o.iconSrc,
    p = o.textStyle,
    y = o.children;
  return t.createElement(n.TouchableOpacity, {
    activeOpacity: .5,
    style: [c.button, l],
    onPress: u
  }, t.createElement(n.Image, {
    style: c.icon,
    source: f
  }), t.createElement(n.Text, {
    style: [c.buttonText, p]
  }, y));
};
}
