/*!
 * module 536
 * deps: [1,459,155,156,157,159,162,537,544,550,537,563,564]
 */
export default function __module_536__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.firebase = e.default = e.SDK_VERSION = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  s = t(r(d[4])),
  u = t(r(d[5])),
  c = t(r(d[6])),
  f = r(d[7]),
  v = r(d[8]),
  y = r(d[9]),
  b = r(d[10]),
  h = t(r(d[11])),
  p = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = w(n);
    if (o && o.has(t)) return o.get(t);
    var l = {},
      s = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var u in t) if ("default" !== u && Object.prototype.hasOwnProperty.call(t, u)) {
      var c = s ? Object.getOwnPropertyDescriptor(t, u) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, u, c) : l[u] = t[u];
    }
    l.default = t, o && o.set(t, l);
    return l;
  }(r(d[12]));
function w(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (w = function (t) {
    return t ? o : n;
  })(t);
}
function E() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var S = ['app_clear_data', 'app_uninstall', 'app_update', 'error', 'first_open', 'in_app_purchase', 'notification_dismiss', 'notification_foreground', 'notification_open', 'notification_receive', 'os_update', 'session_start', 'user_engagement'],
  k = function (t) {
    (0, s.default)(k, t);
    var y,
      h,
      w = (y = k, h = E(), function () {
        var t,
          n = (0, c.default)(y);
        if (h) {
          var o = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, u.default)(this, t);
      });
    function k() {
      return (0, o.default)(this, k), w.apply(this, arguments);
    }
    return (0, l.default)(k, [{
      key: "logEvent",
      value: function (t) {
        var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, f.isString)(t)) throw new Error("firebase.analytics().logEvent(*) 'name' expected a string value.");
        if (!(0, f.isUndefined)(n) && !(0, f.isObject)(n)) throw new Error("firebase.analytics().logEvent(_, *) 'params' expected an object value.");
        if ((0, f.isOneOf)(t, S)) throw new Error("firebase.analytics().logEvent(*) 'name' the event name '" + t + "' is reserved and can not be used.");
        if (!(0, f.isAlphaNumericUnderscore)(t) || t.length > 40) throw new Error("firebase.analytics().logEvent(*) 'name' invalid event name '" + t + "'. Names should contain 1 to 40 alphanumeric characters or underscores.");
        if (n && Object.keys(n).length > 25) throw new Error("firebase.analytics().logEvent(_, *) 'params' maximum number of parameters exceeded (25).");
        return this.native.logEvent(t, n);
      }
    }, {
      key: "setAnalyticsCollectionEnabled",
      value: function (t) {
        if (!(0, b.isBoolean)(t)) throw new Error("firebase.analytics().setAnalyticsCollectionEnabled(*) 'enabled' expected a boolean value.");
        return this.native.setAnalyticsCollectionEnabled(t);
      }
    }, {
      key: "setCurrentScreen",
      value: function (t, n) {
        return console.warn('firebase.analytics().setCurrentScreen(), is now deprecated. Please use firebase.analytics().logScreenView() instead'), this.logScreenView({
          screen_name: t,
          screen_class: n
        });
      }
    }, {
      key: "setMinimumSessionDuration",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        if (!(0, f.isNumber)(t)) throw new Error("firebase.analytics().setMinimumSessionDuration(*) 'milliseconds' expected a number value.");
        if (t < 0) throw new Error("firebase.analytics().setMinimumSessionDuration(*) 'milliseconds' expected a positive number value.");
        return this.native.setMinimumSessionDuration(t);
      }
    }, {
      key: "setSessionTimeoutDuration",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 18e5;
        if (!(0, f.isNumber)(t)) throw new Error("firebase.analytics().setSessionTimeoutDuration(*) 'milliseconds' expected a number value.");
        if (t < 0) throw new Error("firebase.analytics().setSessionTimeoutDuration(*) 'milliseconds' expected a positive number value.");
        return this.native.setSessionTimeoutDuration(t);
      }
    }, {
      key: "setUserId",
      value: function (t) {
        if (!(0, f.isNull)(t) && !(0, f.isString)(t)) throw new Error("firebase.analytics().setUserId(*) 'id' expected a string value.");
        return this.native.setUserId(t);
      }
    }, {
      key: "setUserProperty",
      value: function (t, n) {
        if (!(0, f.isString)(t)) throw new Error("firebase.analytics().setUserProperty(*) 'name' expected a string value.");
        if (null !== n && !(0, f.isString)(n)) throw new Error("firebase.analytics().setUserProperty(_, *) 'value' expected a string value.");
        return this.native.setUserProperty(t, n);
      }
    }, {
      key: "setUserProperties",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error("firebase.analytics().setUserProperties(*) 'properties' expected an object of key/value pairs.");
        for (var o = Object.entries(t), l = 0; l < o.length; l++) {
          var s = (0, n.default)(o[l], 2),
            u = s[0],
            c = s[1];
          if (!(0, f.isNull)(c) && !(0, f.isString)(c)) throw new Error("firebase.analytics().setUserProperties(*) 'properties' value for parameter '" + u + "' is invalid, expected a string.");
        }
        return this.native.setUserProperties(t);
      }
    }, {
      key: "resetAnalyticsData",
      value: function () {
        return this.native.resetAnalyticsData();
      }
    }, {
      key: "logAddPaymentInfo",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logAddPaymentInfo(*): The supplied arg must be an object of key/values.');
        return (0, v.validateCompound)(t, 'value', 'currency', 'firebase.analytics().logAddPaymentInfo(*):'), this.logEvent('add_payment_info', (0, v.validateStruct)(t, p.AddPaymentInfo, 'firebase.analytics().logAddPaymentInfo(*):'));
      }
    }, {
      key: "logScreenView",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logScreenView(*): The supplied arg must be an object of key/values.');
        return this.logEvent('screen_view', (0, v.validateStruct)(t, p.ScreenView, 'firebase.analytics().logScreenView(*):'));
      }
    }, {
      key: "logAddShippingInfo",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logAddShippingInfo(*): The supplied arg must be an object of key/values.');
        return (0, v.validateCompound)(t, 'value', 'currency', 'firebase.analytics().logAddShippingInfo(*):'), this.logEvent('add_shipping_info', (0, v.validateStruct)(t, p.AddShippingInfo, 'firebase.analytics().logAddShippingInfo(*):'));
      }
    }, {
      key: "logAddToCart",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logAddToCart(*): The supplied arg must be an object of key/values.');
        return (0, v.validateCompound)(t, 'value', 'currency', 'firebase.analytics().logAddToCart(*):'), this.logEvent('add_to_cart', (0, v.validateStruct)(t, p.AddToCart, 'firebase.analytics().logAddToCart(*):'));
      }
    }, {
      key: "logAddToWishlist",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logAddToWishlist(*): The supplied arg must be an object of key/values.');
        return (0, v.validateCompound)(t, 'value', 'currency', 'firebase.analytics().logAddToWishlist(*):'), this.logEvent('add_to_wishlist', (0, v.validateStruct)(t, p.AddToWishlist, 'firebase.analytics().logAddToWishlist(*):'));
      }
    }, {
      key: "logAppOpen",
      value: function () {
        return this.logEvent('app_open');
      }
    }, {
      key: "logBeginCheckout",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logBeginCheckout(*): The supplied arg must be an object of key/values.');
        return (0, v.validateCompound)(t, 'value', 'currency', 'firebase.analytics().logBeginCheckout(*):'), this.logEvent('begin_checkout', (0, v.validateStruct)(t, p.BeginCheckout, 'firebase.analytics().logBeginCheckout(*):'));
      }
    }, {
      key: "logCampaignDetails",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logCampaignDetails(*): The supplied arg must be an object of key/values.');
        return this.logEvent('campaign_details', (0, v.validateStruct)(t, p.CampaignDetails, 'firebase.analytics().logCampaignDetails(*):'));
      }
    }, {
      key: "logEarnVirtualCurrency",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logEarnVirtualCurrency(*): The supplied arg must be an object of key/values.');
        return this.logEvent('earn_virtual_currency', (0, v.validateStruct)(t, p.EarnVirtualCurrency, 'firebase.analytics().logEarnVirtualCurrency(*):'));
      }
    }, {
      key: "logEcommercePurchase",
      value: function () {
        console.warn('firebase.analytics().logEcommercePurchase(), "ECOMMERCE_PURCHASE" event is now deprecated. Please use firebase.analytics().logPurchase() instead');
      }
    }, {
      key: "logGenerateLead",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logGenerateLead(*): The supplied arg must be an object of key/values.');
        return (0, v.validateCompound)(t, 'value', 'currency', 'firebase.analytics().logGenerateLead(*):'), this.logEvent('generate_lead', (0, v.validateStruct)(t, p.GenerateLead, 'firebase.analytics().logGenerateLead(*):'));
      }
    }, {
      key: "logJoinGroup",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logJoinGroup(*): The supplied arg must be an object of key/values.');
        return this.logEvent('join_group', (0, v.validateStruct)(t, p.JoinGroup, 'firebase.analytics().logJoinGroup(*):'));
      }
    }, {
      key: "logLevelEnd",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logLevelEnd(*): The supplied arg must be an object of key/values.');
        return this.logEvent('level_end', (0, v.validateStruct)(t, p.LevelEnd, 'firebase.analytics().logLevelEnd(*):'));
      }
    }, {
      key: "logLevelStart",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logLevelStart(*): The supplied arg must be an object of key/values.');
        return this.logEvent('level_start', (0, v.validateStruct)(t, p.LevelStart, 'firebase.analytics().logLevelStart(*):'));
      }
    }, {
      key: "logLevelUp",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logLevelUp(*): The supplied arg must be an object of key/values.');
        return this.logEvent('level_up', (0, v.validateStruct)(t, p.LevelUp, 'firebase.analytics().logLevelUp(*):'));
      }
    }, {
      key: "logLogin",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logLogin(*): The supplied arg must be an object of key/values.');
        return this.logEvent('login', (0, v.validateStruct)(t, p.Login, 'firebase.analytics().logLogin(*):'));
      }
    }, {
      key: "logPostScore",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logPostScore(*): The supplied arg must be an object of key/values.');
        return this.logEvent('post_score', (0, v.validateStruct)(t, p.PostScore, 'firebase.analytics().logPostScore(*):'));
      }
    }, {
      key: "logPresentOffer",
      value: function () {
        console.warn('firebase.analytics().logPresentOffer(), "PRESENT_OFFER" event is now deprecated. Please use firebase.analytics().logViewPromotion() instead');
      }
    }, {
      key: "logPurchaseRefund",
      value: function () {
        console.warn('firebase.analytics().logPurchaseRefund(), "PURCHASE_REFUND" event is now deprecated. Please use firebase.analytics().logRefund() instead');
      }
    }, {
      key: "logSelectContent",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logSelectContent(*): The supplied arg must be an object of key/values.');
        return this.logEvent('select_content', (0, v.validateStruct)(t, p.SelectContent, 'firebase.analytics().logSelectContent(*):'));
      }
    }, {
      key: "logPurchase",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logPurchase(*): The supplied arg must be an object of key/values.');
        return (0, v.validateCompound)(t, 'value', 'currency', 'firebase.analytics().logPurchase(*):'), this.logEvent('purchase', (0, v.validateStruct)(t, p.Purchase, 'firebase.analytics().logPurchaseEvent(*):'));
      }
    }, {
      key: "logRefund",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logRefund(*): The supplied arg must be an object of key/values.');
        return (0, v.validateCompound)(t, 'value', 'currency', 'firebase.analytics().logRefund(*):'), this.logEvent('refund', (0, v.validateStruct)(t, p.Refund, 'firebase.analytics().logRefund(*):'));
      }
    }, {
      key: "logRemoveFromCart",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logRemoveFromCart(*): The supplied arg must be an object of key/values.');
        return (0, v.validateCompound)(t, 'value', 'currency', 'firebase.analytics().logRemoveFromCart(*):'), this.logEvent('remove_from_cart', (0, v.validateStruct)(t, p.RemoveFromCart, 'firebase.analytics().logRemoveFromCart(*):'));
      }
    }, {
      key: "logSearch",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logSearch(*): The supplied arg must be an object of key/values.');
        return this.logEvent('search', (0, v.validateStruct)(t, p.Search, 'firebase.analytics().logSearch(*):'));
      }
    }, {
      key: "logSelectItem",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logSelectItem(*): The supplied arg must be an object of key/values.');
        return this.logEvent('select_item', (0, v.validateStruct)(t, p.SelectItem, 'firebase.analytics().logSelectItem(*):'));
      }
    }, {
      key: "logSetCheckoutOption",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logSetCheckoutOption(*): The supplied arg must be an object of key/values.');
        return this.logEvent('set_checkout_option', (0, v.validateStruct)(t, p.SetCheckoutOption, 'firebase.analytics().logSetCheckoutOption(*):'));
      }
    }, {
      key: "logSelectPromotion",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logSelectPromotion(*): The supplied arg must be an object of key/values.');
        return this.logEvent('select_promotion', (0, v.validateStruct)(t, p.SelectPromotion, 'firebase.analytics().logSelectPromotion(*):'));
      }
    }, {
      key: "logShare",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logShare(*): The supplied arg must be an object of key/values.');
        return this.logEvent('share', (0, v.validateStruct)(t, p.Share, 'firebase.analytics().logShare(*):'));
      }
    }, {
      key: "logSignUp",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logSignUp(*): The supplied arg must be an object of key/values.');
        return this.logEvent('sign_up', (0, v.validateStruct)(t, p.SignUp, 'firebase.analytics().logSignUp(*):'));
      }
    }, {
      key: "logSpendVirtualCurrency",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logSpendVirtualCurrency(*): The supplied arg must be an object of key/values.');
        return this.logEvent('spend_virtual_currency', (0, v.validateStruct)(t, p.SpendVirtualCurrency, 'firebase.analytics().logSpendVirtualCurrency(*):'));
      }
    }, {
      key: "logTutorialBegin",
      value: function () {
        return this.logEvent('tutorial_begin');
      }
    }, {
      key: "logTutorialComplete",
      value: function () {
        return this.logEvent('tutorial_complete');
      }
    }, {
      key: "logUnlockAchievement",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logUnlockAchievement(*): The supplied arg must be an object of key/values.');
        return this.logEvent('unlock_achievement', (0, v.validateStruct)(t, p.UnlockAchievement, 'firebase.analytics().logUnlockAchievement(*):'));
      }
    }, {
      key: "logViewCart",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logViewCart(*): The supplied arg must be an object of key/values.');
        return (0, v.validateCompound)(t, 'value', 'currency', 'firebase.analytics().logViewCart(*):'), this.logEvent('view_cart', (0, v.validateStruct)(t, p.ViewCart, 'firebase.analytics().logViewCart(*):'));
      }
    }, {
      key: "logViewItem",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logViewItem(*): The supplied arg must be an object of key/values.');
        return (0, v.validateCompound)(t, 'value', 'currency', 'firebase.analytics().logViewItem(*):'), this.logEvent('view_item', (0, v.validateStruct)(t, p.ViewItem, 'firebase.analytics().logViewItem(*):'));
      }
    }, {
      key: "logViewItemList",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logViewItemList(*): The supplied arg must be an object of key/values.');
        return this.logEvent('view_item_list', (0, v.validateStruct)(t, p.ViewItemList, 'firebase.analytics().logViewItemList(*):'));
      }
    }, {
      key: "logViewPromotion",
      value: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logViewPromotion(*): The supplied arg must be an object of key/values.');
        return this.logEvent('view_promotion', (0, v.validateStruct)(t, p.ViewPromotion, 'firebase.analytics().logViewPromotion(*):'));
      }
    }, {
      key: "logViewSearchResults",
      value: function (t) {
        if (!(0, f.isObject)(t)) throw new Error('firebase.analytics().logViewSearchResults(*): The supplied arg must be an object of key/values.');
        return this.logEvent('view_search_results', (0, v.validateStruct)(t, p.ViewSearchResults, 'firebase.analytics().logViewSearchResults(*):'));
      }
    }]), k;
  }(y.FirebaseModule),
  j = h.default;
e.SDK_VERSION = j;
var _ = (0, y.createModuleNamespace)({
  statics: {},
  version: h.default,
  namespace: 'analytics',
  nativeModuleName: 'RNFBAnalyticsModule',
  nativeEvents: !1,
  hasMultiAppSupport: !1,
  hasCustomUrlOrRegionSupport: !1,
  ModuleClass: k
});
e.default = _;
var C = (0, y.getFirebaseRoot)();
e.firebase = C;
}
