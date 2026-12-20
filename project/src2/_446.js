/*!
 * module 446
 * deps: []
 */
export default function __module_446__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.customAlphabet = e.nanoid = void 0;
e.customAlphabet = function (n, t) {
  return function () {
    for (var o = '', u = t; u--;) o += n[Math.random() * n.length | 0];
    return o;
  };
};
e.nanoid = function () {
  for (var n = '', t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21; t--;) n += "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[64 * Math.random() | 0];
  return n;
};
}
