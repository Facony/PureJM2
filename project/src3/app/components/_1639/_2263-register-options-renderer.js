/*!
 * module 2263
 * deps: [55,2,651,2199]
 */
export default function __module_2263__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[1]);
  const lang = r(d[2]).lang;
  const { styles } = r(d[3]);

  // 登录弹层注册选项渲染：性别单选、18 岁确认与使用条款/隐私政策勾选。
  const renderRegisterOptions = ({ ctx, genderOptions, gender, age, terms }) =>
    React.createElement(
      ReactNative.View,
      {
        style: {
          width: "100%",
          marginBottom: 5,
        },
      },
      React.createElement(
        ReactNative.View,
        {
          style: {
            paddingBottom: 0,
            flexDirection: "row",
            alignItems: "center",
          },
        },
        React.createElement(
          ReactNative.Text,
          {
            style: [styles.itemText],
          },
          lang("性別")
        ),
        React.createElement(
          ReactNative.View,
          {
            style: {
              marginLeft: 10,
              flexDirection: "row",
            },
          },
          genderOptions.map((option, index) =>
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                key: index,
                onPress: () => {
                  ctx.setState({
                    gender: option.value,
                  });
                },
                style: {
                  padding: 5,
                  marginRight: 10,
                  marginVertical: 3,
                  borderRadius: 3,
                  flexDirection: "row",
                  alignItems: "center",
                },
              },
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    height: 10,
                    width: 10,
                    borderRadius: 10,
                    backgroundColor: "white",
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 8,
                  },
                },
                gender === option.value &&
                  React.createElement(ReactNative.View, {
                    style: {
                      height: 5,
                      width: 5,
                      borderRadius: 10,
                      backgroundColor: "black",
                    },
                  })
              ),
              React.createElement(
                ReactNative.Text,
                {
                  style: [styles.itemText],
                },
                option.key
              )
            )
          )
        )
      ),
      React.createElement(
        ReactNative.TouchableOpacity,
        {
          onPress: () => {
            ctx.setState({
              age: !age,
            });
          },
          style: {
            padding: 5,
            paddingLeft: 0,
            marginVertical: 3,
            borderRadius: 3,
            flexDirection: "row",
            alignItems: "center",
          },
        },
        React.createElement(
          ReactNative.View,
          {
            style: {
              height: 10,
              width: 10,
              backgroundColor: "white",
              justifyContent: "center",
              alignItems: "center",
              marginRight: 8,
            },
          },
          age &&
            React.createElement(ReactNative.View, {
              style: {
                height: 6,
                width: 6,
                backgroundColor: "black",
              },
            })
        ),
        React.createElement(
          ReactNative.Text,
          {
            style: styles.itemText,
          },
          lang("我保證我已滿１８歲")
        )
      ),
      React.createElement(
        ReactNative.TouchableOpacity,
        {
          onPress: () => {
            ctx.setState({
              terms: !terms,
            });
          },
          style: {
            padding: 5,
            paddingLeft: 0,
            marginVertical: 3,
            borderRadius: 3,
            flexDirection: "row",
            alignItems: "center",
          },
        },
        React.createElement(
          ReactNative.View,
          {
            style: {
              height: 10,
              width: 10,
              backgroundColor: "white",
              justifyContent: "center",
              alignItems: "center",
              marginRight: 8,
            },
          },
          terms &&
            React.createElement(ReactNative.View, {
              style: {
                height: 6,
                width: 6,
                backgroundColor: "black",
              },
            })
        ),
        React.createElement(
          ReactNative.Text,
          {
            style: styles.itemText,
          },
          lang("我同意使用條款和隱私政策。")
        )
      )
    );

  e.renderRegisterOptions = renderRegisterOptions;
}
