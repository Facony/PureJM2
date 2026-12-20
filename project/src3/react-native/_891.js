/*!
 * module 891
 * deps: [1,459,155,156,157,159,162,58,886,892,890]
 */
export default function __module_891__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.CSSNativeParseRun = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  l = t(r(d[3])),
  c = t(r(d[4])),
  s = t(r(d[5])),
  u = t(r(d[6])),
  f = t(r(d[7])),
  b = r(d[8]),
  p = r(d[9]),
  y = r(d[10]);
function h(t, o) {
  var n = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (n) return (n = n.call(t)).next.bind(n);
  if (Array.isArray(t) || (n = v(t)) || o && t && "number" == typeof t.length) {
    n && (t = n);
    var l = 0;
    return function () {
      return l >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[l++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function v(t, o) {
  if (t) {
    if ("string" == typeof t) return k(t, o);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? k(t, o) : void 0;
  }
}
function k(t, o) {
  (null == o || o > t.length) && (o = t.length);
  for (var n = 0, l = new Array(o); n < o; n++) l[n] = t[n];
  return l;
}
function S() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var R = {
    borderBottomEndRadius: 'block',
    borderBottomStartRadius: 'block',
    borderEndColor: 'block',
    borderEndWidth: 'block',
    borderStartColor: 'block',
    borderStartWidth: 'block',
    borderTopEndRadius: 'block',
    borderTopStartRadius: 'block',
    end: 'block',
    marginEnd: 'block',
    marginStart: 'block',
    paddingEnd: 'block',
    paddingStart: 'block',
    start: 'block'
  },
  w = (0, f.default)({}, {
    includeFontPadding: 'text',
    textAlignVertical: 'text',
    textShadowColor: 'text',
    textShadowOffset: 'text',
    textShadowRadius: 'text',
    writingDirection: 'text'
  }, {
    elevation: 'block',
    overflow: 'block',
    overlayColor: 'block',
    resizeMode: 'block',
    rotation: 'block',
    scaleX: 'block',
    scaleY: 'block',
    shadowColor: 'block',
    shadowOffset: 'block',
    shadowOpacity: 'block',
    shadowRadius: 'block',
    testID: 'block',
    tintColor: 'block',
    transformMatrix: 'block',
    translateX: 'block',
    translateY: 'block'
  }),
  P = function (t) {
    (0, c.default)(k, t);
    var f,
      b,
      v = (f = k, b = S(), function () {
        var t,
          o = (0, u.default)(f);
        if (b) {
          var n = (0, u.default)(this).constructor;
          t = Reflect.construct(o, arguments, n);
        } else t = o.apply(this, arguments);
        return (0, s.default)(this, t);
      });
    function k(t, o) {
      var l;
      return (0, n.default)(this, k), (l = v.call(this, o)).declaration = t, l;
    }
    return (0, l.default)(k, [{
      key: "fillProp",
      value: function (t, n) {
        var l = this,
          c = this.validationMap.getValidatorForProperty(t);
        if (c) {
          var s = c.normalizeNativeValue(n);
          s instanceof y.ShortMergeRequest ? s.forEach(function (t) {
            var n = (0, o.default)(t, 2),
              c = n[0],
              s = n[1];
            l.fillProp(c, s);
          }) : this.processedProps.withProperty(t, s, c);
        } else (0, p.lookupRecord)(w, t) ? this.processedProps.withProperty(t, n, {
          compatCategory: 'native',
          displayCategory: w[t],
          propagationCategory: 'retain'
        }) : (0, p.lookupRecord)(R, t) ? console.warn("Native style property \"" + t + "\" is a directional style property. These are not yet supported.") : console.warn("Native style property \"" + t + "\" is not supported and has been ignored.");
      }
    }, {
      key: "fillProcessedProps",
      value: function () {
        for (var t, o = this.declaration, n = h(Object.keys(o)); !(t = n()).done;) {
          var l = t.value;
          this.fillProp(l, this.declaration[l]);
        }
      }
    }]), k;
  }(b.CSSParseRun);
e.CSSNativeParseRun = P;
}
