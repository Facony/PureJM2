/*!
 * module 1975
 * deps: [1,58,456,55,69,2,1932,1922,1946,1921,1938]
 */
export default function __module_1975__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.PricingButton = e.PricingCard = void 0;
var l = t(r(d[1])),
  n = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  u = r(d[5]),
  c = r(d[6]),
  y = r(d[7]),
  s = t(r(d[8])),
  p = t(r(d[9])),
  S = t(r(d[10])),
  b = function (t) {
    var f = t.theme,
      c = (0, n.default)(t, ["theme"]),
      y = c.containerStyle,
      p = c.wrapperStyle,
      S = c.title,
      b = c.price,
      T = c.info,
      w = c.button,
      B = c.color,
      E = void 0 === B ? f.colors.primary : B,
      O = c.titleStyle,
      v = c.pricingStyle,
      C = c.infoStyle,
      j = c.onButtonPress,
      k = (0, n.default)(c, ["containerStyle", "wrapperStyle", "title", "price", "info", "button", "color", "titleStyle", "pricingStyle", "infoStyle", "onButtonPress"]);
    return o.default.createElement(u.View, (0, l.default)({}, k, {
      style: u.StyleSheet.flatten([P.container(f), y && y])
    }), o.default.createElement(u.View, {
      style: u.StyleSheet.flatten([P.wrapper, p && p])
    }, o.default.createElement(s.default, {
      testID: "pricingCardTitle",
      style: u.StyleSheet.flatten([P.pricingTitle, O, {
        color: E
      }])
    }, S), o.default.createElement(s.default, {
      style: u.StyleSheet.flatten([P.pricingPrice, v])
    }, b), T.map(function (t) {
      return o.default.createElement(s.default, {
        key: t,
        style: u.StyleSheet.flatten([P.pricingInfo(f), C])
      }, t);
    }), o.default.isValidElement(w) ? w : o.default.createElement(h, (0, l.default)({
      color: E,
      onButtonPress: j
    }, w))));
  };
e.PricingCard = b;
var h = function (t) {
  var f = t.title,
    c = t.buttonStyle,
    y = t.color,
    s = t.titleStyle,
    b = t.onButtonPress,
    h = t.icon,
    T = (0, n.default)(t, ["title", "buttonStyle", "color", "titleStyle", "onButtonPress", "icon"]);
  return o.default.createElement(p.default, (0, l.default)({
    title: f,
    buttonStyle: u.StyleSheet.flatten([P.button, c, {
      backgroundColor: y
    }]),
    titleStyle: s,
    onPress: b,
    icon: o.default.isValidElement(h) ? h : 'string' == typeof h ? o.default.createElement(S.default, {
      name: h,
      size: 15,
      color: "white"
    }) : o.default.createElement(S.default, h)
  }, T));
};
e.PricingButton = h, b.propTypes = {
  containerStyle: f.default.oneOfType([f.default.object, f.default.array]),
  wrapperStyle: f.default.oneOfType([f.default.object, f.default.array]),
  title: f.default.string,
  price: f.default.oneOfType([f.default.string, f.default.number]),
  info: f.default.arrayOf(f.default.string),
  button: f.default.oneOfType([f.default.element, f.default.object]),
  color: f.default.string,
  onButtonPress: f.default.func,
  titleStyle: f.default.oneOfType([f.default.object, f.default.array]),
  pricingStyle: f.default.oneOfType([f.default.object, f.default.array]),
  infoStyle: f.default.oneOfType([f.default.object, f.default.array]),
  theme: f.default.object
}, b.defaultProps = {
  info: []
};
var P = {
    container: function (t) {
      return (0, l.default)({
        margin: 15,
        marginBottom: 15,
        backgroundColor: t.colors.white,
        borderWidth: 1,
        padding: 15,
        borderColor: t.colors.grey5
      }, u.Platform.select({
        android: {
          elevation: 1
        },
        default: {
          shadowColor: 'rgba(0,0,0, .2)',
          shadowOffset: {
            height: 1,
            width: 0
          },
          shadowOpacity: .5,
          shadowRadius: .5
        }
      }));
    },
    wrapper: {
      backgroundColor: 'transparent'
    },
    pricingTitle: (0, l.default)({
      textAlign: 'center',
      fontSize: (0, c.normalizeText)(30)
    }, u.Platform.select({
      android: (0, l.default)({}, y.fonts.android.black),
      default: {
        fontWeight: '800'
      }
    })),
    pricingPrice: (0, l.default)({
      textAlign: 'center',
      marginTop: 10,
      marginBottom: 10,
      fontSize: (0, c.normalizeText)(40)
    }, u.Platform.select({
      android: (0, l.default)({}, y.fonts.android.bold),
      default: {
        fontWeight: '700'
      }
    })),
    pricingInfo: function (t) {
      return (0, l.default)({
        textAlign: 'center',
        marginTop: 5,
        marginBottom: 5,
        color: t.colors.grey3
      }, u.Platform.select({
        android: (0, l.default)({}, y.fonts.android.bold),
        default: {
          fontWeight: '600'
        }
      }));
    },
    button: {
      marginTop: 15,
      marginBottom: 10
    }
  },
  T = (0, y.withTheme)(b, 'PricingCard');
e.default = T;
}
