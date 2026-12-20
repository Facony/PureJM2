/*!
 * module 2121
 * deps: [1,2]
 */
export default function __module_2121__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.getUncompressedSize = e.subscribe = e.unzipAssets = e.zip = e.zipWithPassword = e.unzipWithPassword = e.isPasswordProtected = e.unzip = void 0;
var s = t(r(d[1])),
  n = s.default.NativeEventEmitter,
  o = s.default.NativeModules.RNZipArchive,
  u = new n(o),
  p = function (t) {
    return t.startsWith("file://") ? t.slice(7) : t;
  };
e.unzip = function (t, s) {
  var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "UTF-8";
  return o.unzip(p(t), p(s), n);
};
e.isPasswordProtected = function (t) {
  return o.isPasswordProtected(p(t)).then(function (t) {
    return !!t;
  });
};
e.unzipWithPassword = function (t, s, n) {
  return o.unzipWithPassword(p(t), p(s), n);
};
e.zipWithPassword = function (t, s, n) {
  var u = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
  return Array.isArray(t) ? o.zipFilesWithPassword(t.map(p), p(s), n, u) : o.zipFolderWithPassword(p(t), p(s), n, u);
};
e.zip = function (t, s) {
  return Array.isArray(t) ? o.zipFiles(t.map(p), p(s)) : o.zipFolder(p(t), p(s));
};
e.unzipAssets = function (t, s) {
  if (!o.unzipAssets) throw new Error("unzipAssets not supported on this platform");
  return o.unzipAssets(p(t), p(s));
};
e.subscribe = function (t) {
  return u.addListener("zipArchiveProgressEvent", t);
};
e.getUncompressedSize = function (t) {
  var s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "UTF-8";
  return o.getUncompressedSize(p(t), s);
};
}
