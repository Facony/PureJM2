/*!
 * module 299
 * deps: [8,12,197,188,192,77]
 */
export default function __module_299__(g,r,i,a,m,e,d) {
var o = r(d[0]),
  t = o(r(d[1])),
  s = o(r(d[2])),
  n = {
    uiViewClassName: 'RCTImageView',
    bubblingEventTypes: {},
    directEventTypes: {
      topLoadStart: {
        registrationName: 'onLoadStart'
      },
      topProgress: {
        registrationName: 'onProgress'
      },
      topError: {
        registrationName: 'onError'
      },
      topPartialLoad: {
        registrationName: 'onPartialLoad'
      },
      topLoad: {
        registrationName: 'onLoad'
      },
      topLoadEnd: {
        registrationName: 'onLoadEnd'
      }
    },
    validAttributes: (0, t.default)({}, s.default.validAttributes, {
      blurRadius: !0,
      capInsets: {
        diff: r(d[3])
      },
      defaultSource: {
        process: r(d[4])
      },
      defaultSrc: !0,
      fadeDuration: !0,
      headers: !0,
      loadingIndicatorSrc: !0,
      onError: !0,
      onLoad: !0,
      onLoadEnd: !0,
      onLoadStart: !0,
      onPartialLoad: !0,
      onProgress: !0,
      overlayColor: {
        process: r(d[5])
      },
      progressiveRenderingEnabled: !0,
      resizeMethod: !0,
      resizeMode: !0,
      shouldNotifyLoadEvents: !0,
      source: !0,
      src: !0,
      tintColor: {
        process: r(d[5])
      }
    })
  };
m.exports = n;

}
