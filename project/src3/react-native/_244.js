/*!
 * module 244
 * deps: [25,26,33,36,38,35,241,242]
 */
export default function __module_244__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  c = r(d[3]),
  l = r(d[4]),
  s = r(d[5]);
function _(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = u(t)) || n && t && "number" == typeof t.length) {
    o && (t = o);
    var c = 0;
    return function () {
      return c >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[c++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function u(t, n) {
  if (t) {
    if ("string" == typeof t) return h(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? h(t, n) : void 0;
  }
}
function h(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, c = new Array(n); o < n; o++) c[o] = t[o];
  return c;
}
function v() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var f = r(d[6]),
  y = r(d[7]),
  p = function (u) {
    c(A, f);
    var h,
      p,
      N = (h = A, p = v(), function () {
        var t,
          n = s(h);
        if (p) {
          var o = s(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return l(this, t);
      });
    function A() {
      var n;
      return t(this, A), (n = N.call(this))._children = [], n;
    }
    return n(A, [{
      key: "__makeNative",
      value: function () {
        if (!this.__isNative) {
          this.__isNative = !0;
          for (var t, n = _(this._children); !(t = n()).done;) {
            var c = t.value;
            c.__makeNative(), y.API.connectAnimatedNodes(this.__getNativeTag(), c.__getNativeTag());
          }
        }
        o(s(A.prototype), "__makeNative", this).call(this);
      }
    }, {
      key: "__addChild",
      value: function (t) {
        0 === this._children.length && this.__attach(), this._children.push(t), this.__isNative && (t.__makeNative(), y.API.connectAnimatedNodes(this.__getNativeTag(), t.__getNativeTag()));
      }
    }, {
      key: "__removeChild",
      value: function (t) {
        var n = this._children.indexOf(t);
        -1 !== n ? (this.__isNative && t.__isNative && y.API.disconnectAnimatedNodes(this.__getNativeTag(), t.__getNativeTag()), this._children.splice(n, 1), 0 === this._children.length && this.__detach()) : console.warn("Trying to remove a child that doesn't exist");
      }
    }, {
      key: "__getChildren",
      value: function () {
        return this._children;
      }
    }, {
      key: "__callListeners",
      value: function (t) {
        if (o(s(A.prototype), "__callListeners", this).call(this, t), !this.__isNative) for (var n, c = _(this._children); !(n = c()).done;) {
          var l = n.value;
          l.__getValue && l.__callListeners(l.__getValue());
        }
      }
    }]), A;
  }();
m.exports = p;
}
