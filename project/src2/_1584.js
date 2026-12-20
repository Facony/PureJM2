/*!
 * module 1584
 * deps: [55,69,2,1433,1430,1455,1510,1502,1546,1585,1541,1553]
 */
export default function __module_1584__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Item = void 0;
var t = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var l in o) Object.prototype.hasOwnProperty.call(o, l) && (t[l] = o[l]);
    }
    return t;
  },
  n = 'src/basic/Item.js',
  o = function () {
    function t(t, n) {
      for (var o = 0; o < n.length; o++) {
        var l = n[o];
        l.enumerable = l.enumerable || !1, l.configurable = !0, "value" in l && (l.writable = !0), Object.defineProperty(t, l.key, l);
      }
    }
    return function (n, o, l) {
      return o && t(n.prototype, o), l && t(n, l), n;
    };
  }(),
  l = r(d[0]),
  s = S(l),
  u = S(r(d[1])),
  p = r(d[2]),
  c = r(d[3]),
  f = r(d[4]),
  h = S(r(d[5])),
  y = S(r(d[6])),
  b = S(r(d[7])),
  v = r(d[8]),
  _ = r(d[9]),
  N = r(d[10]),
  P = r(d[11]);
function S(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function k(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function A(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function F(t, n) {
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
var L = function (u) {
  function f(t) {
    k(this, f);
    var n = A(this, (f.__proto__ || Object.getPrototypeOf(f)).call(this, t));
    return n.state = {
      isFocused: !1,
      text: '',
      topAnim: new p.Animated.Value(18),
      opacAnim: new p.Animated.Value(1)
    }, n;
  }
  return F(f, l.Component), o(f, [{
    key: 'componentDidMount',
    value: function () {
      var t = this;
      if (this.props.floatingLabel) {
        if (this.inputProps && this.inputProps.value) {
          this.floatUp(-16), t.setState({
            isFocused: !0
          });
        }
        this.inputProps && this.inputProps.getRef && this.inputProps.getRef(this._inputRef);
      }
    }
  }, {
    key: 'UNSAFE_componentWillReceiveProps',
    value: function (t) {
      var n = this,
        o = s.default.Children.toArray(t.children);
      (0, c.remove)(o, function (t) {
        return 'Styled(Input)' === t.type.displayName ? (n.inputProps = t.props, t) : null;
      }), this.props.floatingLabel && (this.inputProps && this.inputProps.value && (this.setState({
        isFocused: !0
      }), this.floatUp(-16)), this.inputProps && this.inputProps.getRef && this.inputProps.getRef(this._inputRef));
    }
  }, {
    key: 'getInitialStyle',
    value: function () {
      return {
        roundedInputGroup: {
          borderWidth: this.props.rounded ? 2 * h.default.borderWidth : void 0,
          borderRadius: this.props.rounded ? h.default.inputGroupRoundedBorderRadius : void 0
        }
      };
    }
  }, {
    key: 'getPlacholderValue',
    value: function (t) {
      return (0, c.isArray)(this.props.children) && this.props.children[0].props.children ? null : t.placeholder;
    }
  }, {
    key: 'floatBack',
    value: function (t) {
      p.Animated.timing(this.state.topAnim, {
        toValue: t || 18,
        duration: 150,
        useNativeDriver: !1
      }).start(), p.Animated.timing(this.state.opacAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: !1
      }).start();
    }
  }, {
    key: 'floatUp',
    value: function (t) {
      p.Animated.timing(this.state.topAnim, {
        toValue: t || -22,
        duration: 150,
        useNativeDriver: !1
      }).start(), p.Animated.timing(this.state.opacAnim, {
        toValue: .7,
        duration: 150,
        useNativeDriver: !1
      }).start();
    }
  }, {
    key: 'prepareRootProps',
    value: function () {
      var t = {
        style: this.getInitialStyle().roundedInputGroup
      };
      return (0, y.default)(this.props, t);
    }
  }, {
    key: 'renderChildren',
    value: function () {
      var o,
        l = this,
        u = [],
        f = s.default.Children.toArray(this.props.children),
        y = {};
      o = (0, c.remove)(f, function (t) {
        return t.type === _.Label ? (y = t.props, t) : null;
      });
      var b = {};
      (0, c.remove)(f, function (t) {
        return t.type === v.Input ? (b = t.props, l.inputProps = t.props, t) : null;
      });
      var S,
        k = {};
      S = (0, c.remove)(f, function (t) {
        return t.type === N.Icon ? (k = t.props, t) : null;
      });
      var A;
      if (A = (0, c.remove)(f, function (t) {
        return t.type === P.Thumbnail ? t : null;
      }), this.props.floatingLabel && S.length) for (var F = !0, L = !1, E = 0; E < this.props.children.length; E++) this.props.children[E].props.name && 'Styled(Input)' !== this.props.children[E].type.displayName && (L = !0, u.push(s.default.createElement(N.Icon, t({
        key: [E]
      }, this.props.children[E].props, {
        __source: {
          fileName: n,
          lineNumber: 182
        }
      })))), (this.props.children[E].props.children || this.props.children[E].props.placeholder) && F && (F = !1, u.push(s.default.createElement(p.Animated.View, {
        key: 'float',
        style: {
          position: 'absolute',
          left: this.props.last && L ? 40 : this.props.last ? 15 : L ? 26 : 0,
          right: 0,
          top: this.state.topAnim,
          opacity: this.state.opacAnim,
          paddingTop: void p.Platform.OS,
          paddingBottom: 'ios' === p.Platform.OS ? void 0 : 12
        },
        __source: {
          fileName: n,
          lineNumber: 194
        }
      }, s.default.createElement(_.Label, t({}, y, {
        __source: {
          fileName: n,
          lineNumber: 213
        }
      }), this.renderLabel(o, y)))), u.push(s.default.createElement(v.Input, t({
        ref: function (t) {
          return l._inputRef = t;
        },
        key: 'l2'
      }, b, {
        placeholder: this.getPlacholderValue(b),
        onFocus: function () {
          l.setState({
            isFocused: !0
          }), b.onFocus && b.onFocus();
        },
        onBlur: function (t) {
          b.value ? l.setState({
            isFocused: !0
          }) : l.state.text.length || l.setState({
            isFocused: !1
          }), b.onBlur && b.onBlur(t);
        },
        onChangeText: function (t) {
          l.setState({
            text: t
          }), b.onChangeText && b.onChangeText(t);
        },
        __source: {
          fileName: n,
          lineNumber: 220
        }
      }))));else if (this.props.floatingLabel && A.length) for (var x = !1, O = 0; O < this.props.children.length; O++) 'Styled(Thumbnail)' === this.props.children[O].type.displayName && (x = !0, u.push(s.default.createElement(P.Thumbnail, t({
        small: !0,
        key: [O]
      }, this.props.children[O].props, {
        style: {
          right: 10,
          left: O === this.props.children.length - 1 ? void 0 : 0
        },
        __source: {
          fileName: n,
          lineNumber: 261
        }
      })))), this.props.children[O].props.children && (u.push(s.default.createElement(p.Animated.View, {
        key: 'float',
        style: {
          position: 'absolute',
          left: this.props.last && x ? 57 : this.props.last ? 15 : x ? 42 : 0,
          right: 0,
          top: this.state.topAnim,
          opacity: this.state.opacAnim,
          paddingTop: void p.Platform.OS,
          paddingBottom: 'ios' === p.Platform.OS ? void 0 : 12
        },
        __source: {
          fileName: n,
          lineNumber: 275
        }
      }, s.default.createElement(_.Label, t({}, y, {
        __source: {
          fileName: n,
          lineNumber: 294
        }
      }), this.renderLabel(o, y)))), u.push(s.default.createElement(v.Input, t({
        ref: function (t) {
          return l._inputRef = t;
        },
        key: 'l2'
      }, b, {
        placeholder: this.getPlacholderValue(b),
        onFocus: function () {
          l.setState({
            isFocused: !0
          }), b.onFocus && b.onFocus();
        },
        onBlur: function (t) {
          b.value ? l.setState({
            isFocused: !0
          }) : !l.state.text.length && l.setState({
            isFocused: !1
          }), b.onBlur && b.onBlur(t);
        },
        onChangeText: function (t) {
          l.setState({
            text: t
          }), b.onChangeText && b.onChangeText(t);
        },
        style: {
          left: this.props.last && x ? 10 : this.props.last ? 4 : x ? 10 : 0,
          marginRight: 12
        },
        __source: {
          fileName: n,
          lineNumber: 301
        }
      }))));else if (this.props.floatingLabel) u.push(s.default.createElement(p.Animated.View, {
        key: 'float',
        style: {
          position: 'absolute',
          left: this.props.last ? 15 : 0,
          right: 0,
          top: this.state.topAnim,
          opacity: this.state.opacAnim,
          paddingTop: void p.Platform.OS,
          paddingBottom: 'ios' === p.Platform.OS ? void 0 : 12
        },
        __source: {
          fileName: n,
          lineNumber: 338
        }
      }, s.default.createElement(_.Label, t({}, y, {
        __source: {
          fileName: n,
          lineNumber: 350
        }
      }), this.renderLabel(o, y)))), u.push(s.default.createElement(v.Input, t({
        ref: function (t) {
          return l._inputRef = t;
        },
        value: this.state.text,
        key: 'l2'
      }, b, {
        placeholder: this.getPlacholderValue(b),
        onFocus: function () {
          l.setState({
            isFocused: !0
          }), b.onFocus && b.onFocus();
        },
        onBlur: function (t) {
          b.value ? l.setState({
            isFocused: !0
          }) : !l.state.text.length && l.setState({
            isFocused: !1
          }), b.onBlur && b.onBlur(t);
        },
        onChangeText: function (t) {
          l.setState({
            text: t
          }), b.onChangeText && b.onChangeText(t);
        },
        __source: {
          fileName: n,
          lineNumber: 355
        }
      })));else {
        if (!this.props.stackedLabel || !S.length) return this.props.children;
        u.push(s.default.createElement(p.View, {
          key: 's',
          style: {
            flexDirection: 'row',
            flex: 1,
            width: h.default.deviceWidth - 15
          },
          __source: {
            fileName: n,
            lineNumber: 379
          }
        }, s.default.createElement(N.Icon, t({
          key: 's1'
        }, k, {
          __source: {
            fileName: n,
            lineNumber: 387
          }
        })), s.default.createElement(p.View, {
          style: {
            flexDirection: 'column'
          },
          __source: {
            fileName: n,
            lineNumber: 388
          }
        }, s.default.createElement(_.Label, t({
          key: 's2'
        }, y, {
          __source: {
            fileName: n,
            lineNumber: 389
          }
        })), s.default.createElement(v.Input, t({
          key: 's3'
        }, b, {
          style: {
            width: h.default.deviceWidth - 40
          },
          __source: {
            fileName: n,
            lineNumber: 390
          }
        })))));
      }
      return u;
    }
  }, {
    key: 'renderLabel',
    value: function (n, o) {
      var l = [],
        u = p.StyleSheet.flatten([{
          fontSize: 15,
          lineHeight: 30
        }, o.style]);
      return this.props.floatingLabel ? this.state.isFocused ? (l.push(s.default.createElement(_.Label, t({}, o, {
        key: 'newFLabel',
        float: !0,
        style: u
      }))), this.floatUp(-16)) : (l.push(n), this.floatBack(o.floatBack)) : l.push(s.default.createElement(_.Label, t({}, o, {
        key: 'newLabel'
      }))), l;
    }
  }, {
    key: 'render',
    value: function () {
      var o = this;
      return s.default.createElement(p.TouchableOpacity, t({
        ref: function (t) {
          return o._root = t;
        }
      }, this.prepareRootProps(), {
        activeOpacity: 1,
        __source: {
          fileName: n,
          lineNumber: 438
        }
      }), this.renderChildren());
    }
  }]), f;
}();
L.propTypes = t({}, p.TouchableOpacity.propTypes, {
  style: u.default.oneOfType([u.default.object, u.default.number, u.default.array]),
  inlineLabel: u.default.bool,
  floatingLabel: u.default.bool,
  stackedLabel: u.default.bool,
  fixedLabel: u.default.bool,
  success: u.default.bool,
  error: u.default.bool
});
var E = (0, f.connectStyle)('NativeBase.Item', {}, b.default)(L);
e.Item = E;
}
