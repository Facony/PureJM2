/*!
 * module 1957
 * deps: [1,58,456,55,69,2,1938,1946,1926,1922]
 */
export default function __module_1957__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.SocialIcon = void 0;
var o = t(r(d[1])),
  l = t(r(d[2])),
  n = t(r(d[3])),
  f = t(r(d[4])),
  u = r(d[5]),
  c = t(r(d[6])),
  s = t(r(d[7])),
  y = t(r(d[8])),
  b = r(d[9]),
  h = {
    'github-alt': '#000000',
    'google-plus-official': '#dd4b39',
    google: '#dd4b39',
    'reddit-alien': '#fc461e',
    'stack-overflow': '#f27f33',
    angellist: '#1c4082',
    codepen: '#000000',
    envelope: '#000000',
    etsy: '#f2581e',
    facebook: '#4267B2',
    flickr: '#ff0084',
    foursquare: '#0072b1',
    github: '#000000',
    gitlab: '#e14329',
    instagram: '#517fa4',
    linkedin: '#007bb6',
    medium: '#02b875',
    pinterest: '#cb2027',
    quora: '#a82400',
    soundcloud: '#f50',
    steam: '#c6c3c1',
    stumbleupon: '#EB4823',
    tumblr: '#32506d',
    twitch: '#6441A5',
    twitter: '#00aced',
    vimeo: '#aad450',
    vk: '#5181b8',
    wechat: '#7bb32e',
    weibo: '#e6162d',
    wordpress: '#21759b',
    youtube: '#bb0000'
  },
  p = function (t) {
    var f = t.activityIndicatorStyle,
      y = t.button,
      b = t.disabled,
      p = t.fontFamily,
      w = t.fontStyle,
      v = t.fontWeight,
      C = t.iconType,
      T = t.iconColor,
      P = t.iconSize,
      I = t.iconStyle,
      k = t.light,
      O = t.loading,
      j = t.onLongPress,
      z = t.onPress,
      E = t.Component,
      L = void 0 === E ? z || j ? u.TouchableHighlight : u.View : E,
      W = t.raised,
      F = t.small,
      _ = t.style,
      B = t.title,
      R = t.type,
      q = t.underlayColor,
      x = (0, l.default)(t, ["activityIndicatorStyle", "button", "disabled", "fontFamily", "fontStyle", "fontWeight", "iconType", "iconColor", "iconSize", "iconStyle", "light", "loading", "onLongPress", "onPress", "Component", "raised", "small", "style", "title", "type", "underlayColor"]);
    return n.default.createElement(L, (0, o.default)({}, x, {
      underlayColor: k ? 'white' : q || h[R],
      onLongPress: b ? null : j,
      onPress: b ? null : z,
      disabled: b,
      style: u.StyleSheet.flatten([W && S.raised, S.container, y && S.button, !y && W && S.icon, !y && !k && !W && {
        width: 2 * P + 4,
        height: 2 * P + 4,
        borderRadius: 2 * P
      }, {
        backgroundColor: h[R]
      }, k && {
        backgroundColor: 'white'
      }, _ && _])
    }), n.default.createElement(u.View, {
      style: S.wrapper
    }, n.default.createElement(c.default, {
      iconStyle: u.StyleSheet.flatten([I && I]),
      color: k ? h[R] : T,
      name: R,
      size: P,
      type: C
    }), y && B && n.default.createElement(s.default, {
      style: u.StyleSheet.flatten([S.title, k && {
        color: h[R]
      }, p && {
        fontFamily: p
      }, v && {
        fontWeight: v
      }, w && w])
    }, B), O && n.default.createElement(u.ActivityIndicator, {
      animating: !0,
      style: u.StyleSheet.flatten([S.activityIndicatorStyle, f]),
      color: T || 'white',
      size: F ? 'small' : 'large'
    })));
  };
e.SocialIcon = p, p.propTypes = {
  Component: f.default.elementType,
  type: f.default.string,
  button: f.default.bool,
  onPress: f.default.func,
  onLongPress: f.default.func,
  iconType: f.default.string,
  iconStyle: f.default.oneOfType([f.default.object, f.default.array]),
  style: f.default.oneOfType([f.default.object, f.default.array]),
  iconColor: f.default.string,
  underlayColor: f.default.string,
  title: f.default.string,
  raised: f.default.bool,
  disabled: f.default.bool,
  loading: f.default.bool,
  activityIndicatorStyle: f.default.oneOfType([f.default.object, f.default.array]),
  small: f.default.string,
  iconSize: f.default.oneOfType([f.default.string, f.default.number]),
  light: f.default.bool,
  fontWeight: f.default.string,
  fontStyle: f.default.oneOfType([f.default.object, f.default.array]),
  fontFamily: f.default.string
}, p.defaultProps = {
  raised: !0,
  iconType: 'font-awesome',
  iconColor: 'white',
  iconSize: 24,
  button: !1
};
var S = u.StyleSheet.create({
    container: {
      margin: 7,
      borderRadius: 30,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center'
    },
    button: {
      paddingTop: 14,
      paddingBottom: 14
    },
    raised: (0, o.default)({}, u.Platform.select({
      android: {
        elevation: 2
      },
      default: {
        shadowColor: 'rgba(0,0,0, .4)',
        shadowOffset: {
          height: 1,
          width: 1
        },
        shadowOpacity: 1,
        shadowRadius: 1
      }
    })),
    wrapper: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center'
    },
    title: (0, o.default)({
      color: 'white',
      marginLeft: 15
    }, u.Platform.select({
      android: (0, o.default)({}, y.default.android.black),
      default: {
        fontWeight: 'bold'
      }
    })),
    icon: {
      height: 52,
      width: 52
    },
    activityIndicatorStyle: {
      marginHorizontal: 10,
      height: 0
    }
  }),
  w = (0, b.withTheme)(p, 'SocialIcon');
e.default = w;
}
