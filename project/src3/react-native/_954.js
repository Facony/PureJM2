/*!
 * module 954
 * deps: [955,864,956,865,961,962]
 */
export default function __module_954__(g,r,i,a,m,e,d) {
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
  n = this && this.__setModuleDefault || (Object.create ? function (t, n) {
    Object.defineProperty(t, "default", {
      enumerable: !0,
      value: n
    });
  } : function (t, n) {
    t.default = n;
  }),
  o = this && this.__importStar || function (o) {
    if (o && o.__esModule) return o;
    var u = {};
    if (null != o) for (var l in o) "default" !== l && Object.prototype.hasOwnProperty.call(o, l) && t(u, o, l);
    return n(u, o), u;
  },
  u = this && this.__exportStar || function (n, o) {
    for (var u in n) "default" === u || Object.prototype.hasOwnProperty.call(o, u) || t(o, n, u);
  },
  l = this && this.__importDefault || function (t) {
    return t && t.__esModule ? t : {
      default: t
    };
  };
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.RssHandler = e.DefaultHandler = e.DomUtils = e.ElementType = e.Tokenizer = e.createDomStream = e.parseDOM = e.parseDocument = e.DomHandler = e.Parser = void 0;
var c = r(d[0]);
Object.defineProperty(e, "Parser", {
  enumerable: !0,
  get: function () {
    return c.Parser;
  }
});
var f = r(d[1]);
function s(t, n) {
  var o = new f.DomHandler(void 0, n);
  return new c.Parser(o, n).end(t), o.root;
}
Object.defineProperty(e, "DomHandler", {
  enumerable: !0,
  get: function () {
    return f.DomHandler;
  }
}), Object.defineProperty(e, "DefaultHandler", {
  enumerable: !0,
  get: function () {
    return f.DomHandler;
  }
}), e.parseDocument = s, e.parseDOM = function (t, n) {
  return s(t, n).children;
}, e.createDomStream = function (t, n, o) {
  var u = new f.DomHandler(t, n, o);
  return new c.Parser(u, n);
};
var p = r(d[2]);
Object.defineProperty(e, "Tokenizer", {
  enumerable: !0,
  get: function () {
    return l(p).default;
  }
});
var b = o(r(d[3]));
e.ElementType = b, u(r(d[4]), e), e.DomUtils = o(r(d[5]));
var D = r(d[4]);
Object.defineProperty(e, "RssHandler", {
  enumerable: !0,
  get: function () {
    return D.FeedHandler;
  }
});
}
