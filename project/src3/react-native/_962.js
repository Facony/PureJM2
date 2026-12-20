/*!
 * module 962
 * deps: [963,974,975,976,977,978,979,864]
 */
export default function __module_962__(g,r,i,a,m,e,d) {
"use strict";

var t = this && this.__createBinding || (Object.create ? function (t, n, o, u) {
    void 0 === u && (u = o), Object.defineProperty(t, u, {
      enumerable: !0,
      get: function () {
        return n[o];
      }
    });
  } : function (t, n, o, u) {
    void 0 === u && (u = o), t[u] = n[o];
  }),
  n = this && this.__exportStar || function (n, o) {
    for (var u in n) "default" === u || Object.prototype.hasOwnProperty.call(o, u) || t(o, n, u);
  };
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.hasChildren = e.isDocument = e.isComment = e.isText = e.isCDATA = e.isTag = void 0, n(r(d[0]), e), n(r(d[1]), e), n(r(d[2]), e), n(r(d[3]), e), n(r(d[4]), e), n(r(d[5]), e), n(r(d[6]), e);
var o = r(d[7]);
Object.defineProperty(e, "isTag", {
  enumerable: !0,
  get: function () {
    return o.isTag;
  }
}), Object.defineProperty(e, "isCDATA", {
  enumerable: !0,
  get: function () {
    return o.isCDATA;
  }
}), Object.defineProperty(e, "isText", {
  enumerable: !0,
  get: function () {
    return o.isText;
  }
}), Object.defineProperty(e, "isComment", {
  enumerable: !0,
  get: function () {
    return o.isComment;
  }
}), Object.defineProperty(e, "isDocument", {
  enumerable: !0,
  get: function () {
    return o.isDocument;
  }
}), Object.defineProperty(e, "hasChildren", {
  enumerable: !0,
  get: function () {
    return o.hasChildren;
  }
});
}
