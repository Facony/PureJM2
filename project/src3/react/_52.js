/*!
 * module 52
 * deps: [12,53,49,55,59,83,208]
 */
export default function __module_52__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  s = r(d[1]),
  l = (r(d[2]), r(d[3])),
  n = r(d[4]),
  o = r(d[5]),
  c = r(d[6]),
  h = l.forwardRef(function (h, y) {
    var z,
      f,
      p = h.onLayout,
      v = h.style,
      w = h.size,
      L = s(h, ["onLayout", "style", "size"]);
    switch (w) {
      case 'small':
        z = u.sizeSmall, f = 'small';
        break;
      case 'large':
        z = u.sizeLarge, f = 'large';
        break;
      default:
        z = {
          height: h.size,
          width: h.size
        };
    }
    var S = t({}, L, {
      ref: y,
      style: z,
      size: f
    });
    return l.createElement(o, {
      onLayout: p,
      style: n.compose(u.container, v)
    }, l.createElement(c, t({}, S, {
      styleAttr: 'Normal',
      indeterminate: !0
    })));
  });
h.displayName = 'ActivityIndicator', h.defaultProps = {
  animating: !0,
  color: null,
  hidesWhenStopped: !0,
  size: 'small'
};
var u = n.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  sizeSmall: {
    width: 20,
    height: 20
  },
  sizeLarge: {
    width: 36,
    height: 36
  }
});
m.exports = h;

}
