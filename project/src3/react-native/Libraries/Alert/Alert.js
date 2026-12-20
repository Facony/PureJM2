/*!
 * module 164
 * deps: [8,25,26,49,165,166]
 */
export default function __module_164__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = t(r(d[1])),
  o = t(r(d[2])),
  s = t(r(d[3])),
  l = t(r(d[4])),
  u = t(r(d[5])),
  c = function () {
    function t() {
      (0, n.default)(this, t);
    }
    return (0, o.default)(t, null, [{
      key: "alert",
      value: function (n, o, u, c) {
        if ('ios' === s.default.OS) t.prompt(n, o, u, 'default');else if ('android' === s.default.OS) {
          if (!l.default) return;
          var f = l.default.getConstants(),
            v = {
              title: n || '',
              message: o || '',
              cancelable: !1
            };
          c && c.cancelable && (v.cancelable = c.cancelable);
          var p = u ? u.slice(0, 3) : [{
              text: "OK"
            }],
            b = p.pop(),
            y = p.pop(),
            h = p.pop();
          h && (v.buttonNeutral = h.text || ''), y && (v.buttonNegative = y.text || ''), b && (v.buttonPositive = b.text || "OK");
          l.default.showAlert(v, function (t) {
            return console.warn(t);
          }, function (t, n) {
            t === f.buttonClicked ? n === f.buttonNeutral ? h.onPress && h.onPress() : n === f.buttonNegative ? y.onPress && y.onPress() : n === f.buttonPositive && b.onPress && b.onPress() : t === f.dismissed && c && c.onDismiss && c.onDismiss();
          });
        }
      }
    }, {
      key: "prompt",
      value: function (t, n, o) {
        var l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 'plain-text',
          c = arguments.length > 4 ? arguments[4] : void 0,
          f = arguments.length > 5 ? arguments[5] : void 0;
        if ('ios' === s.default.OS) {
          var v,
            p,
            b = [],
            y = [];
          'function' == typeof o ? b = [o] : Array.isArray(o) && o.forEach(function (t, n) {
            if (b[n] = t.onPress, 'cancel' === t.style ? v = String(n) : 'destructive' === t.style && (p = String(n)), t.text || n < (o || []).length - 1) {
              var s = {};
              s[n] = t.text || '', y.push(s);
            }
          }), u.default.alertWithArgs({
            title: t || '',
            message: n || void 0,
            buttons: y,
            type: l || void 0,
            defaultValue: c,
            cancelButtonKey: v,
            destructiveButtonKey: p,
            keyboardType: f
          }, function (t, n) {
            var o = b[t];
            o && o(n);
          });
        }
      }
    }]), t;
  }();
m.exports = c;
}
