/*!
 * module 638
 * deps: [1,155,156,157,159,162,55,2]
 */
export default function __module_638__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  c = t(r(d[4])),
  l = t(r(d[5])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = s(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var f = c ? Object.getOwnPropertyDescriptor(t, l) : null;
      f && (f.get || f.set) ? Object.defineProperty(u, l, f) : u[l] = t[l];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[6])),
  p = r(d[7]);
function s(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (s = function (t) {
    return t ? o : n;
  })(t);
}
function y() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var v = function (t) {
  (0, u.default)(T, t);
  var f,
    s,
    v = (f = T, s = y(), function () {
      var t,
        n = (0, l.default)(f);
      if (s) {
        var o = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function T() {
    var t;
    (0, n.default)(this, T);
    for (var o = arguments.length, u = new Array(o), c = 0; c < o; c++) u[c] = arguments[c];
    return (t = v.call.apply(v, [this].concat(u))).previouslyFocusedTextInput = void 0, t.startTimestamp = 0, t.clearKeyboardTimeout = function () {
      void 0 !== t.keyboardTimeout && (clearTimeout(t.keyboardTimeout), t.keyboardTimeout = void 0);
    }, t.handlePageChangeStart = function () {
      if (t.props.enabled) {
        t.clearKeyboardTimeout();
        var n = p.TextInput.State.currentlyFocusedInput ? p.TextInput.State.currentlyFocusedInput() : p.TextInput.State.currentlyFocusedField();
        p.TextInput.State.blurTextInput(n), t.previouslyFocusedTextInput = n, t.startTimestamp = Date.now();
      }
    }, t.handlePageChangeConfirm = function (n) {
      if (t.props.enabled) {
        if (t.clearKeyboardTimeout(), n) p.Keyboard.dismiss();else {
          var o = t.previouslyFocusedTextInput;
          o && p.TextInput.State.blurTextInput(o);
        }
        t.previouslyFocusedTextInput = void 0;
      }
    }, t.handlePageChangeCancel = function () {
      if (t.props.enabled) {
        t.clearKeyboardTimeout();
        var n = t.previouslyFocusedTextInput;
        n && (Date.now() - t.startTimestamp < 100 ? t.keyboardTimeout = setTimeout(function () {
          p.TextInput.State.focusTextInput(n), t.previouslyFocusedTextInput = void 0;
        }, 100) : (p.TextInput.State.focusTextInput(n), t.previouslyFocusedTextInput = void 0));
      }
    }, t;
  }
  return (0, o.default)(T, [{
    key: "componentWillUnmount",
    value: function () {
      this.clearKeyboardTimeout();
    }
  }, {
    key: "render",
    value: function () {
      return this.props.children({
        onPageChangeStart: this.handlePageChangeStart,
        onPageChangeConfirm: this.handlePageChangeConfirm,
        onPageChangeCancel: this.handlePageChangeCancel
      });
    }
  }]), T;
}(f.Component);
e.default = v;
}
