/*!
 * module 2118
 * deps: [58,2,2119,2120]
 */
export default function __module_2118__(g,r,i,a,m,e,d) {
'use strict';

var n = r(d[0]),
  o = r(d[1]).NativeModules.RNFSManager,
  t = new (0, r(d[1]).NativeEventEmitter)(o),
  s = r(d[2]),
  l = r(d[3]),
  c = o.RNFSFileTypeRegular,
  u = o.RNFSFileTypeDirectory,
  f = 0,
  p = function () {
    return f += 1;
  },
  h = function (n) {
    return n.startsWith('file://') ? n.slice(7) : n;
  };
function y(n, o, t) {
  var c = {
    encoding: 'utf8'
  };
  return o && ('string' == typeof o ? c.encoding = o : 'object' == typeof o && (c = o)), t(h(n)).then(function (n) {
    var o;
    if ('utf8' === c.encoding) o = l.decode(s.decode(n));else if ('ascii' === c.encoding) o = s.decode(n);else {
      if ('base64' !== c.encoding) throw new Error('Invalid encoding type "' + String(c.encoding) + '"');
      o = n;
    }
    return o;
  });
}
function F(n, o) {
  return o(h(n)).then(function (n) {
    return n.map(function (n) {
      return {
        ctime: n.ctime && new Date(1e3 * n.ctime) || null,
        mtime: n.mtime && new Date(1e3 * n.mtime) || null,
        name: n.name,
        path: n.path,
        size: n.size,
        isFile: function () {
          return n.type === c;
        },
        isDirectory: function () {
          return n.type === u;
        }
      };
    });
  });
}
var v = {
  mkdir: function (n) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    return o.mkdir(h(n), t).then(function () {});
  },
  moveFile: function (n, t) {
    var s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return o.moveFile(h(n), h(t), s).then(function () {});
  },
  copyFile: function (n, t) {
    var s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return o.copyFile(h(n), h(t), s).then(function () {});
  },
  pathForBundle: function (n) {
    return o.pathForBundle(n);
  },
  pathForGroup: function (n) {
    return o.pathForGroup(n);
  },
  getFSInfo: function () {
    return o.getFSInfo();
  },
  getAllExternalFilesDirs: function () {
    return o.getAllExternalFilesDirs();
  },
  unlink: function (n) {
    return o.unlink(h(n)).then(function () {});
  },
  exists: function (n) {
    return o.exists(h(n));
  },
  stopDownload: function (n) {
    o.stopDownload(n);
  },
  resumeDownload: function (n) {
    o.resumeDownload(n);
  },
  isResumable: function (n) {
    return o.isResumable(n);
  },
  stopUpload: function (n) {
    o.stopUpload(n);
  },
  completeHandlerIOS: function (n) {
    return o.completeHandlerIOS(n);
  },
  readDir: function (n) {
    return F(n, o.readDir);
  },
  readDirAssets: function (n) {
    if (!o.readDirAssets) throw new Error('readDirAssets is not available on this platform');
    return F(n, o.readDirAssets);
  },
  existsAssets: function (n) {
    if (!o.existsAssets) throw new Error('existsAssets is not available on this platform');
    return o.existsAssets(n);
  },
  existsRes: function (n) {
    if (!o.existsRes) throw new Error('existsRes is not available on this platform');
    return o.existsRes(n);
  },
  readdir: function (n) {
    return v.readDir(h(n)).then(function (n) {
      return n.map(function (n) {
        return n.name;
      });
    });
  },
  setReadable: function (n, t, s) {
    return o.setReadable(n, t, s).then(function (n) {
      return n;
    });
  },
  stat: function (n) {
    return o.stat(h(n)).then(function (o) {
      return {
        path: n,
        ctime: new Date(1e3 * o.ctime),
        mtime: new Date(1e3 * o.mtime),
        size: o.size,
        mode: o.mode,
        originalFilepath: o.originalFilepath,
        isFile: function () {
          return o.type === c;
        },
        isDirectory: function () {
          return o.type === u;
        }
      };
    });
  },
  readFile: function (n, t) {
    return y(n, t, o.readFile);
  },
  read: function (n) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
      c = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      u = arguments.length > 3 ? arguments[3] : void 0,
      f = {
        encoding: 'utf8'
      };
    return u && ('string' == typeof u ? f.encoding = u : 'object' == typeof u && (f = u)), o.read(h(n), t, c).then(function (n) {
      var o;
      if ('utf8' === f.encoding) o = l.decode(s.decode(n));else if ('ascii' === f.encoding) o = s.decode(n);else {
        if ('base64' !== f.encoding) throw new Error('Invalid encoding type "' + String(f.encoding) + '"');
        o = n;
      }
      return o;
    });
  },
  readFileAssets: function (n, t) {
    if (!o.readFileAssets) throw new Error('readFileAssets is not available on this platform');
    return y(n, t, o.readFileAssets);
  },
  readFileRes: function (n, t) {
    if (!o.readFileRes) throw new Error('readFileRes is not available on this platform');
    return y(n, t, o.readFileRes);
  },
  hash: function (n, t) {
    return o.hash(h(n), t);
  },
  copyFileAssets: function (n, t) {
    if (!o.copyFileAssets) throw new Error('copyFileAssets is not available on this platform');
    return o.copyFileAssets(h(n), h(t)).then(function () {});
  },
  copyFileRes: function (n, t) {
    if (!o.copyFileRes) throw new Error('copyFileRes is not available on this platform');
    return o.copyFileRes(n, h(t)).then(function () {});
  },
  copyAssetsFileIOS: function (n, t, s, l) {
    var c = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
      u = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
      f = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 'contain';
    return o.copyAssetsFileIOS(n, t, s, l, c, u, f);
  },
  copyAssetsVideoIOS: function (n, t) {
    return o.copyAssetsVideoIOS(n, t);
  },
  writeFile: function (t, c, u) {
    var f,
      p = {
        encoding: 'utf8'
      };
    if (u && ('string' == typeof u ? p.encoding = u : 'object' == typeof u && (p = n({}, p, u))), 'utf8' === p.encoding) f = s.encode(l.encode(c));else if ('ascii' === p.encoding) f = s.encode(c);else {
      if ('base64' !== p.encoding) throw new Error('Invalid encoding type "' + p.encoding + '"');
      f = c;
    }
    return o.writeFile(h(t), f, p).then(function () {});
  },
  appendFile: function (n, t, c) {
    var u,
      f = {
        encoding: 'utf8'
      };
    if (c && ('string' == typeof c ? f.encoding = c : 'object' == typeof c && (f = c)), 'utf8' === f.encoding) u = s.encode(l.encode(t));else if ('ascii' === f.encoding) u = s.encode(t);else {
      if ('base64' !== f.encoding) throw new Error('Invalid encoding type "' + f.encoding + '"');
      u = t;
    }
    return o.appendFile(h(n), u);
  },
  write: function (n, t, c, u) {
    var f,
      p = {
        encoding: 'utf8'
      };
    if (u && ('string' == typeof u ? p.encoding = u : 'object' == typeof u && (p = u)), 'utf8' === p.encoding) f = s.encode(l.encode(t));else if ('ascii' === p.encoding) f = s.encode(t);else {
      if ('base64' !== p.encoding) throw new Error('Invalid encoding type "' + p.encoding + '"');
      f = t;
    }
    return void 0 === c && (c = -1), o.write(h(n), f, c).then(function () {});
  },
  downloadFile: function (n) {
    if ('object' != typeof n) throw new Error('downloadFile: Invalid value for argument `options`');
    if ('string' != typeof n.fromUrl) throw new Error('downloadFile: Invalid value for property `fromUrl`');
    if ('string' != typeof n.toFile) throw new Error('downloadFile: Invalid value for property `toFile`');
    if (n.headers && 'object' != typeof n.headers) throw new Error('downloadFile: Invalid value for property `headers`');
    if (n.background && 'boolean' != typeof n.background) throw new Error('downloadFile: Invalid value for property `background`');
    if (n.progressDivider && 'number' != typeof n.progressDivider) throw new Error('downloadFile: Invalid value for property `progressDivider`');
    if (n.progressInterval && 'number' != typeof n.progressInterval) throw new Error('downloadFile: Invalid value for property `progressInterval`');
    if (n.readTimeout && 'number' != typeof n.readTimeout) throw new Error('downloadFile: Invalid value for property `readTimeout`');
    if (n.connectionTimeout && 'number' != typeof n.connectionTimeout) throw new Error('downloadFile: Invalid value for property `connectionTimeout`');
    if (n.backgroundTimeout && 'number' != typeof n.backgroundTimeout) throw new Error('downloadFile: Invalid value for property `backgroundTimeout`');
    var s = p(),
      l = [];
    n.begin && l.push(t.addListener('DownloadBegin', function (o) {
      o.jobId === s && n.begin(o);
    })), n.progress && l.push(t.addListener('DownloadProgress', function (o) {
      o.jobId === s && n.progress(o);
    })), n.resumable && l.push(t.addListener('DownloadResumable', function (o) {
      o.jobId === s && n.resumable(o);
    }));
    var c = {
      jobId: s,
      fromUrl: n.fromUrl,
      toFile: h(n.toFile),
      headers: n.headers || {},
      background: !!n.background,
      progressDivider: n.progressDivider || 0,
      progressInterval: n.progressInterval || 0,
      readTimeout: n.readTimeout || 15e3,
      connectionTimeout: n.connectionTimeout || 5e3,
      backgroundTimeout: n.backgroundTimeout || 36e5,
      hasBeginCallback: n.begin instanceof Function,
      hasProgressCallback: n.progress instanceof Function,
      hasResumableCallback: n.resumable instanceof Function
    };
    return {
      jobId: s,
      promise: o.downloadFile(c).then(function (n) {
        return l.forEach(function (n) {
          return n.remove();
        }), n;
      }).catch(function (n) {
        return Promise.reject(n);
      })
    };
  },
  uploadFiles: function (n) {
    if (!o.uploadFiles) return {
      jobId: -1,
      promise: Promise.reject(new Error('`uploadFiles` is unsupported on this platform'))
    };
    var s = p(),
      l = [];
    if ('object' != typeof n) throw new Error('uploadFiles: Invalid value for argument `options`');
    if ('string' != typeof n.toUrl) throw new Error('uploadFiles: Invalid value for property `toUrl`');
    if (!Array.isArray(n.files)) throw new Error('uploadFiles: Invalid value for property `files`');
    if (n.headers && 'object' != typeof n.headers) throw new Error('uploadFiles: Invalid value for property `headers`');
    if (n.fields && 'object' != typeof n.fields) throw new Error('uploadFiles: Invalid value for property `fields`');
    if (n.method && 'string' != typeof n.method) throw new Error('uploadFiles: Invalid value for property `method`');
    n.begin ? l.push(t.addListener('UploadBegin', n.begin)) : n.beginCallback && l.push(t.addListener('UploadBegin', n.beginCallback)), n.progress ? l.push(t.addListener('UploadProgress', n.progress)) : n.progressCallback && l.push(t.addListener('UploadProgress', n.progressCallback));
    var c = {
      jobId: s,
      toUrl: n.toUrl,
      files: n.files,
      binaryStreamOnly: n.binaryStreamOnly || !1,
      headers: n.headers || {},
      fields: n.fields || {},
      method: n.method || 'POST',
      hasBeginCallback: n.begin instanceof Function || n.beginCallback instanceof Function,
      hasProgressCallback: n.progress instanceof Function || n.progressCallback instanceof Function
    };
    return {
      jobId: s,
      promise: o.uploadFiles(c).then(function (n) {
        return l.forEach(function (n) {
          return n.remove();
        }), n;
      })
    };
  },
  touch: function (n, t, s) {
    if (s && !(s instanceof Date)) throw new Error('touch: Invalid value for argument `ctime`');
    if (t && !(t instanceof Date)) throw new Error('touch: Invalid value for argument `mtime`');
    return o.touch(h(n), t && t.getTime(), 0);
  },
  scanFile: function (n) {
    return o.scanFile(n);
  },
  MainBundlePath: o.RNFSMainBundlePath,
  CachesDirectoryPath: o.RNFSCachesDirectoryPath,
  ExternalCachesDirectoryPath: o.RNFSExternalCachesDirectoryPath,
  DocumentDirectoryPath: o.RNFSDocumentDirectoryPath,
  DownloadDirectoryPath: o.RNFSDownloadDirectoryPath,
  ExternalDirectoryPath: o.RNFSExternalDirectoryPath,
  ExternalStorageDirectoryPath: o.RNFSExternalStorageDirectoryPath,
  TemporaryDirectoryPath: o.RNFSTemporaryDirectoryPath,
  LibraryDirectoryPath: o.RNFSLibraryDirectoryPath,
  PicturesDirectoryPath: o.RNFSPicturesDirectoryPath,
  FileProtectionKeys: o.RNFSFileProtectionKeys
};
m.exports = v;
}
