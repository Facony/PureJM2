/*!
 * module 316
 * deps: [8,25,26,36,38,35,12,317,318,49,55,3,77]
 */
export default function __module_316__(g,r,i,a,m,e,d) {
var t,
  n = r(d[0]),
  u = n(r(d[1])),
  o = n(r(d[2])),
  l = n(r(d[3])),
  c = n(r(d[4])),
  s = n(r(d[5])),
  f = n(r(d[6])),
  p = n(r(d[7]));
n(r(d[8]));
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
r(d[9]);
var v = r(d[10]),
  y = r(d[11]),
  _ = r(d[12]);
function S(t) {
  return {
    backgroundColor: null != t.backgroundColor ? {
      value: t.backgroundColor,
      animated: t.animated
    } : null,
    barStyle: null != t.barStyle ? {
      value: t.barStyle,
      animated: t.animated
    } : null,
    translucent: t.translucent,
    hidden: null != t.hidden ? {
      value: t.hidden,
      animated: t.animated,
      transition: t.showHideTransition
    } : null,
    networkActivityIndicatorVisible: t.networkActivityIndicatorVisible
  };
}
var h = function (t) {
  (0, l.default)(h, t);
  var n,
    f,
    v = (n = h, f = k(), function () {
      var t,
        u = (0, s.default)(n);
      if (f) {
        var o = (0, s.default)(this).constructor;
        t = Reflect.construct(u, arguments, o);
      } else t = u.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function h() {
    var t;
    (0, u.default)(this, h);
    for (var n = arguments.length, o = new Array(n), l = 0; l < n; l++) o[l] = arguments[l];
    return (t = v.call.apply(v, [this].concat(o)))._stackEntry = null, t;
  }
  return (0, o.default)(h, [{
    key: "componentDidMount",
    value: function () {
      this._stackEntry = h.pushStackEntry(this.props);
    }
  }, {
    key: "componentWillUnmount",
    value: function () {
      h.popStackEntry(this._stackEntry);
    }
  }, {
    key: "componentDidUpdate",
    value: function () {
      this._stackEntry = h.replaceStackEntry(this._stackEntry, this.props);
    }
  }, {
    key: "render",
    value: function () {
      return null;
    }
  }], [{
    key: "setHidden",
    value: function (t, n) {
      n = n || 'none', h._defaultProps.hidden.value = t, p.default.setHidden(t);
    }
  }, {
    key: "setBarStyle",
    value: function (t, n) {
      n = n || !1, h._defaultProps.barStyle.value = t, p.default.setStyle(t);
    }
  }, {
    key: "setNetworkActivityIndicatorVisible",
    value: function (t) {
      console.warn('`setNetworkActivityIndicatorVisible` is only available on iOS');
    }
  }, {
    key: "setBackgroundColor",
    value: function (t, n) {
      n = n || !1, h._defaultProps.backgroundColor.value = t;
      var u = _(t);
      null != u ? (y('number' == typeof u, 'Unexpected color given for StatusBar.setBackgroundColor'), p.default.setColor(u, n)) : console.warn("`StatusBar.setBackgroundColor`: Color " + t + " parsed to null or undefined");
    }
  }, {
    key: "setTranslucent",
    value: function (t) {
      h._defaultProps.translucent = t, p.default.setTranslucent(t);
    }
  }, {
    key: "pushStackEntry",
    value: function (t) {
      var n = S(t);
      return h._propsStack.push(n), h._updatePropsStack(), n;
    }
  }, {
    key: "popStackEntry",
    value: function (t) {
      var n = h._propsStack.indexOf(t);
      -1 !== n && h._propsStack.splice(n, 1), h._updatePropsStack();
    }
  }, {
    key: "replaceStackEntry",
    value: function (t, n) {
      var u = S(n),
        o = h._propsStack.indexOf(t);
      return -1 !== o && (h._propsStack[o] = u), h._updatePropsStack(), u;
    }
  }]), h;
}(v.Component);
h._propsStack = [], h._defaultProps = S({
  animated: !1,
  showHideTransition: 'fade',
  backgroundColor: null != (t = p.default.getConstants().DEFAULT_BACKGROUND_COLOR) ? t : 'black',
  barStyle: 'default',
  translucent: !1,
  hidden: !1,
  networkActivityIndicatorVisible: !1
}), h._updateImmediate = null, h._currentValues = null, h.currentHeight = p.default.getConstants().HEIGHT, h.defaultProps = {
  animated: !1,
  showHideTransition: 'fade'
}, h._updatePropsStack = function () {
  clearImmediate(h._updateImmediate), h._updateImmediate = setImmediate(function () {
    var t,
      n,
      u = h._currentValues,
      o = (t = h._propsStack, n = h._defaultProps, t.reduce(function (t, n) {
        for (var u in n) null != n[u] && (t[u] = n[u]);
        return t;
      }, (0, f.default)({}, n)));
    p.default.setStyle(o.barStyle.value);
    var l = _(o.backgroundColor.value);
    null == l ? console.warn("`StatusBar._updatePropsStack`: Color " + o.backgroundColor.value + " parsed to null or undefined") : (y('number' == typeof l, 'Unexpected color given in StatusBar._updatePropsStack'), p.default.setColor(l, o.backgroundColor.animated)), u && u.hidden.value === o.hidden.value || p.default.setHidden(o.hidden.value), u && u.translucent === o.translucent || p.default.setTranslucent(o.translucent), h._currentValues = o;
  });
}, m.exports = h;

}
