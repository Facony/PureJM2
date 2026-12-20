/*!
 * module 1747
 * deps: [1748,1750,1751,1752]
 */
export default function __module_1747__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  o = r(d[1]),
  t = r(d[2]).ArraySet,
  s = r(d[3]).MappingList;
function l(n) {
  n || (n = {}), this._file = o.getArg(n, 'file', null), this._sourceRoot = o.getArg(n, 'sourceRoot', null), this._skipValidation = o.getArg(n, 'skipValidation', !1), this._sources = new t(), this._names = new t(), this._mappings = new s(), this._sourcesContents = null;
}
l.prototype._version = 3, l.fromSourceMap = function (n) {
  var t = n.sourceRoot,
    s = new l({
      file: n.file,
      sourceRoot: t
    });
  return n.eachMapping(function (n) {
    var l = {
      generated: {
        line: n.generatedLine,
        column: n.generatedColumn
      }
    };
    null != n.source && (l.source = n.source, null != t && (l.source = o.relative(t, l.source)), l.original = {
      line: n.originalLine,
      column: n.originalColumn
    }, null != n.name && (l.name = n.name)), s.addMapping(l);
  }), n.sources.forEach(function (l) {
    var u = l;
    null !== t && (u = o.relative(t, l)), s._sources.has(u) || s._sources.add(u);
    var c = n.sourceContentFor(l);
    null != c && s.setSourceContent(l, c);
  }), s;
}, l.prototype.addMapping = function (n) {
  var t = o.getArg(n, 'generated'),
    s = o.getArg(n, 'original', null),
    l = o.getArg(n, 'source', null),
    u = o.getArg(n, 'name', null);
  this._skipValidation || this._validateMapping(t, s, l, u), null != l && (l = String(l), this._sources.has(l) || this._sources.add(l)), null != u && (u = String(u), this._names.has(u) || this._names.add(u)), this._mappings.add({
    generatedLine: t.line,
    generatedColumn: t.column,
    originalLine: null != s && s.line,
    originalColumn: null != s && s.column,
    source: l,
    name: u
  });
}, l.prototype.setSourceContent = function (n, t) {
  var s = n;
  null != this._sourceRoot && (s = o.relative(this._sourceRoot, s)), null != t ? (this._sourcesContents || (this._sourcesContents = Object.create(null)), this._sourcesContents[o.toSetString(s)] = t) : this._sourcesContents && (delete this._sourcesContents[o.toSetString(s)], 0 === Object.keys(this._sourcesContents).length && (this._sourcesContents = null));
}, l.prototype.applySourceMap = function (n, s, l) {
  var u = s;
  if (null == s) {
    if (null == n.file) throw new Error("SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's \"file\" property. Both were omitted.");
    u = n.file;
  }
  var c = this._sourceRoot;
  null != c && (u = o.relative(c, u));
  var p = new t(),
    h = new t();
  this._mappings.unsortedForEach(function (t) {
    if (t.source === u && null != t.originalLine) {
      var s = n.originalPositionFor({
        line: t.originalLine,
        column: t.originalColumn
      });
      null != s.source && (t.source = s.source, null != l && (t.source = o.join(l, t.source)), null != c && (t.source = o.relative(c, t.source)), t.originalLine = s.line, t.originalColumn = s.column, null != s.name && (t.name = s.name));
    }
    var f = t.source;
    null == f || p.has(f) || p.add(f);
    var _ = t.name;
    null == _ || h.has(_) || h.add(_);
  }, this), this._sources = p, this._names = h, n.sources.forEach(function (t) {
    var s = n.sourceContentFor(t);
    null != s && (null != l && (t = o.join(l, t)), null != c && (t = o.relative(c, t)), this.setSourceContent(t, s));
  }, this);
}, l.prototype._validateMapping = function (n, o, t, s) {
  if (o && 'number' != typeof o.line && 'number' != typeof o.column) throw new Error("original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values.");
  if ((!(n && 'line' in n && 'column' in n && n.line > 0 && n.column >= 0) || o || t || s) && !(n && 'line' in n && 'column' in n && o && 'line' in o && 'column' in o && n.line > 0 && n.column >= 0 && o.line > 0 && o.column >= 0 && t)) throw new Error('Invalid mapping: ' + JSON.stringify({
    generated: n,
    source: t,
    original: o,
    name: s
  }));
}, l.prototype._serializeMappings = function () {
  for (var t, s, l, u, c = 0, p = 1, h = 0, f = 0, _ = 0, v = 0, y = '', C = this._mappings.toArray(), S = 0, w = C.length; S < w; S++) {
    if (t = '', (s = C[S]).generatedLine !== p) for (c = 0; s.generatedLine !== p;) t += ';', p++;else if (S > 0) {
      if (!o.compareByGeneratedPositionsInflated(s, C[S - 1])) continue;
      t += ',';
    }
    t += n.encode(s.generatedColumn - c), c = s.generatedColumn, null != s.source && (u = this._sources.indexOf(s.source), t += n.encode(u - v), v = u, t += n.encode(s.originalLine - 1 - f), f = s.originalLine - 1, t += n.encode(s.originalColumn - h), h = s.originalColumn, null != s.name && (l = this._names.indexOf(s.name), t += n.encode(l - _), _ = l)), y += t;
  }
  return y;
}, l.prototype._generateSourcesContent = function (n, t) {
  return n.map(function (n) {
    if (!this._sourcesContents) return null;
    null != t && (n = o.relative(t, n));
    var s = o.toSetString(n);
    return Object.prototype.hasOwnProperty.call(this._sourcesContents, s) ? this._sourcesContents[s] : null;
  }, this);
}, l.prototype.toJSON = function () {
  var n = {
    version: this._version,
    sources: this._sources.toArray(),
    names: this._names.toArray(),
    mappings: this._serializeMappings()
  };
  return null != this._file && (n.file = this._file), null != this._sourceRoot && (n.sourceRoot = this._sourceRoot), this._sourcesContents && (n.sourcesContent = this._generateSourcesContent(n.sources, n.sourceRoot)), n;
}, l.prototype.toString = function () {
  return JSON.stringify(this.toJSON());
}, e.SourceMapGenerator = l;

}
