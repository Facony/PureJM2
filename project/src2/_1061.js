/*!
 * module 1061
 * deps: [1,58,1025]
 */
export default function __module_1061__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = (0, t(r(d[2])).default)(['resizeMode', 'tintColor', 'overlayColor']);
function o(t) {
  var n;
  switch (t) {
    case 'contain':
    case 'cover':
      n = t;
      break;
    case 'fill':
      n = 'stretch';
      break;
    case 'scale-down':
      n = 'contain';
      break;
    default:
      return null;
  }
  return {
    resizeMode: n
  };
}
var u = function (t, u) {
  var c = u ? o(u) : null;
  return (0, n.default)({}, l(t), c);
};
e.default = u;
}
