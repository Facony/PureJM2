/*!
 * module 1872
 * deps: [1,55,1873,1892]
 */
export default function __module_1872__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])),
  u = r(d[2]),
  n = t(r(d[3])),
  c = function (t) {
    switch (t.headerType) {
      case 'TabbedHeader':
        return l.default.createElement(u.TabbedHeader, t);
      case 'AvatarHeader':
        return l.default.createElement(u.AvatarHeader, t);
      case 'DetailsHeader':
        return l.default.createElement(u.DetailsHeader, t);
      default:
        return l.default.createElement(n.default, t);
    }
  };
e.default = c;
}
