/*!
 * module 1631
 * deps: [1,58,55,2,19,3,1632,1634]
 */
export default function __module_1631__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n,
  o = t(r(d[1])),
  s = t(r(d[2])),
  l = r(d[3]),
  u = t(r(d[4])),
  c = t(r(d[5])),
  p = r(d[6]),
  f = t(r(d[7])),
  h = this && this.__extends || (n = function (t, o) {
    return (n = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, n) {
      t.__proto__ = n;
    } || function (t, n) {
      for (var o in n) n.hasOwnProperty(o) && (t[o] = n[o]);
    })(t, o);
  }, function (t, o) {
    function s() {
      this.constructor = t;
    }
    n(t, o), t.prototype = null === o ? Object.create(o) : (s.prototype = o.prototype, new s());
  }),
  v = this && this.__awaiter || function (t, n, o, s) {
    return new (o || (o = Promise))(function (l, u) {
      function c(t) {
        try {
          f(s.next(t));
        } catch (t) {
          u(t);
        }
      }
      function p(t) {
        try {
          f(s.throw(t));
        } catch (t) {
          u(t);
        }
      }
      function f(t) {
        var n;
        t.done ? l(t.value) : (n = t.value, n instanceof o ? n : new o(function (t) {
          t(n);
        })).then(c, p);
      }
      f((s = s.apply(t, n || [])).next());
    });
  },
  w = this && this.__generator || function (t, n) {
    var o,
      s,
      l,
      u,
      c = {
        label: 0,
        sent: function () {
          if (1 & l[0]) throw l[1];
          return l[1];
        },
        trys: [],
        ops: []
      };
    return u = {
      next: p(0),
      throw: p(1),
      return: p(2)
    }, "function" == typeof Symbol && (u[Symbol.iterator] = function () {
      return this;
    }), u;
    function p(t) {
      return function (n) {
        return f([t, n]);
      };
    }
    function f(u) {
      if (o) throw new TypeError("Generator is already executing.");
      for (; c;) try {
        if (o = 1, s && (l = 2 & u[0] ? s.return : u[0] ? s.throw || ((l = s.return) && l.call(s), 0) : s.next) && !(l = l.call(s, u[1])).done) return l;
        switch (s = 0, l && (u = [2 & u[0], l.value]), u[0]) {
          case 0:
          case 1:
            l = u;
            break;
          case 4:
            return c.label++, {
              value: u[1],
              done: !1
            };
          case 5:
            c.label++, s = u[1], u = [0];
            continue;
          case 7:
            u = c.ops.pop(), c.trys.pop();
            continue;
          default:
            if (!(l = (l = c.trys).length > 0 && l[l.length - 1]) && (6 === u[0] || 2 === u[0])) {
              c = 0;
              continue;
            }
            if (3 === u[0] && (!l || u[1] > l[0] && u[1] < l[3])) {
              c.label = u[1];
              break;
            }
            if (6 === u[0] && c.label < l[1]) {
              c.label = l[1], l = u;
              break;
            }
            if (l && c.label < l[2]) {
              c.label = l[2], c.ops.push(u);
              break;
            }
            l[2] && c.ops.pop(), c.trys.pop();
            continue;
        }
        u = n.call(t, c);
      } catch (t) {
        u = [6, t], s = 0;
      } finally {
        o = l = 0;
      }
      if (5 & u[0]) throw u[1];
      return {
        value: u[0] ? u[1] : void 0,
        done: !0
      };
    }
  },
  b = this && this.__rest || function (t, n) {
    var o = {};
    for (var s in t) Object.prototype.hasOwnProperty.call(t, s) && n.indexOf(s) < 0 && (o[s] = t[s]);
    if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
      var l = 0;
      for (s = Object.getOwnPropertySymbols(t); l < s.length; l++) n.indexOf(s[l]) < 0 && Object.prototype.propertyIsEnumerable.call(t, s[l]) && (o[s[l]] = t[s[l]]);
    }
    return o;
  },
  S = l.UIManager,
  y = (0, l.requireNativeComponent)('RNCWebView'),
  C = l.Image.resolveAssetSource,
  E = 0,
  L = function (t) {
    function n() {
      var n = null !== t && t.apply(this, arguments) || this;
      return n.startUrl = null, n.state = {
        viewState: n.props.startInLoadingState ? 'LOADING' : 'IDLE',
        lastErrorEvent: null
      }, n.onShouldStartLoadWithRequest = null, n.webViewRef = s.default.createRef(), n.messagingModuleName = "WebViewMessageHandler" + (E += 1), n.componentDidMount = function () {
        u.default.registerCallableModule(n.messagingModuleName, n);
      }, n.getCommands = function () {
        return S.getViewManagerConfig('RNCWebView').Commands;
      }, n.goForward = function () {
        S.dispatchViewManagerCommand(n.getWebViewHandle(), n.getCommands().goForward, void 0);
      }, n.goBack = function () {
        S.dispatchViewManagerCommand(n.getWebViewHandle(), n.getCommands().goBack, void 0);
      }, n.reload = function () {
        n.setState({
          viewState: 'LOADING'
        }), S.dispatchViewManagerCommand(n.getWebViewHandle(), n.getCommands().reload, void 0);
      }, n.stopLoading = function () {
        S.dispatchViewManagerCommand(n.getWebViewHandle(), n.getCommands().stopLoading, void 0);
      }, n.requestFocus = function () {
        S.dispatchViewManagerCommand(n.getWebViewHandle(), n.getCommands().requestFocus, void 0);
      }, n.postMessage = function (t) {
        S.dispatchViewManagerCommand(n.getWebViewHandle(), n.getCommands().postMessage, [String(t)]);
      }, n.clearFormData = function () {
        S.dispatchViewManagerCommand(n.getWebViewHandle(), n.getCommands().clearFormData, void 0);
      }, n.clearCache = function (t) {
        S.dispatchViewManagerCommand(n.getWebViewHandle(), n.getCommands().clearCache, [t]);
      }, n.clearHistory = function () {
        S.dispatchViewManagerCommand(n.getWebViewHandle(), n.getCommands().clearHistory, void 0);
      }, n.injectJavaScript = function (t) {
        S.dispatchViewManagerCommand(n.getWebViewHandle(), n.getCommands().injectJavaScript, [t]);
      }, n.updateNavigationState = function (t) {
        n.props.onNavigationStateChange && n.props.onNavigationStateChange(t.nativeEvent);
      }, n.getWebViewHandle = function () {
        var t = (0, l.findNodeHandle)(n.webViewRef.current);
        return (0, c.default)(null != t, 'nodeHandle expected to be non-null'), t;
      }, n.onLoadingStart = function (t) {
        var o = n.props.onLoadStart,
          s = t.nativeEvent.url;
        n.startUrl = s, o && o(t), n.updateNavigationState(t);
      }, n.onLoadingError = function (t) {
        t.persist();
        var o = n.props,
          s = o.onError,
          l = o.onLoadEnd;
        s ? s(t) : console.warn('Encountered an error loading page', t.nativeEvent), l && l(t), t.isDefaultPrevented() || n.setState({
          lastErrorEvent: t.nativeEvent,
          viewState: 'ERROR'
        });
      }, n.onHttpError = function (t) {
        var o = n.props.onHttpError;
        o && o(t);
      }, n.onRenderProcessGone = function (t) {
        var o = n.props.onRenderProcessGone;
        o && o(t);
      }, n.onLoadingFinish = function (t) {
        var o = n.props,
          s = o.onLoad,
          l = o.onLoadEnd,
          u = t.nativeEvent.url;
        s && s(t), l && l(t), u === n.startUrl && n.setState({
          viewState: 'IDLE'
        }), n.updateNavigationState(t);
      }, n.onMessage = function (t) {
        var o = n.props.onMessage;
        o && o(t);
      }, n.onLoadingProgress = function (t) {
        var o = n.props.onLoadProgress;
        1 === t.nativeEvent.progress && n.setState(function (t) {
          return 'LOADING' === t.viewState ? {
            viewState: 'IDLE'
          } : null;
        }), o && o(t);
      }, n.onShouldStartLoadWithRequestCallback = function (t, o, s) {
        s ? l.NativeModules.RNCWebView.onShouldStartLoadWithRequestCallback(t, s) : t && S.dispatchViewManagerCommand(n.getWebViewHandle(), n.getCommands().loadUrl, [String(o)]);
      }, n;
    }
    return h(n, t), n.prototype.render = function () {
      var t = this.props,
        n = t.onMessage,
        u = t.onShouldStartLoadWithRequest,
        h = t.originWhitelist,
        v = t.renderError,
        w = t.renderLoading,
        S = t.source,
        E = t.style,
        L = t.containerStyle,
        V = t.nativeConfig,
        W = void 0 === V ? {} : V,
        M = b(t, ["onMessage", "onShouldStartLoadWithRequest", "originWhitelist", "renderError", "renderLoading", "source", "style", "containerStyle", "nativeConfig"]),
        R = null;
      if ('LOADING' === this.state.viewState) R = (w || p.defaultRenderLoading)();else if ('ERROR' === this.state.viewState) {
        var O = this.state.lastErrorEvent;
        (0, c.default)(null != O, 'lastErrorEvent expected to be non-null'), R = (v || p.defaultRenderError)(O.domain, O.code, O.description);
      } else 'IDLE' !== this.state.viewState && console.error("RNCWebView invalid state encountered: " + this.state.viewState);
      var H = [f.default.container, f.default.webView, E],
        N = [f.default.container, L];
      "number" != typeof S && S && 'method' in S && ('POST' === S.method && S.headers ? console.warn('WebView: `source.headers` is not supported when using POST.') : 'GET' === S.method && S.body && console.warn('WebView: `source.body` is not supported when using GET.'));
      var P = W.component || y;
      this.onShouldStartLoadWithRequest = (0, p.createOnShouldStartLoadWithRequest)(this.onShouldStartLoadWithRequestCallback, h, u);
      var _ = s.default.createElement(P, (0, o.default)({
        key: "webViewKey"
      }, M, {
        messagingEnabled: 'function' == typeof n,
        messagingModuleName: this.messagingModuleName,
        onLoadingError: this.onLoadingError,
        onLoadingFinish: this.onLoadingFinish,
        onLoadingProgress: this.onLoadingProgress,
        onLoadingStart: this.onLoadingStart,
        onHttpError: this.onHttpError,
        onRenderProcessGone: this.onRenderProcessGone,
        onMessage: this.onMessage,
        onShouldStartLoadWithRequest: this.onShouldStartLoadWithRequest,
        ref: this.webViewRef,
        source: C(S),
        style: H
      }, W.props));
      return s.default.createElement(l.View, {
        style: N
      }, _, R);
    }, n.defaultProps = {
      overScrollMode: 'always',
      javaScriptEnabled: !0,
      thirdPartyCookiesEnabled: !0,
      scalesPageToFit: !0,
      allowsFullscreenVideo: !1,
      allowFileAccess: !1,
      saveFormDataDisabled: !1,
      cacheEnabled: !0,
      androidHardwareAccelerationDisabled: !1,
      androidLayerType: 'none',
      originWhitelist: p.defaultOriginWhitelist,
      setSupportMultipleWindows: !0,
      setBuiltInZoomControls: !0,
      setDisplayZoomControls: !1,
      nestedScrollEnabled: !1
    }, n.isFileUploadSupported = function () {
      return v(void 0, void 0, void 0, function () {
        return w(this, function (t) {
          return [2, l.NativeModules.RNCWebView.isFileUploadSupported()];
        });
      });
    }, n;
  }(s.default.Component);
e.default = L;
}
