/*!
 * module 1839
 * deps: [1840,1846]
 */
export default function __module_1839__(g,r,i,a,m,e,d) {
"use strict";

Object.defineProperty(e, "__esModule", {
  value: !0
}), e.decodeXMLStrict = e.decodeHTML5Strict = e.decodeHTML4Strict = e.decodeHTML5 = e.decodeHTML4 = e.decodeHTMLStrict = e.decodeHTML = e.decodeXML = e.encodeHTML5 = e.encodeHTML4 = e.escapeUTF8 = e.escape = e.encodeNonAsciiHTML = e.encodeHTML = e.encodeXML = e.encode = e.decodeStrict = e.decode = void 0;
var t = r(d[0]),
  c = r(d[1]);
e.decode = function (c, n) {
  return (!n || n <= 0 ? t.decodeXML : t.decodeHTML)(c);
}, e.decodeStrict = function (c, n) {
  return (!n || n <= 0 ? t.decodeXML : t.decodeHTMLStrict)(c);
}, e.encode = function (t, n) {
  return (!n || n <= 0 ? c.encodeXML : c.encodeHTML)(t);
};
var n = r(d[1]);
Object.defineProperty(e, "encodeXML", {
  enumerable: !0,
  get: function () {
    return n.encodeXML;
  }
}), Object.defineProperty(e, "encodeHTML", {
  enumerable: !0,
  get: function () {
    return n.encodeHTML;
  }
}), Object.defineProperty(e, "encodeNonAsciiHTML", {
  enumerable: !0,
  get: function () {
    return n.encodeNonAsciiHTML;
  }
}), Object.defineProperty(e, "escape", {
  enumerable: !0,
  get: function () {
    return n.escape;
  }
}), Object.defineProperty(e, "escapeUTF8", {
  enumerable: !0,
  get: function () {
    return n.escapeUTF8;
  }
}), Object.defineProperty(e, "encodeHTML4", {
  enumerable: !0,
  get: function () {
    return n.encodeHTML;
  }
}), Object.defineProperty(e, "encodeHTML5", {
  enumerable: !0,
  get: function () {
    return n.encodeHTML;
  }
});
var o = r(d[0]);
Object.defineProperty(e, "decodeXML", {
  enumerable: !0,
  get: function () {
    return o.decodeXML;
  }
}), Object.defineProperty(e, "decodeHTML", {
  enumerable: !0,
  get: function () {
    return o.decodeHTML;
  }
}), Object.defineProperty(e, "decodeHTMLStrict", {
  enumerable: !0,
  get: function () {
    return o.decodeHTMLStrict;
  }
}), Object.defineProperty(e, "decodeHTML4", {
  enumerable: !0,
  get: function () {
    return o.decodeHTML;
  }
}), Object.defineProperty(e, "decodeHTML5", {
  enumerable: !0,
  get: function () {
    return o.decodeHTML;
  }
}), Object.defineProperty(e, "decodeHTML4Strict", {
  enumerable: !0,
  get: function () {
    return o.decodeHTMLStrict;
  }
}), Object.defineProperty(e, "decodeHTML5Strict", {
  enumerable: !0,
  get: function () {
    return o.decodeHTMLStrict;
  }
}), Object.defineProperty(e, "decodeXMLStrict", {
  enumerable: !0,
  get: function () {
    return o.decodeXML;
  }
});
}
