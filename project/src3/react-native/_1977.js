/*!
 * module 1977
 * deps: [1,55,69,2]
 */
export default function __module_1977__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = t(r(d[1])),
  l = t(r(d[2])),
  n = r(d[3]),
  f = function (t) {
    var l = t.style,
      f = t.isDown;
    return o.default.createElement(n.View, {
      style: n.StyleSheet.flatten([u.triangle, l, f ? u.down : {}])
    });
  };
f.propTypes = {
  style: l.default.oneOfType([l.default.object, l.default.array]),
  isDown: l.default.bool
};
var u = n.StyleSheet.create({
    down: {
      transform: [{
        rotate: '180deg'
      }]
    },
    triangle: {
      width: 0,
      height: 0,
      backgroundColor: 'transparent',
      borderStyle: 'solid',
      borderLeftWidth: 8,
      borderRightWidth: 8,
      borderBottomWidth: 15,
      borderLeftColor: 'transparent',
      borderRightColor: 'transparent',
      borderBottomColor: 'white'
    }
  }),
  s = f;
e.default = s;
}
