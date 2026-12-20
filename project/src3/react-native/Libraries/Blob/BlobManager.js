/*!
 * module 132
 * deps: [8,12,25,26,133,3,134,135]
 */
export default function __module_132__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  l = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  n = t(r(d[4])),
  f = t(r(d[5])),
  c = r(d[6]),
  s = r(d[7]);
var x = function () {
  function t() {
    (0, o.default)(this, t);
  }
  return (0, u.default)(t, null, [{
    key: "createFromParts",
    value: function (l, o) {
      (0, f.default)(n.default, 'NativeBlobModule is available.');
      var u = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (t) {
          var l = 16 * Math.random() | 0;
          return ('x' == t ? l : 3 & l | 8).toString(16);
        }),
        s = l.map(function (t) {
          if (t instanceof ArrayBuffer || g.ArrayBufferView && t instanceof g.ArrayBufferView) throw new Error("Creating blobs from 'ArrayBuffer' and 'ArrayBufferView' are not supported");
          return t instanceof c ? {
            data: t.data,
            type: 'blob'
          } : {
            data: String(t),
            type: 'string'
          };
        }),
        x = s.reduce(function (t, l) {
          return 'string' === l.type ? t + g.unescape(encodeURI(l.data)).length : t + l.data.size;
        }, 0);
      return n.default.createFromParts(s, u), t.createFromOptions({
        blobId: u,
        offset: 0,
        size: x,
        type: o ? o.type : '',
        lastModified: o ? o.lastModified : Date.now()
      });
    }
  }, {
    key: "createFromOptions",
    value: function (t) {
      return s.register(t.blobId), (0, l.default)(Object.create(c.prototype), {
        data: null == t.__collector ? (0, l.default)({}, t, {
          __collector: (o = t.blobId, null == g.__blobCollectorProvider ? null : g.__blobCollectorProvider(o))
        }) : t
      });
      var o;
    }
  }, {
    key: "release",
    value: function (t) {
      (0, f.default)(n.default, 'NativeBlobModule is available.'), s.unregister(t), s.has(t) || n.default.release(t);
    }
  }, {
    key: "addNetworkingHandler",
    value: function () {
      (0, f.default)(n.default, 'NativeBlobModule is available.'), n.default.addNetworkingHandler();
    }
  }, {
    key: "addWebSocketHandler",
    value: function (t) {
      (0, f.default)(n.default, 'NativeBlobModule is available.'), n.default.addWebSocketHandler(t);
    }
  }, {
    key: "removeWebSocketHandler",
    value: function (t) {
      (0, f.default)(n.default, 'NativeBlobModule is available.'), n.default.removeWebSocketHandler(t);
    }
  }, {
    key: "sendOverSocket",
    value: function (t, l) {
      (0, f.default)(n.default, 'NativeBlobModule is available.'), n.default.sendOverSocket(t.data, l);
    }
  }]), t;
}();
x.isAvailable = !!n.default, m.exports = x;

}
