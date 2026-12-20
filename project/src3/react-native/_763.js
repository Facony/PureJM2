/*!
 * module 763
 * deps: [1,548,155,156,157,159,162,746,764,752,745,227]
 */
export default function __module_763__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createAnimatedFunction = function (t) {
  for (var u = new Array(t.length), c = 0; c < u.length; c++) u[c] = (0, v.createAnimatedParam)();
  var o = t.apply(void 0, u),
    l = (0, n.default)(w, [o].concat(u));
  return function () {
    for (var t = arguments.length, n = new Array(t), c = 0; c < t; c++) n[c] = arguments[c];
    if (n.length !== u.length) throw new Error('Parameter mismatch when calling reanimated function. Expected ' + u.length + ' parameters, got ' + n.length + '.');
    return (0, s.createAnimatedCallFunc)(l, n, u);
  };
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  c = t(r(d[3])),
  o = t(r(d[4])),
  l = t(r(d[5])),
  f = t(r(d[6])),
  h = t(r(d[7])),
  s = r(d[8]),
  v = r(d[9]),
  y = r(d[10]),
  p = t(r(d[11]));
function _() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var w = function (t) {
  (0, o.default)(w, t);
  var n,
    s,
    v = (n = w, s = _(), function () {
      var t,
        u = (0, f.default)(n);
      if (s) {
        var c = (0, f.default)(this).constructor;
        t = Reflect.construct(u, arguments, c);
      } else t = u.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function w(t) {
    var n;
    (0, u.default)(this, w), (0, p.default)(t instanceof h.default, "Reanimated: AnimatedCallFunc 'what' argument should be of type AnimatedNode but got " + t);
    for (var c = arguments.length, o = new Array(c > 1 ? c - 1 : 0), l = 1; l < c; l++) o[l - 1] = arguments[l];
    return (n = v.call(this, {
      type: 'func',
      what: t
    }, [t].concat(o)))._what = t, n.__attach(), n;
  }
  return (0, c.default)(w, [{
    key: "__onEvaluate",
    value: function () {
      return (0, y.val)(this._what);
    }
  }, {
    key: "toString",
    value: function () {
      return "AnimatedFunction, id: " + this.__nodeID;
    }
  }]), w;
}(h.default);
}
