/*!
 * module 1563
 * deps: [2]
 */
export default function __module_1563__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var n = Object.assign || function (n) {
    for (var t = 1; t < arguments.length; t++) {
      var o = arguments[t];
      for (var c in o) Object.prototype.hasOwnProperty.call(o, c) && (n[c] = o[c]);
    }
    return n;
  },
  t = r(d[0]);
e.default = n({}, t.InteractionManager, {
  runAfterInteractions: function (n) {
    var o = !1,
      c = setTimeout(function () {
        o = !0, n();
      }, 10);
    t.InteractionManager.runAfterInteractions(function () {
      o || (clearTimeout(c), n());
    });
  }
});

}
