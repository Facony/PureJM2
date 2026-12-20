/*!
 * module 1750
 * deps: []
 */
export default function __module_1750__(g,r,i,a,m,e,d) {
e.getArg = function (n, t, o) {
  if (t in n) return n[t];
  if (3 === arguments.length) return o;
  throw new Error('"' + t + '" is a required argument.');
};
var n = /^(?:([\w+\-.]+):)?\/\/(?:(\w+:\w+)@)?([\w.-]*)(?::(\d+))?(.*)$/,
  t = /^data:.+\,.+$/;
function o(t) {
  var o = t.match(n);
  return o ? {
    scheme: o[1],
    auth: o[2],
    host: o[3],
    port: o[4],
    path: o[5]
  } : null;
}
function u(n) {
  var t = '';
  return n.scheme && (t += n.scheme + ':'), t += '//', n.auth && (t += n.auth + '@'), n.host && (t += n.host), n.port && (t += ":" + n.port), n.path && (t += n.path), t;
}
function c(n) {
  var t = n,
    c = o(n);
  if (c) {
    if (!c.path) return n;
    t = c.path;
  }
  for (var l, h = e.isAbsolute(t), s = t.split(/\/+/), f = 0, p = s.length - 1; p >= 0; p--) '.' === (l = s[p]) ? s.splice(p, 1) : '..' === l ? f++ : f > 0 && ('' === l ? (s.splice(p + 1, f), f = 0) : (s.splice(p, 2), f--));
  return '' === (t = s.join('/')) && (t = h ? '/' : '.'), c ? (c.path = t, u(c)) : t;
}
function l(n, l) {
  "" === n && (n = "."), "" === l && (l = ".");
  var h = o(l),
    s = o(n);
  if (s && (n = s.path || '/'), h && !h.scheme) return s && (h.scheme = s.scheme), u(h);
  if (h || l.match(t)) return l;
  if (s && !s.host && !s.path) return s.host = l, u(s);
  var f = '/' === l.charAt(0) ? l : c(n.replace(/\/+$/, '') + '/' + l);
  return s ? (s.path = f, u(s)) : f;
}
e.urlParse = o, e.urlGenerate = u, e.normalize = c, e.join = l, e.isAbsolute = function (t) {
  return '/' === t.charAt(0) || n.test(t);
}, e.relative = function (n, t) {
  "" === n && (n = "."), n = n.replace(/\/$/, '');
  for (var o = 0; 0 !== t.indexOf(n + '/');) {
    var u = n.lastIndexOf("/");
    if (u < 0) return t;
    if ((n = n.slice(0, u)).match(/^([^\/]+:\/)?\/*$/)) return t;
    ++o;
  }
  return Array(o + 1).join("../") + t.substr(n.length + 1);
};
var h = !('__proto__' in Object.create(null));
function s(n) {
  return n;
}
function f(n) {
  if (!n) return !1;
  var t = n.length;
  if (t < 9) return !1;
  if (95 !== n.charCodeAt(t - 1) || 95 !== n.charCodeAt(t - 2) || 111 !== n.charCodeAt(t - 3) || 116 !== n.charCodeAt(t - 4) || 111 !== n.charCodeAt(t - 5) || 114 !== n.charCodeAt(t - 6) || 112 !== n.charCodeAt(t - 7) || 95 !== n.charCodeAt(t - 8) || 95 !== n.charCodeAt(t - 9)) return !1;
  for (var o = t - 10; o >= 0; o--) if (36 !== n.charCodeAt(o)) return !1;
  return !0;
}
function p(n, t) {
  return n === t ? 0 : null === n ? 1 : null === t ? -1 : n > t ? 1 : -1;
}
e.toSetString = h ? s : function (n) {
  return f(n) ? '$' + n : n;
}, e.fromSetString = h ? s : function (n) {
  return f(n) ? n.slice(1) : n;
}, e.compareByOriginalPositions = function (n, t, o) {
  var u = p(n.source, t.source);
  return 0 !== u ? u : 0 != (u = n.originalLine - t.originalLine) ? u : 0 != (u = n.originalColumn - t.originalColumn) || o ? u : 0 != (u = n.generatedColumn - t.generatedColumn) ? u : 0 != (u = n.generatedLine - t.generatedLine) ? u : p(n.name, t.name);
}, e.compareByGeneratedPositionsDeflated = function (n, t, o) {
  var u = n.generatedLine - t.generatedLine;
  return 0 !== u ? u : 0 != (u = n.generatedColumn - t.generatedColumn) || o ? u : 0 !== (u = p(n.source, t.source)) ? u : 0 != (u = n.originalLine - t.originalLine) ? u : 0 != (u = n.originalColumn - t.originalColumn) ? u : p(n.name, t.name);
}, e.compareByGeneratedPositionsInflated = function (n, t) {
  var o = n.generatedLine - t.generatedLine;
  return 0 !== o ? o : 0 != (o = n.generatedColumn - t.generatedColumn) ? o : 0 !== (o = p(n.source, t.source)) ? o : 0 != (o = n.originalLine - t.originalLine) ? o : 0 != (o = n.originalColumn - t.originalColumn) ? o : p(n.name, t.name);
}, e.parseSourceMapInput = function (n) {
  return JSON.parse(n.replace(/^\)]}'[^\n]*\n/, ''));
}, e.computeSourceURL = function (n, t, h) {
  if (t = t || '', n && ('/' !== n[n.length - 1] && '/' !== t[0] && (n += '/'), t = n + t), h) {
    var s = o(h);
    if (!s) throw new Error("sourceMapURL could not be parsed");
    if (s.path) {
      var f = s.path.lastIndexOf('/');
      f >= 0 && (s.path = s.path.substring(0, f + 1));
    }
    t = l(u(s), t);
  }
  return c(t);
};

}
