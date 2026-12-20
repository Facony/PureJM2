/*!
 * module 977
 * deps: [864,976]
 */
export default function __module_977__(g,r,i,a,m,e,d) {
"use strict";

Object.defineProperty(e, "__esModule", {
  value: !0
}), e.getElementsByTagType = e.getElementsByTagName = e.getElementById = e.getElements = e.testElement = void 0;
var t = r(d[0]),
  n = r(d[1]),
  u = {
    tag_name: function (n) {
      return "function" == typeof n ? function (u) {
        return (0, t.isTag)(u) && n(u.name);
      } : "*" === n ? t.isTag : function (u) {
        return (0, t.isTag)(u) && u.name === n;
      };
    },
    tag_type: function (t) {
      return "function" == typeof t ? function (n) {
        return t(n.type);
      } : function (n) {
        return n.type === t;
      };
    },
    tag_contains: function (n) {
      return "function" == typeof n ? function (u) {
        return (0, t.isText)(u) && n(u.data);
      } : function (u) {
        return (0, t.isText)(u) && u.data === n;
      };
    }
  };
function o(n, u) {
  return "function" == typeof u ? function (o) {
    return (0, t.isTag)(o) && u(o.attribs[n]);
  } : function (o) {
    return (0, t.isTag)(o) && o.attribs[n] === u;
  };
}
function f(t, n) {
  return function (u) {
    return t(u) || n(u);
  };
}
function c(t) {
  var n = Object.keys(t).map(function (n) {
    var f = t[n];
    return Object.prototype.hasOwnProperty.call(u, n) ? u[n](f) : o(n, f);
  });
  return 0 === n.length ? null : n.reduce(f);
}
e.testElement = function (t, n) {
  var u = c(t);
  return !u || u(n);
}, e.getElements = function (t, u, o, f) {
  void 0 === f && (f = 1 / 0);
  var s = c(t);
  return s ? (0, n.filter)(s, u, o, f) : [];
}, e.getElementById = function (t, u, f) {
  return void 0 === f && (f = !0), Array.isArray(u) || (u = [u]), (0, n.findOne)(o("id", t), u, f);
}, e.getElementsByTagName = function (t, o, f, c) {
  return void 0 === f && (f = !0), void 0 === c && (c = 1 / 0), (0, n.filter)(u.tag_name(t), o, f, c);
}, e.getElementsByTagType = function (t, o, f, c) {
  return void 0 === f && (f = !0), void 0 === c && (c = 1 / 0), (0, n.filter)(u.tag_type(t), o, f, c);
};
}
