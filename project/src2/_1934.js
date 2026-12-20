/*!
 * module 1934
 * deps: [1,1539,1535,1533,1531,1529,1527,1519,1517,1523,810,1537,1521,1515,1525]
 */
export default function __module_1934__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.registerCustomIconType = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  c = t(r(d[3])),
  o = t(r(d[4])),
  l = t(r(d[5])),
  s = t(r(d[6])),
  f = t(r(d[7])),
  p = t(r(d[8])),
  y = t(r(d[9])),
  v = t(r(d[10])),
  w = t(r(d[11])),
  _ = t(r(d[12])),
  h = t(r(d[13])),
  O = t(r(d[14])),
  b = {};
e.registerCustomIconType = function (t, n) {
  b[t] = n;
};
e.default = function (t) {
  switch (t) {
    case 'zocial':
      return n.default;
    case 'octicon':
      return u.default;
    case 'material':
      return c.default;
    case 'material-community':
      return o.default;
    case 'ionicon':
      return l.default;
    case 'foundation':
      return s.default;
    case 'evilicon':
      return f.default;
    case 'entypo':
      return p.default;
    case 'font-awesome':
      return y.default;
    case 'font-awesome-5':
      return v.default;
    case 'simple-line-icon':
      return w.default;
    case 'feather':
      return _.default;
    case 'antdesign':
    case 'ant-design':
      return h.default;
    case 'fontisto':
      return O.default;
    default:
      return Object.prototype.hasOwnProperty.call(b, t) ? b[t] : c.default;
  }
};
}
