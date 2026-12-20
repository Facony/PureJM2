/*!
 * module 1899
 * deps: [2]
 */
export default function __module_1899__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = r(d[0]),
  o = t.Dimensions.get('window').width,
  n = t.StyleSheet.create({
    container: {
      flex: 1
    },
    toolbarWrapper: {
      flex: 1,
      alignItems: 'center',
      width: o,
      position: 'absolute',
      zIndex: 2
    },
    headerStyle: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: o + .5,
      justifyContent: 'flex-end',
      marginBottom: 5,
      paddingBottom: 3
    },
    overScrollPadding: {
      height: 300,
      position: 'absolute',
      top: -300,
      left: 0,
      right: 0,
      overflow: 'scroll'
    },
    transparentBackground: {
      position: 'absolute',
      left: 0,
      bottom: 0,
      backgroundColor: 'transparent'
    },
    transparentHeader: {
      backgroundColor: 'transparent',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      overflow: 'hidden',
      zIndex: 3
    }
  });
e.default = n;
}
