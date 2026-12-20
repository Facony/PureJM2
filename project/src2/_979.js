/*!
 * module 979
 * deps: [963,977]
 */
export default function __module_979__(g,r,i,a,m,e,d) {
"use strict";

Object.defineProperty(e, "__esModule", {
  value: !0
}), e.getFeed = void 0;
var t = r(d[0]),
  n = r(d[1]);
function l(t) {
  var l,
    u = t.children,
    o = {
      type: "atom",
      items: (0, n.getElementsByTagName)("entry", u).map(function (t) {
        var n,
          l = t.children,
          u = {
            media: c(l)
          };
        f(u, "id", "id", l), f(u, "title", "title", l);
        var o = null === (n = v("link", l)) || void 0 === n ? void 0 : n.attribs.href;
        o && (u.link = o);
        var s = p("summary", l) || p("content", l);
        s && (u.description = s);
        var h = p("updated", l);
        return h && (u.pubDate = new Date(h)), u;
      })
    };
  f(o, "id", "id", u), f(o, "title", "title", u);
  var s = null === (l = v("link", u)) || void 0 === l ? void 0 : l.attribs.href;
  s && (o.link = s), f(o, "description", "subtitle", u);
  var h = p("updated", u);
  return h && (o.updated = new Date(h)), f(o, "author", "email", u, !0), o;
}
function u(t) {
  var l,
    u,
    o = null !== (u = null === (l = v("channel", t.children)) || void 0 === l ? void 0 : l.children) && void 0 !== u ? u : [],
    s = {
      type: t.name.substr(0, 3),
      id: "",
      items: (0, n.getElementsByTagName)("item", t.children).map(function (t) {
        var n = t.children,
          l = {
            media: c(n)
          };
        f(l, "id", "guid", n), f(l, "title", "title", n), f(l, "link", "link", n), f(l, "description", "description", n);
        var u = p("pubDate", n);
        return u && (l.pubDate = new Date(u)), l;
      })
    };
  f(s, "title", "title", o), f(s, "link", "link", o), f(s, "description", "description", o);
  var h = p("lastBuildDate", o);
  return h && (s.updated = new Date(h)), f(s, "author", "managingEditor", o, !0), s;
}
e.getFeed = function (t) {
  var n = v(h, t);
  return n ? "feed" === n.name ? l(n) : u(n) : null;
};
var o = ["url", "type", "lang"],
  s = ["fileSize", "bitrate", "framerate", "samplingrate", "channels", "duration", "height", "width"];
function c(t) {
  return (0, n.getElementsByTagName)("media:content", t).map(function (t) {
    for (var n = t.attribs, l = {
        medium: n.medium,
        isDefault: !!n.isDefault
      }, u = 0, c = o; u < c.length; u++) {
      n[f = c[u]] && (l[f] = n[f]);
    }
    for (var v = 0, p = s; v < p.length; v++) {
      var f;
      n[f = p[v]] && (l[f] = parseInt(n[f], 10));
    }
    return n.expression && (l.expression = n.expression), l;
  });
}
function v(t, l) {
  return (0, n.getElementsByTagName)(t, l, !0, 1)[0];
}
function p(l, u, o) {
  return void 0 === o && (o = !1), (0, t.textContent)((0, n.getElementsByTagName)(l, u, o, 1)).trim();
}
function f(t, n, l, u, o) {
  void 0 === o && (o = !1);
  var s = p(l, u, o);
  s && (t[n] = s);
}
function h(t) {
  return "rss" === t || "feed" === t || "rdf:RDF" === t;
}
}
