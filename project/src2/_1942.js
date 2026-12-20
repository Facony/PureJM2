/*!
 * module 1942
 * deps: [1,58,456,55,69,2,822,1922,1932,1938,1943,1944]
 */
export default function __module_1942__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Avatar = void 0;
var l = t(r(d[1])),
  o = t(r(d[2])),
  n = t(r(d[3])),
  s = t(r(d[4])),
  c = r(d[5]),
  u = t(r(d[6])),
  f = r(d[7]),
  y = r(d[8]),
  p = t(r(d[9])),
  h = t(r(d[10])),
  v = t(r(d[11])),
  S = {
    small: 34,
    medium: 50,
    large: 75,
    xlarge: 150
  },
  b = function (t) {
    var s = t.onPress,
      u = t.onLongPress,
      f = t.Component,
      b = void 0 === f ? s || u ? c.TouchableOpacity : c.View : f,
      C = t.containerStyle,
      T = t.icon,
      w = t.iconStyle,
      A = t.source,
      O = t.size,
      j = t.avatarStyle,
      z = t.rounded,
      x = t.title,
      I = t.titleStyle,
      k = t.overlayContainerStyle,
      E = t.showAccessory,
      L = t.accessory,
      _ = t.onAccessoryPress,
      R = t.imageProps,
      F = t.placeholderStyle,
      N = t.renderPlaceholderContent,
      V = t.ImageComponent,
      H = t.children,
      M = (0, o.default)(t, ["onPress", "onLongPress", "Component", "containerStyle", "icon", "iconStyle", "source", "size", "avatarStyle", "rounded", "title", "titleStyle", "overlayContainerStyle", "showAccessory", "accessory", "onAccessoryPress", "imageProps", "placeholderStyle", "renderPlaceholderContent", "ImageComponent", "children"]);
    L && console.warn("'Avatar.accessory' prop has been deprecated and will be removed in the next version."), E && console.warn("'Avatar.showAccessory' prop has been deprecated and will be removed in the next version."), _ && console.warn("'Avatar.onAccessoryPress' prop has been deprecated and will be removed in the next version.");
    var W = 'number' == typeof O ? O : S[O] || S.small,
      q = W,
      B = W / 2,
      D = W / 2,
      G = L && L.size || W / 3,
      J = E && n.default.createElement(v.default, (0, l.default)({
        size: G,
        onPress: _
      }, L)),
      K = N && (0, y.renderNode)(void 0, N) || x && n.default.createElement(c.Text, {
        style: c.StyleSheet.flatten([P.title, {
          fontSize: B
        }, I])
      }, x) || T && n.default.createElement(p.default, {
        style: w && w,
        color: T.color || 'white',
        name: T.name || 'user',
        size: T.size || D,
        type: T.type && T.type
      }),
      Q = !A,
      U = c.StyleSheet.flatten([P.overlayContainer, z && {
        borderRadius: W / 2,
        overflow: 'hidden'
      }, k, R && R.containerStyle]);
    return R && R.containerStyle && delete R.containerStyle, n.default.createElement(b, (0, l.default)({
      onPress: s,
      onLongPress: u,
      style: c.StyleSheet.flatten([P.container, {
        height: q,
        width: W
      }, z && {
        borderRadius: W / 2
      }, C])
    }, M), n.default.createElement(h.default, (0, l.default)({
      placeholderStyle: c.StyleSheet.flatten([F, Q && {
        backgroundColor: 'transparent'
      }]),
      PlaceholderContent: K,
      containerStyle: U,
      source: A,
      borderRadius: z ? W / 2 : void 0
    }, R, {
      style: c.StyleSheet.flatten([P.avatar, R && R.style, j]),
      ImageComponent: V
    })), J, H);
  },
  P = c.StyleSheet.create({
    container: {
      backgroundColor: 'transparent'
    },
    avatar: {
      flex: 1,
      width: null,
      height: null
    },
    overlayContainer: {
      flex: 1
    },
    title: {
      color: '#ffffff',
      backgroundColor: 'transparent',
      textAlign: 'center'
    }
  });
b.propTypes = {
  Component: s.default.oneOf([c.View, c.TouchableOpacity, c.TouchableHighlight, c.TouchableNativeFeedback, c.TouchableWithoutFeedback]),
  onPress: s.default.func,
  onLongPress: s.default.func,
  containerStyle: s.default.oneOfType([s.default.object, s.default.array]),
  source: y.ImageSourceType,
  avatarStyle: s.default.oneOfType([s.default.object, s.default.array]),
  rounded: s.default.bool,
  title: s.default.string,
  titleStyle: s.default.oneOfType([s.default.object, s.default.array]),
  overlayContainerStyle: s.default.oneOfType([s.default.object, s.default.array]),
  activeOpacity: s.default.number,
  icon: s.default.object,
  iconStyle: s.default.oneOfType([s.default.object, s.default.array]),
  size: s.default.oneOfType([s.default.oneOf(['small', 'medium', 'large', 'xlarge']), s.default.number]),
  showAccessory: s.default.bool,
  onAccessoryPress: s.default.func,
  accessory: s.default.shape({
    size: s.default.number,
    name: s.default.string,
    type: s.default.string,
    color: s.default.string,
    underlayColor: s.default.string,
    style: s.default.oneOfType([s.default.object, s.default.array])
  }),
  placeholderStyle: s.default.oneOfType([s.default.object, s.default.array]),
  renderPlaceholderContent: y.nodeType,
  imageProps: s.default.object,
  ImageComponent: s.default.elementType
}, b.defaultProps = {
  showAccessory: !1,
  onAccessoryPress: null,
  size: 'small',
  ImageComponent: c.Image
};
var C = n.default.memo(b, u.default);
e.Avatar = C;
var T = (0, f.withTheme)(C, 'Avatar');
T.Accessory = v.default;
var w = T;
e.default = w;
}
