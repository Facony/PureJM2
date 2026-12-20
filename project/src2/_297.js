/*!
 * module 297
 * deps: [8,103,12,298,300,64,215,301,69,55,86,59,207,303,82,192,304]
 */
export default function __module_297__(g,r,i,a,m,e,d) {
'use strict';

var n = r(d[0]),
  t = n(r(d[1])),
  o = n(r(d[2])),
  u = n(r(d[3])),
  c = n(r(d[4])),
  l = r(d[5]),
  s = r(d[6]),
  f = r(d[7]),
  h = r(d[8]),
  p = r(d[9]),
  b = (r(d[10]), r(d[11])),
  y = r(d[12]),
  S = r(d[13]).default,
  v = r(d[14]),
  w = r(d[15]),
  I = r(d[16]),
  E = 1;
var z = (0, o.default)({}, f, {
  style: s(l),
  source: h.oneOfType([h.shape({
    uri: h.string,
    headers: h.objectOf(h.string)
  }), h.number, h.arrayOf(h.shape({
    uri: h.string,
    width: h.number,
    height: h.number,
    headers: h.objectOf(h.string)
  }))]),
  blurRadius: h.number,
  defaultSource: h.number,
  loadingIndicatorSource: h.oneOfType([h.shape({
    uri: h.string
  }), h.number]),
  progressiveRenderingEnabled: h.bool,
  fadeDuration: h.number,
  internal_analyticTag: h.string,
  onLoadStart: h.func,
  onError: h.func,
  onLoad: h.func,
  onLoadEnd: h.func,
  testID: h.string,
  resizeMethod: h.oneOf(['auto', 'resize', 'scale']),
  resizeMode: h.oneOf(['cover', 'contain', 'stretch', 'repeat', 'center'])
});
var T = function (n, t) {
  var c,
    l,
    s,
    f,
    h = w(n.source),
    b = w(n.defaultSource),
    E = w(n.loadingIndicatorSource);
  if (h && '' === h.uri && console.warn('source.uri should not be an empty string'), n.src && console.warn('The <Image> component requires a `source` property rather than `src`.'), n.children) throw new Error('The <Image> component cannot contain children. If you want to render content on top of the image, consider using the <ImageBackground> component or absolute positioning.');
  if (n.defaultSource && n.loadingIndicatorSource) throw new Error('The <Image> component cannot have defaultSource and loadingIndicatorSource at the same time. Please use either defaultSource or loadingIndicatorSource.');
  if (!h || h.uri || Array.isArray(h) || (h = null), null != (null == (c = h) ? void 0 : c.uri)) {
    var z = h,
      T = z.width,
      O = z.height;
    s = v([{
      width: T,
      height: O
    }, L.base, n.style]), f = [{
      uri: h.uri
    }];
  } else s = v([L.base, n.style]), f = h;
  var q = n.onLoadStart,
    C = n.onLoad,
    R = n.onLoadEnd,
    _ = n.onError,
    x = (0, o.default)({}, n, {
      style: s,
      shouldNotifyLoadEvents: !!(q || C || R || _),
      src: f,
      headers: null == (l = h) ? void 0 : l.headers,
      defaultSrc: b ? b.uri : null,
      loadingIndicatorSrc: E ? E.uri : null,
      ref: t
    });
  return p.createElement(S.Consumer, null, function (n) {
    var t = null !== n ? (0, o.default)({}, x, {
      internal_analyticTag: n
    }) : x;
    return p.createElement(y.Consumer, null, function (n) {
      return n ? p.createElement(I, t) : p.createElement(u.default, t);
    });
  });
};
(T = p.forwardRef(T)).displayName = 'Image', T.getSize = function (n, t, o) {
  return c.default.getSize(n).then(function (n) {
    t(n.width, n.height);
  }).catch(o || function () {
    console.warn('Failed to get size for image: ' + n);
  });
}, T.getSizeWithHeaders = function (n, t, o, u) {
  return c.default.getSizeWithHeaders(n, t).then(function (n) {
    o(n.width, n.height);
  }).catch(u || function () {
    console.warn('Failed to get size for image: ' + n);
  });
}, T.prefetch = function (n, t) {
  var o = E++;
  return t && t(o), c.default.prefetchImage(n, o);
}, T.abortPrefetch = function (n) {
  c.default.abortRequest(n);
}, T.queryCache = function (n) {
  return t.default.async(function (o) {
    for (;;) switch (o.prev = o.next) {
      case 0:
        return o.next = 2, t.default.awrap(c.default.queryCache(n));
      case 2:
        return o.abrupt("return", o.sent);
      case 3:
      case "end":
        return o.stop();
    }
  }, null, null, null, Promise);
}, T.resolveAssetSource = w, T.propTypes = z;
var L = b.create({
  base: {
    overflow: 'hidden'
  }
});
m.exports = T;
}
