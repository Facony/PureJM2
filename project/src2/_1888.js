/*!
 * module 1888
 * deps: [1,55,2,69,1889,1875,1890]
 */
export default function __module_1888__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var l = t(r(d[1])),
  n = r(d[2]),
  u = r(d[3]),
  o = t(r(d[4])),
  s = r(d[5]),
  c = function (t) {
    var u = t.onPress,
      c = t.authorName,
      f = t.imageSource,
      y = t.mainText,
      E = t.labelText,
      T = t.elements,
      p = t.pressUser;
    return l.default.createElement(n.TouchableOpacity, {
      onPress: u,
      style: o.default.container,
      activeOpacity: .95
    }, l.default.createElement(n.View, {
      style: o.default.labelContainer
    }, l.default.createElement(n.View, {
      style: o.default.labelTextContainer
    }, l.default.createElement(n.Text, {
      style: o.default.labelText
    }, E)), l.default.createElement(n.View, {
      style: [o.default.iconContainer, T >= 20 && {
        backgroundColor: s.colors.coralPink
      }]
    }, l.default.createElement(n.Image, {
      source: r(d[6]),
      style: o.default.icon
    }), l.default.createElement(n.Text, {
      style: [o.default.number, T < 10 && o.default.iconCardElement]
    }, T))), l.default.createElement(n.View, {
      style: o.default.mainTextContainer
    }, l.default.createElement(n.Text, {
      style: o.default.mainText
    }, y)), l.default.createElement(n.View, {
      style: o.default.authorWrapper
    }, l.default.createElement(n.TouchableOpacity, {
      style: o.default.authorContainer,
      onPress: p
    }, l.default.createElement(n.View, {
      style: o.default.footerContainer
    }, l.default.createElement(n.Image, {
      source: f,
      style: o.default.authorPhoto,
      resizeMode: "contain"
    }), l.default.createElement(n.Text, {
      style: o.default.authorName
    }, c))), l.default.createElement(n.View, {
      style: o.default.authorBlankContainer
    })));
  };
c.propTypes = {
  onPress: u.func,
  authorName: u.string,
  mainText: u.string,
  labelText: u.string,
  elements: u.number,
  imageSource: n.Image.propTypes.source,
  pressUser: u.func
};
var f = c;
e.default = f;
}
