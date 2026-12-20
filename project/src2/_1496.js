/*!
 * module 1496
 * deps: [1455]
 */
export default function __module_1496__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t,
  o = r(d[0]),
  n = (t = o) && t.__esModule ? t : {
    default: t
  };
e.default = function () {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n.default;
  return {
    '.group': {
      height: 50,
      paddingVertical: t.listItemPadding - 8,
      paddingTop: t.listItemPadding + 12,
      '.bordered': {
        height: 50,
        paddingVertical: t.listItemPadding - 8,
        paddingTop: t.listItemPadding + 12
      }
    },
    '.bordered': {
      '.noTopBorder': {
        borderTopWidth: 0
      },
      '.noBottomBorder': {
        borderBottomWidth: 0
      },
      height: 35,
      paddingTop: t.listItemPadding + 2,
      paddingBottom: t.listItemPadding,
      borderBottomWidth: t.borderWidth,
      borderTopWidth: t.borderWidth,
      borderColor: t.listBorderColor
    },
    'NativeBase.Text': {
      fontSize: t.tabBarTextSize - 2,
      color: '#777'
    },
    '.noTopBorder': {
      borderTopWidth: 0
    },
    '.noBottomBorder': {
      borderBottomWidth: 0
    },
    height: 38,
    backgroundColor: '#F0EFF5',
    flex: 1,
    justifyContent: 'center',
    paddingLeft: t.listItemPadding + 5
  };
};
}
