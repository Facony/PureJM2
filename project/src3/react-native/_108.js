/*!
 * module 108
 * deps: []
 */
export default function __module_108__(g,r,i,a,m,e,d) {
var t, o;
t = this, o = function (t) {
  'use strict';

  var o = 'undefined' != typeof globalThis && globalThis || 'undefined' != typeof self && self || void 0 !== o && o,
    n = {
      searchParams: 'URLSearchParams' in o,
      iterable: 'Symbol' in o && 'iterator' in Symbol,
      blob: 'FileReader' in o && 'Blob' in o && function () {
        try {
          return new Blob(), !0;
        } catch (t) {
          return !1;
        }
      }(),
      formData: 'FormData' in o,
      arrayBuffer: 'ArrayBuffer' in o
    };
  if (n.arrayBuffer) var s = ['[object Int8Array]', '[object Uint8Array]', '[object Uint8ClampedArray]', '[object Int16Array]', '[object Uint16Array]', '[object Int32Array]', '[object Uint32Array]', '[object Float32Array]', '[object Float64Array]'],
    h = ArrayBuffer.isView || function (t) {
      return t && s.indexOf(Object.prototype.toString.call(t)) > -1;
    };
  function f(t) {
    if ('string' != typeof t && (t = String(t)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(t) || '' === t) throw new TypeError('Invalid character in header field name: "' + t + '"');
    return t.toLowerCase();
  }
  function u(t) {
    return 'string' != typeof t && (t = String(t)), t;
  }
  function c(t) {
    var o = {
      next: function () {
        var o = t.shift();
        return {
          done: void 0 === o,
          value: o
        };
      }
    };
    return n.iterable && (o[Symbol.iterator] = function () {
      return o;
    }), o;
  }
  function y(t) {
    this.map = {}, t instanceof y ? t.forEach(function (t, o) {
      this.append(o, t);
    }, this) : Array.isArray(t) ? t.forEach(function (t) {
      this.append(t[0], t[1]);
    }, this) : t && Object.getOwnPropertyNames(t).forEach(function (o) {
      this.append(o, t[o]);
    }, this);
  }
  function l(t) {
    if (t.bodyUsed) return Promise.reject(new TypeError('Already read'));
    t.bodyUsed = !0;
  }
  function p(t) {
    return new Promise(function (o, n) {
      t.onload = function () {
        o(t.result);
      }, t.onerror = function () {
        n(t.error);
      };
    });
  }
  function b(t) {
    var o = new FileReader(),
      n = p(o);
    return o.readAsArrayBuffer(t), n;
  }
  function w(t) {
    for (var o = new Uint8Array(t), n = new Array(o.length), s = 0; s < o.length; s++) n[s] = String.fromCharCode(o[s]);
    return n.join('');
  }
  function v(t) {
    if (t.slice) return t.slice(0);
    var o = new Uint8Array(t.byteLength);
    return o.set(new Uint8Array(t)), o.buffer;
  }
  function _() {
    return this.bodyUsed = !1, this._initBody = function (t) {
      var o;
      this.bodyUsed = this.bodyUsed, this._bodyInit = t, t ? 'string' == typeof t ? this._bodyText = t : n.blob && Blob.prototype.isPrototypeOf(t) ? this._bodyBlob = t : n.formData && FormData.prototype.isPrototypeOf(t) ? this._bodyFormData = t : n.searchParams && URLSearchParams.prototype.isPrototypeOf(t) ? this._bodyText = t.toString() : n.arrayBuffer && n.blob && (o = t) && DataView.prototype.isPrototypeOf(o) ? (this._bodyArrayBuffer = v(t.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : n.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(t) || h(t)) ? this._bodyArrayBuffer = v(t) : this._bodyText = t = Object.prototype.toString.call(t) : this._bodyText = '', this.headers.get('content-type') || ('string' == typeof t ? this.headers.set('content-type', 'text/plain;charset=UTF-8') : this._bodyBlob && this._bodyBlob.type ? this.headers.set('content-type', this._bodyBlob.type) : n.searchParams && URLSearchParams.prototype.isPrototypeOf(t) && this.headers.set('content-type', 'application/x-www-form-urlencoded;charset=UTF-8'));
    }, n.blob && (this.blob = function () {
      var t = l(this);
      if (t) return t;
      if (this._bodyBlob) return Promise.resolve(this._bodyBlob);
      if (this._bodyArrayBuffer) return Promise.resolve(new Blob([this._bodyArrayBuffer]));
      if (this._bodyFormData) throw new Error('could not read FormData body as blob');
      return Promise.resolve(new Blob([this._bodyText]));
    }, this.arrayBuffer = function () {
      if (this._bodyArrayBuffer) {
        var t = l(this);
        return t || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(this._bodyArrayBuffer.buffer.slice(this._bodyArrayBuffer.byteOffset, this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength)) : Promise.resolve(this._bodyArrayBuffer));
      }
      return this.blob().then(b);
    }), this.text = function () {
      var t,
        o,
        n,
        s = l(this);
      if (s) return s;
      if (this._bodyBlob) return t = this._bodyBlob, o = new FileReader(), n = p(o), o.readAsText(t), n;
      if (this._bodyArrayBuffer) return Promise.resolve(w(this._bodyArrayBuffer));
      if (this._bodyFormData) throw new Error('could not read FormData body as text');
      return Promise.resolve(this._bodyText);
    }, n.formData && (this.formData = function () {
      return this.text().then(A);
    }), this.json = function () {
      return this.text().then(JSON.parse);
    }, this;
  }
  y.prototype.append = function (t, o) {
    t = f(t), o = u(o);
    var n = this.map[t];
    this.map[t] = n ? n + ', ' + o : o;
  }, y.prototype.delete = function (t) {
    delete this.map[f(t)];
  }, y.prototype.get = function (t) {
    return t = f(t), this.has(t) ? this.map[t] : null;
  }, y.prototype.has = function (t) {
    return this.map.hasOwnProperty(f(t));
  }, y.prototype.set = function (t, o) {
    this.map[f(t)] = u(o);
  }, y.prototype.forEach = function (t, o) {
    for (var n in this.map) this.map.hasOwnProperty(n) && t.call(o, this.map[n], n, this);
  }, y.prototype.keys = function () {
    var t = [];
    return this.forEach(function (o, n) {
      t.push(n);
    }), c(t);
  }, y.prototype.values = function () {
    var t = [];
    return this.forEach(function (o) {
      t.push(o);
    }), c(t);
  }, y.prototype.entries = function () {
    var t = [];
    return this.forEach(function (o, n) {
      t.push([n, o]);
    }), c(t);
  }, n.iterable && (y.prototype[Symbol.iterator] = y.prototype.entries);
  var E = ['DELETE', 'GET', 'HEAD', 'OPTIONS', 'POST', 'PUT'];
  function T(t, o) {
    if (!(this instanceof T)) throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
    var n,
      s,
      h = (o = o || {}).body;
    if (t instanceof T) {
      if (t.bodyUsed) throw new TypeError('Already read');
      this.url = t.url, this.credentials = t.credentials, o.headers || (this.headers = new y(t.headers)), this.method = t.method, this.mode = t.mode, this.signal = t.signal, h || null == t._bodyInit || (h = t._bodyInit, t.bodyUsed = !0);
    } else this.url = String(t);
    if (this.credentials = o.credentials || this.credentials || 'same-origin', !o.headers && this.headers || (this.headers = new y(o.headers)), this.method = (n = o.method || this.method || 'GET', s = n.toUpperCase(), E.indexOf(s) > -1 ? s : n), this.mode = o.mode || this.mode || null, this.signal = o.signal || this.signal, this.referrer = null, ('GET' === this.method || 'HEAD' === this.method) && h) throw new TypeError('Body not allowed for GET or HEAD requests');
    if (this._initBody(h), !('GET' !== this.method && 'HEAD' !== this.method || 'no-store' !== o.cache && 'no-cache' !== o.cache)) {
      var f = /([?&])_=[^&]*/;
      if (f.test(this.url)) this.url = this.url.replace(f, '$1_=' + new Date().getTime());else {
        this.url += (/\?/.test(this.url) ? '&' : '?') + '_=' + new Date().getTime();
      }
    }
  }
  function A(t) {
    var o = new FormData();
    return t.trim().split('&').forEach(function (t) {
      if (t) {
        var n = t.split('='),
          s = n.shift().replace(/\+/g, ' '),
          h = n.join('=').replace(/\+/g, ' ');
        o.append(decodeURIComponent(s), decodeURIComponent(h));
      }
    }), o;
  }
  function B(t, o) {
    if (!(this instanceof B)) throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
    o || (o = {}), this.type = 'default', this.status = void 0 === o.status ? 200 : o.status, this.ok = this.status >= 200 && this.status < 300, this.statusText = void 0 === o.statusText ? '' : '' + o.statusText, this.headers = new y(o.headers), this.url = o.url || '', this._initBody(t);
  }
  T.prototype.clone = function () {
    return new T(this, {
      body: this._bodyInit
    });
  }, _.call(T.prototype), _.call(B.prototype), B.prototype.clone = function () {
    return new B(this._bodyInit, {
      status: this.status,
      statusText: this.statusText,
      headers: new y(this.headers),
      url: this.url
    });
  }, B.error = function () {
    var t = new B(null, {
      status: 0,
      statusText: ''
    });
    return t.type = 'error', t;
  };
  var x = [301, 302, 303, 307, 308];
  B.redirect = function (t, o) {
    if (-1 === x.indexOf(o)) throw new RangeError('Invalid status code');
    return new B(null, {
      status: o,
      headers: {
        location: t
      }
    });
  }, t.DOMException = o.DOMException;
  try {
    new t.DOMException();
  } catch (o) {
    t.DOMException = function (t, o) {
      this.message = t, this.name = o;
      var n = Error(t);
      this.stack = n.stack;
    }, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException;
  }
  function O(s, h) {
    return new Promise(function (f, c) {
      var l = new T(s, h);
      if (l.signal && l.signal.aborted) return c(new t.DOMException('Aborted', 'AbortError'));
      var p = new XMLHttpRequest();
      function b() {
        p.abort();
      }
      p.onload = function () {
        var t,
          o,
          n = {
            status: p.status,
            statusText: p.statusText,
            headers: (t = p.getAllResponseHeaders() || '', o = new y(), t.replace(/\r?\n[\t ]+/g, ' ').split('\r').map(function (t) {
              return 0 === t.indexOf('\n') ? t.substr(1, t.length) : t;
            }).forEach(function (t) {
              var n = t.split(':'),
                s = n.shift().trim();
              if (s) {
                var h = n.join(':').trim();
                o.append(s, h);
              }
            }), o)
          };
        n.url = 'responseURL' in p ? p.responseURL : n.headers.get('X-Request-URL');
        var s = 'response' in p ? p.response : p.responseText;
        setTimeout(function () {
          f(new B(s, n));
        }, 0);
      }, p.onerror = function () {
        setTimeout(function () {
          c(new TypeError('Network request failed'));
        }, 0);
      }, p.ontimeout = function () {
        setTimeout(function () {
          c(new TypeError('Network request failed'));
        }, 0);
      }, p.onabort = function () {
        setTimeout(function () {
          c(new t.DOMException('Aborted', 'AbortError'));
        }, 0);
      }, p.open(l.method, function (t) {
        try {
          return '' === t && o.location.href ? o.location.href : t;
        } catch (o) {
          return t;
        }
      }(l.url), !0), 'include' === l.credentials ? p.withCredentials = !0 : 'omit' === l.credentials && (p.withCredentials = !1), 'responseType' in p && (n.blob ? p.responseType = 'blob' : n.arrayBuffer && l.headers.get('Content-Type') && -1 !== l.headers.get('Content-Type').indexOf('application/octet-stream') && (p.responseType = 'arraybuffer')), !h || 'object' != typeof h.headers || h.headers instanceof y ? l.headers.forEach(function (t, o) {
        p.setRequestHeader(o, t);
      }) : Object.getOwnPropertyNames(h.headers).forEach(function (t) {
        p.setRequestHeader(t, u(h.headers[t]));
      }), l.signal && (l.signal.addEventListener('abort', b), p.onreadystatechange = function () {
        4 === p.readyState && l.signal.removeEventListener('abort', b);
      }), p.send(void 0 === l._bodyInit ? null : l._bodyInit);
    });
  }
  O.polyfill = !0, o.fetch || (o.fetch = O, o.Headers = y, o.Request = T, o.Response = B), t.Headers = y, t.Request = T, t.Response = B, t.fetch = O, Object.defineProperty(t, '__esModule', {
    value: !0
  });
}, 'object' == typeof e && void 0 !== m ? o(e) : 'function' == typeof define && define.amd ? define(['exports'], o) : o(t.WHATWGFetch = {});
}
