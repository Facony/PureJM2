/*!
 * module 452
 * deps: [450]
 */
export default function __module_452__(g,r,i,a,m,e,d) {
var t = r(d[0]);
m.exports = function (o, n) {
  if (o) {
    if ("string" == typeof o) return t(o, n);
    var s = Object.prototype.toString.call(o).slice(8, -1);
    return "Object" === s && o.constructor && (s = o.constructor.name), "Map" === s || "Set" === s ? Array.from(o) : "Arguments" === s || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(s) ? t(o, n) : void 0;
  }
}, m.exports.default = m.exports, m.exports.__esModule = !0;
}
