/*!
 * module 147
 * deps: [8,53,25,26,36,38,35,148,134,132,136,142,149,145,144,3]
 */
export default function __module_147__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  s = t(r(d[1])),
  n = t(r(d[2])),
  o = t(r(d[3])),
  c = t(r(d[4])),
  u = t(r(d[5])),
  l = t(r(d[6])),
  f = t(r(d[7]));
function h() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var y = r(d[8]),
  b = r(d[9]),
  p = r(d[10]),
  v = r(d[11]),
  _ = r(d[12]),
  E = r(d[13]),
  k = r(d[14]),
  I = r(d[15]),
  S = 0,
  N = 1,
  w = 2,
  O = 3,
  C = 0,
  L = function (t) {
    (0, c.default)(A, t);
    var p,
      L,
      T = (p = A, L = h(), function () {
        var t,
          s = (0, l.default)(p);
        if (L) {
          var n = (0, l.default)(this).constructor;
          t = Reflect.construct(s, arguments, n);
        } else t = s.apply(this, arguments);
        return (0, u.default)(this, t);
      });
    function A(t, o, c) {
      var u;
      (0, n.default)(this, A), (u = T.call(this)).CONNECTING = S, u.OPEN = N, u.CLOSING = w, u.CLOSED = O, u.readyState = S, 'string' == typeof o && (o = [o]);
      var l = c || {},
        h = l.headers,
        y = void 0 === h ? {} : h,
        b = (0, s.default)(l, ["headers"]);
      return b && 'string' == typeof b.origin && (console.warn('Specifying `origin` as a WebSocket connection option is deprecated. Include it under `headers` instead.'), y.origin = b.origin, delete b.origin), Object.keys(b).length > 0 && console.warn('Unrecognized WebSocket connection option(s) `' + Object.keys(b).join('`, `') + "`. Did you mean to put these under `headers`?"), Array.isArray(o) || (o = null), u._eventEmitter = new v(f.default), u._socketId = C++, u._registerEvents(), f.default.connect(t, o, {
        headers: y
      }, u._socketId), u;
    }
    return (0, o.default)(A, [{
      key: "binaryType",
      get: function () {
        return this._binaryType;
      },
      set: function (t) {
        if ('blob' !== t && 'arraybuffer' !== t) throw new Error("binaryType must be either 'blob' or 'arraybuffer'");
        'blob' !== this._binaryType && 'blob' !== t || (I(b.isAvailable, 'Native module BlobModule is required for blob support'), 'blob' === t ? b.addWebSocketHandler(this._socketId) : b.removeWebSocketHandler(this._socketId)), this._binaryType = t;
      }
    }, {
      key: "close",
      value: function (t, s) {
        this.readyState !== this.CLOSING && this.readyState !== this.CLOSED && (this.readyState = this.CLOSING, this._close(t, s));
      }
    }, {
      key: "send",
      value: function (t) {
        if (this.readyState === this.CONNECTING) throw new Error('INVALID_STATE_ERR');
        if (t instanceof y) return I(b.isAvailable, 'Native module BlobModule is required for blob support'), void b.sendOverSocket(t, this._socketId);
        if ('string' != typeof t) {
          if (!(t instanceof ArrayBuffer || ArrayBuffer.isView(t))) throw new Error('Unsupported data type');
          f.default.sendBinary(k(t), this._socketId);
        } else f.default.send(t, this._socketId);
      }
    }, {
      key: "ping",
      value: function () {
        if (this.readyState === this.CONNECTING) throw new Error('INVALID_STATE_ERR');
        f.default.ping(this._socketId);
      }
    }, {
      key: "_close",
      value: function (t, s) {
        var n = 'number' == typeof t ? t : 1e3,
          o = 'string' == typeof s ? s : '';
        f.default.close(n, o, this._socketId), b.isAvailable && 'blob' === this._binaryType && b.removeWebSocketHandler(this._socketId);
      }
    }, {
      key: "_unregisterEvents",
      value: function () {
        this._subscriptions.forEach(function (t) {
          return t.remove();
        }), this._subscriptions = [];
      }
    }, {
      key: "_registerEvents",
      value: function () {
        var t = this;
        this._subscriptions = [this._eventEmitter.addListener('websocketMessage', function (s) {
          if (s.id === t._socketId) {
            var n = s.data;
            switch (s.type) {
              case 'binary':
                n = E.toByteArray(s.data).buffer;
                break;
              case 'blob':
                n = b.createFromOptions(s.data);
            }
            t.dispatchEvent(new _('message', {
              data: n
            }));
          }
        }), this._eventEmitter.addListener('websocketOpen', function (s) {
          s.id === t._socketId && (t.readyState = t.OPEN, t.protocol = s.protocol, t.dispatchEvent(new _('open')));
        }), this._eventEmitter.addListener('websocketClosed', function (s) {
          s.id === t._socketId && (t.readyState = t.CLOSED, t.dispatchEvent(new _('close', {
            code: s.code,
            reason: s.reason
          })), t._unregisterEvents(), t.close());
        }), this._eventEmitter.addListener('websocketFailed', function (s) {
          s.id === t._socketId && (t.readyState = t.CLOSED, t.dispatchEvent(new _('error', {
            message: s.message
          })), t.dispatchEvent(new _('close', {
            message: s.message
          })), t._unregisterEvents(), t.close());
        })];
      }
    }]), A;
  }(p.apply(void 0, ['close', 'error', 'message', 'open']));
L.CONNECTING = S, L.OPEN = N, L.CLOSING = w, L.CLOSED = O, m.exports = L;
}
