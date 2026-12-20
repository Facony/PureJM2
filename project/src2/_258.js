/*!
 * module 258
 * deps: [25,26,36,38,35,239,244,3]
 */
export default function __module_258__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  u = r(d[3]),
  f = r(d[4]);
function o() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var l = r(d[5]),
  c = r(d[6]),
  y = r(d[7]),
  h = 1,
  x = function (x) {
    s(k, c);
    var v,
      _,
      p = (v = k, _ = o(), function () {
        var t,
          n = f(v);
        if (_) {
          var s = f(this).constructor;
          t = Reflect.construct(n, arguments, s);
        } else t = n.apply(this, arguments);
        return u(this, t);
      });
    function k(n) {
      var s;
      t(this, k), s = p.call(this);
      var u = n || {
        x: 0,
        y: 0
      };
      return 'number' == typeof u.x && 'number' == typeof u.y ? (s.x = new l(u.x), s.y = new l(u.y)) : (y(u.x instanceof l && u.y instanceof l, "AnimatedValueXY must be initialized with an object of numbers or AnimatedValues."), s.x = u.x, s.y = u.y), s._listeners = {}, s;
    }
    return n(k, [{
      key: "setValue",
      value: function (t) {
        this.x.setValue(t.x), this.y.setValue(t.y);
      }
    }, {
      key: "setOffset",
      value: function (t) {
        this.x.setOffset(t.x), this.y.setOffset(t.y);
      }
    }, {
      key: "flattenOffset",
      value: function () {
        this.x.flattenOffset(), this.y.flattenOffset();
      }
    }, {
      key: "extractOffset",
      value: function () {
        this.x.extractOffset(), this.y.extractOffset();
      }
    }, {
      key: "__getValue",
      value: function () {
        return {
          x: this.x.__getValue(),
          y: this.y.__getValue()
        };
      }
    }, {
      key: "resetAnimation",
      value: function (t) {
        this.x.resetAnimation(), this.y.resetAnimation(), t && t(this.__getValue());
      }
    }, {
      key: "stopAnimation",
      value: function (t) {
        this.x.stopAnimation(), this.y.stopAnimation(), t && t(this.__getValue());
      }
    }, {
      key: "addListener",
      value: function (t) {
        var n = this,
          s = String(h++),
          u = function (s) {
            s.value;
            t(n.__getValue());
          };
        return this._listeners[s] = {
          x: this.x.addListener(u),
          y: this.y.addListener(u)
        }, s;
      }
    }, {
      key: "removeListener",
      value: function (t) {
        this.x.removeListener(this._listeners[t].x), this.y.removeListener(this._listeners[t].y), delete this._listeners[t];
      }
    }, {
      key: "removeAllListeners",
      value: function () {
        this.x.removeAllListeners(), this.y.removeAllListeners(), this._listeners = {};
      }
    }, {
      key: "getLayout",
      value: function () {
        return {
          left: this.x,
          top: this.y
        };
      }
    }, {
      key: "getTranslateTransform",
      value: function () {
        return [{
          translateX: this.x
        }, {
          translateY: this.y
        }];
      }
    }]), k;
  }();
m.exports = x;

}
