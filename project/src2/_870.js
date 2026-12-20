/*!
 * module 870
 * deps: [1,871,946,947]
 */
export default function __module_870__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.hoist = function (n) {
  return h(n);
};
var t = n(r(d[1])),
  o = r(d[2]),
  l = r(d[3]);
function u(n, t) {
  var o = "undefined" != typeof Symbol && n[Symbol.iterator] || n["@@iterator"];
  if (o) return (o = o.call(n)).next.bind(o);
  if (Array.isArray(n) || (o = f(n)) || t && n && "number" == typeof n.length) {
    o && (n = o);
    var l = 0;
    return function () {
      return l >= n.length ? {
        done: !0
      } : {
        done: !1,
        value: n[l++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function f(n, t) {
  if (n) {
    if ("string" == typeof n) return c(n, t);
    var o = Object.prototype.toString.call(n).slice(8, -1);
    return "Object" === o && n.constructor && (o = n.constructor.name), "Map" === o || "Set" === o ? Array.from(n) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? c(n, t) : void 0;
  }
}
function c(n, t) {
  (null == t || t > n.length) && (t = n.length);
  for (var o = 0, l = new Array(t); o < t; o++) l[o] = n[o];
  return l;
}
function s(n) {
  for (var t, f = [], c = {
      elementModel: null,
      context: n.init.context,
      parentStyles: n.styles,
      parent: null
    }, s = new o.TPhrasingCtor(c), h = [], b = u(n.children); !(t = b()).done;) {
    var p = t.value;
    p instanceof l.TTextCtor || p instanceof o.TPhrasingCtor ? h.push(p) : (h.length && (f.push(s), s.bindChildren(h), s = new o.TPhrasingCtor(c), h = []), f.push(p));
  }
  return h.length && (s.bindChildren(h), f.push(s)), n.bindChildren(f), n;
}
function h(n) {
  if (n instanceof l.TTextCtor) return n;
  if (n.bindChildren(n.children.map(h)), n instanceof o.TPhrasingCtor) for (var f, c = u(n.children); !(f = c()).done;) {
    if (f.value instanceof t.default) {
      var b = new t.default(n.cloneInitParams());
      return b.bindChildren(n.children), s(b);
    }
  } else if (n instanceof t.default) {
    if (n.children.length > 0) return s(n);
  }
  return n;
}
}
