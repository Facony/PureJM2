/*!
 * module 351
 * deps: [8,12,53,352,3,77]
 */
export default function __module_351__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  o = t(r(d[1])),
  n = t(r(d[2])),
  l = t(r(d[3])),
  u = r(d[4]),
  s = r(d[5]),
  c = {
    showActionSheetWithOptions: function (t, c) {
      u('object' == typeof t && null !== t, 'Options must be a valid object'), u('function' == typeof c, 'Must provide a valid callback'), u(l.default, "ActionSheetManager does't exist");
      var f = t.tintColor,
        h = t.destructiveButtonIndex,
        p = (0, n.default)(t, ["tintColor", "destructiveButtonIndex"]),
        v = null;
      Array.isArray(h) ? v = h : 'number' == typeof h && (v = [h]);
      var b = s(f);
      u(null == b || 'number' == typeof b, 'Unexpected color given for ActionSheetIOS.showActionSheetWithOptions tintColor'), l.default.showActionSheetWithOptions((0, o.default)({}, p, {
        tintColor: b,
        destructiveButtonIndices: v
      }), c);
    },
    showShareActionSheetWithOptions: function (t, n, c) {
      u('object' == typeof t && null !== t, 'Options must be a valid object'), u('function' == typeof n, 'Must provide a valid failureCallback'), u('function' == typeof c, 'Must provide a valid successCallback'), u(l.default, "ActionSheetManager does't exist"), l.default.showShareActionSheetWithOptions((0, o.default)({}, t, {
        tintColor: s(t.tintColor)
      }), n, c);
    }
  };
m.exports = c;

}
