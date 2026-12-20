/*!
 * module 970
 * deps: [971]
 */
export default function __module_970__(g,r,i,a,m,e,d) {
var t = this && this.__importDefault || function (t) {
  return t && t.__esModule ? t : {
    default: t
  };
};
Object.defineProperty(e, "__esModule", {
  value: !0
});
var n = t(r(d[0])),
  u = String.fromCodePoint || function (t) {
    var n = "";
    return t > 65535 && (t -= 65536, n += String.fromCharCode(t >>> 10 & 1023 | 55296), t = 56320 | 1023 & t), n += String.fromCharCode(t);
  };
e.default = function (t) {
  return t >= 55296 && t <= 57343 || t > 1114111 ? "\ufffd" : (t in n.default && (t = n.default[t]), u(t));
};

}
