/*!
 * module 1855
 * deps: [1856,1857]
 */
export default function __module_1855__(g,r,i,a,m,e,d) {
"use strict";

var t = this && this.__createBinding || (Object.create ? function (t, n, u, o) {
    void 0 === o && (o = u), Object.defineProperty(t, o, {
      enumerable: !0,
      get: function () {
        return n[u];
      }
    });
  } : function (t, n, u, o) {
    void 0 === o && (o = u), t[o] = n[u];
  }),
  n = this && this.__exportStar || function (n, u) {
    for (var o in n) "default" === o || Object.prototype.hasOwnProperty.call(u, o) || t(u, n, o);
  },
  u = this && this.__importDefault || function (t) {
    return t && t.__esModule ? t : {
      default: t
    };
  };
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.stringify = e.parse = void 0, n(r(d[0]), e);
var o = r(d[0]);
Object.defineProperty(e, "parse", {
  enumerable: !0,
  get: function () {
    return u(o).default;
  }
});
var f = r(d[1]);
Object.defineProperty(e, "stringify", {
  enumerable: !0,
  get: function () {
    return u(f).default;
  }
});
}
