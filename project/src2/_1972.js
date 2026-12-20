/*!
 * module 1972
 * deps: [1,58,456,55,69,2,1922,1932,1943,1946,1938,1973]
 */
export default function __module_1972__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Tile = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  c = r(d[5]),
  u = r(d[6]),
  y = r(d[7]),
  S = t(r(d[8])),
  p = t(r(d[9])),
  s = t(r(d[10])),
  h = t(r(d[11])),
  C = function (t) {
    var f = t.featured,
      u = t.imageSrc,
      y = t.icon,
      S = t.title,
      C = t.children,
      O = t.caption,
      v = t.titleStyle,
      T = t.onPress,
      j = t.activeOpacity,
      P = t.overlayContainerStyle,
      w = t.captionStyle,
      I = t.iconContainerStyle,
      E = t.imageContainerStyle,
      L = t.containerStyle,
      _ = t.contentContainerStyle,
      x = t.titleNumberOfLines,
      N = t.ImageComponent,
      z = t.imageProps,
      B = (0, l.default)(t, ["featured", "imageSrc", "icon", "title", "children", "caption", "titleStyle", "onPress", "activeOpacity", "overlayContainerStyle", "captionStyle", "iconContainerStyle", "imageContainerStyle", "containerStyle", "contentContainerStyle", "titleNumberOfLines", "ImageComponent", "imageProps"]),
      D = t.width,
      M = t.height,
      V = void 0 === M ? .8 * D : M;
    if (f) {
      var k = {
        title: S,
        icon: y,
        caption: O,
        imageSrc: u,
        onPress: T,
        activeOpacity: j,
        containerStyle: L,
        imageContainerStyle: E,
        overlayContainerStyle: P,
        titleStyle: v,
        captionStyle: w,
        width: D,
        height: V,
        imageProps: z,
        ImageComponent: N
      };
      return o.default.createElement(h.default, k);
    }
    return o.default.createElement(c.TouchableOpacity, (0, n.default)({}, B, {
      onPress: T,
      activeOpacity: j,
      style: c.StyleSheet.flatten([{
        width: D,
        height: V
      }, L && L])
    }), o.default.createElement(N, (0, n.default)({
      resizeMode: "cover",
      source: u,
      containerStyle: c.StyleSheet.flatten([b.imageContainer, E && E]),
      style: (0, n.default)({}, c.StyleSheet.absoluteFillObject, {
        alignItems: 'center',
        justifyContent: 'center'
      })
    }, z), o.default.createElement(c.View, {
      style: c.StyleSheet.flatten([b.iconContainer, I && I])
    }, y && o.default.createElement(s.default, y))), o.default.createElement(c.View, {
      style: c.StyleSheet.flatten([b.contentContainer, _ && _])
    }, o.default.createElement(p.default, {
      testID: "tileTitle",
      h4: !v || !v.fontSize,
      style: c.StyleSheet.flatten([b.text, v && v]),
      numberOfLines: x
    }, S), C));
  };
e.Tile = C, C.propTypes = {
  title: f.default.string,
  icon: f.default.object,
  caption: f.default.node,
  imageSrc: y.ImageSourceType,
  onPress: f.default.func,
  activeOpacity: f.default.number,
  containerStyle: f.default.oneOfType([f.default.object, f.default.array]),
  imageContainerStyle: f.default.oneOfType([f.default.object, f.default.array]),
  iconContainerStyle: f.default.oneOfType([f.default.object, f.default.array]),
  overlayContainerStyle: f.default.oneOfType([f.default.object, f.default.array]),
  titleStyle: f.default.oneOfType([f.default.object, f.default.array]),
  captionStyle: f.default.oneOfType([f.default.object, f.default.array]),
  width: f.default.number,
  height: f.default.number,
  featured: f.default.bool,
  children: f.default.node,
  contentContainerStyle: f.default.oneOfType([f.default.object, f.default.array]),
  titleNumberOfLines: f.default.number,
  imageProps: f.default.object,
  ImageComponent: f.default.elementType
}, C.defaultProps = {
  width: c.Dimensions.get('window').width,
  ImageComponent: S.default,
  imageProps: {}
};
var b = c.StyleSheet.create({
    imageContainer: {
      flex: 2
    },
    text: {
      backgroundColor: 'rgba(0,0,0,0)',
      marginBottom: 5
    },
    contentContainer: {
      paddingTop: 15,
      paddingBottom: 5,
      paddingLeft: 15,
      paddingRight: 15
    },
    iconContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center'
    }
  }),
  O = (0, u.withTheme)(C, 'Tile');
e.default = O;
}
