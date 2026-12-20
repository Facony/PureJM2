/*!
 * module 1511
 * deps: [440,55,2,1455,1458,1507]
 */
export default function __module_1511__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.DatePicker = void 0;
var n = 'src/basic/DatePicker.js',
  o = function () {
    function t(t, n) {
      for (var o = 0; o < n.length; o++) {
        var s = n[o];
        s.enumerable = s.enumerable || !1, s.configurable = !0, "value" in s && (s.writable = !0), Object.defineProperty(t, s.key, s);
      }
    }
    return function (n, o, s) {
      return o && t(n.prototype, o), s && t(n, s), n;
    };
  }(),
  s = h(r(d[1])),
  l = r(d[2]),
  c = h(r(d[3])),
  u = r(d[4]),
  f = r(d[5]);
function h(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function p(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function D(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function b(t, n) {
  if ("function" != typeof n && null !== n) throw new TypeError("Super expression must either be null or a function, not " + typeof n);
  t.prototype = Object.create(n && n.prototype, {
    constructor: {
      value: t,
      enumerable: !1,
      writable: !0,
      configurable: !0
    }
  }), n && (Object.setPrototypeOf ? Object.setPrototypeOf(t, n) : t.__proto__ = n);
}
(e.DatePicker = function (h) {
  function y(t) {
    p(this, y);
    var n = D(this, (y.__proto__ || Object.getPrototypeOf(y)).call(this, t));
    return n.showDatePicker = function () {
      l.Platform.OS === u.PLATFORM.ANDROID ? n.openAndroidDatePicker() : n.setState({
        modalVisible: !0
      });
    }, n.state = {
      modalVisible: !1,
      defaultDate: t.defaultDate ? t.defaultDate : new Date(),
      chosenDate: !t.placeHolderText && t.defaultDate ? t.defaultDate : void 0
    }, n;
  }
  return b(y, s.default.Component), o(y, [{
    key: 'setDate',
    value: function (t) {
      this.setState({
        chosenDate: new Date(t)
      }), this.props.onDateChange && this.props.onDateChange(t);
    }
  }, {
    key: 'openAndroidDatePicker',
    value: function () {
      var n, o, s, c, u, f, h;
      return t.async(function (p) {
        for (;;) switch (p.prev = p.next) {
          case 0:
            return p.prev = 0, p.next = 3, t.awrap(l.DatePickerAndroid.open({
              date: this.state.chosenDate ? this.state.chosenDate : this.state.defaultDate,
              minDate: this.props.minimumDate,
              maxDate: this.props.maximumDate,
              mode: this.props.androidMode
            }));
          case 3:
            n = p.sent, o = n.action, s = n.year, c = n.month, u = n.day, 'dateSetAction' === o && (f = new Date(s, c, u), this.setState({
              chosenDate: f
            }), this.props.onDateChange(f)), p.next = 13;
            break;
          case 8:
            p.prev = 8, p.t0 = p.catch(0), p.t0.code, h = p.t0.message, console.warn('Cannot open date picker', h);
          case 13:
          case 'end':
            return p.stop();
        }
      }, null, this, [[0, 8]]);
    }
  }, {
    key: 'formatChosenDate',
    value: function (t) {
      return this.props.formatChosenDate ? this.props.formatChosenDate(t) : [t.getDate(), t.getMonth() + 1, t.getFullYear()].join('/');
    }
  }, {
    key: 'render',
    value: function () {
      var t = this,
        o = this.props,
        u = o.animationType,
        h = o.disabled,
        p = o.locale,
        D = o.maximumDate,
        b = o.minimumDate,
        y = o.modalTransparent,
        _ = o.placeHolderText,
        P = o.placeHolderTextStyle,
        v = o.textStyle,
        k = o.timeZoneOffsetInMinutes,
        w = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : c.default;
      return s.default.createElement(l.View, {
        __source: {
          fileName: n,
          lineNumber: 93
        }
      }, s.default.createElement(l.View, {
        __source: {
          fileName: n,
          lineNumber: 94
        }
      }, s.default.createElement(f.Text, {
        onPress: function () {
          return h ? void 0 : t.showDatePicker();
        },
        style: [{
          padding: w.datePickerPadding,
          color: w.datePickerTextColor
        }, this.state.chosenDate ? v : P],
        __source: {
          fileName: n,
          lineNumber: 95
        }
      }, this.state.chosenDate ? this.formatChosenDate(this.state.chosenDate) : _ || 'Select Date'), s.default.createElement(l.View, {
        __source: {
          fileName: n,
          lineNumber: 109
        }
      }, s.default.createElement(l.Modal, {
        supportedOrientations: ['portrait', 'landscape'],
        animationType: u,
        transparent: y,
        visible: this.state.modalVisible,
        onRequestClose: function () {},
        __source: {
          fileName: n,
          lineNumber: 110
        }
      }, s.default.createElement(f.Text, {
        onPress: function () {
          return t.setState({
            modalVisible: !1
          });
        },
        style: {
          backgroundColor: w.datePickerBg,
          flex: w.datePickerFlex
        },
        __source: {
          fileName: n,
          lineNumber: 117
        }
      }), s.default.createElement(l.DatePickerIOS, {
        date: this.state.chosenDate ? this.state.chosenDate : this.state.defaultDate,
        onDateChange: function (n) {
          return t.setDate(n);
        },
        minimumDate: b,
        maximumDate: D,
        mode: 'date',
        locale: p,
        timeZoneOffsetInMinutes: k,
        __source: {
          fileName: n,
          lineNumber: 124
        }
      })))));
    }
  }]), y;
}()).defaultProps = {
  disabled: !1
};
}
