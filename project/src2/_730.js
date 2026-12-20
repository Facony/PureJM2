/*!
 * module 730
 * deps: [58,456,55,2]
 */
export default function __module_730__(g,r,i,a,m,e,d) {
'use strict';

var o = r(d[0]),
  t = r(d[1]);
function n(o) {
  return o && 'object' == typeof o && 'default' in o ? o.default : o;
}
var s = n(r(d[0])),
  l = r(d[2]),
  c = n(l),
  u = r(d[3]),
  f = u.NativeModules.FastImageView;
var v = l.memo(function (n) {
    var l = n.source,
      f = n.tintColor,
      v = n.onLoadStart,
      h = n.onProgress,
      I = n.onLoad,
      F = n.onError,
      L = n.onLoadEnd,
      w = n.style,
      S = n.fallback,
      b = n.children,
      C = n.resizeMode,
      p = void 0 === C ? 'cover' : C,
      M = n.forwardedRef,
      z = t(n, ["source", "tintColor", "onLoadStart", "onProgress", "onLoad", "onError", "onLoadEnd", "style", "fallback", "children", "resizeMode", "forwardedRef"]);
    if (S) {
      var P = o({}, l);
      delete P.cache;
      var R = u.Image.resolveAssetSource(P);
      return c.createElement(u.View, {
        style: [y.imageContainer, w],
        ref: M
      }, c.createElement(u.Image, s({}, z, {
        style: u.StyleSheet.absoluteFill,
        source: R,
        onLoadStart: v,
        onProgress: h,
        onLoad: I,
        onError: F,
        onLoadEnd: L,
        resizeMode: p
      })), b);
    }

    var PH = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    var _safeUri = function (src) {
      if (src == null) return PH;
      if (typeof src === 'number') return src;
      if (typeof src === 'string') return /^([a-zA-Z][a-zA-Z0-9+.-]*:)/.test(src) ? src : PH;
      if (Array.isArray(src)) {
        var out = [];
        for (var _i = 0; _i < src.length; _i++) out.push(_safeUri(src[_i]));
        return out;
      }
      if (typeof src === 'object') {
        if (src.uri == null || src.uri === '') return { uri: PH };
        if (typeof src.uri === 'string' && !/^([a-zA-Z][a-zA-Z0-9+.-]*:)/.test(src.uri)) return { uri: PH };
        return src;
      }
      return PH;
    };
    l = _safeUri(l);;

    var V = u.Image.resolveAssetSource(l);
    if (V == null || V.uri == null || V.uri === '') {
      V = { uri: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7' };
    }
    return c.createElement(u.View, {
      style: [y.imageContainer, w],
      ref: M
    }, c.createElement(E, s({}, z, {
      tintColor: f,
      style: u.StyleSheet.absoluteFill,
      source: V,
      onFastImageLoadStart: v,
      onFastImageProgress: h,
      onFastImageLoad: I,
      onFastImageError: F,
      onFastImageLoadEnd: L,
      resizeMode: p
    })), b);
  }),
  h = l.forwardRef(function (o, t) {
    return c.createElement(v, s({
      forwardedRef: t
    }, o));
  });
h.displayName = 'FastImage';
var I = h;
I.resizeMode = {
  contain: 'contain',
  cover: 'cover',
  stretch: 'stretch',
  center: 'center'
}, I.cacheControl = {
  immutable: 'immutable',
  web: 'web',
  cacheOnly: 'cacheOnly'
}, I.priority = {
  low: 'low',
  normal: 'normal',
  high: 'high'
}, I.preload = function (o) {
  return f.preload(o);
};
var y = u.StyleSheet.create({
    imageContainer: {
      overflow: 'hidden'
    }
  }),
  E = u.requireNativeComponent('FastImageView', I, {
    nativeOnly: {
      onFastImageLoadStart: !0,
      onFastImageProgress: !0,
      onFastImageLoad: !0,
      onFastImageError: !0,
      onFastImageLoadEnd: !0
    }
  });
m.exports = I;
}
