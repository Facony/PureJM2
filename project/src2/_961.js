/*!
 * module 961
 * deps: [864,962,955]
 */
export default function __module_961__(g,r,i,a,m,e,d) {
"use strict";

var t,
  n = this && this.__extends || (t = function (n, o) {
    return (t = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, n) {
      t.__proto__ = n;
    } || function (t, n) {
      for (var o in n) Object.prototype.hasOwnProperty.call(n, o) && (t[o] = n[o]);
    })(n, o);
  }, function (n, o) {
    if ("function" != typeof o && null !== o) throw new TypeError("Class extends value " + String(o) + " is not a constructor or null");
    function u() {
      this.constructor = n;
    }
    t(n, o), n.prototype = null === o ? Object.create(o) : (u.prototype = o.prototype, new u());
  }),
  o = this && this.__importDefault || function (t) {
    return t && t.__esModule ? t : {
      default: t
    };
  };
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.parseFeed = e.FeedHandler = e.getFeed = void 0;
var u = o(r(d[0])),
  l = r(d[1]);
Object.defineProperty(e, "getFeed", {
  enumerable: !0,
  get: function () {
    return l.getFeed;
  }
});
var c = r(d[2]),
  f = function (t) {
    function o(n, o) {
      return "object" == typeof n && (o = n = void 0), t.call(this, n, o) || this;
    }
    return n(o, t), o.prototype.onend = function () {
      var t = (0, l.getFeed)(this.dom);
      t ? (this.feed = t, this.handleCallback(null)) : this.handleCallback(new Error("couldn't find root of feed"));
    }, o;
  }(u.default);
e.FeedHandler = f, e.parseFeed = function (t, n) {
  void 0 === n && (n = {
    xmlMode: !0
  });
  var o = new u.default(null, n);
  return new c.Parser(o, n).end(t), (0, l.getFeed)(o.dom);
};
}
