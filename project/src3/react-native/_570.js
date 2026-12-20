/*!
 * module 570
 * deps: [2]
 */
export default function __module_570__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ScaleFromCenterAndroidSpec = e.RevealFromBottomAndroidSpec = e.FadeOutToBottomAndroidSpec = e.FadeInFromBottomAndroidSpec = e.TransitionIOSSpec = void 0;
var n = r(d[0]);
e.TransitionIOSSpec = {
  animation: 'spring',
  config: {
    stiffness: 1e3,
    damping: 500,
    mass: 3,
    overshootClamping: !0,
    restDisplacementThreshold: 10,
    restSpeedThreshold: 10
  }
};
var o = {
  animation: 'timing',
  config: {
    duration: 350,
    easing: n.Easing.out(n.Easing.poly(5))
  }
};
e.FadeInFromBottomAndroidSpec = o;
var t = {
  animation: 'timing',
  config: {
    duration: 150,
    easing: n.Easing.in(n.Easing.linear)
  }
};
e.FadeOutToBottomAndroidSpec = t;
var s = {
  animation: 'timing',
  config: {
    duration: 425,
    easing: n.Easing.bezier(.35, .45, 0, 1)
  }
};
e.RevealFromBottomAndroidSpec = s;
var c = {
  animation: 'timing',
  config: {
    duration: 400,
    easing: n.Easing.bezier(.35, .45, 0, 1)
  }
};
e.ScaleFromCenterAndroidSpec = c;
}
