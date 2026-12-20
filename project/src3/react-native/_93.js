/*!
 * module 93
 * deps: [94,27]
 */
export default function __module_93__(g,r,i,a,m,e,d) {
var o = r(d[0]);
if (o.installConsoleErrorReporter(), !g.__fbDisableExceptionsManager) {
  r(d[1]).setGlobalHandler(function (t, n) {
    try {
      o.handleException(t, n);
    } catch (o) {
      throw console.log('Failed to print error: ', o.message), t;
    }
  });
}

}
