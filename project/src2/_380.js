/*!
 * module 380
 * deps: [8,25,26,36,38,35,381,142]
 */
export default function __module_380__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  o = t(r(d[4])),
  l = t(r(d[5])),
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
!function (t) {
  (0, f.default)(p, t);
  var h,
    v,
    y = (h = p, v = s(), function () {
      var t,
        n = (0, l.default)(h);
      if (v) {
        var u = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, o.default)(this, t);
    });
  function p() {
    var t;
    return (0, n.default)(this, p), (t = y.call(this, c.default))._menuItems = new Map(), t;
  }
  (0, u.default)(p, [{
    key: "addMenuItem",
    value: function (t, n) {
      var u = this._menuItems.get(t);
      null != u ? this.removeListener('didPressMenuItem', u) : c.default.addMenuItem(t), this._menuItems.set(t, n), this.addListener('didPressMenuItem', function (u) {
        u.title === t && n();
      });
    }
  }, {
    key: "reload",
    value: function (t) {
      'function' == typeof c.default.reloadWithReason ? c.default.reloadWithReason(t || 'Uncategorized from JS') : c.default.reload();
    }
  }, {
    key: "onFastRefresh",
    value: function () {
      'function' == typeof c.default.onFastRefresh && c.default.onFastRefresh();
    }
  }]);
}(t(r(d[7])).default);
var h = function () {
  function t() {
    (0, n.default)(this, t);
  }
  return (0, u.default)(t, [{
    key: "addMenuItem",
    value: function (t, n) {}
  }, {
    key: "reload",
    value: function () {}
  }]), t;
}();
m.exports = new h();

}
