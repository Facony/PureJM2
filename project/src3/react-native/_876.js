/*!
 * module 876
 * deps: [1,481,58,459,448,155,156,161,157,159,162,877,886,890]
 */
export default function __module_876__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.CSSInlineParseRun = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  s = t(r(d[7])),
  p = t(r(d[8])),
  v = t(r(d[9])),
  P = t(r(d[10])),
  h = r(d[11]),
  y = r(d[12]),
  S = r(d[13]);
function R() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var z = function (t) {
  (0, p.default)(I, t);
  var y,
    z,
    C = (y = I, z = R(), function () {
      var t,
        n = (0, P.default)(y);
      if (z) {
        var u = (0, P.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, v.default)(this, t);
    });
  function I(t, n) {
    var u;
    return (0, c.default)(this, I), (u = C.call(this, n)).rules = u.parseInlineCSS(t), u.normalizeProp = u.normalizeProp.bind((0, s.default)(u)), u.reduceProps = u.reduceProps.bind((0, s.default)(u)), u;
  }
  return (0, f.default)(I, [{
    key: "parseInlineCSS",
    value: function (t) {
      return t.split(';').map(function (t) {
        return t.split(':');
      }).reduce(function (t, n) {
        return 2 === n.length ? [].concat((0, l.default)(t), [[n[0].trim(), n[1].trim()]]) : t;
      }, []);
    }
  }, {
    key: "normalizeProp",
    value: function (t) {
      var n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        u = t[0],
        o = t[1],
        l = (0, h.getPropertyName)(u);
      if (!this.validationMap.shouldRegisterInlineProperty(l)) return null;
      var c = this.validationMap.getValidatorForProperty(l).normalizeInlineCSSValue(o);
      if (null === c) {
        if (n) throw new TypeError();
        return null;
      }
      return [l, c];
    }
  }, {
    key: "reduceProps",
    value: function (t, l) {
      var c = this;
      if (!l) return t;
      var f = (0, o.default)(l, 2),
        s = f[0],
        p = f[1];
      if (p instanceof S.ShortMergeRequest) try {
        return p.map(function (t) {
          return c.normalizeProp(t, !0);
        }).reduce(this.reduceProps, t);
      } catch (n) {
        return t;
      }
      return (0, u.default)({}, t, (0, n.default)({}, s, p));
    }
  }, {
    key: "fillProcessedProps",
    value: function () {
      var t = this,
        n = this.rules.map(function (n) {
          return t.normalizeProp(n);
        }).reduce(this.reduceProps, {});
      Object.keys(n).forEach(function (u) {
        var o = n[u],
          l = t.validationMap.getValidatorForProperty(u),
          c = l.normalizeInlineCSSValue(o);
        t.processedProps.withProperty(u, c, l);
      });
    }
  }]), I;
}(y.CSSParseRun);
e.CSSInlineParseRun = z;
}
