/*!
 * module 1632
 * deps: [1,1633,55,2,1634]
 */
export default function __module_1632__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.defaultRenderError = e.defaultRenderLoading = e.createOnShouldStartLoadWithRequest = e.defaultOriginWhitelist = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  u = r(d[3]),
  o = t(r(d[4])),
  f = this && this.__spreadArrays || function () {
    for (var t = 0, n = 0, l = arguments.length; n < l; n++) t += arguments[n].length;
    var u = Array(t),
      o = 0;
    for (n = 0; n < l; n++) for (var f = arguments[n], c = 0, s = f.length; c < s; c++, o++) u[o] = f[c];
    return u;
  };
e.defaultOriginWhitelist = ['http://*', 'https://*'];
var c = function (t) {
    var n = /^[A-Za-z][A-Za-z0-9+\-.]+:(\/\/)?[^/]*/.exec(t);
    return null === n ? '' : n[0];
  },
  s = function (t) {
    return "^" + (0, n.default)(t).replace(/\\\*/g, '.*');
  },
  E = function (t, n) {
    var l = c(n);
    return t.some(function (t) {
      return new RegExp(t).test(l);
    });
  },
  h = function (t) {
    return f(['about:blank'], t || []).map(s);
  };
e.createOnShouldStartLoadWithRequest = function (t, n, l) {
  return function (o) {
    var f = o.nativeEvent,
      c = !0,
      s = f.url,
      v = f.lockIdentifier;
    E(h(n), s) ? l && (c = l(f)) : (u.Linking.canOpenURL(s).then(function (t) {
      if (t) return u.Linking.openURL(s);
      console.warn("Can't open url: " + s);
    }).catch(function (t) {
      console.warn('Error opening URL: ', t);
    }), c = !1), t(c, s, v);
  };
};
e.defaultRenderLoading = function () {
  return l.default.createElement(u.View, {
    style: o.default.loadingOrErrorView
  }, l.default.createElement(u.ActivityIndicator, null));
};
e.defaultRenderError = function (t, n, f) {
  return l.default.createElement(u.View, {
    style: o.default.loadingOrErrorView
  }, l.default.createElement(u.Text, {
    style: o.default.errorTextTitle
  }, "Error loading page"), l.default.createElement(u.Text, {
    style: o.default.errorText
  }, "Domain: " + t), l.default.createElement(u.Text, {
    style: o.default.errorText
  }, "Error Code: " + n), l.default.createElement(u.Text, {
    style: o.default.errorText
  }, "Description: " + f));
};
}
