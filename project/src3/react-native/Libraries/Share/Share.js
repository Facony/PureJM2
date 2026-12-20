/*!
 * module 394
 * deps: [8,25,26,352,395,49,3,77]
 */
export default function __module_394__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  s = t(r(d[1])),
  o = t(r(d[2])),
  n = (t(r(d[3])), t(r(d[4]))),
  l = (r(d[5]), r(d[6])),
  u = (r(d[7]), function () {
    function t() {
      (0, s.default)(this, t);
    }
    return (0, o.default)(t, null, [{
      key: "share",
      value: function (t) {
        var s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        l('object' == typeof t && null !== t, 'Content to share must be a valid object'), l('string' == typeof t.url || 'string' == typeof t.message, 'At least one of URL and message is required'), l('object' == typeof s && null !== s, 'Options must be a valid object'), l(n.default, 'ShareModule should be registered on Android.'), l(!t.title || 'string' == typeof t.title, 'Invalid title: title should be a string.');
        var o = {
          title: t.title,
          message: 'string' == typeof t.message ? t.message : void 0
        };
        return n.default.share(o, s.dialogTitle);
      }
    }]), t;
  }());
u.sharedAction = 'sharedAction', u.dismissedAction = 'dismissedAction', m.exports = u;
}
