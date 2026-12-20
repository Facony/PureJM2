/*!
 * module 751
 * deps: [1,155,156,556,157,159,162,748,746,745]
 */
export default function __module_751__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  l = t(r(d[3])),
  c = t(r(d[4])),
  f = t(r(d[5])),
  h = t(r(d[6])),
  _ = t(r(d[7])),
  o = t(r(d[8])),
  s = r(d[9]);
function v(t) {
  var n = y();
  return function () {
    var u,
      l = (0, h.default)(t);
    if (n) {
      var c = (0, h.default)(this).constructor;
      u = Reflect.construct(l, arguments, c);
    } else u = l.apply(this, arguments);
    return (0, f.default)(this, u);
  };
}
function y() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var p = new (function (t) {
    (0, c.default)(_, t);
    var f = v(_);
    function _() {
      var t;
      return (0, n.default)(this, _), (t = f.call(this, {
        type: 'MAIN_CLOCK'
      }))._runFrame = function () {
        t._updateValue(0), t.__children.length > 0 && (t._frameCallback = requestAnimationFrame(t._runFrame));
      }, t;
    }
    return (0, u.default)(_, [{
      key: "__onEvaluate",
      value: function () {
        return +new Date();
      }
    }, {
      key: "__attach",
      value: function () {
        (0, l.default)((0, h.default)(_.prototype), "__attach", this).call(this), this._frameCallback || (this._frameCallback = requestAnimationFrame(this._runFrame));
      }
    }, {
      key: "__detach",
      value: function () {
        this._frameCallback && (cancelAnimationFrame(this._frameCallback), this._frameCallback = null), (0, l.default)((0, h.default)(_.prototype), "__detach", this).call(this);
      }
    }]), _;
  }(_.default))(),
  k = function (t) {
    (0, c.default)(_, t);
    var f = v(_);
    function _() {
      return (0, n.default)(this, _), f.call(this, {
        type: 'clock'
      });
    }
    return (0, u.default)(_, [{
      key: "toString",
      value: function () {
        return "AnimatedClock, id: " + this.__nodeID;
      }
    }, {
      key: "__onEvaluate",
      value: function () {
        return (0, s.val)(p);
      }
    }, {
      key: "__attach",
      value: function () {
        (0, l.default)((0, h.default)(_.prototype), "__attach", this).call(this), this._started && !this._attached && p.__addChild(this), this._attached = !0;
      }
    }, {
      key: "__detach",
      value: function () {
        this._started && this._attached && p.__removeChild(this), this._attached = !1, (0, l.default)((0, h.default)(_.prototype), "__detach", this).call(this);
      }
    }, {
      key: "start",
      value: function () {
        !this._started && this._attached && p.__addChild(this), this._started = !0;
      }
    }, {
      key: "stop",
      value: function () {
        this._started && this._attached && p.__removeChild(this), this._started = !1;
      }
    }, {
      key: "isStarted",
      value: function () {
        return this._started;
      }
    }]), _;
  }(o.default);
e.default = k;
}
