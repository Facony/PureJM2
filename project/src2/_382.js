/*!
 * module 382
 * deps: [8,383,3]
 */
export default function __module_382__(g,r,i,a,m,e,d) {
var o = r(d[0]),
  n = o(r(d[1])),
  l = o(r(d[2])),
  t = {
    canRecordVideos: function (o) {
      return (0, l.default)(n.default, 'ImagePickerIOS is not available'), n.default.canRecordVideos(o);
    },
    canUseCamera: function (o) {
      return (0, l.default)(n.default, 'ImagePickerIOS is not available'), n.default.canUseCamera(o);
    },
    openCameraDialog: function (o, t, u) {
      (0, l.default)(n.default, 'ImagePickerIOS is not available');
      var s = {
        videoMode: !0,
        unmirrorFrontFacingCamera: !1
      };
      return null != o.videoMode && (s.videoMode = o.videoMode), null != o.unmirrorFrontFacingCamera && (s.unmirrorFrontFacingCamera = o.unmirrorFrontFacingCamera), n.default.openCameraDialog(s, t, u);
    },
    openSelectDialog: function (o, t, u) {
      (0, l.default)(n.default, 'ImagePickerIOS is not available');
      var s = {
        showImages: !0,
        showVideos: !1
      };
      return null != o.showImages && (s.showImages = o.showImages), null != o.showVideos && (s.showVideos = o.showVideos), n.default.openSelectDialog(s, t, u);
    },
    removePendingVideo: function (o) {
      (0, l.default)(n.default, 'ImagePickerIOS is not available'), n.default.removePendingVideo(o);
    },
    clearAllPendingVideos: function () {
      (0, l.default)(n.default, 'ImagePickerIOS is not available'), n.default.clearAllPendingVideos();
    }
  };
m.exports = t;

}
