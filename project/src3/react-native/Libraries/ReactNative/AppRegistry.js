/*!
 * module 356
 * deps: [8,12,357,358,19,359,86,363,139,3,364,138]
 */
export default function __module_356__(g,r,i,a,m,e,d) {
var n,
  t = r(d[0]),
  o = t(r(d[1])),
  s = t(r(d[2])),
  u = t(r(d[3])),
  c = r(d[4]),
  f = r(d[5]),
  l = r(d[6]),
  p = r(d[7]),
  y = r(d[8]),
  h = r(d[9]),
  k = r(d[10]),
  C = r(d[11]),
  b = {},
  v = 1,
  A = {},
  T = new Map(),
  R = new Map(),
  w = function (n) {
    return n();
  },
  H = !1,
  S = {
    setWrapperComponentProvider: function (t) {
      n = t;
    },
    enableArchitectureIndicator: function (n) {
      H = n;
    },
    registerConfig: function (n) {
      n.forEach(function (n) {
        n.run ? S.registerRunnable(n.appKey, n.run) : (h(null != n.component, "AppRegistry.registerConfig(...): Every config is expected to set either `run` or `component`, but `%s` has neither.", n.appKey), S.registerComponent(n.appKey, n.component, n.section));
      });
    },
    registerComponent: function (t, o, s) {
      var u = C();
      return b[t] = {
        componentProvider: o,
        run: function (s) {
          k(w(o, u), s.initialProps, s.rootTag, n && n(s), s.fabric, H, u, 'LogBox' === t);
        }
      }, s && (A[t] = b[t]), t;
    },
    registerRunnable: function (n, t) {
      return b[n] = {
        run: t
      }, n;
    },
    registerSection: function (n, t) {
      S.registerComponent(n, t, !0);
    },
    getAppKeys: function () {
      return Object.keys(b);
    },
    getSectionKeys: function () {
      return Object.keys(A);
    },
    getSections: function () {
      return (0, o.default)({}, A);
    },
    getRunnable: function (n) {
      return b[n];
    },
    getRegistry: function () {
      return {
        sections: S.getSectionKeys(),
        runnables: (0, o.default)({}, b)
      };
    },
    setComponentProviderInstrumentationHook: function (n) {
      w = n;
    },
    runApplication: function (n, t) {
      if ('LogBox' !== n) {
        var o = 'Running "' + n + '" with ' + JSON.stringify(t);
        y(o), f.addSource('AppRegistry.runApplication' + v++, function () {
          return o;
        });
      }
      h(b[n] && b[n].run, "\"" + n + "\" has not been registered. This can happen if:\n* Metro (the local dev server) is run from the wrong folder. Check if Metro is running, stop it and restart it in the current project.\n* A module failed to load due to an error and `AppRegistry.registerComponent` wasn't called."), p.setActiveScene({
        name: n
      }), b[n].run(t);
    },
    unmountApplicationComponentAtRootTag: function (n) {
      l.unmountComponentAtNodeAndRemoveContainer(n);
    },
    registerHeadlessTask: function (n, t) {
      this.registerCancellableHeadlessTask(n, t, function () {
        return function () {};
      });
    },
    registerCancellableHeadlessTask: function (n, t, o) {
      T.has(n) && console.warn("registerHeadlessTask or registerCancellableHeadlessTask called multiple times for same key '" + n + "'"), T.set(n, t), R.set(n, o);
    },
    startHeadlessTask: function (n, t, o) {
      var c = T.get(t);
      if (!c) return console.warn("No task registered for key " + t), undefined;
      c()(o).then(function () {
        s.default && s.default.notifyTaskFinished(n);
      }).catch(function (t) {
        console.error(t), s.default && t instanceof u.default && s.default.notifyTaskRetry(n).then(function (t) {
          t || s.default.notifyTaskFinished(n);
        });
      });
    },
    cancelHeadlessTask: function (n, t) {
      var o = R.get(t);
      if (!o) throw new Error("No task canceller registered for key '" + t + "'");
      o()();
    }
  };
c.registerCallableModule('AppRegistry', S), S.registerComponent('LogBox', function () {
  return function () {
    return null;
  };
}), m.exports = S;

}
