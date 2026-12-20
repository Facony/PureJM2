/*!
 * module 944
 * deps: []
 */
export default function __module_944__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = {
  anchor: !1,
  edits: 'none',
  lang: 'en',
  olNestLevel: -1,
  ulNestLevel: -1,
  direction: 'ltr',
  extend: function () {
    return Object.create(this);
  },
  toString: function () {
    var t = 'Markers {\n';
    for (var n in this) {
      var o = this[n];
      'function' != typeof o && (t += "  " + n + ": " + JSON.stringify(o) + "\n");
    }
    return t + '}';
  }
};
e.default = t;
}
