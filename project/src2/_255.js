/*!
 * module 255
 * deps: [25,26,33,36,38,35,241,244,242]
 */
export default function __module_255__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  f = r(d[3]),
  c = r(d[4]),
  s = r(d[5]);
function u() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var v = r(d[6]),
  _ = r(d[7]),
  l = r(d[8]),
  h = function (h) {
    f(N, _);
    var p,
      y,
      k = (p = N, y = u(), function () {
        var t,
          n = s(p);
        if (y) {
          var o = s(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return c(this, t);
      });
    function N(n) {
      var o;
      return t(this, N), (o = k.call(this))._transforms = n, o;
    }
    return n(N, [{
      key: "__makeNative",
      value: function () {
        this._transforms.forEach(function (t) {
          for (var n in t) {
            var o = t[n];
            o instanceof v && o.__makeNative();
          }
        }), o(s(N.prototype), "__makeNative", this).call(this);
      }
    }, {
      key: "__getValue",
      value: function () {
        return this._transforms.map(function (t) {
          var n = {};
          for (var o in t) {
            var f = t[o];
            n[o] = f instanceof v ? f.__getValue() : f;
          }
          return n;
        });
      }
    }, {
      key: "__getAnimatedValue",
      value: function () {
        return this._transforms.map(function (t) {
          var n = {};
          for (var o in t) {
            var f = t[o];
            n[o] = f instanceof v ? f.__getAnimatedValue() : f;
          }
          return n;
        });
      }
    }, {
      key: "__attach",
      value: function () {
        var t = this;
        this._transforms.forEach(function (n) {
          for (var o in n) {
            var f = n[o];
            f instanceof v && f.__addChild(t);
          }
        });
      }
    }, {
      key: "__detach",
      value: function () {
        var t = this;
        this._transforms.forEach(function (n) {
          for (var o in n) {
            var f = n[o];
            f instanceof v && f.__removeChild(t);
          }
        }), o(s(N.prototype), "__detach", this).call(this);
      }
    }, {
      key: "__getNativeConfig",
      value: function () {
        var t = [];
        return this._transforms.forEach(function (n) {
          for (var o in n) {
            var f = n[o];
            f instanceof v ? t.push({
              type: 'animated',
              property: o,
              nodeTag: f.__getNativeTag()
            }) : t.push({
              type: 'static',
              property: o,
              value: l.transformDataType(f)
            });
          }
        }), l.validateTransform(t), {
          type: 'transform',
          transforms: t
        };
      }
    }]), N;
  }();
m.exports = h;

}
