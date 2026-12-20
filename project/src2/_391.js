/*!
 * module 391
 * deps: [8,25,26,392,142,3]
 */
export default function __module_391__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  o = t(r(d[1])),
  n = t(r(d[2])),
  l = t(r(d[3])),
  c = r(d[4]),
  u = r(d[5]),
  s = new c(l.default),
  f = new Map(),
  v = function () {
    function t(n) {
      var l = this;
      (0, o.default)(this, t), this._data = {}, this._remoteNotificationCompleteCallbackCalled = !1, this._isRemote = n.remote, this._isRemote && (this._notificationId = n.notificationId), n.remote ? Object.keys(n).forEach(function (t) {
        var o = n[t];
        'aps' === t ? (l._alert = o.alert, l._sound = o.sound, l._badgeCount = o.badge, l._category = o.category, l._contentAvailable = o['content-available'], l._threadID = o['thread-id']) : l._data[t] = o;
      }) : (this._badgeCount = n.applicationIconBadgeNumber, this._sound = n.soundName, this._alert = n.alertBody, this._data = n.userInfo, this._category = n.category);
    }
    return (0, n.default)(t, [{
      key: "finish",
      value: function (t) {
        this._isRemote && this._notificationId && !this._remoteNotificationCompleteCallbackCalled && (this._remoteNotificationCompleteCallbackCalled = !0, u(l.default, 'PushNotificationManager is not available.'), l.default.onFinishRemoteNotification(this._notificationId, t));
      }
    }, {
      key: "getMessage",
      value: function () {
        return this._alert;
      }
    }, {
      key: "getSound",
      value: function () {
        return this._sound;
      }
    }, {
      key: "getCategory",
      value: function () {
        return this._category;
      }
    }, {
      key: "getAlert",
      value: function () {
        return this._alert;
      }
    }, {
      key: "getContentAvailable",
      value: function () {
        return this._contentAvailable;
      }
    }, {
      key: "getBadgeCount",
      value: function () {
        return this._badgeCount;
      }
    }, {
      key: "getData",
      value: function () {
        return this._data;
      }
    }, {
      key: "getThreadID",
      value: function () {
        return this._threadID;
      }
    }], [{
      key: "presentLocalNotification",
      value: function (t) {
        u(l.default, 'PushNotificationManager is not available.'), l.default.presentLocalNotification(t);
      }
    }, {
      key: "scheduleLocalNotification",
      value: function (t) {
        u(l.default, 'PushNotificationManager is not available.'), l.default.scheduleLocalNotification(t);
      }
    }, {
      key: "cancelAllLocalNotifications",
      value: function () {
        u(l.default, 'PushNotificationManager is not available.'), l.default.cancelAllLocalNotifications();
      }
    }, {
      key: "removeAllDeliveredNotifications",
      value: function () {
        u(l.default, 'PushNotificationManager is not available.'), l.default.removeAllDeliveredNotifications();
      }
    }, {
      key: "getDeliveredNotifications",
      value: function (t) {
        u(l.default, 'PushNotificationManager is not available.'), l.default.getDeliveredNotifications(t);
      }
    }, {
      key: "removeDeliveredNotifications",
      value: function (t) {
        u(l.default, 'PushNotificationManager is not available.'), l.default.removeDeliveredNotifications(t);
      }
    }, {
      key: "setApplicationIconBadgeNumber",
      value: function (t) {
        u(l.default, 'PushNotificationManager is not available.'), l.default.setApplicationIconBadgeNumber(t);
      }
    }, {
      key: "getApplicationIconBadgeNumber",
      value: function (t) {
        u(l.default, 'PushNotificationManager is not available.'), l.default.getApplicationIconBadgeNumber(t);
      }
    }, {
      key: "cancelLocalNotifications",
      value: function (t) {
        u(l.default, 'PushNotificationManager is not available.'), l.default.cancelLocalNotifications(t);
      }
    }, {
      key: "getScheduledLocalNotifications",
      value: function (t) {
        u(l.default, 'PushNotificationManager is not available.'), l.default.getScheduledLocalNotifications(t);
      }
    }, {
      key: "addEventListener",
      value: function (o, n) {
        var l;
        u('notification' === o || 'register' === o || 'registrationError' === o || 'localNotification' === o, 'PushNotificationIOS only supports `notification`, `register`, `registrationError`, and `localNotification` events'), 'notification' === o ? l = s.addListener("remoteNotificationReceived", function (o) {
          n(new t(o));
        }) : 'localNotification' === o ? l = s.addListener("localNotificationReceived", function (o) {
          n(new t(o));
        }) : 'register' === o ? l = s.addListener("remoteNotificationsRegistered", function (t) {
          n(t.deviceToken);
        }) : 'registrationError' === o && (l = s.addListener("remoteNotificationRegistrationError", function (t) {
          n(t);
        })), f.set(o, l);
      }
    }, {
      key: "removeEventListener",
      value: function (t, o) {
        u('notification' === t || 'register' === t || 'registrationError' === t || 'localNotification' === t, 'PushNotificationIOS only supports `notification`, `register`, `registrationError`, and `localNotification` events');
        var n = f.get(t);
        n && (n.remove(), f.delete(t));
      }
    }, {
      key: "requestPermissions",
      value: function (t) {
        var o = {
          alert: !0,
          badge: !0,
          sound: !0
        };
        return t && (o = {
          alert: !!t.alert,
          badge: !!t.badge,
          sound: !!t.sound
        }), u(l.default, 'PushNotificationManager is not available.'), l.default.requestPermissions(o);
      }
    }, {
      key: "abandonPermissions",
      value: function () {
        u(l.default, 'PushNotificationManager is not available.'), l.default.abandonPermissions();
      }
    }, {
      key: "checkPermissions",
      value: function (t) {
        u('function' == typeof t, 'Must provide a valid callback'), u(l.default, 'PushNotificationManager is not available.'), l.default.checkPermissions(t);
      }
    }, {
      key: "getInitialNotification",
      value: function () {
        return u(l.default, 'PushNotificationManager is not available.'), l.default.getInitialNotification().then(function (o) {
          return o && new t(o);
        });
      }
    }]), t;
  }();
v.FetchResult = {
  NewData: 'UIBackgroundFetchResultNewData',
  NoData: 'UIBackgroundFetchResultNoData',
  ResultFailed: 'UIBackgroundFetchResultFailed'
}, m.exports = v;

}
