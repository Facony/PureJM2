/*!
 * module 1973
 * deps: [1,456,58,55,69,2,1922,1932,1946,1938]
 */
export default function __module_1973__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.FeaturedTile = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  u = r(d[5]),
  c = r(d[6]),
  y = r(d[7]),
  S = t(r(d[8])),
  p = t(r(d[9])),
  s = function (t) {
    var f,
      c,
      s,
      h = t.title,
      C = t.icon,
      T = t.caption,
      b = t.imageSrc,
      v = t.containerStyle,
      j = t.imageContainerStyle,
      w = t.overlayContainerStyle,
      I = t.iconContainerStyle,
      O = t.titleStyle,
      P = t.captionStyle,
      E = t.ImageComponent,
      x = t.imageProps,
      _ = (0, n.default)(t, ["title", "icon", "caption", "imageSrc", "containerStyle", "imageContainerStyle", "overlayContainerStyle", "iconContainerStyle", "titleStyle", "captionStyle", "ImageComponent", "imageProps"]),
      B = t.width,
      F = void 0 === B ? u.Dimensions.get('window').width : B,
      k = t.height,
      z = void 0 === k ? .8 * F : k,
      D = u.StyleSheet.create({
        container: {
          width: F,
          height: z
        },
        imageContainer: {
          alignItems: 'center',
          justifyContent: 'center',
          width: F,
          height: z
        },
        overlayContainer: {
          flex: 1,
          alignItems: 'center',
          alignSelf: 'stretch',
          justifyContent: 'center',
          paddingLeft: 25,
          paddingRight: 25,
          paddingTop: 45,
          paddingBottom: 40,
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        },
        text: {
          color: '#ffffff',
          backgroundColor: 'rgba(0,0,0,0)',
          marginBottom: 15,
          textAlign: 'center'
        },
        iconContainer: {
          justifyContent: 'center',
          alignItems: 'center',
          alignSelf: 'center'
        }
      });
    return o.default.createElement(u.TouchableOpacity, (0, l.default)({}, _, {
      style: u.StyleSheet.flatten([D.container, v && v])
    }), o.default.createElement(E, (0, l.default)({
      resizeMode: "cover"
    }, x, {
      source: b,
      style: u.StyleSheet.flatten([D.imageContainer, j && j])
    }), o.default.createElement(u.View, {
      style: u.StyleSheet.flatten([D.overlayContainer, w && w])
    }, o.default.createElement(u.View, {
      style: u.StyleSheet.flatten([D.iconContainer, I && I])
    }, C && o.default.createElement(p.default, C)), o.default.createElement(S.default, {
      testID: "featuredTileTitle",
      h4: !O || !O.fontSize,
      style: u.StyleSheet.flatten([D.text, O && O])
    }, h), (f = T, c = {
      style: P
    }, s = D.text, (0, y.renderNode)(S.default, f, (0, l.default)({}, c, {
      style: u.StyleSheet.flatten([s, c && c.style])
    }))))));
  };
e.FeaturedTile = s, s.propTypes = {
  title: f.default.string,
  icon: f.default.object,
  caption: f.default.node,
  imageSrc: y.ImageSourceType,
  onPress: f.default.func,
  containerStyle: f.default.oneOfType([f.default.object, f.default.array]),
  iconContainerStyle: f.default.oneOfType([f.default.object, f.default.array]),
  imageContainerStyle: f.default.oneOfType([f.default.object, f.default.array]),
  overlayContainerStyle: f.default.oneOfType([f.default.object, f.default.array]),
  titleStyle: f.default.oneOfType([f.default.object, f.default.array]),
  captionStyle: f.default.oneOfType([f.default.object, f.default.array]),
  width: f.default.number,
  height: f.default.number,
  ImageComponent: f.default.elementType,
  imageProps: f.default.object
}, s.defaultProps = {
  ImageComponent: c.BackgroundImage,
  imageProps: {}
};
var h = (0, c.withTheme)(s, 'FeaturedTile');
e.default = h;
}
