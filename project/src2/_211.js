/*!
 * module 211
 * deps: [12,25,26,36,38,35,49,55,59,212,229,235,83,3]
 */
export default function __module_211__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  o = r(d[1]),
  n = r(d[2]),
  s = r(d[3]),
  c = r(d[4]),
  u = r(d[5]);
function l() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
r(d[6]);
var f = r(d[7]),
  b = r(d[8]),
  p = r(d[9]),
  h = r(d[10]),
  x = (r(d[11]), r(d[12])),
  y = r(d[13]),
  F = function (t) {
    s(R, t);
    var b,
      F,
      D = (b = R, F = l(), function () {
        var t,
          o = u(b);
        if (F) {
          var n = u(this).constructor;
          t = Reflect.construct(o, arguments, n);
        } else t = o.apply(this, arguments);
        return c(this, t);
      });
    function R() {
      return o(this, R), D.apply(this, arguments);
    }
    return n(R, [{
      key: "render",
      value: function () {
        var t = this.props,
          o = t.accessibilityLabel,
          n = t.color,
          s = t.onPress,
          c = t.touchSoundDisabled,
          u = t.title,
          l = t.hasTVPreferredFocus,
          b = t.nextFocusDown,
          F = t.nextFocusForward,
          D = t.nextFocusLeft,
          R = t.nextFocusRight,
          w = t.nextFocusUp,
          C = t.disabled,
          P = t.testID,
          k = [v.button],
          L = [v.text];
        n && k.push({
          backgroundColor: n
        });
        var B = {};
        C && (k.push(v.buttonDisabled), L.push(v.textDisabled), B.disabled = !0), y('string' == typeof u, 'The title prop of a Button must be a string');
        var E = u.toUpperCase(),
          S = h;
        return f.createElement(S, {
          accessibilityLabel: o,
          accessibilityRole: "button",
          accessibilityState: B,
          hasTVPreferredFocus: l,
          nextFocusDown: b,
          nextFocusForward: F,
          nextFocusLeft: D,
          nextFocusRight: R,
          nextFocusUp: w,
          testID: P,
          disabled: C,
          onPress: s,
          touchSoundDisabled: c
        }, f.createElement(x, {
          style: k
        }, f.createElement(p, {
          style: L,
          disabled: C
        }, E)));
      }
    }]), R;
  }(f.Component),
  v = b.create({
    button: {
      elevation: 4,
      backgroundColor: '#2196F3',
      borderRadius: 2
    },
    text: t({
      textAlign: 'center',
      margin: 8
    }, {
      color: 'white',
      fontWeight: '500'
    }),
    buttonDisabled: {
      elevation: 0,
      backgroundColor: '#dfdfdf'
    },
    textDisabled: {
      color: '#a1a1a1'
    }
  });
m.exports = F;

}
