/*!
 * module 980
 * deps: [1,155,156,161,556,157,159,162,864,863]
 */
export default function __module_980__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  s = t(r(d[5])),
  c = t(r(d[6])),
  f = t(r(d[7])),
  h = r(d[8]),
  v = r(d[9]);
function y(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = p(t)) || n && t && "number" == typeof t.length) {
    o && (t = o);
    var l = 0;
    return function () {
      return l >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[l++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function p(t, n) {
  if (t) {
    if ("string" == typeof t) return b(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? b(t, n) : void 0;
  }
}
function b(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, l = new Array(n); o < n; o++) l[o] = t[o];
  return l;
}
function T() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var k = function (t) {
  (0, s.default)(k, t);
  var h,
    p,
    b = (h = k, p = T(), function () {
      var t,
        n = (0, f.default)(h);
      if (p) {
        var o = (0, f.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function k(t) {
    var o;
    (0, n.default)(this, k), (o = b.call(this, void 0, t, void 0)).ignoredTagsCount = -1;
    for (var u, s = {}, c = y(t.ignoredTags || []); !(u = c()).done;) {
      s[u.value] = !0;
    }
    o.ignoredTags = s, o.visitors = t.visitors || {};
    var f = o.isIgnored.bind((0, l.default)(o));
    return t.ignoreNode && (o.isIgnored = function (n) {
      return f(n) || t.ignoreNode(n, o.tagStack[o.tagStack.length - 1]);
    }), o;
  }
  return (0, o.default)(k, [{
    key: "isIgnored",
    value: function (t) {
      return this.ignoredTags[t.name] || this.ignoredTagsCount > -1;
    }
  }, {
    key: "addNode",
    value: function (t) {
      var n, o;
      !0 === this.isIgnored(t) ? (0, v.isDomElement)(t) && this.ignoredTagsCount++ : ((0, u.default)((0, f.default)(k.prototype), "addNode", this).call(this, t), (0, v.isDomText)(t) && (null == (n = (o = this.visitors).onText) || n.call(o, t)));
    }
  }, {
    key: "ontext",
    value: function (t) {
      this.ignoredTagsCount < 0 && (0, u.default)((0, f.default)(k.prototype), "ontext", this).call(this, t);
    }
  }, {
    key: "onopentag",
    value: function (t, n) {
      (0, u.default)((0, f.default)(k.prototype), "onopentag", this).call(this, t, n);
    }
  }, {
    key: "onclosetag",
    value: function () {
      var t, n;
      null == (t = (n = this.visitors).onElement) || t.call(n, this.tagStack[this.tagStack.length - 1]), (0, u.default)((0, f.default)(k.prototype), "onclosetag", this).call(this), this.ignoredTagsCount > -1 && this.ignoredTagsCount--;
    }
  }, {
    key: "onend",
    value: function () {
      var t, n;
      null == (t = (n = this.visitors).onDocument) || t.call(n, this.root);
    }
  }]), k;
}(h.DomHandler);
e.default = k;
}
