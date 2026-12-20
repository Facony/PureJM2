/*!
 * module 1458
 * deps: [1456,2]
 */
export default function __module_1458__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.PLATFORM = void 0;
var t,
  o = r(d[0]),
  n = (t = o) && t.__esModule ? t : {
    default: t
  },
  l = r(d[1]);
var f = e.PLATFORM = {
    ANDROID: 'android',
    IOS: 'ios',
    MATERIAL: 'material',
    WEB: 'web'
  },
  s = l.Dimensions.get('window').height,
  S = l.Dimensions.get('window').width,
  b = l.Platform.OS,
  u = b === f.IOS && (812 === s || 812 === S || 896 === s || 896 === S);
e.default = {
  platformStyle: void 0,
  platform: b,
  headerStyle: '#edebed',
  iconStyle: '#000',
  contentStyle: '#f5f4f5',
  expandedIconStyle: '#000',
  accordionBorderColor: '#d3d3d3',
  elevation: 4,
  containerTouchableBackgroundColor: 'rgba(0,0,0,0.4)',
  innerTouchableBackgroundColor: '#fff',
  listItemHeight: 50,
  listItemBorderColor: 'transparent',
  marginHorizontal: -15,
  marginLeft: 14,
  marginTop: 15,
  minHeight: 56,
  padding: 15,
  touchableTextColor: '#757575',
  androidRipple: !0,
  androidRippleColor: 'rgba(256, 256, 256, 0.3)',
  androidRippleColorDark: 'rgba(0, 0, 0, 0.15)',
  buttonUppercaseAndroidText: !0,
  badgeBg: '#ED1727',
  badgeColor: '#fff',
  badgePadding: b === f.IOS ? 3 : 0,
  buttonFontFamily: b === f.IOS ? 'System' : 'Roboto_medium',
  buttonDisabledBg: '#b5b5b5',
  buttonPadding: 6,
  get buttonPrimaryBg() {
    return this.brandPrimary;
  },
  get buttonPrimaryColor() {
    return this.inverseTextColor;
  },
  get buttonInfoBg() {
    return this.brandInfo;
  },
  get buttonInfoColor() {
    return this.inverseTextColor;
  },
  get buttonSuccessBg() {
    return this.brandSuccess;
  },
  get buttonSuccessColor() {
    return this.inverseTextColor;
  },
  get buttonDangerBg() {
    return this.brandDanger;
  },
  get buttonDangerColor() {
    return this.inverseTextColor;
  },
  get buttonWarningBg() {
    return this.brandWarning;
  },
  get buttonWarningColor() {
    return this.inverseTextColor;
  },
  get buttonTextSize() {
    return b === f.IOS ? 1.1 * this.fontSizeBase : this.fontSizeBase - 1;
  },
  get buttonTextSizeLarge() {
    return 1.5 * this.fontSizeBase;
  },
  get buttonTextSizeSmall() {
    return .8 * this.fontSizeBase;
  },
  get borderRadiusLarge() {
    return 3.8 * this.fontSizeBase;
  },
  get iconSizeLarge() {
    return 1.5 * this.iconFontSize;
  },
  get iconSizeSmall() {
    return .6 * this.iconFontSize;
  },
  cardDefaultBg: '#fff',
  cardBorderColor: '#ccc',
  cardBorderRadius: 2,
  cardItemPadding: b === f.IOS ? 10 : 12,
  CheckboxRadius: b === f.IOS ? 13 : 0,
  CheckboxBorderWidth: b === f.IOS ? 1 : 2,
  CheckboxPaddingLeft: b === f.IOS ? 4 : 2,
  CheckboxPaddingBottom: b === f.IOS ? 0 : 5,
  CheckboxIconSize: b === f.IOS ? 21 : 16,
  CheckboxIconMarginTop: b === f.IOS ? void 0 : 1,
  CheckboxFontSize: b === f.IOS ? 25.555555555555554 : 17,
  checkboxBgColor: '#039BE5',
  checkboxSize: 20,
  checkboxTickColor: '#fff',
  brandPrimary: b === f.IOS ? '#007aff' : '#3F51B5',
  brandInfo: '#62B1F6',
  brandSuccess: '#5cb85c',
  brandDanger: '#d9534f',
  brandWarning: '#f0ad4e',
  brandDark: '#000',
  brandLight: '#a9a9a9',
  containerBgColor: '#fff',
  datePickerTextColor: '#000',
  datePickerBg: 'transparent',
  fabWidth: 56,
  DefaultFontSize: 16,
  fontFamily: b === f.IOS ? 'System' : 'Roboto',
  fontSizeBase: 15,
  get fontSizeH1() {
    return 1.8 * this.fontSizeBase;
  },
  get fontSizeH2() {
    return 1.6 * this.fontSizeBase;
  },
  get fontSizeH3() {
    return 1.4 * this.fontSizeBase;
  },
  footerHeight: 55,
  footerDefaultBg: b === f.IOS ? '#F8F8F8' : '#3F51B5',
  footerPaddingBottom: 0,
  tabBarTextColor: b === f.IOS ? '#737373' : '#bfc6ea',
  tabBarTextSize: b === f.IOS ? 14 : 11,
  activeTab: b === f.IOS ? '#007aff' : '#fff',
  sTabBarActiveTextColor: '#007aff',
  tabBarActiveTextColor: b === f.IOS ? '#2874F0' : '#fff',
  tabActiveBgColor: b === f.IOS ? '#cde1f9' : '#3F51B5',
  toolbarBtnColor: b === f.IOS ? '#007aff' : '#fff',
  toolbarDefaultBg: b === f.IOS ? '#F8F8F8' : '#3F51B5',
  toolbarHeight: b === f.IOS ? 64 : 56,
  toolbarSearchIconSize: b === f.IOS ? 20 : 23,
  toolbarInputColor: b === f.IOS ? '#CECDD2' : '#fff',
  searchBarHeight: b === f.IOS ? 30 : 40,
  searchBarInputHeight: b === f.IOS ? 30 : 50,
  toolbarBtnTextColor: b === f.IOS ? '#007aff' : '#fff',
  iosStatusbar: 'dark-content',
  toolbarDefaultBorder: b === f.IOS ? '#a7a6ab' : '#3F51B5',
  get statusBarColor() {
    return (0, n.default)(this.toolbarDefaultBg).darken(.2).hex();
  },
  get darkenHeader() {
    return (0, n.default)(this.tabBgColor).darken(.03).hex();
  },
  iconFamily: 'Ionicons',
  iconFontSize: b === f.IOS ? 30 : 28,
  iconHeaderSize: b === f.IOS ? 33 : 24,
  inputFontSize: 17,
  inputBorderColor: '#D9D5DC',
  inputSuccessBorderColor: '#2b8339',
  inputErrorBorderColor: '#ed2f2f',
  inputHeightBase: 50,
  get inputColor() {
    return this.textColor;
  },
  get inputColorPlaceholder() {
    return '#575757';
  },
  buttonLineHeight: 19,
  lineHeightH1: 32,
  lineHeightH2: 27,
  lineHeightH3: 25,
  lineHeight: b === f.IOS ? 20 : 24,
  listBg: 'transparent',
  listBorderColor: '#c9c9c9',
  listDividerBg: '#f4f4f4',
  listBtnUnderlayColor: '#DDD',
  listItemPadding: b === f.IOS ? 10 : 12,
  listNoteColor: '#808080',
  listNoteSize: 13,
  listItemSelected: b === f.IOS ? '#007aff' : '#3F51B5',
  defaultProgressColor: '#E4202D',
  inverseProgressColor: '#1A191B',
  radioBtnSize: b === f.IOS ? 25 : 23,
  radioSelectedColorAndroid: '#3F51B5',
  radioBtnLineHeight: b === f.IOS ? 29 : 24,
  get radioColor() {
    return this.brandPrimary;
  },
  segmentBackgroundColor: b === f.IOS ? '#F8F8F8' : '#3F51B5',
  segmentActiveBackgroundColor: b === f.IOS ? '#007aff' : '#fff',
  segmentTextColor: b === f.IOS ? '#007aff' : '#fff',
  segmentActiveTextColor: b === f.IOS ? '#fff' : '#3F51B5',
  segmentBorderColor: b === f.IOS ? '#007aff' : '#fff',
  segmentBorderColorMain: b === f.IOS ? '#a7a6ab' : '#3F51B5',
  defaultSpinnerColor: '#45D56E',
  inverseSpinnerColor: '#1A191B',
  tabDefaultBg: b === f.IOS ? '#F8F8F8' : '#3F51B5',
  topTabBarTextColor: b === f.IOS ? '#6b6b6b' : '#b3c7f9',
  topTabBarActiveTextColor: b === f.IOS ? '#007aff' : '#fff',
  topTabBarBorderColor: b === f.IOS ? '#a7a6ab' : '#fff',
  topTabBarActiveBorderColor: b === f.IOS ? '#007aff' : '#fff',
  tabBgColor: '#F8F8F8',
  tabFontSize: 15,
  textColor: '#000',
  inverseTextColor: '#fff',
  noteFontSize: 14,
  get defaultTextColor() {
    return this.textColor;
  },
  titleFontfamily: b === f.IOS ? 'System' : 'Roboto_medium',
  titleFontSize: b === f.IOS ? 17 : 19,
  subTitleFontSize: b === f.IOS ? 11 : 14,
  subtitleColor: b === f.IOS ? '#000' : '#fff',
  titleFontColor: b === f.IOS ? '#000' : '#fff',
  borderRadiusBase: b === f.IOS ? 5 : 2,
  borderWidth: 1 / l.PixelRatio.getPixelSizeForLayoutSize(1),
  contentPadding: 10,
  dropdownLinkColor: '#414142',
  inputLineHeight: 24,
  deviceWidth: S,
  deviceHeight: s,
  isIphoneX: u,
  inputGroupRoundedBorderRadius: 30,
  Inset: {
    portrait: {
      topInset: 24,
      leftInset: 0,
      rightInset: 0,
      bottomInset: 34
    },
    landscape: {
      topInset: 0,
      leftInset: 44,
      rightInset: 44,
      bottomInset: 21
    }
  }
};
}
