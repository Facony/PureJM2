/*!
 * module 2166
 * deps: [55,2,825,651,729]
 */
export default function __module_2166__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[1]);
  const navigationActions = r(d[2]);
  const lang = r(d[3]).lang;
  const colors = r(d[4]).colors;

  const styles = ReactNative.StyleSheet.create({
    introRowTag: {
      color: "#7F7F7F",
      borderWidth: 1,
      borderColor: "#7F7F7F",
      margin: 5,
      padding: 5,
      borderRadius: 5,
      backgroundColor: "#ececec",
      fontSize: 12,
      marginLeft: 0,
      overflow: "hidden",
    },
  });

  class TagList extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        showAll: false,
      };
      this.handleShowAll = () => {
        this.setState((state) => ({
          showAll: !state.showAll,
        }));
      };
    }

    render() {
      const tags = this.props.tag;
      const showAll = this.state.showAll;
      const visibleTags = showAll ? tags : tags.slice(0, 7);
      return React.createElement(
        React.Fragment,
        null,
        visibleTags.map((tag, index) =>
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              key: index,
              onPress: () =>
                navigationActions.navigate("Search", {
                  searchText: tag,
                }),
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  styles.introRowTag,
                  g.darkMode === "1"
                    ? {
                        color: colors.textPrimaryDark,
                        backgroundColor: colors.backgroundDark,
                      }
                    : {},
                ],
              },
              "#" + tag
            )
          )
        ),
        tags.length > 7 &&
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: this.handleShowAll,
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  styles.introRowTag,
                  {
                    color: colors.secondary,
                    borderColor: colors.secondary,
                  },
                  g.darkMode === "1"
                    ? {
                        color: colors.textPrimaryDark,
                        backgroundColor: colors.backgroundDark,
                      }
                    : {},
                ],
              },
              showAll ? lang("顯示較少") : lang("顯示全部")
            )
          )
      );
    }
  }

  e.default = TagList;
}
