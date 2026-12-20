/*!
 * module 1431
 * deps: [1,58,448,155,156,161,157,159,162,55,69,1432,1433,1434,2,1437,1440]
 */
export default function __module_1431__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.clearThemeCache = function () {
  j = {};
}, e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  s = t(r(d[5])),
  c = t(r(d[6])),
  f = t(r(d[7])),
  p = t(r(d[8])),
  y = t(r(d[9])),
  h = t(r(d[10])),
  v = t(r(d[11])),
  S = N(r(d[12])),
  P = (t(r(d[13])), r(d[14]), N(r(d[15]))),
  b = r(d[16]);
function C(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (C = function (t) {
    return t ? o : n;
  })(t);
}
function N(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var o = C(n);
  if (o && o.has(t)) return o.get(t);
  var l = {},
    u = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
    var c = u ? Object.getOwnPropertyDescriptor(t, s) : null;
    c && (c.get || c.set) ? Object.defineProperty(l, s, c) : l[s] = t[s];
  }
  return l.default = t, o && o.set(t, l), l;
}
function k() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var j = {};
function O(t, n) {
  throw Error(t + " - when connecting " + n + " component to style.");
}
function w(t) {
  return t.theme || P.default.getDefaultTheme();
}
function _(t) {
  return /(^[^\.].*\.)|^\*$/.test(t);
}
function I(t) {
  return S.pickBy(t, function (t, n) {
    return !/^\./.test(n) && !_(n);
  });
}
e.default = function (t) {
  var C = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
    N = arguments.length > 2 ? arguments[2] : void 0,
    _ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
  function x(t) {
    return t.displayName || t.name || "Component";
  }
  return function (R) {
    var W = x(R);
    S.isPlainObject(C) || O("Component style must be plain object", W), S.isString(t) || O("Component Style Name must be string", W);
    var T = function (h) {
      (0, c.default)(x, h);
      var v,
        P,
        O = (v = x, P = k(), function () {
          var t,
            n = (0, p.default)(v);
          if (P) {
            var o = (0, p.default)(this).constructor;
            t = Reflect.construct(n, arguments, o);
          } else t = n.apply(this, arguments);
          return (0, f.default)(this, t);
        });
      function x(t, n) {
        var o;
        (0, l.default)(this, x);
        var u = (o = O.call(this, t, n)).getStyleNames(t),
          c = t.style,
          f = o.getFinalStyle(t, n, c, u);
        return o.setWrappedInstance = o.setWrappedInstance.bind((0, s.default)(o)), o.resolveConnectedComponentStyle = o.resolveConnectedComponentStyle.bind((0, s.default)(o)), o.state = {
          style: f,
          addedProps: o.resolveAddedProps(),
          styleNames: u
        }, o;
      }
      return (0, u.default)(x, [{
        key: "getFinalStyle",
        value: function (n, l, u, s) {
          var c = {};
          l.parentPath ? c = this.getOrSetStylesInCache(l, n, s, [].concat((0, o.default)(l.parentPath), [t], (0, o.default)(s))) : (c = this.resolveStyle(l, n, s), j[t] = c);
          var f = I(S.merge({}, c));
          return S.isArray(u) ? [f].concat((0, o.default)(u)) : "number" == typeof u || "object" == typeof u ? [f, u] : f;
        }
      }, {
        key: "getStyleNames",
        value: function (t) {
          var n = S.map(t, function (t, n) {
            return "object" != typeof t && !0 === t && "." + n;
          });
          return S.remove(n, function (t, n) {
            return !1 === t;
          }), n;
        }
      }, {
        key: "getParentPath",
        value: function () {
          return this.context.parentPath ? [].concat((0, o.default)(this.context.parentPath), [t], (0, o.default)(this.getStyleNames(this.props))) : [t];
        }
      }, {
        key: "getChildContext",
        value: function () {
          return {
            parentPath: this.getParentPath()
          };
        }
      }, {
        key: "UNSAFE_componentWillReceiveProps",
        value: function (t, n) {
          var o = this.getStyleNames(t),
            l = t.style;
          if (this.shouldRebuildStyle(t, n, o)) {
            var u = this.getFinalStyle(t, n, l, o);
            this.setState({
              style: u,
              styleNames: o
            });
          }
        }
      }, {
        key: "setNativeProps",
        value: function (t) {
          this.wrappedInstance.setNativeProps && this.wrappedInstance.setNativeProps(t);
        }
      }, {
        key: "setWrappedInstance",
        value: function (t) {
          t && t._root ? this._root = t._root : this._root = t, this.wrappedInstance = this._root;
        }
      }, {
        key: "hasStyleNameChanged",
        value: function (t, n) {
          return N && this.props !== t && !S.isEqual(this.state.styleNames, n);
        }
      }, {
        key: "shouldRebuildStyle",
        value: function (t, n, o) {
          return t.style !== this.props.style || t.styleName !== this.props.styleName || n.theme !== this.context.theme || !S.isEqual(n.parentPath, this.context.parentPath) || this.hasStyleNameChanged(t, o);
        }
      }, {
        key: "resolveStyleNames",
        value: function (t) {
          var n = t.styleName,
            o = n ? n.split(/\s/g) : [];
          return N ? S.uniq(N(o, t)) : o;
        }
      }, {
        key: "resolveAddedProps",
        value: function () {
          var t = {};
          return _.withRef && (t.ref = "wrappedInstance"), t;
        }
      }, {
        key: "getOrSetStylesInCache",
        value: function (t, n, o, l) {
          if (j && j[l.join(">")]) return j[l.join(">")];
          var u = this.resolveStyle(t, n, o);
          return Object.keys(j).length < 1e4 && (j[l.join(">")] = u), u;
        }
      }, {
        key: "resolveStyle",
        value: function (n, o, l) {
          var u = {},
            s = w(n).createComponentStyle(t, C);
          return u = n.parentPath ? j[n.parentPath.join(">")] : (0, b.resolveComponentStyle)(t, l, s, u), (0, b.resolveComponentStyle)(t, l, s, u);
        }
      }, {
        key: "resolveConnectedComponentStyle",
        value: function (t) {
          var n = this.resolveStyleNames(t);
          return this.resolveStyle(this.context, t, n).componentStyle;
        }
      }, {
        key: "render",
        value: function () {
          var t = this.state,
            o = t.addedProps,
            l = t.style;
          return y.default.createElement(R, (0, n.default)({}, this.props, o, {
            style: l,
            ref: this.setWrappedInstance
          }));
        }
      }]), x;
    }(y.default.Component);
    return T.contextTypes = {
      theme: P.ThemeShape,
      parentPath: h.default.array
    }, T.childContextTypes = {
      parentPath: h.default.array
    }, T.propTypes = {
      style: h.default.oneOfType([h.default.object, h.default.number, h.default.array]),
      styleName: h.default.string,
      virtual: h.default.bool
    }, T.defaultProps = {
      virtual: _.virtual
    }, T.displayName = "Styled(" + W + ")", T.WrappedComponent = R, (0, v.default)(T, R);
  };
};
}
