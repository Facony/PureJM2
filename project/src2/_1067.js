/*!
 * module 1067
 * deps: [1,55,2]
 */
export default function __module_1067__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var c = t.dimensions,
    s = t.alt,
    f = t.altColor,
    u = t.testID,
    y = t.children;
  return l.default.createElement(o.View, {
    style: [n.altBox, c, {
      borderColor: f
    }],
    accessibilityRole: "image",
    accessibilityLabel: s,
    testID: u
  }, l.default.createElement(o.Text, {
    style: [n.altText, {
      color: f
    }]
  }, s), y);
};
var l = t(r(d[1])),
  o = r(d[2]),
  n = o.StyleSheet.create({
    altBox: {
      borderWidth: o.StyleSheet.hairlineWidth,
      overflow: 'hidden',
      justifyContent: 'center'
    },
    altText: {
      textAlign: 'center',
      fontStyle: 'italic'
    }
  });

}
