/*!
 * module 384
 * deps: [8,25,26,36,38,35,385,245,142,49,3]
 */
export default function __module_384__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  l = t(r(d[4])),
  o = t(r(d[5])),
  c = t(r(d[6]));
function s() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var v = r(d[7]),
  y = r(d[8]),
  R = (r(d[9]), r(d[10])),
  p = function (t) {
    (0, f.default)(h, t);
    var y,
      p,
      L = (y = h, p = s(), function () {
        var t,
          n = (0, o.default)(y);
        if (p) {
          var u = (0, o.default)(this).constructor;
          t = Reflect.construct(n, arguments, u);
        } else t = n.apply(this, arguments);
        return (0, l.default)(this, t);
      });
    function h() {
      return (0, n.default)(this, h), L.call(this, c.default);
    }
    return (0, u.default)(h, [{
      key: "addEventListener",
      value: function (t, n) {
        this.addListener(t, n);
      }
    }, {
      key: "removeEventListener",
      value: function (t, n) {
        this.removeListener(t, n);
      }
    }, {
      key: "openURL",
      value: function (t) {
        return this._validateURL(t), c.default.openURL(t);
      }
    }, {
      key: "canOpenURL",
      value: function (t) {
        return this._validateURL(t), c.default.canOpenURL(t);
      }
    }, {
      key: "openSettings",
      value: function () {
        return c.default.openSettings();
      }
    }, {
      key: "getInitialURL",
      value: function () {
        return v.runAfterInteractions().then(function () {
          return c.default.getInitialURL();
        });
      }
    }, {
      key: "sendIntent",
      value: function (t, n) {
        return c.default.sendIntent(t, n);
      }
    }, {
      key: "_validateURL",
      value: function (t) {
        R('string' == typeof t, 'Invalid URL: should be a string. Was: ' + t), R(t, 'Invalid URL: cannot be empty');
      }
    }]), h;
  }(y);
m.exports = new p();

}
