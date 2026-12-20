/*!
 * module 700
 * deps: [684,699]
 */
export default function __module_700__(g,r,i,a,m,e,d) {
var t, n;
t = this, n = function (t) {
  t.lib.Cipher || function (n) {
    var c = t,
      o = c.lib,
      s = o.Base,
      f = o.WordArray,
      p = o.BufferedBlockAlgorithm,
      h = c.enc,
      u = (h.Utf8, h.Base64),
      l = c.algo.EvpKDF,
      _ = o.Cipher = p.extend({
        cfg: s.extend(),
        createEncryptor: function (t, n) {
          return this.create(this._ENC_XFORM_MODE, t, n);
        },
        createDecryptor: function (t, n) {
          return this.create(this._DEC_XFORM_MODE, t, n);
        },
        init: function (t, n, c) {
          this.cfg = this.cfg.extend(c), this._xformMode = t, this._key = n, this.reset();
        },
        reset: function () {
          p.reset.call(this), this._doReset();
        },
        process: function (t) {
          return this._append(t), this._process();
        },
        finalize: function (t) {
          return t && this._append(t), this._doFinalize();
        },
        keySize: 4,
        ivSize: 4,
        _ENC_XFORM_MODE: 1,
        _DEC_XFORM_MODE: 2,
        _createHelper: function () {
          function t(t) {
            return 'string' == typeof t ? C : z;
          }
          return function (n) {
            return {
              encrypt: function (c, o, s) {
                return t(o).encrypt(n, c, o, s);
              },
              decrypt: function (c, o, s) {
                return t(o).decrypt(n, c, o, s);
              }
            };
          };
        }()
      }),
      y = (o.StreamCipher = _.extend({
        _doFinalize: function () {
          return this._process(!0);
        },
        blockSize: 1
      }), c.mode = {}),
      v = o.BlockCipherMode = s.extend({
        createEncryptor: function (t, n) {
          return this.Encryptor.create(t, n);
        },
        createDecryptor: function (t, n) {
          return this.Decryptor.create(t, n);
        },
        init: function (t, n) {
          this._cipher = t, this._iv = n;
        }
      }),
      k = y.CBC = function () {
        var t = v.extend();
        function c(t, c, o) {
          var s = this._iv;
          if (s) {
            var f = s;
            this._iv = n;
          } else f = this._prevBlock;
          for (var p = 0; p < o; p++) t[c + p] ^= f[p];
        }
        return t.Encryptor = t.extend({
          processBlock: function (t, n) {
            var o = this._cipher,
              s = o.blockSize;
            c.call(this, t, n, s), o.encryptBlock(t, n), this._prevBlock = t.slice(n, n + s);
          }
        }), t.Decryptor = t.extend({
          processBlock: function (t, n) {
            var o = this._cipher,
              s = o.blockSize,
              f = t.slice(n, n + s);
            o.decryptBlock(t, n), c.call(this, t, n, s), this._prevBlock = f;
          }
        }), t;
      }(),
      x = (c.pad = {}).Pkcs7 = {
        pad: function (t, n) {
          for (var c = 4 * n, o = c - t.sigBytes % c, s = o << 24 | o << 16 | o << 8 | o, p = [], h = 0; h < o; h += 4) p.push(s);
          var u = f.create(p, o);
          t.concat(u);
        },
        unpad: function (t) {
          var n = 255 & t.words[t.sigBytes - 1 >>> 2];
          t.sigBytes -= n;
        }
      },
      S = (o.BlockCipher = _.extend({
        cfg: _.cfg.extend({
          mode: k,
          padding: x
        }),
        reset: function () {
          _.reset.call(this);
          var t = this.cfg,
            n = t.iv,
            c = t.mode;
          if (this._xformMode == this._ENC_XFORM_MODE) var o = c.createEncryptor;else {
            o = c.createDecryptor;
            this._minBufferSize = 1;
          }
          this._mode && this._mode.__creator == o ? this._mode.init(this, n && n.words) : (this._mode = o.call(c, this, n && n.words), this._mode.__creator = o);
        },
        _doProcessBlock: function (t, n) {
          this._mode.processBlock(t, n);
        },
        _doFinalize: function () {
          var t = this.cfg.padding;
          if (this._xformMode == this._ENC_XFORM_MODE) {
            t.pad(this._data, this.blockSize);
            var n = this._process(!0);
          } else {
            n = this._process(!0);
            t.unpad(n);
          }
          return n;
        },
        blockSize: 4
      }), o.CipherParams = s.extend({
        init: function (t) {
          this.mixIn(t);
        },
        toString: function (t) {
          return (t || this.formatter).stringify(this);
        }
      })),
      B = (c.format = {}).OpenSSL = {
        stringify: function (t) {
          var n = t.ciphertext,
            c = t.salt;
          if (c) var o = f.create([1398893684, 1701076831]).concat(c).concat(n);else o = n;
          return o.toString(u);
        },
        parse: function (t) {
          var n = u.parse(t),
            c = n.words;
          if (1398893684 == c[0] && 1701076831 == c[1]) {
            var o = f.create(c.slice(2, 4));
            c.splice(0, 4), n.sigBytes -= 16;
          }
          return S.create({
            ciphertext: n,
            salt: o
          });
        }
      },
      z = o.SerializableCipher = s.extend({
        cfg: s.extend({
          format: B
        }),
        encrypt: function (t, n, c, o) {
          o = this.cfg.extend(o);
          var s = t.createEncryptor(c, o),
            f = s.finalize(n),
            p = s.cfg;
          return S.create({
            ciphertext: f,
            key: c,
            iv: p.iv,
            algorithm: t,
            mode: p.mode,
            padding: p.padding,
            blockSize: t.blockSize,
            formatter: o.format
          });
        },
        decrypt: function (t, n, c, o) {
          return o = this.cfg.extend(o), n = this._parse(n, o.format), t.createDecryptor(c, o).finalize(n.ciphertext);
        },
        _parse: function (t, n) {
          return 'string' == typeof t ? n.parse(t, this) : t;
        }
      }),
      E = (c.kdf = {}).OpenSSL = {
        execute: function (t, n, c, o) {
          o || (o = f.random(8));
          var s = l.create({
              keySize: n + c
            }).compute(t, o),
            p = f.create(s.words.slice(n), 4 * c);
          return s.sigBytes = 4 * n, S.create({
            key: s,
            iv: p,
            salt: o
          });
        }
      },
      C = o.PasswordBasedCipher = z.extend({
        cfg: z.cfg.extend({
          kdf: E
        }),
        encrypt: function (t, n, c, o) {
          var s = (o = this.cfg.extend(o)).kdf.execute(c, t.keySize, t.ivSize);
          o.iv = s.iv;
          var f = z.encrypt.call(this, t, n, s.key, o);
          return f.mixIn(s), f;
        },
        decrypt: function (t, n, c, o) {
          o = this.cfg.extend(o), n = this._parse(n, o.format);
          var s = o.kdf.execute(c, t.keySize, t.ivSize, n.salt);
          return o.iv = s.iv, z.decrypt.call(this, t, n, s.key, o);
        }
      });
  }();
}, "object" == typeof e ? m.exports = e = n(r(d[0]), r(d[1])) : "function" == typeof define && define.amd ? define(["./core", "./evpkdf"], n) : n(t.CryptoJS);

}
