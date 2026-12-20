/*!
 * module 100
 * deps: [8,25,26,101]
 */
export default function __module_100__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var s = t(r(d[1])),
  n = t(r(d[2])),
  l = function (t, s) {
    if (!s && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var n = u(s);
    if (n && n.has(t)) return n.get(t);
    var l = {},
      o = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var y = o ? Object.getOwnPropertyDescriptor(t, c) : null;
      y && (y.get || y.set) ? Object.defineProperty(l, c, y) : l[c] = t[c];
    }
    l.default = t, n && n.set(t, l);
    return l;
  }(r(d[3]));
function u(t) {
  if ("function" != typeof WeakMap) return null;
  var s = new WeakMap(),
    n = new WeakMap();
  return (u = function (t) {
    return t ? n : s;
  })(t);
}
var o = function () {
  function t(n) {
    (0, s.default)(this, t), this.symbolicated = {
      error: null,
      stack: null,
      status: 'NONE'
    }, this.level = n.level, this.type = n.type, this.message = n.message, this.stack = n.stack, this.category = n.category, this.componentStack = n.componentStack, this.codeFrame = n.codeFrame, this.isComponentError = n.isComponentError, this.count = 1;
  }
  return (0, n.default)(t, [{
    key: "incrementCount",
    value: function () {
      this.count += 1;
    }
  }, {
    key: "getAvailableStack",
    value: function () {
      return 'COMPLETE' === this.symbolicated.status ? this.symbolicated.stack : this.stack;
    }
  }, {
    key: "retrySymbolicate",
    value: function (t) {
      'COMPLETE' !== this.symbolicated.status && (l.deleteStack(this.stack), this.handleSymbolicate(t));
    }
  }, {
    key: "symbolicate",
    value: function (t) {
      'NONE' === this.symbolicated.status && this.handleSymbolicate(t);
    }
  }, {
    key: "handleSymbolicate",
    value: function (t) {
      var s = this;
      'PENDING' !== this.symbolicated.status && (this.updateStatus(null, null, null, t), l.symbolicate(this.stack).then(function (n) {
        s.updateStatus(null, null == n ? void 0 : n.stack, null == n ? void 0 : n.codeFrame, t);
      }, function (n) {
        s.updateStatus(n, null, null, t);
      }));
    }
  }, {
    key: "updateStatus",
    value: function (t, s, n, l) {
      var u = this.symbolicated.status;
      null != t ? this.symbolicated = {
        error: t,
        stack: null,
        status: 'FAILED'
      } : null != s ? (n && (this.codeFrame = n), this.symbolicated = {
        error: null,
        stack: s,
        status: 'COMPLETE'
      }) : this.symbolicated = {
        error: null,
        stack: null,
        status: 'PENDING'
      }, l && u !== this.symbolicated.status && l(this.symbolicated.status);
    }
  }]), t;
}();
e.default = o;
}
