/*!
 * module 1944
 * deps: [1,58,456,55,69,2,1922,1943,1938]
 */
export default function __module_1944__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])),
  o = t(r(d[2])),
  s = t(r(d[3])),
  n = t(r(d[4])),
  u = r(d[5]),
  f = r(d[6]),
  c = t(r(d[7])),
  y = t(r(d[8]));
function h(t) {
  var n = t.size,
    f = t.style,
    h = t.underlayColor,
    P = t.onPress,
    b = t.onLongPress,
    w = t.source,
    v = (0, o.default)(t, ["size", "style", "underlayColor", "onPress", "onLongPress", "source"]);
  return s.default.createElement(u.TouchableHighlight, {
    style: u.StyleSheet.flatten([p.accessory, {
      width: n,
      height: n,
      borderRadius: n / 2
    }, f]),
    underlayColor: h,
    onPress: P,
    onLongPress: b
  }, s.default.createElement(u.View, null, w ? s.default.createElement(c.default, (0, l.default)({
    style: {
      width: n,
      height: n,
      borderRadius: n / 2
    }
  }, v)) : s.default.createElement(y.default, (0, l.default)({
    size: .8 * n
  }, v))));
}
h.defaultProps = {
  size: 10,
  name: 'mode-edit',
  type: 'material',
  color: '#fff',
  underlayColor: '#000'
}, h.propTypes = {
  size: n.default.number,
  name: n.default.string,
  type: n.default.string,
  color: n.default.string,
  underlayColor: n.default.string,
  style: n.default.oneOfType([n.default.object, n.default.array]),
  onPress: n.default.func
};
var p = u.StyleSheet.create({
    accessory: (0, l.default)({
      position: 'absolute',
      bottom: 0,
      right: 0,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#aaa'
    }, u.Platform.select({
      android: {
        elevation: 1
      },
      default: {
        shadowColor: '#000',
        shadowOffset: {
          width: 1,
          height: 1
        },
        shadowRadius: 2,
        shadowOpacity: .5
      }
    }))
  }),
  P = (0, f.withTheme)(h, 'AvatarAccessory');
e.default = P;
}
