/*!
 * module 1567
 * deps: [55,2,1430,1502,1458,1507,1541,1503,1504,1505,1506]
 */
export default function __module_1567__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ActionSheetContainer = void 0;
var t = 'src/basic/Actionsheet.js',
  n = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var l in o) Object.prototype.hasOwnProperty.call(o, l) && (t[l] = o[l]);
    }
    return t;
  },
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
  c = S(l),
  s = r(d[1]),
  u = r(d[2]),
  f = S(r(d[3])),
  h = r(d[4]),
  b = S(h),
  p = r(d[5]),
  y = r(d[6]),
  _ = r(d[7]),
  v = r(d[8]),
  N = r(d[9]),
  I = r(d[10]);
function S(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function O(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function T(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function x(t, n) {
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
var w = function (u) {
  function f(t) {
    O(this, f);
    var n = T(this, (f.__proto__ || Object.getPrototypeOf(f)).call(this, t));
    return n.state = {
      modalVisible: !1,
      items: []
    }, n;
  }
  return x(f, l.Component), o(f, null, [{
    key: 'show',
    value: function (t, n) {
      this.actionsheetInstance._root.showActionSheet(t, n);
    }
  }, {
    key: 'hide',
    value: function () {
      this.actionsheetInstance._root.hideActionSheet();
    }
  }]), o(f, [{
    key: 'componentDidMount',
    value: function () {
      !this.props.autoHide && this.props.duration && console.warn('It\'s not recommended to set autoHide false with duration');
    }
  }, {
    key: 'showActionSheet',
    value: function (t, o) {
      if (s.Platform.OS === h.PLATFORM.IOS) {
        if ('object' == typeof t.options[0]) {
          var l = t.options.map(function (t) {
              return t.text;
            }),
            c = n({}, t, {
              options: l
            });
          s.ActionSheetIOS.showActionSheetWithOptions(c, o);
        } else s.ActionSheetIOS.showActionSheetWithOptions(t, o);
      } else this.setState({
        items: t.options,
        title: t.title,
        message: t.message,
        destructiveButtonIndex: t.destructiveButtonIndex,
        cancelButtonIndex: t.cancelButtonIndex,
        modalVisible: !0,
        callback: o
      });
    }
  }, {
    key: 'hideActionSheet',
    value: function () {
      this.setState({
        modalVisible: !1
      });
    }
  }, {
    key: 'render',
    value: function () {
      var n = this;
      return c.default.createElement(s.Modal, {
        animationType: 'fade',
        transparent: !0,
        visible: this.state.modalVisible,
        onRequestClose: function () {
          n.state.callback(n.state.cancelButtonIndex), n.setState({
            modalVisible: !1
          });
        },
        __source: {
          fileName: t,
          lineNumber: 84
        }
      }, c.default.createElement(s.TouchableOpacity, {
        activeOpacity: 1,
        onPress: function () {
          n.state.callback(n.state.cancelButtonIndex), n.setState({
            modalVisible: !1
          });
        },
        style: C.containerTouchable,
        __source: {
          fileName: t,
          lineNumber: 93
        }
      }, c.default.createElement(s.TouchableOpacity, {
        activeOpacity: 1,
        style: C.innerTouchable,
        __source: {
          fileName: t,
          lineNumber: 101
        }
      }, this.state.title ? c.default.createElement(p.Text, {
        style: C.touchableText,
        __source: {
          fileName: t,
          lineNumber: 103
        }
      }, this.state.title) : null, c.default.createElement(s.FlatList, {
        style: [C.flatList, {
          marginTop: this.state.title ? b.default.marginTop : 0
        }],
        data: this.state.items,
        keyExtractor: function (t, n) {
          return String(n);
        },
        renderItem: function (o) {
          var l = o.index,
            s = o.item;
          return 'string' == typeof n.state.items[0] ? c.default.createElement(I.ListItem, {
            onPress: function () {
              n.state.callback(parseInt(l)), n.setState({
                modalVisible: !1
              });
            },
            style: C.listItem,
            __source: {
              fileName: t,
              lineNumber: 114
            }
          }, c.default.createElement(p.Text, {
            __source: {
              fileName: t,
              lineNumber: 121
            }
          }, s)) : c.default.createElement(I.ListItem, {
            onPress: function () {
              n.state.callback(parseInt(l)), n.setState({
                modalVisible: !1
              });
            },
            style: [C.listItem, {
              height: b.default.listItemHeight
            }],
            icon: !0,
            __source: {
              fileName: t,
              lineNumber: 124
            }
          }, c.default.createElement(_.Left, {
            __source: {
              fileName: t,
              lineNumber: 137
            }
          }, c.default.createElement(y.Icon, {
            name: s.icon,
            type: s.iconType,
            style: {
              color: s.iconColor ? s.iconColor : void 0
            },
            __source: {
              fileName: t,
              lineNumber: 138
            }
          })), c.default.createElement(N.Body, {
            style: C.listItemBody,
            __source: {
              fileName: t,
              lineNumber: 146
            }
          }, c.default.createElement(p.Text, {
            __source: {
              fileName: t,
              lineNumber: 147
            }
          }, s.text)), c.default.createElement(v.Right, {
            __source: {
              fileName: t,
              lineNumber: 149
            }
          }));
        },
        __source: {
          fileName: t,
          lineNumber: 105
        }
      }))));
    }
  }]), f;
}();
w.propTypes = n({}, s.ViewPropTypes);
var C = s.StyleSheet.create({
    containerTouchable: {
      backgroundColor: b.default.containerTouchableBackgroundColor,
      flex: 1,
      justifyContent: 'flex-end'
    },
    flatList: {
      marginHorizontal: b.default.marginHorizontal
    },
    innerTouchable: {
      backgroundColor: b.default.innerTouchableBackgroundColor,
      minHeight: b.default.minHeight,
      maxHeight: s.Dimensions.get('window').height / 2,
      padding: b.default.padding,
      elevation: b.default.elevation
    },
    listItem: {
      borderColor: b.default.listItemBorderColor,
      marginLeft: b.default.marginLeft
    },
    listItemBody: {
      borderColor: b.default.listItemBorderColor,
      paddingLeft: b.default.marginLeft / 2
    },
    touchableText: {
      color: b.default.touchableTextColor
    }
  }),
  k = (0, u.connectStyle)('NativeBase.ActionSheetContainer', {}, f.default)(w);
e.ActionSheetContainer = k;
}
