/*!
 * module 681
 * deps: []
 */
export default function __module_681__(g,r,i,a,m,e,d) {
var n = {
  utf8: {
    stringToBytes: function (t) {
      return n.bin.stringToBytes(unescape(encodeURIComponent(t)));
    },
    bytesToString: function (t) {
      return decodeURIComponent(escape(n.bin.bytesToString(t)));
    }
  },
  bin: {
    stringToBytes: function (n) {
      for (var t = [], o = 0; o < n.length; o++) t.push(255 & n.charCodeAt(o));
      return t;
    },
    bytesToString: function (n) {
      for (var t = [], o = 0; o < n.length; o++) t.push(String.fromCharCode(n[o]));
      return t.join('');
    }
  }
};
m.exports = n;

}
