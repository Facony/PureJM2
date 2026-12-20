/*!
 * module 1758
 * deps: [1759,1760,1761,1762]
 */
export default function __module_1758__(g,r,i,a,m,e,d) {
var t=r(d[0]),s=r(d[1]),n=r(d[2]),l=r(d[3]),o=/^\s*\|\s*/;function p(t,s){var n={};for(var l in t)n[l]=t[l].syntax||t[l];for(var p in s)p in t?s[p].syntax?n[p]=o.test(s[p].syntax)?n[p]+' '+s[p].syntax.trim():s[p].syntax:delete n[p]:s[p].syntax&&(n[p]=s[p].syntax.replace(o,''));return n}function u(t){var s={};for(var n in t)s[n]=t[n].syntax;return s}m.exports={types:p(n,l.syntaxes),atrules:(function(t,s){var n={};for(var l in t){var o=s[l]&&s[l].descriptors||null;n[l]={prelude:l in s&&'prelude'in s[l]?s[l].prelude:t[l].prelude||null,descriptors:t[l].descriptors?p(t[l].descriptors,o||{}):o&&u(o)}}for(var c in s)hasOwnProperty.call(t,c)||(n[c]={prelude:s[c].prelude||null,descriptors:s[c].descriptors&&u(s[c].descriptors)});return n})((function(t){var s=Object.create(null);for(var n in t){var l=t[n],o=null;if(l.descriptors)for(var p in o=Object.create(null),l.descriptors)o[p]=l.descriptors[p].syntax;s[n.substr(1)]={prelude:l.syntax.trim().match(/^@\S+\s+([^;\{]*)/)[1].trim()||null,descriptors:o}}return s})(t),l.atrules),properties:p(s,l.properties)}

}
