/*!
 * module 808
 * deps: [1,155,156,157,159,162,55,2,809,810,825,651,410,647,826,650,729]
 */
export default function __module_808__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    mainStyle = r(d[8]).mainStyle,
    Icon = interopDefault(r(d[9])).default,
    navigation = r(d[10]),
    lang = r(d[11]).lang,
    reactRedux = r(d[12]),
    settingActions = r(d[13]),
    ShuntModal = interopDefault(r(d[14])).default,
    apiEndpoints = r(d[15]),
    colors = r(d[16]).colors;

  // 页面头部组件：Logo、图源切换弹窗及博客/每周必看/搜索入口。
  class AppHeader extends React.Component {
    constructor(props) {
      super(props);
      this._isMounted = false;
      this.state = {
        currentShunt: 1,
        isShuntVisible: false,
      };
      this.confirmShunt = (shunt) => {
        this.toggleShuntModal();
        ReactNative.AsyncStorage.setItem("shunt", String(shunt)).then(() => {
          var setting = this.props.setting;
          if (this._isMounted) {
            this.setState({
              currentShunt: parseInt(shunt, 10),
            });
          }
          setting(
            apiEndpoints.API_APP_SETTING,
            {
              app_img_shunt: shunt,
            },
            true
          );
        });
      };
      this.getShunt = () => {
        ReactNative.AsyncStorage.getItem("shunt").then((storedShunt) => {
          if (this._isMounted) {
            this.setState({
              currentShunt: parseInt(storedShunt != null ? storedShunt : 1, 10),
            });
          }
        });
      };
      this.toggleShuntModal = () => {
        this.setState({
          isShuntVisible: !this.state.isShuntVisible,
        });
        this.getShunt();
      };
    }

    componentDidMount() {
      this._isMounted = true;
      this.getShunt();
    }

    componentWillUnmount() {
      this._isMounted = false;
    }

    render() {
      var backgroundOpacity = this.props.backgroundOpacity;
      var Setting = this.props.Setting;
      var isShuntVisible = this.state.isShuntVisible;
      var shunts = Setting.info.app_shunts;

      var HeaderIconButton = function (buttonProps) {
        var onPress = buttonProps.onPress;
        var icon = buttonProps.icon;
        return React.createElement(
          ReactNative.TouchableOpacity,
          {
            onPress,
          },
          React.createElement(
            ReactNative.Text,
            {
              style: {
                marginHorizontal: 10,
                padding: 5,
              },
            },
            React.createElement(Icon, {
              style: [mainStyle.headerGift],
              name: icon,
              size: 20,
              color: "white",
            })
          )
        );
      };

      return React.createElement(
        ReactNative.Animated.View,
        {
          style: [
            mainStyle.header,
            {
              backgroundColor: backgroundOpacity != null ? backgroundOpacity : colors.main,
              top: 0,
            },
          ],
        },
        React.createElement(ShuntModal, {
          title: "" + lang("切換圖源，加速你的體驗"),
          currentValue: this.state.currentShunt,
          cancelText: lang("我覺得現在很快了"),
          ignoreConfirm: true,
          isModalVisible: isShuntVisible,
          options: shunts,
          toggleModal: this.toggleShuntModal,
          confirmCallback: this.confirmShunt,
        }),
        React.createElement(
          ReactNative.View,
          {
            style: [mainStyle.shadow],
          },
          !Setting.isLoading &&
            React.createElement(ReactNative.Image, {
              style: [mainStyle.headerLogo],
              resizeMode: "contain",
              source: {
                uri: Setting.info.img_host + "/media/logo/new_logo.png?v=2020000813",
              },
            })
        ),
        React.createElement(
          ReactNative.View,
          {
            style: [mainStyle.headerRight],
          },
          React.createElement(HeaderIconButton, {
            onPress: this.toggleShuntModal,
            icon: "bolt",
          }),
          React.createElement(HeaderIconButton, {
            onPress: function () {
              return navigation.navigate("BlogList");
            },
            icon: "utensils",
          }),
          React.createElement(HeaderIconButton, {
            onPress: function () {
              return navigation.navigate("Week");
            },
            icon: "calendar",
          }),
          React.createElement(HeaderIconButton, {
            onPress: function () {
              return navigation.navigate("Search");
            },
            icon: "search",
          })
        )
      );
    }
  }

  var ConnectedAppHeader = reactRedux.connect(
    function (state) {
      return {
        Setting: state.Setting,
      };
    },
    {
      setting: settingActions.setting,
    }
  )(AppHeader);
  e.default = ConnectedAppHeader;
}