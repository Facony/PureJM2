/*!
 * module 131
 * deps: [21,26,33,25,36,38,35,132,136,137,140,145,3,5]
 */
export default function __module_131__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  s = r(d[1]),
  n = r(d[2]),
  o = r(d[3]),
  h = r(d[4]),
  p = r(d[5]),
  u = r(d[6]);
function c(t) {
  var s = _();
  return function () {
    var n,
      o = u(t);
    if (s) {
      var h = u(this).constructor;
      n = Reflect.construct(o, arguments, h);
    } else n = o.apply(this, arguments);
    return p(this, n);
  };
}
function _() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var l = r(d[7]),
  y = r(d[8]),
  f = r(d[9]),
  v = r(d[10]),
  R = r(d[11]),
  E = r(d[12]),
  b = r(d[13]);
l.isAvailable && l.addNetworkingHandler();
var k = 0,
  N = 1,
  w = 2,
  S = 3,
  D = 4,
  T = {
    arraybuffer: 'function' == typeof g.ArrayBuffer,
    blob: 'function' == typeof g.Blob,
    document: !1,
    json: !0,
    text: !0,
    '': !0
  },
  q = ['abort', 'error', 'load', 'loadstart', 'progress', 'timeout', 'loadend'],
  O = q.concat('readystatechange'),
  I = function (t) {
    h(n, t);
    var s = c(n);
    function n() {
      return o(this, n), s.apply(this, arguments);
    }
    return n;
  }(y.apply(void 0, q)),
  L = function (p) {
    h(y, p);
    var _ = c(y);
    function y() {
      var t;
      return o(this, y), (t = _.call(this)).UNSENT = k, t.OPENED = N, t.HEADERS_RECEIVED = w, t.LOADING = S, t.DONE = D, t.readyState = k, t.status = 0, t.timeout = 0, t.withCredentials = !0, t.upload = new I(), t._aborted = !1, t._hasError = !1, t._method = null, t._perfKey = null, t._response = '', t._url = null, t._timedOut = !1, t._trackingName = 'unknown', t._incrementalEvents = !1, t._reset(), t;
    }
    return s(y, [{
      key: "_reset",
      value: function () {
        this.readyState = this.UNSENT, this.responseHeaders = void 0, this.status = 0, delete this.responseURL, this._requestId = null, this._cachedResponse = void 0, this._hasError = !1, this._headers = {}, this._response = '', this._responseType = '', this._sent = !1, this._lowerCaseResponseHeaders = {}, this._clearSubscriptions(), this._timedOut = !1;
      }
    }, {
      key: "responseType",
      get: function () {
        return this._responseType;
      },
      set: function (t) {
        if (this._sent) throw new Error("Failed to set the 'responseType' property on 'XMLHttpRequest': The response type cannot be set after the request has been sent.");
        T.hasOwnProperty(t) ? (E(T[t] || 'document' === t, "The provided value '" + t + "' is unsupported in this environment."), 'blob' === t && E(l.isAvailable, 'Native module BlobModule is required for blob support'), this._responseType = t) : b(!1, "The provided value '" + t + "' is not a valid 'responseType'.");
      }
    }, {
      key: "responseText",
      get: function () {
        if ('' !== this._responseType && 'text' !== this._responseType) throw new Error("The 'responseText' property is only available if 'responseType' is set to '' or 'text', but it is '" + this._responseType + "'.");
        return this.readyState < S ? '' : this._response;
      }
    }, {
      key: "response",
      get: function () {
        var t = this.responseType;
        if ('' === t || 'text' === t) return this.readyState < S || this._hasError ? '' : this._response;
        if (this.readyState !== D) return null;
        if (void 0 !== this._cachedResponse) return this._cachedResponse;
        switch (t) {
          case 'document':
            this._cachedResponse = null;
            break;
          case 'arraybuffer':
            this._cachedResponse = R.toByteArray(this._response).buffer;
            break;
          case 'blob':
            if ('object' == typeof this._response && this._response) this._cachedResponse = l.createFromOptions(this._response);else {
              if ('' !== this._response) throw new Error("Invalid response for blob: " + this._response);
              this._cachedResponse = l.createFromParts([]);
            }
            break;
          case 'json':
            try {
              this._cachedResponse = JSON.parse(this._response);
            } catch (t) {
              this._cachedResponse = null;
            }
            break;
          default:
            this._cachedResponse = null;
        }
        return this._cachedResponse;
      }
    }, {
      key: "__didCreateRequest",
      value: function (t) {
        this._requestId = t, y._interceptor && y._interceptor.requestSent(t, this._url || '', this._method || 'GET', this._headers);
      }
    }, {
      key: "__didUploadProgress",
      value: function (t, s, n) {
        t === this._requestId && this.upload.dispatchEvent({
          type: 'progress',
          lengthComputable: !0,
          loaded: s,
          total: n
        });
      }
    }, {
      key: "__didReceiveResponse",
      value: function (t, s, n, o) {
        t === this._requestId && (null != this._perfKey && f.stopTimespan(this._perfKey), this.status = s, this.setResponseHeaders(n), this.setReadyState(this.HEADERS_RECEIVED), o || '' === o ? this.responseURL = o : delete this.responseURL, y._interceptor && y._interceptor.responseReceived(t, o || this._url || '', s, n || {}));
      }
    }, {
      key: "__didReceiveData",
      value: function (t, s) {
        t === this._requestId && (this._response = s, this._cachedResponse = void 0, this.setReadyState(this.LOADING), y._interceptor && y._interceptor.dataReceived(t, s));
      }
    }, {
      key: "__didReceiveIncrementalData",
      value: function (t, s, n, o) {
        t === this._requestId && (this._response ? this._response += s : this._response = s, y._interceptor && y._interceptor.dataReceived(t, s), this.setReadyState(this.LOADING), this.__didReceiveDataProgress(t, n, o));
      }
    }, {
      key: "__didReceiveDataProgress",
      value: function (t, s, n) {
        t === this._requestId && this.dispatchEvent({
          type: 'progress',
          lengthComputable: n >= 0,
          loaded: s,
          total: n
        });
      }
    }, {
      key: "__didCompleteResponse",
      value: function (t, s, n) {
        t === this._requestId && (s && ('' !== this._responseType && 'text' !== this._responseType || (this._response = s), this._hasError = !0, n && (this._timedOut = !0)), this._clearSubscriptions(), this._requestId = null, this.setReadyState(this.DONE), s ? y._interceptor && y._interceptor.loadingFailed(t, s) : y._interceptor && y._interceptor.loadingFinished(t, this._response.length));
      }
    }, {
      key: "_clearSubscriptions",
      value: function () {
        (this._subscriptions || []).forEach(function (t) {
          t && t.remove();
        }), this._subscriptions = [];
      }
    }, {
      key: "getAllResponseHeaders",
      value: function () {
        if (!this.responseHeaders) return null;
        var t = this.responseHeaders || {};
        return Object.keys(t).map(function (s) {
          return s + ': ' + t[s];
        }).join('\r\n');
      }
    }, {
      key: "getResponseHeader",
      value: function (t) {
        var s = this._lowerCaseResponseHeaders[t.toLowerCase()];
        return void 0 !== s ? s : null;
      }
    }, {
      key: "setRequestHeader",
      value: function (t, s) {
        if (this.readyState !== this.OPENED) throw new Error('Request has not been opened');
        this._headers[t.toLowerCase()] = String(s);
      }
    }, {
      key: "setTrackingName",
      value: function (t) {
        return this._trackingName = t, this;
      }
    }, {
      key: "open",
      value: function (t, s, n) {
        if (this.readyState !== this.UNSENT) throw new Error('Cannot open, already sending');
        if (void 0 !== n && !n) throw new Error('Synchronous http requests are not supported');
        if (!s) throw new Error('Cannot load an empty url');
        this._method = t.toUpperCase(), this._url = s, this._aborted = !1, this.setReadyState(this.OPENED);
      }
    }, {
      key: "send",
      value: function (s) {
        var n = this;
        if (this.readyState !== this.OPENED) throw new Error('Request has not been opened');
        if (this._sent) throw new Error('Request has already been sent');
        this._sent = !0;
        var o = this._incrementalEvents || !!this.onreadystatechange || !!this.onprogress;
        this._subscriptions.push(v.addListener('didSendNetworkData', function (s) {
          return n.__didUploadProgress.apply(n, t(s));
        })), this._subscriptions.push(v.addListener('didReceiveNetworkResponse', function (s) {
          return n.__didReceiveResponse.apply(n, t(s));
        })), this._subscriptions.push(v.addListener('didReceiveNetworkData', function (s) {
          return n.__didReceiveData.apply(n, t(s));
        })), this._subscriptions.push(v.addListener('didReceiveNetworkIncrementalData', function (s) {
          return n.__didReceiveIncrementalData.apply(n, t(s));
        })), this._subscriptions.push(v.addListener('didReceiveNetworkDataProgress', function (s) {
          return n.__didReceiveDataProgress.apply(n, t(s));
        })), this._subscriptions.push(v.addListener('didCompleteNetworkResponse', function (s) {
          return n.__didCompleteResponse.apply(n, t(s));
        }));
        var h = 'text';
        'arraybuffer' === this._responseType && (h = 'base64'), 'blob' === this._responseType && (h = 'blob');
        var p;
        p = 'unknown' !== n._trackingName ? n._trackingName : n._url, n._perfKey = 'network_XMLHttpRequest_' + String(p), f.startTimespan(n._perfKey), E(n._method, 'XMLHttpRequest method needs to be defined (%s).', p), E(n._url, 'XMLHttpRequest URL needs to be defined (%s).', p), v.sendRequest(n._method, n._trackingName, n._url, n._headers, s, h, o, n.timeout, n.__didCreateRequest.bind(n), n.withCredentials);
      }
    }, {
      key: "abort",
      value: function () {
        this._aborted = !0, this._requestId && v.abortRequest(this._requestId), this.readyState === this.UNSENT || this.readyState === this.OPENED && !this._sent || this.readyState === this.DONE || (this._reset(), this.setReadyState(this.DONE)), this._reset();
      }
    }, {
      key: "setResponseHeaders",
      value: function (t) {
        this.responseHeaders = t || null;
        var s = t || {};
        this._lowerCaseResponseHeaders = Object.keys(s).reduce(function (t, n) {
          return t[n.toLowerCase()] = s[n], t;
        }, {});
      }
    }, {
      key: "setReadyState",
      value: function (t) {
        this.readyState = t, this.dispatchEvent({
          type: 'readystatechange'
        }), t === this.DONE && (this._aborted ? this.dispatchEvent({
          type: 'abort'
        }) : this._hasError ? this._timedOut ? this.dispatchEvent({
          type: 'timeout'
        }) : this.dispatchEvent({
          type: 'error'
        }) : this.dispatchEvent({
          type: 'load'
        }), this.dispatchEvent({
          type: 'loadend'
        }));
      }
    }, {
      key: "addEventListener",
      value: function (t, s) {
        'readystatechange' !== t && 'progress' !== t || (this._incrementalEvents = !0), n(u(y.prototype), "addEventListener", this).call(this, t, s);
      }
    }], [{
      key: "setInterceptor",
      value: function (t) {
        y._interceptor = t;
      }
    }]), y;
  }(y.apply(void 0, t(O)));
L.UNSENT = k, L.OPENED = N, L.HEADERS_RECEIVED = w, L.LOADING = S, L.DONE = D, L._interceptor = null, m.exports = L;
}
