/*!
 * module 1966
 * deps: [1,58,456,55,69,2,1922,1932,1967,1968,1969,1970,1971]
 */
export default function __module_1966__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Card = void 0;
var l = t(r(d[1])),
  n = t(r(d[2])),
  o = t(r(d[3])),
  u = t(r(d[4])),
  f = r(d[5]),
  p = r(d[6]),
  s = r(d[7]),
  y = t(r(d[8])),
  c = t(r(d[9])),
  b = t(r(d[10])),
  S = t(r(d[11])),
  h = t(r(d[12])),
  w = function (t) {
    var u = t.children,
      p = t.containerStyle,
      s = t.wrapperStyle,
      w = t.imageWrapperStyle,
      T = t.title,
      C = t.titleStyle,
      O = t.titleNumberOfLines,
      j = t.featuredTitle,
      x = t.featuredTitleStyle,
      E = t.featuredSubtitle,
      V = t.featuredSubtitleStyle,
      P = t.dividerStyle,
      L = t.image,
      W = t.imageStyle,
      N = t.imageProps,
      _ = t.theme,
      k = (0, n.default)(t, ["children", "containerStyle", "wrapperStyle", "imageWrapperStyle", "title", "titleStyle", "titleNumberOfLines", "featuredTitle", "featuredTitleStyle", "featuredSubtitle", "featuredSubtitleStyle", "dividerStyle", "image", "imageStyle", "imageProps", "theme"]);
    return T && console.warn("'Card.title' prop has been deprecated and will be removed in the next version."), C && console.warn("'Card.titleStyle' prop has been deprecated and will be removed in the next version."), O && console.warn("'Card.titleNumberOfLines' prop has been deprecated and will be removed in the next version."), P && console.warn("'Card.dividerStyle' prop has been deprecated and will be removed in the next version."), L && console.warn("'Card.image' prop has been deprecated and will be removed in the next version."), W && console.warn("'Card.imageStyle' prop has been deprecated and will be removed in the next version."), N && console.warn("'Card.imageProps' prop has been deprecated and will be removed in the next version."), w && console.warn("'Card.imageWrapperStyle' prop has been deprecated and will be removed in the next version."), j && console.warn("'Card.featuredTitle' prop has been deprecated and will be removed in the next version."), x && console.warn("'Card.featuredTitleStyle' prop has been deprecated and will be removed in the next version."), E && console.warn("'Card.featuredSubtitle' prop has been deprecated and will be removed in the next version."), V && console.warn("'Card.featuredSubtitleStyle' prop has been deprecated and will be removed in the next version."), o.default.createElement(f.View, (0, l.default)({}, k, {
      style: f.StyleSheet.flatten([v.container(_), L && {
        padding: 0
      }, p && p])
    }), o.default.createElement(f.View, {
      style: f.StyleSheet.flatten([v.wrapper, s && s])
    }, '' === T || o.default.isValidElement(T) ? T : T && T.length && o.default.createElement(f.View, null, o.default.createElement(y.default, {
      style: f.StyleSheet.flatten([L && v.imageCardTitle, C && C]),
      numberOfLines: O
    }, T), !L && o.default.createElement(c.default, {
      style: P
    })), L && o.default.createElement(f.View, {
      style: w && w
    }, o.default.createElement(b.default, (0, l.default)({
      style: W,
      source: L
    }, N), (j || E) && o.default.createElement(f.View, {
      style: v.overlayContainer
    }, j && o.default.createElement(S.default, {
      style: x
    }, j), E && o.default.createElement(h.default, {
      style: V
    }, E))), o.default.createElement(f.View, {
      style: f.StyleSheet.flatten([{
        padding: 10
      }, s && s])
    }, u)), !L && u));
  };
e.Card = w, w.propTypes = {
  containerStyle: u.default.oneOfType([u.default.object, u.default.array]),
  wrapperStyle: u.default.oneOfType([u.default.object, u.default.array]),
  overlayStyle: u.default.oneOfType([u.default.object, u.default.array]),
  title: u.default.oneOfType([u.default.string, u.default.element]),
  titleStyle: u.default.oneOfType([u.default.object, u.default.array]),
  featuredTitle: u.default.string,
  featuredTitleStyle: u.default.oneOfType([u.default.object, u.default.array]),
  featuredSubtitle: u.default.string,
  featuredSubtitleStyle: u.default.oneOfType([u.default.object, u.default.array]),
  dividerStyle: u.default.oneOfType([u.default.object, u.default.array]),
  image: s.ImageSourceType,
  imageStyle: u.default.oneOfType([u.default.object, u.default.array]),
  imageWrapperStyle: u.default.oneOfType([u.default.object, u.default.array]),
  imageProps: u.default.object,
  titleNumberOfLines: u.default.number,
  theme: u.default.object
};
var v = {
    container: function (t) {
      return (0, l.default)({
        backgroundColor: t.colors.white,
        borderWidth: 1,
        padding: 15,
        margin: 15,
        marginBottom: 0,
        borderColor: t.colors.grey5
      }, f.Platform.select({
        android: {
          elevation: 1
        },
        default: {
          shadowColor: 'rgba(0,0,0, .2)',
          shadowOffset: {
            height: 0,
            width: 0
          },
          shadowOpacity: 1,
          shadowRadius: 1
        }
      }));
    },
    wrapper: {
      backgroundColor: 'transparent'
    }
  },
  T = (0, p.withTheme)(w, 'Card');
T.Divider = c.default, T.Image = b.default, T.Title = y.default, T.FeaturedTitle = S.default, T.FeaturedSubtitle = h.default;
var C = T;
e.default = C;
}
