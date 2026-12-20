/*!
 * module 1049
 * deps: [1050,1051,1052]
 */
export default function __module_1049__(g,r,i,a,m,e,d) {
!function (t, n) {
  'use strict';

  'object' == typeof m && m.exports ? m.exports = n(r(d[0]), r(d[1]), r(d[2])) : 'function' == typeof define && define.amd ? define(['./punycode', './IPv6', './SecondLevelDomains'], n) : t.URI = n(t.punycode, t.IPv6, t.SecondLevelDomains, t);
}(this, function (t, n, s, o) {
  'use strict';

  var h = o && o.URI;
  function u(t, n) {
    var s = arguments.length >= 1,
      o = arguments.length >= 2;
    if (!(this instanceof u)) return s ? o ? new u(t, n) : new u(t) : new u();
    if (void 0 === t) {
      if (s) throw new TypeError('undefined is not a valid argument for URI');
      t = 'undefined' != typeof location ? location.href + '' : '';
    }
    if (null === t && s) throw new TypeError('null is not a valid argument for URI');
    return this.href(t), void 0 !== n ? this.absoluteTo(n) : this;
  }
  u.version = '1.19.7';
  var p = u.prototype,
    c = Object.prototype.hasOwnProperty;
  function l(t) {
    return t.replace(/([.*+?^=!:${}()|[\]\/\\])/g, '\\$1');
  }
  function f(t) {
    return void 0 === t ? 'Undefined' : String(Object.prototype.toString.call(t)).slice(8, -1);
  }
  function _(t) {
    return 'Array' === f(t);
  }
  function y(t, n) {
    var s,
      o,
      h = {};
    if ('RegExp' === f(n)) h = null;else if (_(n)) for (s = 0, o = n.length; s < o; s++) h[n[s]] = !0;else h[n] = !0;
    for (s = 0, o = t.length; s < o; s++) {
      (h && void 0 !== h[t[s]] || !h && n.test(t[s])) && (t.splice(s, 1), o--, s--);
    }
    return t;
  }
  function v(t, n) {
    var s, o;
    if (_(n)) {
      for (s = 0, o = n.length; s < o; s++) if (!v(t, n[s])) return !1;
      return !0;
    }
    var h = f(n);
    for (s = 0, o = t.length; s < o; s++) if ('RegExp' === h) {
      if ('string' == typeof t[s] && t[s].match(n)) return !0;
    } else if (t[s] === n) return !0;
    return !1;
  }
  function b(t, n) {
    if (!_(t) || !_(n)) return !1;
    if (t.length !== n.length) return !1;
    t.sort(), n.sort();
    for (var s = 0, o = t.length; s < o; s++) if (t[s] !== n[s]) return !1;
    return !0;
  }
  function w(t) {
    return t.replace(/^\/+|\/+$/g, '');
  }
  function Q(t) {
    return escape(t);
  }
  function A(t) {
    return encodeURIComponent(t).replace(/[!'()*]/g, Q).replace(/\*/g, '%2A');
  }
  u._parts = function () {
    return {
      protocol: null,
      username: null,
      password: null,
      hostname: null,
      urn: null,
      port: null,
      path: null,
      query: null,
      fragment: null,
      preventInvalidHostname: u.preventInvalidHostname,
      duplicateQueryParameters: u.duplicateQueryParameters,
      escapeQuerySpace: u.escapeQuerySpace
    };
  }, u.preventInvalidHostname = !1, u.duplicateQueryParameters = !1, u.escapeQuerySpace = !0, u.protocol_expression = /^[a-z][a-z0-9.+-]*$/i, u.idn_expression = /[^a-z0-9\._-]/i, u.punycode_expression = /(xn--)/i, u.ip4_expression = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/, u.ip6_expression = /^\s*((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))(%.+)?\s*$/, u.find_uri_expression = /\b((?:[a-z][\w-]+:(?:\/{1,3}|[a-z0-9%])|www\d{0,3}[.]|[a-z0-9.\-]+[.][a-z]{2,4}\/)(?:[^\s()<>]+|\(([^\s()<>]+|(\([^\s()<>]+\)))*\))+(?:\(([^\s()<>]+|(\([^\s()<>]+\)))*\)|[^\s`!()\[\]{};:'".,<>?\xab\xbb\u201c\u201d\u2018\u2019]))/gi, u.findUri = {
    start: /\b(?:([a-z][a-z0-9.+-]*:\/\/)|www\.)/gi,
    end: /[\s\r\n]|$/,
    trim: /[`!()\[\]{};:'".,<>?\xab\xbb\u201c\u201d\u201e\u2018\u2019]+$/,
    parens: /(\([^\)]*\)|\[[^\]]*\]|\{[^}]*\}|<[^>]*>)/g
  }, u.defaultPorts = {
    http: '80',
    https: '443',
    ftp: '21',
    gopher: '70',
    ws: '80',
    wss: '443'
  }, u.hostProtocols = ['http', 'https'], u.invalid_hostname_characters = /[^a-zA-Z0-9\.\-:_]/, u.domAttributes = {
    a: 'href',
    blockquote: 'cite',
    link: 'href',
    base: 'href',
    script: 'src',
    form: 'action',
    img: 'src',
    area: 'href',
    iframe: 'src',
    embed: 'src',
    source: 'src',
    track: 'src',
    input: 'src',
    audio: 'src',
    video: 'src'
  }, u.getDomAttribute = function (t) {
    if (t && t.nodeName) {
      var n = t.nodeName.toLowerCase();
      if ('input' !== n || 'image' === t.type) return u.domAttributes[n];
    }
  }, u.encode = A, u.decode = decodeURIComponent, u.iso8859 = function () {
    u.encode = escape, u.decode = unescape;
  }, u.unicode = function () {
    u.encode = A, u.decode = decodeURIComponent;
  }, u.characters = {
    pathname: {
      encode: {
        expression: /%(24|26|2B|2C|3B|3D|3A|40)/gi,
        map: {
          '%24': '$',
          '%26': '&',
          '%2B': '+',
          '%2C': ',',
          '%3B': ';',
          '%3D': '=',
          '%3A': ':',
          '%40': '@'
        }
      },
      decode: {
        expression: /[\/\?#]/g,
        map: {
          '/': '%2F',
          '?': '%3F',
          '#': '%23'
        }
      }
    },
    reserved: {
      encode: {
        expression: /%(21|23|24|26|27|28|29|2A|2B|2C|2F|3A|3B|3D|3F|40|5B|5D)/gi,
        map: {
          '%3A': ':',
          '%2F': '/',
          '%3F': '?',
          '%23': '#',
          '%5B': '[',
          '%5D': ']',
          '%40': '@',
          '%21': '!',
          '%24': '$',
          '%26': '&',
          '%27': '\'',
          '%28': '(',
          '%29': ')',
          '%2A': '*',
          '%2B': '+',
          '%2C': ',',
          '%3B': ';',
          '%3D': '='
        }
      }
    },
    urnpath: {
      encode: {
        expression: /%(21|24|27|28|29|2A|2B|2C|3B|3D|40)/gi,
        map: {
          '%21': '!',
          '%24': '$',
          '%27': '\'',
          '%28': '(',
          '%29': ')',
          '%2A': '*',
          '%2B': '+',
          '%2C': ',',
          '%3B': ';',
          '%3D': '=',
          '%40': '@'
        }
      },
      decode: {
        expression: /[\/\?#:]/g,
        map: {
          '/': '%2F',
          '?': '%3F',
          '#': '%23',
          ':': '%3A'
        }
      }
    }
  }, u.encodeQuery = function (t, n) {
    var s = u.encode(t + '');
    return void 0 === n && (n = u.escapeQuerySpace), n ? s.replace(/%20/g, '+') : s;
  }, u.decodeQuery = function (t, n) {
    t += '', void 0 === n && (n = u.escapeQuerySpace);
    try {
      return u.decode(n ? t.replace(/\+/g, '%20') : t);
    } catch (n) {
      return t;
    }
  };
  var P,
    x = {
      encode: 'encode',
      decode: 'decode'
    },
    I = function (t, n) {
      return function (s) {
        try {
          return u[n](s + '').replace(u.characters[t][n].expression, function (s) {
            return u.characters[t][n].map[s];
          });
        } catch (t) {
          return s;
        }
      };
    };
  for (P in x) u[P + 'PathSegment'] = I('pathname', x[P]), u[P + 'UrnPathSegment'] = I('urnpath', x[P]);
  var S = function (t, n, s) {
    return function (o) {
      var h;
      h = s ? function (t) {
        return u[n](u[s](t));
      } : u[n];
      for (var p = (o + '').split(t), c = 0, l = p.length; c < l; c++) p[c] = h(p[c]);
      return p.join(t);
    };
  };
  function U(t) {
    return function (n, s) {
      return void 0 === n ? this._parts[t] || '' : (this._parts[t] = n || null, this.build(!s), this);
    };
  }
  function z(t, n) {
    return function (s, o) {
      return void 0 === s ? this._parts[t] || '' : (null !== s && (s += '').charAt(0) === n && (s = s.substring(1)), this._parts[t] = s, this.build(!o), this);
    };
  }
  u.decodePath = S('/', 'decodePathSegment'), u.decodeUrnPath = S(':', 'decodeUrnPathSegment'), u.recodePath = S('/', 'encodePathSegment', 'decode'), u.recodeUrnPath = S(':', 'encodeUrnPathSegment', 'decode'), u.encodeReserved = I('reserved', 'encode'), u.parse = function (t, n) {
    var s;
    return n || (n = {
      preventInvalidHostname: u.preventInvalidHostname
    }), (s = t.indexOf('#')) > -1 && (n.fragment = t.substring(s + 1) || null, t = t.substring(0, s)), (s = t.indexOf('?')) > -1 && (n.query = t.substring(s + 1) || null, t = t.substring(0, s)), '//' === (t = t.replace(/^(https?|ftp|wss?)?:[/\\]*/, '$1://')).substring(0, 2) ? (n.protocol = null, t = t.substring(2), t = u.parseAuthority(t, n)) : (s = t.indexOf(':')) > -1 && (n.protocol = t.substring(0, s) || null, n.protocol && !n.protocol.match(u.protocol_expression) ? n.protocol = void 0 : '//' === t.substring(s + 1, s + 3).replace(/\\/g, '/') ? (t = t.substring(s + 3), t = u.parseAuthority(t, n)) : (t = t.substring(s + 1), n.urn = !0)), n.path = t, n;
  }, u.parseHost = function (t, n) {
    t || (t = '');
    var s,
      o,
      h = (t = t.replace(/\\/g, '/')).indexOf('/');
    if (-1 === h && (h = t.length), '[' === t.charAt(0)) s = t.indexOf(']'), n.hostname = t.substring(1, s) || null, n.port = t.substring(s + 2, h) || null, '/' === n.port && (n.port = null);else {
      var p = t.indexOf(':'),
        c = t.indexOf('/'),
        l = t.indexOf(':', p + 1);
      -1 !== l && (-1 === c || l < c) ? (n.hostname = t.substring(0, h) || null, n.port = null) : (o = t.substring(0, h).split(':'), n.hostname = o[0] || null, n.port = o[1] || null);
    }
    return n.hostname && '/' !== t.substring(h).charAt(0) && (h++, t = '/' + t), n.preventInvalidHostname && u.ensureValidHostname(n.hostname, n.protocol), n.port && u.ensureValidPort(n.port), t.substring(h) || '/';
  }, u.parseAuthority = function (t, n) {
    return t = u.parseUserinfo(t, n), u.parseHost(t, n);
  }, u.parseUserinfo = function (t, n) {
    var s = t;
    -1 !== t.indexOf('\\') && (t = t.replace(/\\/g, '/'));
    var o,
      h = t.indexOf('/'),
      p = t.lastIndexOf('@', h > -1 ? h : t.length - 1);
    return p > -1 && (-1 === h || p < h) ? (o = t.substring(0, p).split(':'), n.username = o[0] ? u.decode(o[0]) : null, o.shift(), n.password = o[0] ? u.decode(o.join(':')) : null, t = s.substring(p + 1)) : (n.username = null, n.password = null), t;
  }, u.parseQuery = function (t, n) {
    if (!t) return {};
    if (!(t = t.replace(/&+/g, '&').replace(/^\?*&*|&+$/g, ''))) return {};
    for (var s, o, h, p = {}, l = t.split('&'), f = l.length, _ = 0; _ < f; _++) s = l[_].split('='), o = u.decodeQuery(s.shift(), n), h = s.length ? u.decodeQuery(s.join('='), n) : null, '__proto__' !== o && (c.call(p, o) ? ('string' != typeof p[o] && null !== p[o] || (p[o] = [p[o]]), p[o].push(h)) : p[o] = h);
    return p;
  }, u.build = function (t) {
    var n = '',
      s = !1;
    return t.protocol && (n += t.protocol + ':'), t.urn || !n && !t.hostname || (n += '//', s = !0), n += u.buildAuthority(t) || '', 'string' == typeof t.path && ('/' !== t.path.charAt(0) && s && (n += '/'), n += t.path), 'string' == typeof t.query && t.query && (n += '?' + t.query), 'string' == typeof t.fragment && t.fragment && (n += '#' + t.fragment), n;
  }, u.buildHost = function (t) {
    var n = '';
    return t.hostname ? (u.ip6_expression.test(t.hostname) ? n += '[' + t.hostname + ']' : n += t.hostname, t.port && (n += ':' + t.port), n) : '';
  }, u.buildAuthority = function (t) {
    return u.buildUserinfo(t) + u.buildHost(t);
  }, u.buildUserinfo = function (t) {
    var n = '';
    return t.username && (n += u.encode(t.username)), t.password && (n += ':' + u.encode(t.password)), n && (n += '@'), n;
  }, u.buildQuery = function (t, n, s) {
    var o,
      h,
      p,
      l,
      f = '';
    for (h in t) if ('__proto__' !== h && c.call(t, h)) if (_(t[h])) for (o = {}, p = 0, l = t[h].length; p < l; p++) void 0 !== t[h][p] && void 0 === o[t[h][p] + ''] && (f += '&' + u.buildQueryParameter(h, t[h][p], s), !0 !== n && (o[t[h][p] + ''] = !0));else void 0 !== t[h] && (f += '&' + u.buildQueryParameter(h, t[h], s));
    return f.substring(1);
  }, u.buildQueryParameter = function (t, n, s) {
    return u.encodeQuery(t, s) + (null !== n ? '=' + u.encodeQuery(n, s) : '');
  }, u.addQuery = function (t, n, s) {
    if ('object' == typeof n) for (var o in n) c.call(n, o) && u.addQuery(t, o, n[o]);else {
      if ('string' != typeof n) throw new TypeError('URI.addQuery() accepts an object, string as the name parameter');
      if (void 0 === t[n]) return void (t[n] = s);
      'string' == typeof t[n] && (t[n] = [t[n]]), _(s) || (s = [s]), t[n] = (t[n] || []).concat(s);
    }
  }, u.setQuery = function (t, n, s) {
    if ('object' == typeof n) for (var o in n) c.call(n, o) && u.setQuery(t, o, n[o]);else {
      if ('string' != typeof n) throw new TypeError('URI.setQuery() accepts an object, string as the name parameter');
      t[n] = void 0 === s ? null : s;
    }
  }, u.removeQuery = function (t, n, s) {
    var o, h, p;
    if (_(n)) for (o = 0, h = n.length; o < h; o++) t[n[o]] = void 0;else if ('RegExp' === f(n)) for (p in t) n.test(p) && (t[p] = void 0);else if ('object' == typeof n) for (p in n) c.call(n, p) && u.removeQuery(t, p, n[p]);else {
      if ('string' != typeof n) throw new TypeError('URI.removeQuery() accepts an object, string, RegExp as the first parameter');
      void 0 !== s ? 'RegExp' === f(s) ? !_(t[n]) && s.test(t[n]) ? t[n] = void 0 : t[n] = y(t[n], s) : t[n] !== String(s) || _(s) && 1 !== s.length ? _(t[n]) && (t[n] = y(t[n], s)) : t[n] = void 0 : t[n] = void 0;
    }
  }, u.hasQuery = function (t, n, s, o) {
    switch (f(n)) {
      case 'String':
        break;
      case 'RegExp':
        for (var h in t) if (c.call(t, h) && n.test(h) && (void 0 === s || u.hasQuery(t, h, s))) return !0;
        return !1;
      case 'Object':
        for (var p in n) if (c.call(n, p) && !u.hasQuery(t, p, n[p])) return !1;
        return !0;
      default:
        throw new TypeError('URI.hasQuery() accepts a string, regular expression or object as the name parameter');
    }
    switch (f(s)) {
      case 'Undefined':
        return n in t;
      case 'Boolean':
        return s === Boolean(_(t[n]) ? t[n].length : t[n]);
      case 'Function':
        return !!s(t[n], n, t);
      case 'Array':
        return !!_(t[n]) && (o ? v : b)(t[n], s);
      case 'RegExp':
        return _(t[n]) ? !!o && v(t[n], s) : Boolean(t[n] && t[n].match(s));
      case 'Number':
        s = String(s);
      case 'String':
        return _(t[n]) ? !!o && v(t[n], s) : t[n] === s;
      default:
        throw new TypeError('URI.hasQuery() accepts undefined, boolean, string, number, RegExp, Function as the value parameter');
    }
  }, u.joinPaths = function () {
    for (var t = [], n = [], s = 0, o = 0; o < arguments.length; o++) {
      var h = new u(arguments[o]);
      t.push(h);
      for (var p = h.segment(), c = 0; c < p.length; c++) 'string' == typeof p[c] && n.push(p[c]), p[c] && s++;
    }
    if (!n.length || !s) return new u('');
    var l = new u('').segment(n);
    return '' !== t[0].path() && '/' !== t[0].path().slice(0, 1) || l.path('/' + l.path()), l.normalize();
  }, u.commonPath = function (t, n) {
    var s,
      o = Math.min(t.length, n.length);
    for (s = 0; s < o; s++) if (t.charAt(s) !== n.charAt(s)) {
      s--;
      break;
    }
    return s < 1 ? t.charAt(0) === n.charAt(0) && '/' === t.charAt(0) ? '/' : '' : ('/' === t.charAt(s) && '/' === n.charAt(s) || (s = t.substring(0, s).lastIndexOf('/')), t.substring(0, s + 1));
  }, u.withinString = function (t, n, s) {
    s || (s = {});
    var o = s.start || u.findUri.start,
      h = s.end || u.findUri.end,
      p = s.trim || u.findUri.trim,
      c = s.parens || u.findUri.parens,
      l = /[a-z0-9-]=["']?$/i;
    for (o.lastIndex = 0;;) {
      var f = o.exec(t);
      if (!f) break;
      var _ = f.index;
      if (s.ignoreHtml) {
        var y = t.slice(Math.max(_ - 3, 0), _);
        if (y && l.test(y)) continue;
      }
      for (var v = _ + t.slice(_).search(h), b = t.slice(_, v), w = -1;;) {
        var Q = c.exec(b);
        if (!Q) break;
        var A = Q.index + Q[0].length;
        w = Math.max(w, A);
      }
      if (!((b = w > -1 ? b.slice(0, w) + b.slice(w).replace(p, '') : b.replace(p, '')).length <= f[0].length || s.ignore && s.ignore.test(b))) {
        var P = n(b, _, v = _ + b.length, t);
        void 0 !== P ? (P = String(P), t = t.slice(0, _) + P + t.slice(v), o.lastIndex = _ + P.length) : o.lastIndex = v;
      }
    }
    return o.lastIndex = 0, t;
  }, u.ensureValidHostname = function (n, s) {
    var o = !!n,
      h = !1;
    if (!!s && (h = v(u.hostProtocols, s)), h && !o) throw new TypeError('Hostname cannot be empty, if protocol is ' + s);
    if (n && n.match(u.invalid_hostname_characters)) {
      if (!t) throw new TypeError('Hostname "' + n + '" contains characters other than [A-Z0-9.-:_] and Punycode.js is not available');
      if (t.toASCII(n).match(u.invalid_hostname_characters)) throw new TypeError('Hostname "' + n + '" contains characters other than [A-Z0-9.-:_]');
    }
  }, u.ensureValidPort = function (t) {
    if (t) {
      var n = Number(t);
      if (!(/^[0-9]+$/.test(n) && n > 0 && n < 65536)) throw new TypeError('Port "' + t + '" is not a valid port');
    }
  }, u.noConflict = function (t) {
    if (t) {
      var n = {
        URI: this.noConflict()
      };
      return o.URITemplate && 'function' == typeof o.URITemplate.noConflict && (n.URITemplate = o.URITemplate.noConflict()), o.IPv6 && 'function' == typeof o.IPv6.noConflict && (n.IPv6 = o.IPv6.noConflict()), o.SecondLevelDomains && 'function' == typeof o.SecondLevelDomains.noConflict && (n.SecondLevelDomains = o.SecondLevelDomains.noConflict()), n;
    }
    return o.URI === this && (o.URI = h), this;
  }, p.build = function (t) {
    return !0 === t ? this._deferred_build = !0 : (void 0 === t || this._deferred_build) && (this._string = u.build(this._parts), this._deferred_build = !1), this;
  }, p.clone = function () {
    return new u(this);
  }, p.valueOf = p.toString = function () {
    return this.build(!1)._string;
  }, p.protocol = U('protocol'), p.username = U('username'), p.password = U('password'), p.hostname = U('hostname'), p.port = U('port'), p.query = z('query', '?'), p.fragment = z('fragment', '#'), p.search = function (t, n) {
    var s = this.query(t, n);
    return 'string' == typeof s && s.length ? '?' + s : s;
  }, p.hash = function (t, n) {
    var s = this.fragment(t, n);
    return 'string' == typeof s && s.length ? '#' + s : s;
  }, p.pathname = function (t, n) {
    if (void 0 === t || !0 === t) {
      var s = this._parts.path || (this._parts.hostname ? '/' : '');
      return t ? (this._parts.urn ? u.decodeUrnPath : u.decodePath)(s) : s;
    }
    return this._parts.urn ? this._parts.path = t ? u.recodeUrnPath(t) : '' : this._parts.path = t ? u.recodePath(t) : '/', this.build(!n), this;
  }, p.path = p.pathname, p.href = function (t, n) {
    var s;
    if (void 0 === t) return this.toString();
    this._string = '', this._parts = u._parts();
    var o = t instanceof u,
      h = 'object' == typeof t && (t.hostname || t.path || t.pathname);
    t.nodeName && (t = t[u.getDomAttribute(t)] || '', h = !1);
    if (!o && h && void 0 !== t.pathname && (t = t.toString()), 'string' == typeof t || t instanceof String) this._parts = u.parse(String(t), this._parts);else {
      if (!o && !h) throw new TypeError('invalid input');
      var p = o ? t._parts : t;
      for (s in p) 'query' !== s && c.call(this._parts, s) && (this._parts[s] = p[s]);
      p.query && this.query(p.query, !1);
    }
    return this.build(!n), this;
  }, p.is = function (t) {
    var n = !1,
      o = !1,
      h = !1,
      p = !1,
      c = !1,
      l = !1,
      f = !1,
      _ = !this._parts.urn;
    switch (this._parts.hostname && (_ = !1, o = u.ip4_expression.test(this._parts.hostname), h = u.ip6_expression.test(this._parts.hostname), c = (p = !(n = o || h)) && s && s.has(this._parts.hostname), l = p && u.idn_expression.test(this._parts.hostname), f = p && u.punycode_expression.test(this._parts.hostname)), t.toLowerCase()) {
      case 'relative':
        return _;
      case 'absolute':
        return !_;
      case 'domain':
      case 'name':
        return p;
      case 'sld':
        return c;
      case 'ip':
        return n;
      case 'ip4':
      case 'ipv4':
      case 'inet4':
        return o;
      case 'ip6':
      case 'ipv6':
      case 'inet6':
        return h;
      case 'idn':
        return l;
      case 'url':
        return !this._parts.urn;
      case 'urn':
        return !!this._parts.urn;
      case 'punycode':
        return f;
    }
    return null;
  };
  var E = p.protocol,
    R = p.port,
    q = p.hostname;
  p.protocol = function (t, n) {
    if (t && !(t = t.replace(/:(\/\/)?$/, '')).match(u.protocol_expression)) throw new TypeError('Protocol "' + t + '" contains characters other than [A-Z0-9.+-] or doesn\'t start with [A-Z]');
    return E.call(this, t, n);
  }, p.scheme = p.protocol, p.port = function (t, n) {
    return this._parts.urn ? void 0 === t ? '' : this : (void 0 !== t && (0 === t && (t = null), t && (':' === (t += '').charAt(0) && (t = t.substring(1)), u.ensureValidPort(t))), R.call(this, t, n));
  }, p.hostname = function (t, n) {
    if (this._parts.urn) return void 0 === t ? '' : this;
    if (void 0 !== t) {
      var s = {
        preventInvalidHostname: this._parts.preventInvalidHostname
      };
      if ('/' !== u.parseHost(t, s)) throw new TypeError('Hostname "' + t + '" contains characters other than [A-Z0-9.-]');
      t = s.hostname, this._parts.preventInvalidHostname && u.ensureValidHostname(t, this._parts.protocol);
    }
    return q.call(this, t, n);
  }, p.origin = function (t, n) {
    if (this._parts.urn) return void 0 === t ? '' : this;
    if (void 0 === t) {
      var s = this.protocol();
      return this.authority() ? (s ? s + '://' : '') + this.authority() : '';
    }
    var o = u(t);
    return this.protocol(o.protocol()).authority(o.authority()).build(!n), this;
  }, p.host = function (t, n) {
    if (this._parts.urn) return void 0 === t ? '' : this;
    if (void 0 === t) return this._parts.hostname ? u.buildHost(this._parts) : '';
    if ('/' !== u.parseHost(t, this._parts)) throw new TypeError('Hostname "' + t + '" contains characters other than [A-Z0-9.-]');
    return this.build(!n), this;
  }, p.authority = function (t, n) {
    if (this._parts.urn) return void 0 === t ? '' : this;
    if (void 0 === t) return this._parts.hostname ? u.buildAuthority(this._parts) : '';
    if ('/' !== u.parseAuthority(t, this._parts)) throw new TypeError('Hostname "' + t + '" contains characters other than [A-Z0-9.-]');
    return this.build(!n), this;
  }, p.userinfo = function (t, n) {
    if (this._parts.urn) return void 0 === t ? '' : this;
    if (void 0 === t) {
      var s = u.buildUserinfo(this._parts);
      return s ? s.substring(0, s.length - 1) : s;
    }
    return '@' !== t[t.length - 1] && (t += '@'), u.parseUserinfo(t, this._parts), this.build(!n), this;
  }, p.resource = function (t, n) {
    var s;
    return void 0 === t ? this.path() + this.search() + this.hash() : (s = u.parse(t), this._parts.path = s.path, this._parts.query = s.query, this._parts.fragment = s.fragment, this.build(!n), this);
  }, p.subdomain = function (t, n) {
    if (this._parts.urn) return void 0 === t ? '' : this;
    if (void 0 === t) {
      if (!this._parts.hostname || this.is('IP')) return '';
      var s = this._parts.hostname.length - this.domain().length - 1;
      return this._parts.hostname.substring(0, s) || '';
    }
    var o = this._parts.hostname.length - this.domain().length,
      h = this._parts.hostname.substring(0, o),
      p = new RegExp('^' + l(h));
    if (t && '.' !== t.charAt(t.length - 1) && (t += '.'), -1 !== t.indexOf(':')) throw new TypeError('Domains cannot contain colons');
    return t && u.ensureValidHostname(t, this._parts.protocol), this._parts.hostname = this._parts.hostname.replace(p, t), this.build(!n), this;
  }, p.domain = function (t, n) {
    if (this._parts.urn) return void 0 === t ? '' : this;
    if ('boolean' == typeof t && (n = t, t = void 0), void 0 === t) {
      if (!this._parts.hostname || this.is('IP')) return '';
      var s = this._parts.hostname.match(/\./g);
      if (s && s.length < 2) return this._parts.hostname;
      var o = this._parts.hostname.length - this.tld(n).length - 1;
      return o = this._parts.hostname.lastIndexOf('.', o - 1) + 1, this._parts.hostname.substring(o) || '';
    }
    if (!t) throw new TypeError('cannot set domain empty');
    if (-1 !== t.indexOf(':')) throw new TypeError('Domains cannot contain colons');
    if (u.ensureValidHostname(t, this._parts.protocol), !this._parts.hostname || this.is('IP')) this._parts.hostname = t;else {
      var h = new RegExp(l(this.domain()) + '$');
      this._parts.hostname = this._parts.hostname.replace(h, t);
    }
    return this.build(!n), this;
  }, p.tld = function (t, n) {
    if (this._parts.urn) return void 0 === t ? '' : this;
    if ('boolean' == typeof t && (n = t, t = void 0), void 0 === t) {
      if (!this._parts.hostname || this.is('IP')) return '';
      var o = this._parts.hostname.lastIndexOf('.'),
        h = this._parts.hostname.substring(o + 1);
      return !0 !== n && s && s.list[h.toLowerCase()] && s.get(this._parts.hostname) || h;
    }
    var u;
    if (!t) throw new TypeError('cannot set TLD empty');
    if (t.match(/[^a-zA-Z0-9-]/)) {
      if (!s || !s.is(t)) throw new TypeError('TLD "' + t + '" contains characters other than [A-Z0-9]');
      u = new RegExp(l(this.tld()) + '$'), this._parts.hostname = this._parts.hostname.replace(u, t);
    } else {
      if (!this._parts.hostname || this.is('IP')) throw new ReferenceError('cannot set TLD on non-domain host');
      u = new RegExp(l(this.tld()) + '$'), this._parts.hostname = this._parts.hostname.replace(u, t);
    }
    return this.build(!n), this;
  }, p.directory = function (t, n) {
    if (this._parts.urn) return void 0 === t ? '' : this;
    if (void 0 === t || !0 === t) {
      if (!this._parts.path && !this._parts.hostname) return '';
      if ('/' === this._parts.path) return '/';
      var s = this._parts.path.length - this.filename().length - 1,
        o = this._parts.path.substring(0, s) || (this._parts.hostname ? '/' : '');
      return t ? u.decodePath(o) : o;
    }
    var h = this._parts.path.length - this.filename().length,
      p = this._parts.path.substring(0, h),
      c = new RegExp('^' + l(p));
    return this.is('relative') || (t || (t = '/'), '/' !== t.charAt(0) && (t = '/' + t)), t && '/' !== t.charAt(t.length - 1) && (t += '/'), t = u.recodePath(t), this._parts.path = this._parts.path.replace(c, t), this.build(!n), this;
  }, p.filename = function (t, n) {
    if (this._parts.urn) return void 0 === t ? '' : this;
    if ('string' != typeof t) {
      if (!this._parts.path || '/' === this._parts.path) return '';
      var s = this._parts.path.lastIndexOf('/'),
        o = this._parts.path.substring(s + 1);
      return t ? u.decodePathSegment(o) : o;
    }
    var h = !1;
    '/' === t.charAt(0) && (t = t.substring(1)), t.match(/\.?\//) && (h = !0);
    var p = new RegExp(l(this.filename()) + '$');
    return t = u.recodePath(t), this._parts.path = this._parts.path.replace(p, t), h ? this.normalizePath(n) : this.build(!n), this;
  }, p.suffix = function (t, n) {
    if (this._parts.urn) return void 0 === t ? '' : this;
    if (void 0 === t || !0 === t) {
      if (!this._parts.path || '/' === this._parts.path) return '';
      var s,
        o,
        h = this.filename(),
        p = h.lastIndexOf('.');
      return -1 === p ? '' : (s = h.substring(p + 1), o = /^[a-z0-9%]+$/i.test(s) ? s : '', t ? u.decodePathSegment(o) : o);
    }
    '.' === t.charAt(0) && (t = t.substring(1));
    var c,
      f = this.suffix();
    if (f) c = t ? new RegExp(l(f) + '$') : new RegExp(l('.' + f) + '$');else {
      if (!t) return this;
      this._parts.path += '.' + u.recodePath(t);
    }
    return c && (t = u.recodePath(t), this._parts.path = this._parts.path.replace(c, t)), this.build(!n), this;
  }, p.segment = function (t, n, s) {
    var o = this._parts.urn ? ':' : '/',
      h = this.path(),
      u = '/' === h.substring(0, 1),
      p = h.split(o);
    if (void 0 !== t && 'number' != typeof t && (s = n, n = t, t = void 0), void 0 !== t && 'number' != typeof t) throw new Error('Bad segment "' + t + '", must be 0-based integer');
    if (u && p.shift(), t < 0 && (t = Math.max(p.length + t, 0)), void 0 === n) return void 0 === t ? p : p[t];
    if (null === t || void 0 === p[t]) {
      if (_(n)) {
        p = [];
        for (var c = 0, l = n.length; c < l; c++) (n[c].length || p.length && p[p.length - 1].length) && (p.length && !p[p.length - 1].length && p.pop(), p.push(w(n[c])));
      } else (n || 'string' == typeof n) && (n = w(n), '' === p[p.length - 1] ? p[p.length - 1] = n : p.push(n));
    } else n ? p[t] = w(n) : p.splice(t, 1);
    return u && p.unshift(''), this.path(p.join(o), s);
  }, p.segmentCoded = function (t, n, s) {
    var o, h, p;
    if ('number' != typeof t && (s = n, n = t, t = void 0), void 0 === n) {
      if (_(o = this.segment(t, n, s))) for (h = 0, p = o.length; h < p; h++) o[h] = u.decode(o[h]);else o = void 0 !== o ? u.decode(o) : void 0;
      return o;
    }
    if (_(n)) for (h = 0, p = n.length; h < p; h++) n[h] = u.encode(n[h]);else n = 'string' == typeof n || n instanceof String ? u.encode(n) : n;
    return this.segment(t, n, s);
  };
  var F = p.query;
  return p.query = function (t, n) {
    if (!0 === t) return u.parseQuery(this._parts.query, this._parts.escapeQuerySpace);
    if ('function' == typeof t) {
      var s = u.parseQuery(this._parts.query, this._parts.escapeQuerySpace),
        o = t.call(this, s);
      return this._parts.query = u.buildQuery(o || s, this._parts.duplicateQueryParameters, this._parts.escapeQuerySpace), this.build(!n), this;
    }
    return void 0 !== t && 'string' != typeof t ? (this._parts.query = u.buildQuery(t, this._parts.duplicateQueryParameters, this._parts.escapeQuerySpace), this.build(!n), this) : F.call(this, t, n);
  }, p.setQuery = function (t, n, s) {
    var o = u.parseQuery(this._parts.query, this._parts.escapeQuerySpace);
    if ('string' == typeof t || t instanceof String) o[t] = void 0 !== n ? n : null;else {
      if ('object' != typeof t) throw new TypeError('URI.addQuery() accepts an object, string as the name parameter');
      for (var h in t) c.call(t, h) && (o[h] = t[h]);
    }
    return this._parts.query = u.buildQuery(o, this._parts.duplicateQueryParameters, this._parts.escapeQuerySpace), 'string' != typeof t && (s = n), this.build(!s), this;
  }, p.addQuery = function (t, n, s) {
    var o = u.parseQuery(this._parts.query, this._parts.escapeQuerySpace);
    return u.addQuery(o, t, void 0 === n ? null : n), this._parts.query = u.buildQuery(o, this._parts.duplicateQueryParameters, this._parts.escapeQuerySpace), 'string' != typeof t && (s = n), this.build(!s), this;
  }, p.removeQuery = function (t, n, s) {
    var o = u.parseQuery(this._parts.query, this._parts.escapeQuerySpace);
    return u.removeQuery(o, t, n), this._parts.query = u.buildQuery(o, this._parts.duplicateQueryParameters, this._parts.escapeQuerySpace), 'string' != typeof t && (s = n), this.build(!s), this;
  }, p.hasQuery = function (t, n, s) {
    var o = u.parseQuery(this._parts.query, this._parts.escapeQuerySpace);
    return u.hasQuery(o, t, n, s);
  }, p.setSearch = p.setQuery, p.addSearch = p.addQuery, p.removeSearch = p.removeQuery, p.hasSearch = p.hasQuery, p.normalize = function () {
    return this._parts.urn ? this.normalizeProtocol(!1).normalizePath(!1).normalizeQuery(!1).normalizeFragment(!1).build() : this.normalizeProtocol(!1).normalizeHostname(!1).normalizePort(!1).normalizePath(!1).normalizeQuery(!1).normalizeFragment(!1).build();
  }, p.normalizeProtocol = function (t) {
    return 'string' == typeof this._parts.protocol && (this._parts.protocol = this._parts.protocol.toLowerCase(), this.build(!t)), this;
  }, p.normalizeHostname = function (s) {
    return this._parts.hostname && (this.is('IDN') && t ? this._parts.hostname = t.toASCII(this._parts.hostname) : this.is('IPv6') && n && (this._parts.hostname = n.best(this._parts.hostname)), this._parts.hostname = this._parts.hostname.toLowerCase(), this.build(!s)), this;
  }, p.normalizePort = function (t) {
    return 'string' == typeof this._parts.protocol && this._parts.port === u.defaultPorts[this._parts.protocol] && (this._parts.port = null, this.build(!t)), this;
  }, p.normalizePath = function (t) {
    var n,
      s = this._parts.path;
    if (!s) return this;
    if (this._parts.urn) return this._parts.path = u.recodeUrnPath(this._parts.path), this.build(!t), this;
    if ('/' === this._parts.path) return this;
    var o,
      h,
      p = '';
    for ('/' !== (s = u.recodePath(s)).charAt(0) && (n = !0, s = '/' + s), '/..' !== s.slice(-3) && '/.' !== s.slice(-2) || (s += '/'), s = s.replace(/(\/(\.\/)+)|(\/\.$)/g, '/').replace(/\/{2,}/g, '/'), n && (p = s.substring(1).match(/^(\.\.\/)+/) || '') && (p = p[0]); -1 !== (o = s.search(/\/\.\.(\/|$)/));) 0 !== o ? (-1 === (h = s.substring(0, o).lastIndexOf('/')) && (h = o), s = s.substring(0, h) + s.substring(o + 3)) : s = s.substring(3);
    return n && this.is('relative') && (s = p + s.substring(1)), this._parts.path = s, this.build(!t), this;
  }, p.normalizePathname = p.normalizePath, p.normalizeQuery = function (t) {
    return 'string' == typeof this._parts.query && (this._parts.query.length ? this.query(u.parseQuery(this._parts.query, this._parts.escapeQuerySpace)) : this._parts.query = null, this.build(!t)), this;
  }, p.normalizeFragment = function (t) {
    return this._parts.fragment || (this._parts.fragment = null, this.build(!t)), this;
  }, p.normalizeSearch = p.normalizeQuery, p.normalizeHash = p.normalizeFragment, p.iso8859 = function () {
    var t = u.encode,
      n = u.decode;
    u.encode = escape, u.decode = decodeURIComponent;
    try {
      this.normalize();
    } finally {
      u.encode = t, u.decode = n;
    }
    return this;
  }, p.unicode = function () {
    var t = u.encode,
      n = u.decode;
    u.encode = A, u.decode = unescape;
    try {
      this.normalize();
    } finally {
      u.encode = t, u.decode = n;
    }
    return this;
  }, p.readable = function () {
    var n = this.clone();
    n.username('').password('').normalize();
    var s = '';
    if (n._parts.protocol && (s += n._parts.protocol + '://'), n._parts.hostname && (n.is('punycode') && t ? (s += t.toUnicode(n._parts.hostname), n._parts.port && (s += ':' + n._parts.port)) : s += n.host()), n._parts.hostname && n._parts.path && '/' !== n._parts.path.charAt(0) && (s += '/'), s += n.path(!0), n._parts.query) {
      for (var o = '', h = 0, p = n._parts.query.split('&'), c = p.length; h < c; h++) {
        var l = (p[h] || '').split('=');
        o += '&' + u.decodeQuery(l[0], this._parts.escapeQuerySpace).replace(/&/g, '%26'), void 0 !== l[1] && (o += '=' + u.decodeQuery(l[1], this._parts.escapeQuerySpace).replace(/&/g, '%26'));
      }
      s += '?' + o.substring(1);
    }
    return s += u.decodeQuery(n.hash(), !0);
  }, p.absoluteTo = function (t) {
    var n,
      s,
      o,
      h = this.clone(),
      p = ['protocol', 'username', 'password', 'hostname', 'port'];
    if (this._parts.urn) throw new Error('URNs do not have any generally defined hierarchical components');
    if (t instanceof u || (t = new u(t)), h._parts.protocol) return h;
    if (h._parts.protocol = t._parts.protocol, this._parts.hostname) return h;
    for (s = 0; o = p[s]; s++) h._parts[o] = t._parts[o];
    return h._parts.path ? ('..' === h._parts.path.substring(-2) && (h._parts.path += '/'), '/' !== h.path().charAt(0) && (n = (n = t.directory()) || (0 === t.path().indexOf('/') ? '/' : ''), h._parts.path = (n ? n + '/' : '') + h._parts.path, h.normalizePath())) : (h._parts.path = t._parts.path, h._parts.query || (h._parts.query = t._parts.query)), h.build(), h;
  }, p.relativeTo = function (t) {
    var n,
      s,
      o,
      h,
      p,
      c = this.clone().normalize();
    if (c._parts.urn) throw new Error('URNs do not have any generally defined hierarchical components');
    if (t = new u(t).normalize(), n = c._parts, s = t._parts, h = c.path(), p = t.path(), '/' !== h.charAt(0)) throw new Error('URI is already relative');
    if ('/' !== p.charAt(0)) throw new Error('Cannot calculate a URI relative to another relative URI');
    if (n.protocol === s.protocol && (n.protocol = null), n.username !== s.username || n.password !== s.password) return c.build();
    if (null !== n.protocol || null !== n.username || null !== n.password) return c.build();
    if (n.hostname !== s.hostname || n.port !== s.port) return c.build();
    if (n.hostname = null, n.port = null, h === p) return n.path = '', c.build();
    if (!(o = u.commonPath(h, p))) return c.build();
    var l = s.path.substring(o.length).replace(/[^\/]*$/, '').replace(/.*?\//g, '../');
    return n.path = l + n.path.substring(o.length) || './', c.build();
  }, p.equals = function (t) {
    var n,
      s,
      o,
      h,
      p,
      l = this.clone(),
      f = new u(t),
      y = {};
    if (l.normalize(), f.normalize(), l.toString() === f.toString()) return !0;
    if (o = l.query(), h = f.query(), l.query(''), f.query(''), l.toString() !== f.toString()) return !1;
    if (o.length !== h.length) return !1;
    for (p in n = u.parseQuery(o, this._parts.escapeQuerySpace), s = u.parseQuery(h, this._parts.escapeQuerySpace), n) if (c.call(n, p)) {
      if (_(n[p])) {
        if (!b(n[p], s[p])) return !1;
      } else if (n[p] !== s[p]) return !1;
      y[p] = !0;
    }
    for (p in s) if (c.call(s, p) && !y[p]) return !1;
    return !0;
  }, p.preventInvalidHostname = function (t) {
    return this._parts.preventInvalidHostname = !!t, this;
  }, p.duplicateQueryParameters = function (t) {
    return this._parts.duplicateQueryParameters = !!t, this;
  }, p.escapeQuerySpace = function (t) {
    return this._parts.escapeQuerySpace = !!t, this;
  }, u;
});
}
