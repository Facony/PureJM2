/*!
 * module 389
 * deps: [8,103,12,25,26,165,390,3,49]
 */
export default function __module_389__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  s = n(r(d[1])),
  o = n(r(d[2])),
  t = n(r(d[3])),
  E = n(r(d[4])),
  A = n(r(d[5])),
  u = n(r(d[6])),
  _ = n(r(d[7])),
  S = (r(d[8]), Object.freeze({
    GRANTED: 'granted',
    DENIED: 'denied',
    NEVER_ASK_AGAIN: 'never_ask_again'
  })),
  C = Object.freeze({
    READ_CALENDAR: 'android.permission.READ_CALENDAR',
    WRITE_CALENDAR: 'android.permission.WRITE_CALENDAR',
    CAMERA: 'android.permission.CAMERA',
    READ_CONTACTS: 'android.permission.READ_CONTACTS',
    WRITE_CONTACTS: 'android.permission.WRITE_CONTACTS',
    GET_ACCOUNTS: 'android.permission.GET_ACCOUNTS',
    ACCESS_FINE_LOCATION: 'android.permission.ACCESS_FINE_LOCATION',
    ACCESS_COARSE_LOCATION: 'android.permission.ACCESS_COARSE_LOCATION',
    ACCESS_BACKGROUND_LOCATION: 'android.permission.ACCESS_BACKGROUND_LOCATION',
    RECORD_AUDIO: 'android.permission.RECORD_AUDIO',
    READ_PHONE_STATE: 'android.permission.READ_PHONE_STATE',
    CALL_PHONE: 'android.permission.CALL_PHONE',
    READ_CALL_LOG: 'android.permission.READ_CALL_LOG',
    WRITE_CALL_LOG: 'android.permission.WRITE_CALL_LOG',
    ADD_VOICEMAIL: 'com.android.voicemail.permission.ADD_VOICEMAIL',
    USE_SIP: 'android.permission.USE_SIP',
    PROCESS_OUTGOING_CALLS: 'android.permission.PROCESS_OUTGOING_CALLS',
    BODY_SENSORS: 'android.permission.BODY_SENSORS',
    SEND_SMS: 'android.permission.SEND_SMS',
    RECEIVE_SMS: 'android.permission.RECEIVE_SMS',
    READ_SMS: 'android.permission.READ_SMS',
    RECEIVE_WAP_PUSH: 'android.permission.RECEIVE_WAP_PUSH',
    RECEIVE_MMS: 'android.permission.RECEIVE_MMS',
    READ_EXTERNAL_STORAGE: 'android.permission.READ_EXTERNAL_STORAGE',
    WRITE_EXTERNAL_STORAGE: 'android.permission.WRITE_EXTERNAL_STORAGE'
  }),
  R = new (function () {
    function n() {
      (0, t.default)(this, n), this.PERMISSIONS = C, this.RESULTS = S;
    }
    return (0, E.default)(n, [{
      key: "checkPermission",
      value: function (n) {
        return console.warn('"PermissionsAndroid.checkPermission" is deprecated. Use "PermissionsAndroid.check" instead'), (0, _.default)(u.default, 'PermissionsAndroid is not installed correctly.'), u.default.checkPermission(n);
      }
    }, {
      key: "check",
      value: function (n) {
        return (0, _.default)(u.default, 'PermissionsAndroid is not installed correctly.'), u.default.checkPermission(n);
      }
    }, {
      key: "requestPermission",
      value: function (n, o) {
        var t;
        return s.default.async(function (E) {
          for (;;) switch (E.prev = E.next) {
            case 0:
              console.warn('"PermissionsAndroid.requestPermission" is deprecated. Use "PermissionsAndroid.request" instead'), E.next = 4;
              break;
            case 4:
              return E.next = 6, s.default.awrap(this.request(n, o));
            case 6:
              return t = E.sent, E.abrupt("return", t === this.RESULTS.GRANTED);
            case 8:
            case "end":
              return E.stop();
          }
        }, null, this, null, Promise);
      }
    }, {
      key: "request",
      value: function (n, t) {
        return s.default.async(function (E) {
          for (;;) switch (E.prev = E.next) {
            case 0:
              E.next = 3;
              break;
            case 3:
              if ((0, _.default)(u.default, 'PermissionsAndroid is not installed correctly.'), !t) {
                E.next = 10;
                break;
              }
              return E.next = 7, s.default.awrap(u.default.shouldShowRequestPermissionRationale(n));
            case 7:
              if (!E.sent || !A.default) {
                E.next = 10;
                break;
              }
              return E.abrupt("return", new Promise(function (s, E) {
                var _ = (0, o.default)({}, t);
                A.default.showAlert(_, function () {
                  return E(new Error('Error showing rationale'));
                }, function () {
                  return s(u.default.requestPermission(n));
                });
              }));
            case 10:
              return E.abrupt("return", u.default.requestPermission(n));
            case 11:
            case "end":
              return E.stop();
          }
        }, null, this, null, Promise);
      }
    }, {
      key: "requestMultiple",
      value: function (n) {
        return (0, _.default)(u.default, 'PermissionsAndroid is not installed correctly.'), u.default.requestMultiplePermissions(n);
      }
    }]), n;
  }())();
m.exports = R;

}
