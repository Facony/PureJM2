/*!
 * module 2167
 * deps: [55,2,810,2164]
 */
export default function __module_2167__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[1]);
  const IconModule = r(d[2]);
  const Icon = IconModule.default || IconModule;
  const styles = r(d[3]).styles;

  const renderAccordionHeader = (item, expanded) =>
    React.createElement(
      ReactNative.View,
      {
        style: styles.headContainer,
      },
      item.title(),
      React.createElement(Icon, {
        name: expanded ? "angle-up" : "angle-down",
        size: 16,
        color: "white",
      })
    );
  const renderAccordionBody = (item) =>
    React.createElement(
      ReactNative.View,
      {
        style: styles.body,
      },
      React.createElement(
        ReactNative.Text,
        {
          style: styles.bodyText,
        },
        item.body
      )
    );
  const renderSlide = (renderProps) => {
    const item = renderProps.item;
    return React.createElement(
      ReactNative.View,
      {
        style: styles.slide,
      },
      React.createElement(
        ReactNative.View,
        {
          style: styles.slideTitleContainer,
        },
        React.createElement(
          ReactNative.Text,
          {
            style: styles.slideTitle,
          },
          item.title
        )
      ),
      React.createElement(
        ReactNative.View,
        {
          style: styles.slideImageContainer,
        },
        React.createElement(ReactNative.ImageBackground, {
          source: item.imgUrl,
          imageStyle: styles.imageStyle,
          style: styles.imageBackground,
        })
      )
    );
  };

  e.renderAccordionHeader = renderAccordionHeader;
  e.renderAccordionBody = renderAccordionBody;
  e.renderSlide = renderSlide;
}
