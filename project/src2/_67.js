/*!
 * module 67
 * deps: []
 */
export default function __module_67__(g,r,i,a,m,e,d) {
'use strict';

Object.defineProperty(e, "__esModule", {
  value: !0
}), e.processColorObject = e.normalizeColorObject = e.ColorAndroidPrivate = e.PlatformColor = void 0;
e.PlatformColor = function () {
  for (var o = arguments.length, t = new Array(o), n = 0; n < o; n++) t[n] = arguments[n];
  return {
    resource_paths: t
  };
};
e.ColorAndroidPrivate = function (o) {
  return {
    resource_paths: [o]
  };
};
e.normalizeColorObject = function (o) {
  return 'resource_paths' in o ? o : null;
};
e.processColorObject = function (o) {
  return o;
};
}
