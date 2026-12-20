/*!
 * module 571
 * deps: [2,566,569,570]
 */
export default function __module_571__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ModalTransition = e.DefaultTransition = e.ScaleFromCenterAndroid = e.RevealFromBottomAndroid = e.FadeFromBottomAndroid = e.ModalPresentationIOS = e.ModalSlideFromBottomIOS = e.SlideFromRightIOS = void 0;
var o = r(d[0]),
  t = r(d[1]),
  n = r(d[2]),
  l = r(d[3]),
  S = {
    gestureDirection: 'horizontal',
    transitionSpec: {
      open: l.TransitionIOSSpec,
      close: l.TransitionIOSSpec
    },
    cardStyleInterpolator: t.forHorizontalIOS,
    headerStyleInterpolator: n.forFade
  };
e.SlideFromRightIOS = S;
var c = {
  gestureDirection: 'vertical',
  transitionSpec: {
    open: l.TransitionIOSSpec,
    close: l.TransitionIOSSpec
  },
  cardStyleInterpolator: t.forVerticalIOS,
  headerStyleInterpolator: n.forFade
};
e.ModalSlideFromBottomIOS = c;
var s = {
  gestureDirection: 'vertical',
  transitionSpec: {
    open: l.TransitionIOSSpec,
    close: l.TransitionIOSSpec
  },
  cardStyleInterpolator: t.forModalPresentationIOS,
  headerStyleInterpolator: n.forFade
};
e.ModalPresentationIOS = s;
var p = {
  gestureDirection: 'vertical',
  transitionSpec: {
    open: l.FadeInFromBottomAndroidSpec,
    close: l.FadeOutToBottomAndroidSpec
  },
  cardStyleInterpolator: t.forFadeFromBottomAndroid,
  headerStyleInterpolator: n.forFade
};
e.FadeFromBottomAndroid = p;
var F = {
  gestureDirection: 'vertical',
  transitionSpec: {
    open: l.RevealFromBottomAndroidSpec,
    close: l.RevealFromBottomAndroidSpec
  },
  cardStyleInterpolator: t.forRevealFromBottomAndroid,
  headerStyleInterpolator: n.forFade
};
e.RevealFromBottomAndroid = F;
var I = {
  gestureDirection: 'horizontal',
  transitionSpec: {
    open: l.ScaleFromCenterAndroidSpec,
    close: l.ScaleFromCenterAndroidSpec
  },
  cardStyleInterpolator: t.forScaleFromCenterAndroid,
  headerStyleInterpolator: n.forFade
};
e.ScaleFromCenterAndroid = I;
var f = o.Platform.select({
  ios: S,
  android: o.Platform.Version >= 29 ? I : o.Platform.Version >= 28 ? F : p,
  default: I
});
e.DefaultTransition = f;
var v = o.Platform.select({
  ios: c,
  default: f
});
e.ModalTransition = v;
}
