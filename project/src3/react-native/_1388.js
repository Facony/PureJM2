/*!
 * module 1388
 * deps: [1,459,440,55,1389,1384]
 */
export default function __module_1388__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var n = (0, o.useContext)(c.default),
    u = n.remoteErrorView,
    f = n.remoteLoadingView,
    s = p(t),
    v = s.resolvedHTML;
  if (s.error) return u.call(null, t.source);
  if (null === v) return f.call(null, t.source);
  return o.default.createElement(l.default, {
    document: v,
    baseUrl: t.source.uri
  });
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = f(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var s = l ? Object.getOwnPropertyDescriptor(t, c) : null;
      s && (s.get || s.set) ? Object.defineProperty(o, c, s) : o[c] = t[c];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5]));
function f(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (f = function (t) {
    return t ? u : n;
  })(t);
}
var s = {
  error: !0,
  resolvedHTML: null
};
function p(t) {
  var l = t.source,
    c = t.onHTMLLoaded,
    f = (0, o.useState)({
      error: !1,
      resolvedHTML: null
    }),
    p = (0, n.default)(f, 2),
    v = p[0],
    b = p[1],
    h = v.error;
  return (0, o.useEffect)(function () {
    var t,
      n,
      o,
      c,
      f,
      p,
      v,
      y = !1;
    return h || (b({
      error: !1,
      resolvedHTML: null
    }), (t = l.uri, n = {
      body: l.body,
      headers: l.headers,
      method: l.method
    }, u.default.async(function (l) {
      for (;;) switch (l.prev = l.next) {
        case 0:
          return o = n.body, c = n.headers, f = n.method, l.next = 3, u.default.awrap(fetch(t, {
            body: o,
            headers: c,
            method: f
          }));
        case 3:
          if (!(p = l.sent).ok) {
            l.next = 9;
            break;
          }
          return l.next = 7, u.default.awrap(p.text());
        case 7:
          return v = l.sent, l.abrupt("return", {
            resolvedHTML: v,
            error: !1
          });
        case 9:
          return l.abrupt("return", s);
        case 10:
        case "end":
          return l.stop();
      }
    }, null, null, null, Promise)).then(function (t) {
      !y && b(t);
    }).catch(function () {
      !y && b(s);
    })), function () {
      y = !0;
    };
  }, [h, l.uri, l.body, l.headers, l.method]), (0, o.useEffect)(function () {
    v.resolvedHTML && (null == c || c.call(null, v.resolvedHTML));
  }, [v.resolvedHTML, c]), v;
}

}
