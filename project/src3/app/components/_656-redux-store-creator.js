/*!
 * module 656
 * deps: [1,657,658,660]
 */
export default function __module_656__(g, r, i, a, m, e, d) {
  var o = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var t = o(r(d[1])),
    n = r(d[2]),
    l = o(r(d[3])),
    u = n.createStore(
      l.default,
      {},
      n.compose(
        n.applyMiddleware(t.default),
        window.devToolsExtension
          ? window.devToolsExtension()
          : function (b) {
              return b;
            }
      )
    );
  e.default = u;
}
