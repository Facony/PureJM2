/*!
 * module 175
 * deps: [8,176,86]
 */
export default function __module_175__(g,r,i,a,m,e,d) {
var t = r(d[0])(r(d[1])),
  _ = r(d[2]),
  o = {
    getJSHierarchy: function (o) {
      if (t.default) {
        var n = t.default.getConstants();
        try {
          var E = (0, _.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.computeComponentStackForErrorReporting)(o);
          E ? t.default.onSuccess(E) : t.default.onFailure(n.ERROR_CODE_VIEW_NOT_FOUND, "Component stack doesn't exist for tag " + o);
        } catch (_) {
          t.default.onFailure(n.ERROR_CODE_EXCEPTION, _.message);
        }
      }
    }
  };
m.exports = o;

}
