/*!
 * module 308
 * deps: [53,12,25,26,40,36,38,35,55,83,271,3]
 */
export default function __module_308__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]),
  s = r(d[3]),
  c = r(d[4]),
  l = r(d[5]),
  p = r(d[6]),
  u = r(d[7]);
function f(t) {
  var n = h();
  return function () {
    var o,
      s = u(t);
    if (n) {
      var c = u(this).constructor;
      o = Reflect.construct(s, arguments, c);
    } else o = s.apply(this, arguments);
    return p(this, o);
  };
}
function h() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var S = r(d[8]),
  v = r(d[9]),
  I = r(d[10]),
  y = r(d[11]),
  _ = function (p) {
    l(h, p);
    var u = f(h);
    function h(t, s) {
      var l;
      return o(this, h), (l = u.call(this, t, s))._getItem = function (t, n, o) {
        if (!n) return null;
        for (var s = o - 1, c = 0; c < n.length; c++) {
          var l = n[c],
            p = l.data,
            u = t.getItemCount(p);
          if (-1 === s || s === u) return l;
          if (s < u) return t.getItem(p, s);
          s -= u + 2;
        }
        return null;
      }, l._keyExtractor = function (t, n) {
        var o = l._subExtractor(n);
        return o && o.key || String(n);
      }, l._convertViewable = function (t) {
        y(null != t.index, 'Received a broken ViewToken');
        var o = l._subExtractor(t.index);
        if (!o) return null;
        var s = o.section.keyExtractor || l.props.keyExtractor;
        return n({}, t, {
          index: o.index,
          key: s(t.item, o.index),
          section: o.section
        });
      }, l._onViewableItemsChanged = function (t) {
        var n = t.viewableItems,
          o = t.changed,
          s = l.props.onViewableItemsChanged;
        null != s && s({
          viewableItems: n.map(l._convertViewable, c(l)).filter(Boolean),
          changed: o.map(l._convertViewable, c(l)).filter(Boolean)
        });
      }, l._renderItem = function (t) {
        var n = t.item,
          o = t.index,
          s = l._subExtractor(o);
        if (!s) return null;
        var c = s.index;
        if (null == c) {
          var p = s.section;
          if (!0 === s.header) {
            var u = l.props.renderSectionHeader;
            return u ? u({
              section: p
            }) : null;
          }
          var f = l.props.renderSectionFooter;
          return f ? f({
            section: p
          }) : null;
        }
        var h = s.section.renderItem || l.props.renderItem,
          v = l._getSeparatorComponent(o, s);
        return y(h, 'no renderItem!'), S.createElement(x, {
          SeparatorComponent: v,
          LeadingSeparatorComponent: 0 === c ? l.props.SectionSeparatorComponent : void 0,
          cellKey: s.key,
          index: c,
          item: n,
          leadingItem: s.leadingItem,
          leadingSection: s.leadingSection,
          onUpdateSeparator: l._onUpdateSeparator,
          prevCellKey: (l._subExtractor(o - 1) || {}).key,
          ref: function (t) {
            l._cellRefs[s.key] = t;
          },
          renderItem: h,
          section: s.section,
          trailingItem: s.trailingItem,
          trailingSection: s.trailingSection,
          inverted: !!l.props.inverted
        });
      }, l._onUpdateSeparator = function (t, n) {
        var o = l._cellRefs[t];
        o && o.updateSeparatorProps(n);
      }, l._cellRefs = {}, l._captureRef = function (t) {
        l._listRef = t;
      }, l.state = l._computeState(t), l;
    }
    return s(h, [{
      key: "scrollToLocation",
      value: function (t) {
        for (var o = t.itemIndex, s = 0; s < t.sectionIndex; s++) o += this.props.getItemCount(this.props.sections[s].data) + 2;
        var c = t.viewOffset || 0;
        t.itemIndex > 0 && this.props.stickySectionHeadersEnabled && (c += this._listRef._getFrameMetricsApprox(o - t.itemIndex).length);
        var l = n({}, t, {
          viewOffset: c,
          index: o
        });
        this._listRef.scrollToIndex(l);
      }
    }, {
      key: "getListRef",
      value: function () {
        return this._listRef;
      }
    }, {
      key: "UNSAFE_componentWillReceiveProps",
      value: function (t) {
        this.setState(this._computeState(t));
      }
    }, {
      key: "_computeState",
      value: function (o) {
        var s = this,
          c = o.ListHeaderComponent ? 1 : 0,
          l = [],
          p = o.sections ? o.sections.reduce(function (t, n) {
            return l.push(t + c), t + o.getItemCount(n.data) + 2;
          }, 0) : 0,
          u = (o.SectionSeparatorComponent, o.renderItem, o.renderSectionFooter, o.renderSectionHeader, o.sections, o.stickySectionHeadersEnabled, t(o, ["SectionSeparatorComponent", "renderItem", "renderSectionFooter", "renderSectionHeader", "sections", "stickySectionHeadersEnabled"]));
        return {
          childProps: n({}, u, {
            renderItem: this._renderItem,
            ItemSeparatorComponent: void 0,
            data: o.sections,
            getItemCount: function () {
              return p;
            },
            getItem: function (t, n) {
              return s._getItem(o, t, n);
            },
            keyExtractor: this._keyExtractor,
            onViewableItemsChanged: o.onViewableItemsChanged ? this._onViewableItemsChanged : void 0,
            stickyHeaderIndices: o.stickySectionHeadersEnabled ? l : void 0
          })
        };
      }
    }, {
      key: "render",
      value: function () {
        return S.createElement(I, n({}, this.state.childProps, {
          ref: this._captureRef
        }));
      }
    }, {
      key: "_subExtractor",
      value: function (t) {
        for (var n = t, o = this.props, s = o.getItem, c = o.getItemCount, l = o.keyExtractor, p = o.sections, u = 0; u < p.length; u++) {
          var f = p[u],
            h = f.data,
            S = f.key || String(u);
          if ((n -= 1) >= c(h) + 1) n -= c(h) + 1;else return -1 === n ? {
            section: f,
            key: S + ':header',
            index: null,
            header: !0,
            trailingSection: p[u + 1]
          } : n === c(h) ? {
            section: f,
            key: S + ':footer',
            index: null,
            header: !1,
            trailingSection: p[u + 1]
          } : {
            section: f,
            key: S + ':' + (f.keyExtractor || l)(s(h, n), n),
            index: n,
            leadingItem: s(h, n - 1),
            leadingSection: p[u - 1],
            trailingItem: s(h, n + 1),
            trailingSection: p[u + 1]
          };
        }
      }
    }, {
      key: "_getSeparatorComponent",
      value: function (t, n) {
        if (!(n = n || this._subExtractor(t))) return null;
        var o = n.section.ItemSeparatorComponent || this.props.ItemSeparatorComponent,
          s = this.props.SectionSeparatorComponent,
          c = t === this.state.childProps.getItemCount() - 1,
          l = n.index === this.props.getItemCount(n.section.data) - 1;
        return s && l ? s : !o || l || c ? null : o;
      }
    }]), h;
  }(S.PureComponent);
_.defaultProps = n({}, I.defaultProps, {
  data: []
});
var x = function (t) {
  l(p, t);
  var c = f(p);
  function p() {
    var t;
    o(this, p);
    for (var s = arguments.length, l = new Array(s), u = 0; u < s; u++) l[u] = arguments[u];
    return (t = c.call.apply(c, [this].concat(l))).state = {
      separatorProps: {
        highlighted: !1,
        leadingItem: t.props.item,
        leadingSection: t.props.leadingSection,
        section: t.props.section,
        trailingItem: t.props.trailingItem,
        trailingSection: t.props.trailingSection
      },
      leadingSeparatorProps: {
        highlighted: !1,
        leadingItem: t.props.leadingItem,
        leadingSection: t.props.leadingSection,
        section: t.props.section,
        trailingItem: t.props.item,
        trailingSection: t.props.trailingSection
      }
    }, t._separators = {
      highlight: function () {
        ['leading', 'trailing'].forEach(function (n) {
          return t._separators.updateProps(n, {
            highlighted: !0
          });
        });
      },
      unhighlight: function () {
        ['leading', 'trailing'].forEach(function (n) {
          return t._separators.updateProps(n, {
            highlighted: !1
          });
        });
      },
      updateProps: function (o, s) {
        var c = t.props,
          l = c.LeadingSeparatorComponent,
          p = c.cellKey,
          u = c.prevCellKey;
        'leading' === o && null != l ? t.setState(function (t) {
          return {
            leadingSeparatorProps: n({}, t.leadingSeparatorProps, s)
          };
        }) : t.props.onUpdateSeparator('leading' === o && u || p, s);
      }
    }, t;
  }
  return s(p, [{
    key: "updateSeparatorProps",
    value: function (t) {
      this.setState(function (o) {
        return {
          separatorProps: n({}, o.separatorProps, t)
        };
      });
    }
  }, {
    key: "render",
    value: function () {
      var t = this.props,
        n = t.LeadingSeparatorComponent,
        o = t.SeparatorComponent,
        s = t.item,
        c = t.index,
        l = t.section,
        p = t.inverted,
        u = this.props.renderItem({
          item: s,
          index: c,
          section: l,
          separators: this._separators
        }),
        f = n && S.createElement(n, this.state.leadingSeparatorProps),
        h = o && S.createElement(o, this.state.separatorProps);
      return f || h ? S.createElement(v, null, p ? h : f, u, p ? f : h) : u;
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function (t, o) {
      return {
        separatorProps: n({}, o.separatorProps, {
          leadingItem: t.item,
          leadingSection: t.leadingSection,
          section: t.section,
          trailingItem: t.trailingItem,
          trailingSection: t.trailingSection
        }),
        leadingSeparatorProps: n({}, o.leadingSeparatorProps, {
          leadingItem: t.leadingItem,
          leadingSection: t.leadingSection,
          section: t.section,
          trailingItem: t.item,
          trailingSection: t.trailingSection
        })
      };
    }
  }]), p;
}(S.Component);
m.exports = _;
}
