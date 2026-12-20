/*!
 * module 1958
 * deps: [1,58,456,55,69,2,1922]
 */
export default function __module_1958__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Overlay = void 0;
var l = t(r(d[1])),
  o = t(r(d[2])),
  n = t(r(d[3])),
  u = t(r(d[4])),
  s = r(d[5]),
  f = r(d[6]),
  c = function (t) {
    var u = t.children,
      f = t.backdropStyle,
      c = t.overlayStyle,
      p = t.onBackdropPress,
      b = t.fullScreen,
      h = t.ModalComponent,
      v = t.isVisible,
      S = (0, o.default)(t, ["children", "backdropStyle", "overlayStyle", "onBackdropPress", "fullScreen", "ModalComponent", "isVisible"]);
    return n.default.createElement(h, (0, l.default)({
      visible: v,
      onRequestClose: p,
      transparent: !0
    }, S), n.default.createElement(s.TouchableWithoutFeedback, {
      onPress: p,
      testID: "RNE__Overlay__backdrop"
    }, n.default.createElement(s.View, {
      testID: "backdrop",
      style: s.StyleSheet.flatten([y.backdrop, f])
    })), n.default.createElement(s.View, {
      style: y.container,
      pointerEvents: "box-none"
    }, n.default.createElement(s.View, {
      style: s.StyleSheet.flatten([y.overlay, b && y.fullscreen, c])
    }, u)));
  };
e.Overlay = c, c.propTypes = {
  children: u.default.element.isRequired,
  isVisible: u.default.bool.isRequired,
  backdropStyle: u.default.oneOfType([u.default.object, u.default.array]),
  overlayStyle: u.default.oneOfType([u.default.object, u.default.array]),
  onBackdropPress: u.default.func,
  fullScreen: u.default.bool,
  ModalComponent: u.default.elementType
}, c.defaultProps = {
  fullScreen: !1,
  onBackdropPress: function () {
    return null;
  },
  ModalComponent: s.Modal
};
var y = s.StyleSheet.create({
    backdrop: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, .4)'
    },
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center'
    },
    fullscreen: {
      width: '100%',
      height: '100%'
    },
    overlay: (0, l.default)({
      backgroundColor: 'white',
      borderRadius: 3,
      padding: 10
    }, s.Platform.select({
      android: {
        elevation: 2
      },
      default: {
        shadowColor: 'rgba(0, 0, 0, .3)',
        shadowOffset: {
          width: 0,
          height: 1
        },
        shadowRadius: 4
      }
    }))
  }),
  p = (0, f.withTheme)(c, 'Overlay');
e.default = p;
}
