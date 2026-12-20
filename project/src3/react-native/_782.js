/*!
 * module 782
 * deps: [1,155,156,157,159,162,746,783]
 */
export default function __module_782__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.createOrReuseTransformNode = function (t, n) {
  var u = p(t);
  if (n && (0, s.default)(u, n._config)) return n;
  return new h(t, u);
};
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  o = t(r(d[4])),
  c = t(r(d[5])),
  l = t(r(d[6])),
  s = t(r(d[7]));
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
function p(t) {
  var n = [];
  return t.forEach(function (t) {
    for (var u in t) {
      var f = t[u];
      f instanceof l.default ? n.push({
        property: u,
        nodeID: f.__nodeID
      }) : n.push({
        property: u,
        value: f
      });
    }
  }), n;
}
function _(t) {
  var n = [];
  return t.forEach(function (t) {
    for (var u in t) {
      var f = t[u];
      f instanceof l.default && n.push(f);
    }
  }), n;
}
var h = function (t) {
  (0, f.default)(y, t);
  var s,
    p,
    h = (s = y, p = v(), function () {
      var t,
        n = (0, c.default)(s);
      if (p) {
        var u = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, o.default)(this, t);
    });
  function y(t, u) {
    var f;
    return (0, n.default)(this, y), (f = h.call(this, {
      type: 'transform',
      transform: u
    }, _(t)))._config = u, f._transform = t, f;
  }
  return (0, u.default)(y, [{
    key: "toString",
    value: function () {
      return "AnimatedTransform, id: " + this.__nodeID;
    }
  }, {
    key: "__onEvaluate",
    value: function () {
      return this._transform.map(function (t) {
        var n = {};
        for (var u in t) {
          var f = t[u];
          f instanceof l.default && (n[u] = f.__getValue());
        }
        return n;
      });
    }
  }]), y;
}(l.default);

}
