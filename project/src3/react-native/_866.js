/*!
 * module 866
 * deps: [865]
 */
export default function __module_866__(g,r,i,a,m,e,d) {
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
  o = this && this.__assign || function () {
    return (o = Object.assign || function (t) {
      for (var n, o = 1, u = arguments.length; o < u; o++) for (var c in n = arguments[o]) Object.prototype.hasOwnProperty.call(n, c) && (t[c] = n[c]);
      return t;
    }).apply(this, arguments);
  };
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.cloneNode = e.hasChildren = e.isDocument = e.isDirective = e.isComment = e.isText = e.isCDATA = e.isTag = e.Element = e.Document = e.NodeWithChildren = e.ProcessingInstruction = e.Comment = e.Text = e.DataNode = e.Node = void 0;
var u = r(d[0]),
  c = new Map([[u.ElementType.Tag, 1], [u.ElementType.Script, 1], [u.ElementType.Style, 1], [u.ElementType.Directive, 1], [u.ElementType.Text, 3], [u.ElementType.CDATA, 4], [u.ElementType.Comment, 8], [u.ElementType.Root, 9]]),
  l = function () {
    function t(t) {
      this.type = t, this.parent = null, this.prev = null, this.next = null, this.startIndex = null, this.endIndex = null;
    }
    return Object.defineProperty(t.prototype, "nodeType", {
      get: function () {
        var t;
        return null !== (t = c.get(this.type)) && void 0 !== t ? t : 1;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(t.prototype, "parentNode", {
      get: function () {
        return this.parent;
      },
      set: function (t) {
        this.parent = t;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(t.prototype, "previousSibling", {
      get: function () {
        return this.prev;
      },
      set: function (t) {
        this.prev = t;
      },
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(t.prototype, "nextSibling", {
      get: function () {
        return this.next;
      },
      set: function (t) {
        this.next = t;
      },
      enumerable: !1,
      configurable: !0
    }), t.prototype.cloneNode = function (t) {
      return void 0 === t && (t = !1), j(this, t);
    }, t;
  }();
e.Node = l;
var s = function (t) {
  function o(n, o) {
    var u = t.call(this, n) || this;
    return u.data = o, u;
  }
  return n(o, t), Object.defineProperty(o.prototype, "nodeValue", {
    get: function () {
      return this.data;
    },
    set: function (t) {
      this.data = t;
    },
    enumerable: !1,
    configurable: !0
  }), o;
}(l);
e.DataNode = s;
var p = function (t) {
  function o(n) {
    return t.call(this, u.ElementType.Text, n) || this;
  }
  return n(o, t), o;
}(s);
e.Text = p;
var f = function (t) {
  function o(n) {
    return t.call(this, u.ElementType.Comment, n) || this;
  }
  return n(o, t), o;
}(s);
e.Comment = f;
var h = function (t) {
  function o(n, o) {
    var c = t.call(this, u.ElementType.Directive, o) || this;
    return c.name = n, c;
  }
  return n(o, t), o;
}(s);
e.ProcessingInstruction = h;
var y = function (t) {
  function o(n, o) {
    var u = t.call(this, n) || this;
    return u.children = o, u;
  }
  return n(o, t), Object.defineProperty(o.prototype, "firstChild", {
    get: function () {
      var t;
      return null !== (t = this.children[0]) && void 0 !== t ? t : null;
    },
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(o.prototype, "lastChild", {
    get: function () {
      return this.children.length > 0 ? this.children[this.children.length - 1] : null;
    },
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(o.prototype, "childNodes", {
    get: function () {
      return this.children;
    },
    set: function (t) {
      this.children = t;
    },
    enumerable: !1,
    configurable: !0
  }), o;
}(l);
e.NodeWithChildren = y;
var b = function (t) {
  function o(n) {
    return t.call(this, u.ElementType.Root, n) || this;
  }
  return n(o, t), o;
}(y);
e.Document = b;
var v = function (t) {
  function o(n, o, c, l) {
    void 0 === c && (c = []), void 0 === l && (l = "script" === n ? u.ElementType.Script : "style" === n ? u.ElementType.Style : u.ElementType.Tag);
    var s = t.call(this, l, c) || this;
    return s.name = n, s.attribs = o, s;
  }
  return n(o, t), Object.defineProperty(o.prototype, "tagName", {
    get: function () {
      return this.name;
    },
    set: function (t) {
      this.name = t;
    },
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(o.prototype, "attributes", {
    get: function () {
      var t = this;
      return Object.keys(this.attribs).map(function (n) {
        var o, u;
        return {
          name: n,
          value: t.attribs[n],
          namespace: null === (o = t["x-attribsNamespace"]) || void 0 === o ? void 0 : o[n],
          prefix: null === (u = t["x-attribsPrefix"]) || void 0 === u ? void 0 : u[n]
        };
      });
    },
    enumerable: !1,
    configurable: !0
  }), o;
}(y);
function x(t) {
  return (0, u.isTag)(t);
}
function T(t) {
  return t.type === u.ElementType.CDATA;
}
function E(t) {
  return t.type === u.ElementType.Text;
}
function O(t) {
  return t.type === u.ElementType.Comment;
}
function P(t) {
  return t.type === u.ElementType.Directive;
}
function C(t) {
  return t.type === u.ElementType.Root;
}
function j(t, n) {
  var c;
  if (void 0 === n && (n = !1), E(t)) c = new p(t.data);else if (O(t)) c = new f(t.data);else if (x(t)) {
    var l = n ? N(t.children) : [],
      s = new v(t.name, o({}, t.attribs), l);
    l.forEach(function (t) {
      return t.parent = s;
    }), t["x-attribsNamespace"] && (s["x-attribsNamespace"] = o({}, t["x-attribsNamespace"])), t["x-attribsPrefix"] && (s["x-attribsPrefix"] = o({}, t["x-attribsPrefix"])), c = s;
  } else if (T(t)) {
    l = n ? N(t.children) : [];
    var j = new y(u.ElementType.CDATA, l);
    l.forEach(function (t) {
      return t.parent = j;
    }), c = j;
  } else if (C(t)) {
    l = n ? N(t.children) : [];
    var D = new b(l);
    l.forEach(function (t) {
      return t.parent = D;
    }), t["x-mode"] && (D["x-mode"] = t["x-mode"]), c = D;
  } else {
    if (!P(t)) throw new Error("Not implemented yet: " + t.type);
    var _ = new h(t.name, t.data);
    null != t["x-name"] && (_["x-name"] = t["x-name"], _["x-publicId"] = t["x-publicId"], _["x-systemId"] = t["x-systemId"]), c = _;
  }
  return c.startIndex = t.startIndex, c.endIndex = t.endIndex, c;
}
function N(t) {
  for (var n = t.map(function (t) {
      return j(t, !0);
    }), o = 1; o < n.length; o++) n[o].prev = n[o - 1], n[o - 1].next = n[o];
  return n;
}
e.Element = v, e.isTag = x, e.isCDATA = T, e.isText = E, e.isComment = O, e.isDirective = P, e.isDocument = C, e.hasChildren = function (t) {
  return Object.prototype.hasOwnProperty.call(t, "children");
}, e.cloneNode = j;
}
