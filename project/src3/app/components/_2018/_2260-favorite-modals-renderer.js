/*!
 * module 2260
 * deps: [1,55,2,729,651,810,827,809,1429,2158]
 */
export default function __module_2260__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const lang = r(d[4]).lang;
  const Icon = interopDefault(r(d[5])).default;
  const BottomSheet = interopDefault(r(d[6])).default;
  const globalStyles = r(d[7]);
  const FormComponents = r(d[8]);
  const uiHelper = r(d[9]);

  // 收藏列表底部弹层：移动资料夹选择、重命名资料夹与新增资料夹。
  const renderFavoriteMoveSheet = ({ ctx, g, isModalFileVisible, Favorite }) =>
    React.createElement(
      BottomSheet,
      {
        isVisible: isModalFileVisible,
        onSwipeComplete: () => ctx.setModalFileState(false),
      },
      React.createElement(
        ReactNative.View,
        {
          style: uiHelper.getBottomSheetContainerStyle(g, colors),
        },
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            title: "Hide modal",
            onPress: () => ctx.setModalFileState(false),
          },
          React.createElement(
            ReactNative.Text,
            {
              style: {
                textAlign: "right",
              },
            },
            React.createElement(Icon, {
              style: [globalStyles.mainStyle.headerGift],
              name: "times",
              size: 20,
              color: "black",
            })
          )
        ),
        React.createElement(
          ReactNative.Text,
          {
            style: [
              {
                marginBottom: 20,
              },
              uiHelper.getDarkTextStyle(g, colors),
            ],
          },
          lang("選擇資料夾:")
        ),
        React.createElement(
          FormComponents.Form,
          null,
          React.createElement(
            FormComponents.Picker,
            {
              note: true,
              mode: "dropdown",
              style: {
                width: 200,
                marginBottom: 20,
              },
              selectedValue: ctx.state.selectedMove,
              onValueChange: ctx.onSelectedValueChange.bind(ctx),
            },
            React.createElement(FormComponents.Picker.Item, {
              label: lang("選擇資料夾"),
              value: lang("選擇資料夾"),
            }),
            Favorite.folderList &&
              Favorite.folderList.map((folder, index) =>
                React.createElement(FormComponents.Picker.Item, {
                  key: index,
                  label: folder.name,
                  value: folder.FID,
                })
              )
          ),
          ReactNative.Platform.OS === "android" &&
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  width: "100%",
                  height: 60,
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                },
              },
              " "
            )
        ),
        React.createElement(ReactNative.Button, {
          color: colors.secondary,
          style: {
            width: 100,
          },
          onPress: () => ctx.sendMoveFolder(),
          title: lang("確認"),
        })
      )
    );

  const renderFavoriteNameSheets = ({
    ctx,
    g,
    isEditModalFileState,
    isModalVisible,
  }) =>
    React.createElement(
      React.Fragment,
      null,
      React.createElement(
        BottomSheet,
        {
          isVisible: isEditModalFileState,
          onSwipeComplete: () => ctx.setEditModalFileState(false),
        },
        React.createElement(
          ReactNative.View,
          {
            style: uiHelper.getBottomSheetContainerStyle(g, colors),
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              title: "Hide modal",
              onPress: () => ctx.setEditModalFileState(false),
            },
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  textAlign: "right",
                },
              },
              React.createElement(Icon, {
                style: [globalStyles.mainStyle.headerGift],
                name: "times",
                size: 20,
                color: "black",
              })
            )
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  marginBottom: 20,
                },
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang("重新命名資料夾:")
          ),
          React.createElement(ReactNative.TextInput, {
            onChangeText: (value) => {
              ctx.setState({
                folderName: value,
              });
            },
            style: [
              {
                height: 40,
                borderColor: "gray",
                borderWidth: 1,
                marginBottom: 20,
              },
              uiHelper.getDarkTextStyle(g, colors),
            ],
            placeholder: lang("請輸入資料夾名稱"),
            defaultValue: ctx.state.folderName,
            placeholderTextColor: g.darkMode === "1" ? "white" : "black",
          }),
          React.createElement(ReactNative.Button, {
            color: colors.secondary,
            style: {
              width: 100,
            },
            onPress: () => ctx.sendEditFolder(),
            title: lang("確認"),
          })
        )
      ),
      React.createElement(
        BottomSheet,
        {
          isVisible: isModalVisible,
          onSwipeComplete: () => ctx.setModalState(false),
        },
        React.createElement(
          ReactNative.View,
          {
            style: uiHelper.getBottomSheetContainerStyle(g, colors),
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              title: "Hide modal",
              onPress: () => ctx.setModalState(false),
            },
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  textAlign: "right",
                },
              },
              React.createElement(Icon, {
                style: [globalStyles.mainStyle.headerGift],
                name: "times",
                size: 20,
                color: "black",
              })
            )
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  marginBottom: 20,
                },
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang("新增資料夾:")
          ),
          React.createElement(ReactNative.TextInput, {
            onChangeText: (value) => {
              ctx.setState({
                folderName: value,
              });
            },
            style: [
              {
                height: 40,
                borderColor: "gray",
                borderWidth: 1,
                marginBottom: 20,
              },
              uiHelper.getDarkTextStyle(g, colors),
            ],
            placeholder: lang("請輸入資料夾名稱"),
            placeholderTextColor: g.darkMode === "1" ? "white" : "black",
          }),
          React.createElement(ReactNative.Button, {
            color: colors.secondary,
            style: {
              width: 100,
            },
            onPress: () => ctx.sendAddFolder(),
            title: lang("確認"),
          })
        )
      )
    );

  e.renderFavoriteMoveSheet = renderFavoriteMoveSheet;
  e.renderFavoriteNameSheets = renderFavoriteNameSheets;
}
