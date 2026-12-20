/*!
 * module 2062
 * deps: [1,440,58,456,155,156,157,159,162,55,2,2063,2064,2065]
 */
export default function __module_2062__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), Object.defineProperty(e, "Overlay", {
  enumerable: !0,
  get: function () {
    return N.default;
  }
}), Object.defineProperty(e, "Sheet", {
  enumerable: !0,
  get: function () {
    return h.default;
  }
}), Object.defineProperty(e, "Button", {
  enumerable: !0,
  get: function () {
    return p.default;
  }
}), e.default = e.ShareSheet = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  s = t(r(d[4])),
  l = t(r(d[5])),
  c = t(r(d[6])),
  f = t(r(d[7])),
  S = t(r(d[8])),
  R = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = A(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      s = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var c = s ? Object.getOwnPropertyDescriptor(t, l) : null;
      c && (c.get || c.set) ? Object.defineProperty(u, l, c) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[9])),
  E = r(d[10]),
  N = t(r(d[11])),
  h = t(r(d[12])),
  p = t(r(d[13]));
function A(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (A = function (t) {
    return t ? o : n;
  })(t);
}
function v() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var I = E.Platform.constants.Version < 19,
  M = E.StyleSheet.create({
    actionSheetContainer: {
      flex: 1,
      paddingTop: 10,
      paddingBottom: 0,
      justifyContent: 'flex-end',
      backgroundColor: 'rgba(0, 0, 0, 0.5)'
    },
    buttonContainer: {
      overflow: 'hidden',
      backgroundColor: 'white',
      paddingBottom: 5,
      paddingTop: 5
    }
  }),
  O = {
    flex: 1
  },
  P = function (t) {
    (0, c.default)(I, t);
    var n,
      p,
      A = (n = I, p = v(), function () {
        var t,
          o = (0, S.default)(n);
        if (p) {
          var u = (0, S.default)(this).constructor;
          t = Reflect.construct(o, arguments, u);
        } else t = o.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function I() {
      return (0, s.default)(this, I), A.apply(this, arguments);
    }
    return (0, l.default)(I, [{
      key: "componentDidMount",
      value: function () {
        this.backButtonHandler = this.backButtonHandler.bind(this), E.BackHandler.addEventListener('backPress', this.backButtonHandler);
      }
    }, {
      key: "componentWillUnmount",
      value: function () {
        E.BackHandler.removeEventListener('backPress', this.backButtonHandler);
      }
    }, {
      key: "backButtonHandler",
      value: function () {
        return !!this.props.visible && (this.props.onCancel(), !0);
      }
    }, {
      key: "render",
      value: function () {
        var t = this.props,
          n = t.style,
          s = void 0 === n ? {} : n,
          l = t.overlayStyle,
          c = void 0 === l ? {} : l,
          f = (0, u.default)(t, ["style", "overlayStyle"]);
        return R.createElement(N.default, (0, o.default)({
          visible: this.props.visible
        }, f), R.createElement(E.View, {
          style: [M.actionSheetContainer, c]
        }, R.createElement(E.TouchableOpacity, {
          style: O,
          onPress: this.props.onCancel
        }), R.createElement(h.default, {
          visible: this.props.visible
        }, R.createElement(E.View, {
          style: [M.buttonContainer, s]
        }, this.props.children))));
      }
    }]), I;
  }(R.Component);
e.ShareSheet = P;
var _ = function (t) {
    var o, u;
    return n.default.async(function (s) {
      for (;;) switch (s.prev = s.next) {
        case 0:
          if (!t.url && !t.urls || 'android' !== E.Platform.OS) {
            s.next = 26;
            break;
          }
          return o = t.urls || (t.url ? [t.url] : []), s.prev = 2, s.next = 5, n.default.awrap(Promise.all(o.map(function (t) {
            return new Promise(function (n, o) {
              E.NativeModules.RNShare.isBase64File(t, function (t) {
                o(t);
              }, function (t) {
                n(t);
              });
            });
          })));
        case 5:
          if (u = s.sent, u.includes(!0)) {
            s.next = 9;
            break;
          }
          return s.abrupt("return", Promise.resolve(!0));
        case 9:
          return s.next = 11, n.default.awrap(E.PermissionsAndroid.check(E.PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE));
        case 11:
          if (!s.sent) {
            s.next = 14;
            break;
          }
          return s.abrupt("return", Promise.resolve(!0));
        case 14:
          if (!I) {
            s.next = 21;
            break;
          }
          return s.next = 17, n.default.awrap(E.PermissionsAndroid.request(E.PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE));
        case 17:
          if (s.sent !== E.PermissionsAndroid.RESULTS.GRANTED) {
            s.next = 20;
            break;
          }
          return s.abrupt("return", Promise.resolve());
        case 20:
          throw new Error('Write Permission not available');
        case 21:
          s.next = 26;
          break;
        case 23:
          return s.prev = 23, s.t0 = s.catch(2), s.abrupt("return", Promise.reject(s.t0));
        case 26:
          return s.abrupt("return", Promise.resolve(!0));
        case 27:
        case "end":
          return s.stop();
      }
    }, null, null, [[2, 23]], Promise);
  },
  b = function () {
    function t() {
      (0, s.default)(this, t);
    }
    return (0, l.default)(t, null, [{
      key: "open",
      value: function (t) {
        return new Promise(function (n, o) {
          _(t).then(function () {
            if ('ios' === E.Platform.OS && t.url && !t.urls) {
              var u = t.url;
              delete t.url, t.urls = [u], t.filename && !t.filenames && (t.filenames = [t.filename], delete t.filename);
            }
            E.NativeModules.RNShare.open(t, function (t) {
              return o({
                error: t
              });
            }, function (u, s) {
              return u ? n({
                app: s,
                message: s
              }) : !1 === t.failOnCancel ? n({
                dismissedAction: !0
              }) : void o(new Error('User did not share'));
            });
          }).catch(function (t) {
            return o(t);
          });
        });
      }
    }, {
      key: "shareSingle",
      value: function (t) {
        if ('ios' === E.Platform.OS || 'android' === E.Platform.OS) return new Promise(function (n, o) {
          _(t).then(function () {
            E.NativeModules.RNShare.shareSingle(t, function (t) {
              return o({
                error: t
              });
            }, function (t, o) {
              return n({
                message: t,
                app: o
              });
            });
          }).catch(function (t) {
            return o(t);
          });
        });
        throw new Error('Not implemented');
      }
    }, {
      key: "isPackageInstalled",
      value: function (t) {
        if ('android' === E.Platform.OS) return new Promise(function (n, o) {
          E.NativeModules.RNShare.isPackageInstalled(t, function (t) {
            return o({
              error: t
            });
          }, function (t) {
            return n({
              isInstalled: t,
              message: 'Package is Installed'
            });
          });
        });
        throw new Error('Not implemented');
      }
    }]), t;
  }();
b.Social = {
  FACEBOOK: E.NativeModules.RNShare.FACEBOOK || 'facebook',
  FACEBOOK_STORIES: E.NativeModules.RNShare.FACEBOOK_STORIES || 'facebook-stories',
  PAGESMANAGER: E.NativeModules.RNShare.PAGESMANAGER || 'pagesmanager',
  TWITTER: E.NativeModules.RNShare.TWITTER || 'twitter',
  WHATSAPP: E.NativeModules.RNShare.WHATSAPP || 'whatsapp',
  INSTAGRAM: E.NativeModules.RNShare.INSTAGRAM || 'instagram',
  INSTAGRAM_STORIES: E.NativeModules.RNShare.INSTAGRAM_STORIES || 'instagramstories',
  GOOGLEPLUS: E.NativeModules.RNShare.GOOGLEPLUS || 'googleplus',
  EMAIL: E.NativeModules.RNShare.EMAIL || 'email',
  PINTEREST: E.NativeModules.RNShare.PINTEREST || 'pinterest',
  LINKEDIN: E.NativeModules.RNShare.LINKEDIN || 'linkedin',
  SMS: E.NativeModules.RNShare.SMS || 'sms'
}, b.InstagramStories = {
  SHARE_BACKGROUND_IMAGE: E.NativeModules.RNShare.SHARE_BACKGROUND_IMAGE || 'shareBackgroundImage',
  SHARE_BACKGROUND_VIDEO: E.NativeModules.RNShare.SHARE_BACKGROUND_VIDEO || 'shareBackgroundVideo',
  SHARE_STICKER_IMAGE: E.NativeModules.RNShare.SHARE_STICKER_IMAGE || 'shareStickerImage',
  SHARE_BACKGROUND_AND_STICKER_IMAGE: E.NativeModules.RNShare.SHARE_BACKGROUND_AND_STICKER_IMAGE || 'shareBackgroundAndStickerImage'
}, b.FacebookStories = {
  SHARE_BACKGROUND_IMAGE: E.NativeModules.RNShare.SHARE_BACKGROUND_IMAGE || 'shareBackgroundImage',
  SHARE_STICKER_IMAGE: E.NativeModules.RNShare.SHARE_STICKER_IMAGE || 'shareStickerImage',
  SHARE_BACKGROUND_AND_STICKER_IMAGE: E.NativeModules.RNShare.SHARE_BACKGROUND_AND_STICKER_IMAGE || 'shareBackgroundAndStickerImage'
};
var k = b;
e.default = k;
}
