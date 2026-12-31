var h0 = Object.defineProperty;
var u0 = (n, e) => {
  for (var t in e) h0(n, t, { get: e[t], enumerable: true });
};
var Sh = 0, jl = 1, bh = 2;
var An = 1, Eh = 2, Zn = 3, Bi = 0, Nt = 1, Pt = 2, ln = 0, Rn = 1, oi = 2, ec = 3, tc = 4, zo = 5;
var Cn = 100, wh = 101, Th = 102, Ah = 103, Rh = 104, Ch = 200, ko = 201, Ph = 202, Lh = 203, Ho = 204, xr = 205, Dh = 206, Ih = 207, Nh = 208, Fh = 209, Uh = 210, Oh = 211, Bh = 212, zh = 213, kh = 214, _s = 0, Ms = 1, ys = 2, Pn = 3, Ss = 4, bs = 5, Es = 6, ws = 7, Go = 0, Hh = 1, Gh = 2, Si = 0, Vo = 1, Wo = 2, Xo = 3, qo = 4, Yo = 5, Ko = 6, Zo = 7;
var ic = 300, bi = 301, Di = 302, vr = 303, _r = 304, cn = 1e3, Ci = 1001, Ts = 1002, wt = 1003, Jo = 1004;
var nc = 1005;
var qt = 1006, Vh = 1007;
var pi = 1008;
var Yt = 1009, $o = 1010, Qo = 1011, mn = 1012, Mr = 1013, si = 1014, Zt = 1015, Dt = 1016, yr = 1017, Sr = 1018, Yi = 1020, jo = 35902, ea = 35899, ta = 1021, ia = 1022, di = 1023, Ei = 1026, Pi = 1027, br = 1028, Er = 1029, Ii = 1030, wr = 1031;
var Tr = 1033, Ar = 33776, Rr = 33777, Cr = 33778, Pr = 33779, As = 35840, Rs = 35841, Cs = 35842, Ps = 35843, Ls = 36196, Ds = 37492, Is = 37496, Ns = 37488, Fs = 37489, Jn = 37490, Us = 37491, Os = 37808, Bs = 37809, zs = 37810, ks = 37811, Hs = 37812, Gs = 37813, Vs = 37814, Ws = 37815, Xs = 37816, qs = 37817, Ys = 37818, Ks = 37819, Zs = 37820, Js = 37821, $s = 36492, Qs = 36494, js = 36495, eo = 36283, to = 36284, $n = 36285, io = 36286;
var Wh = 3200;
var no = 0, Xh = 1, zi = "", kt = "srgb", Qn = "srgb-linear", jn = "linear", _t = "srgb";
var na = 7680;
var qh = 519, Yh = 512, Kh = 513, Zh = 514, ra = 515, Jh = 516, $h = 517, sa = 518, oa = 519, Qh = 35044, Ln = 35048;
var rc = "300 es", ai = 2e3, gn = 2001;
function eu(n) {
  for (let e = n.length - 1; e >= 0; --e) if (n[e] >= 65535) return true;
  return false;
}
var f0 = { Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array };
typeof Float16Array < "u" && (f0.Float16Array = Float16Array);
function Dr(n) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", n);
}
function tu() {
  let n = Dr("canvas");
  return n.style.display = "block", n;
}
var jh = {}, Lr = null;
function sc(...n) {
  let e = "THREE." + n.shift();
  Lr ? Lr("log", e, ...n) : console.log(e, ...n);
}
function iu(n) {
  let e = n[0];
  if (typeof e == "string" && e.startsWith("TSL:")) {
    let t = n[1];
    t && t.isStackTrace ? n[0] += " " + t.getLocation() : n[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
  }
  return n;
}
function Ie(...n) {
  n = iu(n);
  let e = "THREE." + n.shift();
  if (Lr) Lr("warn", e, ...n);
  else {
    let t = n[0];
    t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...n);
  }
}
function ft(...n) {
  n = iu(n);
  let e = "THREE." + n.shift();
  if (Lr) Lr("error", e, ...n);
  else {
    let t = n[0];
    t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...n);
  }
}
function li(...n) {
  let e = n.join(" ");
  e in jh || (jh[e] = true, Ie(...n));
}
function nu(n, e, t) {
  return new Promise(function(i, r) {
    function s() {
      switch (n.clientWaitSync(e, n.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case n.WAIT_FAILED:
          r();
          break;
        case n.TIMEOUT_EXPIRED:
          setTimeout(s, t);
          break;
        default:
          i();
      }
    }
    setTimeout(s, t);
  });
}
var ru = { [_s]: _s, [ys]: Es, [Ss]: Ss, [Pn]: bs, [Ms]: Ms, [Es]: ys, [ws]: ws, [bs]: Pn };
var mi = class {
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    let i = this._listeners;
    i[e] === void 0 && (i[e] = []), i[e].indexOf(t) === -1 && i[e].push(t);
  }
  hasEventListener(e, t) {
    let i = this._listeners;
    return i === void 0 ? false : i[e] !== void 0 && i[e].indexOf(t) !== -1;
  }
  removeEventListener(e, t) {
    let i = this._listeners;
    if (i === void 0) return;
    let r = i[e];
    if (r !== void 0) {
      let s = r.indexOf(t);
      s !== -1 && r.splice(s, 1);
    }
  }
  dispatchEvent(e) {
    let t = this._listeners;
    if (t === void 0) return;
    let i = t[e.type];
    if (i !== void 0) {
      e.target = this;
      let r = i.slice(0);
      for (let s = 0, o = r.length; s < o; s++) r[s].call(this, e);
      e.target = null;
    }
  }
};
var gi = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
var aa = Math.PI / 180, er = 180 / Math.PI;
function ki() {
  let n = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, i = Math.random() * 4294967295 | 0;
  return (gi[n & 255] + gi[n >> 8 & 255] + gi[n >> 16 & 255] + gi[n >> 24 & 255] + "-" + gi[e & 255] + gi[e >> 8 & 255] + "-" + gi[e >> 16 & 15 | 64] + gi[e >> 24 & 255] + "-" + gi[t & 63 | 128] + gi[t >> 8 & 255] + "-" + gi[t >> 16 & 255] + gi[t >> 24 & 255] + gi[i & 255] + gi[i >> 8 & 255] + gi[i >> 16 & 255] + gi[i >> 24 & 255]).toLowerCase();
}
function Qe(n, e, t) {
  return Math.max(e, Math.min(t, n));
}
function su(n, e) {
  return (n % e + e) % e;
}
function la(n, e, t) {
  return (1 - t) * n + t * e;
}
function ro(n) {
  return Math.pow(2, Math.floor(Math.log2(n)));
}
function ca(n) {
  switch (n.constructor) {
    case Uint32Array:
      return 4294967295;
    case Uint16Array:
      return 65535;
    case Uint8Array:
    case Uint8ClampedArray:
      return 255;
    case Int32Array:
      return 2147483647;
    case Int16Array:
      return 32767;
    case Int8Array:
      return 127;
    default:
      return;
  }
}
function ou(n, e) {
  if (e.constructor === Float32Array || typeof Float16Array < "u" && e.constructor === Float16Array) return n;
  let t = ca(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.max(n / t, -1);
}
function au(n, e) {
  if (e.constructor === Float32Array || typeof Float16Array < "u" && e.constructor === Float16Array) return n;
  let t = ca(e);
  if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
  return Math.round(n * t);
}
var $ = class {
  static {
    this.prototype.isVector2 = true;
  }
  constructor(e = 0, t = 0) {
    this.x = e, this.y = t;
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("THREE.Vector2: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    let t = this.x, i = this.y, r = e.elements;
    return this.x = r[0] * t + r[3] * i + r[6], this.y = r[1] * t + r[4] * i + r[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = Qe(this.x, e.x, t.x), this.y = Qe(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = Qe(this.x, e, t), this.y = Qe(this.y, e, t), this;
  }
  clampLength(e, t) {
    let i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(Qe(i, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e) {
    let t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    let i = this.dot(e) / t;
    return Math.acos(Qe(i, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    let t = this.x - e.x, i = this.y - e.y;
    return t * t + i * i;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  rotateAround(e, t) {
    let i = Math.cos(t), r = Math.sin(t), s = this.x - e.x, o = this.y - e.y;
    return this.x = s * i - o * r + e.x, this.y = s * r + o * i + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
};
var wi = class {
  constructor(e = 0, t = 0, i = 0, r = 1) {
    this.isQuaternion = true, this._x = e, this._y = t, this._z = i, this._w = r;
  }
  static slerpFlat(e, t, i, r, s, o, a) {
    let l = i[r + 0], c = i[r + 1], h = i[r + 2], f = i[r + 3], u = s[o + 0], p = s[o + 1], g = s[o + 2], x = s[o + 3];
    if (f !== x || l !== u || c !== p || h !== g) {
      let d = l * u + c * p + h * g + f * x;
      d < 0 && (u = -u, p = -p, g = -g, x = -x, d = -d);
      let m = 1 - a;
      if (d < 0.9995) {
        let _ = Math.acos(d), M = Math.sin(_);
        m = Math.sin(m * _) / M, a = Math.sin(a * _) / M, l = l * m + u * a, c = c * m + p * a, h = h * m + g * a, f = f * m + x * a;
      } else {
        l = l * m + u * a, c = c * m + p * a, h = h * m + g * a, f = f * m + x * a;
        let _ = 1 / Math.sqrt(l * l + c * c + h * h + f * f);
        l *= _, c *= _, h *= _, f *= _;
      }
    }
    e[t] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = f;
  }
  static multiplyQuaternionsFlat(e, t, i, r, s, o) {
    let a = i[r], l = i[r + 1], c = i[r + 2], h = i[r + 3], f = s[o], u = s[o + 1], p = s[o + 2], g = s[o + 3];
    return e[t] = a * g + h * f + l * p - c * u, e[t + 1] = l * g + h * u + c * f - a * p, e[t + 2] = c * g + h * p + a * u - l * f, e[t + 3] = h * g - a * f - l * u - c * p, e;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  set(e, t, i, r) {
    return this._x = e, this._y = t, this._z = i, this._w = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = true) {
    let i = e._x, r = e._y, s = e._z, o = e._order, a = Math.cos, l = Math.sin, c = a(i / 2), h = a(r / 2), f = a(s / 2), u = l(i / 2), p = l(r / 2), g = l(s / 2);
    switch (o) {
      case "XYZ":
        this._x = u * h * f + c * p * g, this._y = c * p * f - u * h * g, this._z = c * h * g + u * p * f, this._w = c * h * f - u * p * g;
        break;
      case "YXZ":
        this._x = u * h * f + c * p * g, this._y = c * p * f - u * h * g, this._z = c * h * g - u * p * f, this._w = c * h * f + u * p * g;
        break;
      case "ZXY":
        this._x = u * h * f - c * p * g, this._y = c * p * f + u * h * g, this._z = c * h * g + u * p * f, this._w = c * h * f - u * p * g;
        break;
      case "ZYX":
        this._x = u * h * f - c * p * g, this._y = c * p * f + u * h * g, this._z = c * h * g - u * p * f, this._w = c * h * f + u * p * g;
        break;
      case "YZX":
        this._x = u * h * f + c * p * g, this._y = c * p * f + u * h * g, this._z = c * h * g - u * p * f, this._w = c * h * f - u * p * g;
        break;
      case "XZY":
        this._x = u * h * f - c * p * g, this._y = c * p * f - u * h * g, this._z = c * h * g + u * p * f, this._w = c * h * f + u * p * g;
        break;
      default:
        Ie("Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return t === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    let i = t / 2, r = Math.sin(i);
    return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(i), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    let t = e.elements, i = t[0], r = t[4], s = t[8], o = t[1], a = t[5], l = t[9], c = t[2], h = t[6], f = t[10], u = i + a + f;
    if (u > 0) {
      let p = 0.5 / Math.sqrt(u + 1);
      this._w = 0.25 / p, this._x = (h - l) * p, this._y = (s - c) * p, this._z = (o - r) * p;
    } else if (i > a && i > f) {
      let p = 2 * Math.sqrt(1 + i - a - f);
      this._w = (h - l) / p, this._x = 0.25 * p, this._y = (r + o) / p, this._z = (s + c) / p;
    } else if (a > f) {
      let p = 2 * Math.sqrt(1 + a - i - f);
      this._w = (s - c) / p, this._x = (r + o) / p, this._y = 0.25 * p, this._z = (l + h) / p;
    } else {
      let p = 2 * Math.sqrt(1 + f - i - a);
      this._w = (o - r) / p, this._x = (s + c) / p, this._y = (l + h) / p, this._z = 0.25 * p;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let i = e.dot(t) + 1;
    return i < 1e-8 ? (i = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = i) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = i)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = i), this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(Qe(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    let i = this.angleTo(e);
    if (i === 0) return this;
    let r = Math.min(1, t / i);
    return this.slerp(e, r), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, t) {
    let i = e._x, r = e._y, s = e._z, o = e._w, a = t._x, l = t._y, c = t._z, h = t._w;
    return this._x = i * h + o * a + r * c - s * l, this._y = r * h + o * l + s * a - i * c, this._z = s * h + o * c + i * l - r * a, this._w = o * h - i * a - r * l - s * c, this._onChangeCallback(), this;
  }
  slerp(e, t) {
    let i = e._x, r = e._y, s = e._z, o = e._w, a = this.dot(e);
    a < 0 && (i = -i, r = -r, s = -s, o = -o, a = -a);
    let l = 1 - t;
    if (a < 0.9995) {
      let c = Math.acos(a), h = Math.sin(c);
      l = Math.sin(l * c) / h, t = Math.sin(t * c) / h, this._x = this._x * l + i * t, this._y = this._y * l + r * t, this._z = this._z * l + s * t, this._w = this._w * l + o * t, this._onChangeCallback();
    } else this._x = this._x * l + i * t, this._y = this._y * l + r * t, this._z = this._z * l + s * t, this._w = this._w * l + o * t, this.normalize();
    return this;
  }
  slerpQuaternions(e, t, i) {
    return this.copy(e).slerp(t, i);
  }
  random() {
    let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), i = Math.random(), r = Math.sqrt(1 - i), s = Math.sqrt(i);
    return this.set(r * Math.sin(e), r * Math.cos(e), s * Math.sin(t), s * Math.cos(t));
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
};
var C = class {
  static {
    this.prototype.isVector3 = true;
  }
  constructor(e = 0, t = 0, i = 0) {
    this.x = e, this.y = t, this.z = i;
  }
  set(e, t, i) {
    return i === void 0 && (i = this.z), this.x = e, this.y = t, this.z = i, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("THREE.Vector3: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  applyEuler(e) {
    return this.applyQuaternion(lu.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(lu.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    let t = this.x, i = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[3] * i + s[6] * r, this.y = s[1] * t + s[4] * i + s[7] * r, this.z = s[2] * t + s[5] * i + s[8] * r, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    let t = this.x, i = this.y, r = this.z, s = e.elements, o = 1 / (s[3] * t + s[7] * i + s[11] * r + s[15]);
    return this.x = (s[0] * t + s[4] * i + s[8] * r + s[12]) * o, this.y = (s[1] * t + s[5] * i + s[9] * r + s[13]) * o, this.z = (s[2] * t + s[6] * i + s[10] * r + s[14]) * o, this;
  }
  applyQuaternion(e) {
    let t = this.x, i = this.y, r = this.z, s = e.x, o = e.y, a = e.z, l = e.w, c = 2 * (o * r - a * i), h = 2 * (a * t - s * r), f = 2 * (s * i - o * t);
    return this.x = t + l * c + o * f - a * h, this.y = i + l * h + a * c - s * f, this.z = r + l * f + s * h - o * c, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    let t = this.x, i = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[4] * i + s[8] * r, this.y = s[1] * t + s[5] * i + s[9] * r, this.z = s[2] * t + s[6] * i + s[10] * r, this.normalize();
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  clamp(e, t) {
    return this.x = Qe(this.x, e.x, t.x), this.y = Qe(this.y, e.y, t.y), this.z = Qe(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = Qe(this.x, e, t), this.y = Qe(this.y, e, t), this.z = Qe(this.z, e, t), this;
  }
  clampLength(e, t) {
    let i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(Qe(i, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this.z = e.z + (t.z - e.z) * i, this;
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, t) {
    let i = e.x, r = e.y, s = e.z, o = t.x, a = t.y, l = t.z;
    return this.x = r * l - s * a, this.y = s * o - i * l, this.z = i * a - r * o, this;
  }
  projectOnVector(e) {
    let t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    let i = e.dot(this) / t;
    return this.copy(e).multiplyScalar(i);
  }
  projectOnPlane(e) {
    return oc.copy(this).projectOnVector(e), this.sub(oc);
  }
  reflect(e) {
    return this.sub(oc.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    let t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    let i = this.dot(e) / t;
    return Math.acos(Qe(i, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    let t = this.x - e.x, i = this.y - e.y, r = this.z - e.z;
    return t * t + i * i + r * r;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, i) {
    let r = Math.sin(t) * e;
    return this.x = r * Math.sin(i), this.y = Math.cos(t) * e, this.z = r * Math.cos(i), this;
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, t, i) {
    return this.x = e * Math.sin(t), this.y = i, this.z = e * Math.cos(t), this;
  }
  setFromMatrixPosition(e) {
    let t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  setFromMatrixScale(e) {
    let t = this.setFromMatrixColumn(e, 0).length(), i = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = i, this.z = r, this;
  }
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    let e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, i = Math.sqrt(1 - t * t);
    return this.x = i * Math.cos(e), this.y = t, this.z = i * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}, oc = new C(), lu = new wi();
var Ge = class {
  static {
    this.prototype.isMatrix3 = true;
  }
  constructor(e, t, i, r, s, o, a, l, c) {
    this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, i, r, s, o, a, l, c);
  }
  set(e, t, i, r, s, o, a, l, c) {
    let h = this.elements;
    return h[0] = e, h[1] = r, h[2] = a, h[3] = t, h[4] = s, h[5] = l, h[6] = i, h[7] = o, h[8] = c, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(e) {
    let t = this.elements, i = e.elements;
    return t[0] = i[0], t[1] = i[1], t[2] = i[2], t[3] = i[3], t[4] = i[4], t[5] = i[5], t[6] = i[6], t[7] = i[7], t[8] = i[8], this;
  }
  extractBasis(e, t, i) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), i.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e) {
    let t = e.elements;
    return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    let i = e.elements, r = t.elements, s = this.elements, o = i[0], a = i[3], l = i[6], c = i[1], h = i[4], f = i[7], u = i[2], p = i[5], g = i[8], x = r[0], d = r[3], m = r[6], _ = r[1], M = r[4], y = r[7], T = r[2], S = r[5], v = r[8];
    return s[0] = o * x + a * _ + l * T, s[3] = o * d + a * M + l * S, s[6] = o * m + a * y + l * v, s[1] = c * x + h * _ + f * T, s[4] = c * d + h * M + f * S, s[7] = c * m + h * y + f * v, s[2] = u * x + p * _ + g * T, s[5] = u * d + p * M + g * S, s[8] = u * m + p * y + g * v, this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    let e = this.elements, t = e[0], i = e[1], r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8];
    return t * o * h - t * a * c - i * s * h + i * a * l + r * s * c - r * o * l;
  }
  invert() {
    let e = this.elements, t = e[0], i = e[1], r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8], f = h * o - a * c, u = a * l - h * s, p = c * s - o * l, g = t * f + i * u + r * p;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let x = 1 / g;
    return e[0] = f * x, e[1] = (r * c - h * i) * x, e[2] = (a * i - r * o) * x, e[3] = u * x, e[4] = (h * t - r * l) * x, e[5] = (r * s - a * t) * x, e[6] = p * x, e[7] = (i * l - c * t) * x, e[8] = (o * t - i * s) * x, this;
  }
  transpose() {
    let e, t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    let t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  setUvTransform(e, t, i, r, s, o, a) {
    let l = Math.cos(s), c = Math.sin(s);
    return this.set(i * l, i * c, -i * (l * o + c * a) + o + e, -r * c, r * l, -r * (-c * o + l * a) + a + t, 0, 0, 1), this;
  }
  scale(e, t) {
    return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(ac.makeScale(e, t)), this;
  }
  rotate(e) {
    return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(ac.makeRotation(-e)), this;
  }
  translate(e, t) {
    return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(ac.makeTranslation(e, t)), this;
  }
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
  }
  makeRotation(e) {
    let t = Math.cos(e), i = Math.sin(e);
    return this.set(t, -i, 0, i, t, 0, 0, 0, 1), this;
  }
  makeScale(e, t) {
    return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
  }
  equals(e) {
    let t = this.elements, i = e.elements;
    for (let r = 0; r < 9; r++) if (t[r] !== i[r]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let i = 0; i < 9; i++) this.elements[i] = e[i + t];
    return this;
  }
  toArray(e = [], t = 0) {
    let i = this.elements;
    return e[t] = i[0], e[t + 1] = i[1], e[t + 2] = i[2], e[t + 3] = i[3], e[t + 4] = i[4], e[t + 5] = i[5], e[t + 6] = i[6], e[t + 7] = i[7], e[t + 8] = i[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}, ac = new Ge();
var cu = new Ge().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), hu = new Ge().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function p0() {
  let n = { enabled: true, workingColorSpace: Qn, spaces: {}, convert: function(r, s, o) {
    return this.enabled === false || s === o || !s || !o || (this.spaces[s].transfer === _t && (r.r = Ki(r.r), r.g = Ki(r.g), r.b = Ki(r.b)), this.spaces[s].primaries !== this.spaces[o].primaries && (r.applyMatrix3(this.spaces[s].toXYZ), r.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === _t && (r.r = tr(r.r), r.g = tr(r.g), r.b = tr(r.b))), r;
  }, workingToColorSpace: function(r, s) {
    return this.convert(r, this.workingColorSpace, s);
  }, colorSpaceToWorking: function(r, s) {
    return this.convert(r, s, this.workingColorSpace);
  }, getPrimaries: function(r) {
    return this.spaces[r].primaries;
  }, getTransfer: function(r) {
    return r === zi ? jn : this.spaces[r].transfer;
  }, getToneMappingMode: function(r) {
    return this.spaces[r].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(r, s = this.workingColorSpace) {
    return r.fromArray(this.spaces[s].luminanceCoefficients);
  }, define: function(r) {
    Object.assign(this.spaces, r);
  }, _getMatrix: function(r, s, o) {
    return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ);
  }, _getDrawingBufferColorSpace: function(r) {
    return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(r = this.workingColorSpace) {
    return this.spaces[r].workingColorSpaceConfig.unpackColorSpace;
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], i = [0.3127, 0.329];
  return n.define({ [Qn]: { primaries: e, whitePoint: i, transfer: jn, toXYZ: cu, fromXYZ: hu, luminanceCoefficients: t, workingColorSpaceConfig: { unpackColorSpace: kt }, outputColorSpaceConfig: { drawingBufferColorSpace: kt } }, [kt]: { primaries: e, whitePoint: i, transfer: _t, toXYZ: cu, fromXYZ: hu, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: kt } } }), n;
}
var st = p0();
function Ki(n) {
  return n < 0.04045 ? n * 0.0773993808 : Math.pow(n * 0.9478672986 + 0.0521327014, 2.4);
}
function tr(n) {
  return n < 31308e-7 ? n * 12.92 : 1.055 * Math.pow(n, 0.41666) - 0.055;
}
var Ir, ha = class {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let i;
    if (e instanceof HTMLCanvasElement) i = e;
    else {
      Ir === void 0 && (Ir = Dr("canvas")), Ir.width = e.width, Ir.height = e.height;
      let r = Ir.getContext("2d");
      e instanceof ImageData ? r.putImageData(e, 0, 0) : r.drawImage(e, 0, 0, e.width, e.height), i = Ir;
    }
    return i.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      let t = Dr("canvas");
      t.width = e.width, t.height = e.height;
      let i = t.getContext("2d");
      i.drawImage(e, 0, 0, e.width, e.height);
      let r = i.getImageData(0, 0, e.width, e.height), s = r.data;
      for (let o = 0; o < s.length; o++) s[o] = Ki(s[o] / 255) * 255;
      return i.putImageData(r, 0, 0), t;
    } else if (e.data) {
      let t = e.data.slice(0);
      for (let i = 0; i < t.length; i++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[i] = Math.floor(Ki(t[i] / 255) * 255) : t[i] = Ki(t[i]);
      return { data: t, width: e.width, height: e.height };
    } else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
};
var d0 = 0, Dn = class {
  constructor(e = null) {
    this.isTextureSource = true, Object.defineProperty(this, "id", { value: d0++ }), this.uuid = ki(), this.data = e, this.dataReady = true, this.version = 0;
  }
  getSize(e) {
    let t = this.data;
    return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : typeof VideoFrame < "u" && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : t !== null ? e.set(t.width || 0, t.height || 0, t.depth || 0) : e.set(0, 0, 0), e;
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
    let i = { uuid: this.uuid, url: "" }, r = this.data;
    if (r !== null) {
      let s;
      if (Array.isArray(r)) {
        s = [];
        for (let o = 0, a = r.length; o < a; o++) r[o].isDataTexture ? s.push(lc(r[o].image)) : s.push(lc(r[o]));
      } else s = lc(r);
      i.url = s;
    }
    return t || (e.images[this.uuid] = i), i;
  }
};
function lc(n) {
  return typeof HTMLImageElement < "u" && n instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && n instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && n instanceof ImageBitmap ? ha.getDataURL(n) : n.data ? { data: Array.from(n.data), width: n.width, height: n.height, type: n.data.constructor.name } : (Ie("Texture: Unable to serialize Texture."), {});
}
var m0 = 0, cc = new C(), Ht = class n extends mi {
  constructor(e = n.DEFAULT_IMAGE, t = n.DEFAULT_MAPPING, i = Ci, r = Ci, s = qt, o = pi, a = di, l = Yt, c = n.DEFAULT_ANISOTROPY, h = zi) {
    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: m0++ }), this.uuid = ki(), this.name = "", this.source = new Dn(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = i, this.wrapT = r, this.magFilter = s, this.minFilter = o, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = l, this.offset = new $(0, 0), this.repeat = new $(1, 1), this.center = new $(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Ge(), this.generateMipmaps = true, this.mipmapsAutoUpdate = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = false, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = false, this.normalized = false;
  }
  get width() {
    return this.source.getSize(cc).x;
  }
  get height() {
    return this.source.getSize(cc).y;
  }
  get depth() {
    return this.source.getSize(cc).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.mipmapsAutoUpdate = e.mipmapsAutoUpdate, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isPMREMTexture = e.isPMREMTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = true, this;
  }
  setValues(e) {
    for (let t in e) {
      let i = e[t];
      if (i === void 0) {
        Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      let r = this[t];
      if (r === void 0) {
        Ie(`Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      r && i && r.isVector2 && i.isVector2 || r && i && r.isVector3 && i.isVector3 || r && i && r.isMatrix3 && i.isMatrix3 ? r.copy(i) : this[t] = i;
    }
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
    let i = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(e).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, normalized: this.normalized, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, mipmapsAutoUpdate: this.mipmapsAutoUpdate, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (i.userData = this.userData), t || (e.textures[this.uuid] = i), i;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== ic) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
      case cn:
        e.x = e.x - Math.floor(e.x);
        break;
      case Ci:
        e.x = e.x < 0 ? 0 : 1;
        break;
      case Ts:
        Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
        break;
    }
    if (e.y < 0 || e.y > 1) switch (this.wrapT) {
      case cn:
        e.y = e.y - Math.floor(e.y);
        break;
      case Ci:
        e.y = e.y < 0 ? 0 : 1;
        break;
      case Ts:
        Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
        break;
    }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  set needsUpdate(e) {
    e === true && (this.version++, this.source.needsUpdate = true);
  }
  set needsPMREMUpdate(e) {
    e === true && this.pmremVersion++;
  }
};
Ht.DEFAULT_IMAGE = null;
Ht.DEFAULT_MAPPING = ic;
Ht.DEFAULT_ANISOTROPY = 1;
var pt = class {
  static {
    this.prototype.isVector4 = true;
  }
  constructor(e = 0, t = 0, i = 0, r = 1) {
    this.x = e, this.y = t, this.z = i, this.w = r;
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, t, i, r) {
    return this.x = e, this.y = t, this.z = i, this.w = r, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setW(e) {
    return this.w = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("THREE.Vector4: index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  applyMatrix4(e) {
    let t = this.x, i = this.y, r = this.z, s = this.w, o = e.elements;
    return this.x = o[0] * t + o[4] * i + o[8] * r + o[12] * s, this.y = o[1] * t + o[5] * i + o[9] * r + o[13] * s, this.z = o[2] * t + o[6] * i + o[10] * r + o[14] * s, this.w = o[3] * t + o[7] * i + o[11] * r + o[15] * s, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    let t = Qe(e.w, -1, 1);
    this.w = 2 * Math.acos(t);
    let i = Math.sqrt(1 - t * t);
    return i < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / i, this.y = e.y / i, this.z = e.z / i), this;
  }
  setAxisAngleFromRotationMatrix(e) {
    let t, i, r, s, l = e.elements, c = l[0], h = l[4], f = l[8], u = l[1], p = l[5], g = l[9], x = l[2], d = l[6], m = l[10];
    if (Math.abs(h - u) < 0.01 && Math.abs(f - x) < 0.01 && Math.abs(g - d) < 0.01) {
      if (Math.abs(h + u) < 0.1 && Math.abs(f + x) < 0.1 && Math.abs(g + d) < 0.1 && Math.abs(c + p + m - 3) < 0.1) return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      let M = (c + 1) / 2, y = (p + 1) / 2, T = (m + 1) / 2, S = (h + u) / 4, v = (f + x) / 4, E = (g + d) / 4;
      return M > y && M > T ? M < 0.01 ? (i = 0, r = 0.707106781, s = 0.707106781) : (i = Math.sqrt(M), r = S / i, s = v / i) : y > T ? y < 0.01 ? (i = 0.707106781, r = 0, s = 0.707106781) : (r = Math.sqrt(y), i = S / r, s = E / r) : T < 0.01 ? (i = 0.707106781, r = 0.707106781, s = 0) : (s = Math.sqrt(T), i = v / s, r = E / s), this.set(i, r, s, t), this;
    }
    let _ = Math.sqrt((d - g) * (d - g) + (f - x) * (f - x) + (u - h) * (u - h));
    return Math.abs(_) < 1e-3 && (_ = 1), this.x = (d - g) / _, this.y = (f - x) / _, this.z = (u - h) / _, this.w = Math.acos((c + p + m - 1) / 2), this;
  }
  setFromMatrixPosition(e) {
    let t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  clamp(e, t) {
    return this.x = Qe(this.x, e.x, t.x), this.y = Qe(this.y, e.y, t.y), this.z = Qe(this.z, e.z, t.z), this.w = Qe(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = Qe(this.x, e, t), this.y = Qe(this.y, e, t), this.z = Qe(this.z, e, t), this.w = Qe(this.w, e, t), this;
  }
  clampLength(e, t) {
    let i = this.length();
    return this.divideScalar(i || 1).multiplyScalar(Qe(i, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  lerpVectors(e, t, i) {
    return this.x = e.x + (t.x - e.x) * i, this.y = e.y + (t.y - e.y) * i, this.z = e.z + (t.z - e.z) * i, this.w = e.w + (t.w - e.w) * i, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
};
var ua = class extends mi {
  constructor(e = 1, t = 1, i = {}) {
    super(), i = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: qt, depthBuffer: true, stencilBuffer: false, resolveColorBuffer: true, resolveDepthBuffer: true, resolveStencilBuffer: true, storeMultisampledColorBuffer: true, storeMultisampledDepthBuffer: true, storeMultisampledStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false, useArrayDepthTexture: false }, i), this.isRenderTarget = true, this.width = e, this.height = t, this.depth = i.depth, this.scissor = new pt(0, 0, e, t), this.scissorTest = false, this.viewport = new pt(0, 0, e, t), this.textures = [];
    let r = i.count;
    for (let s = 0; s < r; s++) this.textures[s] = new Ht({ width: e, height: t, depth: i.depth }), this.textures[s].isRenderTargetTexture = true, this.textures[s].renderTarget = this;
    this._setTextureOptions(i), this.depthBuffer = i.depthBuffer, this.stencilBuffer = i.stencilBuffer, this.resolveColorBuffer = i.resolveColorBuffer, this.resolveDepthBuffer = i.resolveDepthBuffer, this.resolveStencilBuffer = i.resolveStencilBuffer, this.storeMultisampledColorBuffer = i.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = i.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = i.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = i.depthTexture, this.samples = i.samples, this.multiview = i.multiview, this.useArrayDepthTexture = i.useArrayDepthTexture;
  }
  _setTextureOptions(e = {}) {
    let t = { minFilter: qt, generateMipmaps: false, flipY: false, internalFormat: null };
    e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.mipmapsAutoUpdate !== void 0 && (t.mipmapsAutoUpdate = e.mipmapsAutoUpdate), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
    for (let i = 0; i < this.textures.length; i++) this.textures[i].setValues(t);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), e !== null && e.renderTarget === null && (e.renderTarget = this), this._depthTexture = e;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(e, t, i = 1) {
    if (this.width !== e || this.height !== t || this.depth !== i) {
      this.width = e, this.height = t, this.depth = i;
      for (let s = 0, o = this.textures.length; s < o; s++) {
        let a = this.textures[s], l = a.images ? a.images[0] : a.image;
        l.width = e, l.height = t, l.depth = i, a.isData3DTexture !== true && (a.isArrayTexture = l.depth > 1);
      }
      let r = this._depthTexture;
      this.textures.length === 0 && r !== null && r.renderTarget === this && (r.image.width = e, r.image.height = t, r.image.depth = i), this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let t = 0, i = e.textures.length; t < i; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = true, this.textures[t].renderTarget = this;
      let r = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new Dn(r);
    }
    if (this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveColorBuffer = e.resolveColorBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer, e.depthTexture !== null) if (e.depthTexture.renderTarget === e) {
      let t = e.depthTexture.clone();
      t.renderTarget = null, this.depthTexture = t;
    } else this.depthTexture = e.depthTexture;
    else this.depthTexture = null;
    return this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
};
var Ft = class extends ua {
  constructor(e = 1, t = 1, i = {}) {
    super(e, t, i), this.isWebGLRenderTarget = true;
  }
};
var Nr = class extends Ht {
  constructor(e = null, t = 1, i = 1, r = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: e, width: t, height: i, depth: r }, this.magFilter = wt, this.minFilter = wt, this.wrapR = Ci, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  copy(e) {
    return super.copy(e), this.wrapR = e.wrapR, this;
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
};
var fa = class extends Ht {
  constructor(e = null, t = 1, i = 1, r = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: e, width: t, height: i, depth: r }, this.magFilter = wt, this.minFilter = wt, this.wrapR = Ci, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
  copy(e) {
    return super.copy(e), this.wrapR = e.wrapR, this;
  }
};
var Pe = class n {
  static {
    this.prototype.isMatrix4 = true;
  }
  constructor(e, t, i, r, s, o, a, l, c, h, f, u, p, g, x, d) {
    this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, i, r, s, o, a, l, c, h, f, u, p, g, x, d);
  }
  set(e, t, i, r, s, o, a, l, c, h, f, u, p, g, x, d) {
    let m = this.elements;
    return m[0] = e, m[4] = t, m[8] = i, m[12] = r, m[1] = s, m[5] = o, m[9] = a, m[13] = l, m[2] = c, m[6] = h, m[10] = f, m[14] = u, m[3] = p, m[7] = g, m[11] = x, m[15] = d, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new n().fromArray(this.elements);
  }
  copy(e) {
    let t = this.elements, i = e.elements;
    return t[0] = i[0], t[1] = i[1], t[2] = i[2], t[3] = i[3], t[4] = i[4], t[5] = i[5], t[6] = i[6], t[7] = i[7], t[8] = i[8], t[9] = i[9], t[10] = i[10], t[11] = i[11], t[12] = i[12], t[13] = i[13], t[14] = i[14], t[15] = i[15], this;
  }
  copyPosition(e) {
    let t = this.elements, i = e.elements;
    return t[12] = i[12], t[13] = i[13], t[14] = i[14], this;
  }
  setFromMatrix3(e) {
    let t = e.elements;
    return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(e, t, i) {
    return this.determinantAffine() === 0 ? (e.set(1, 0, 0), t.set(0, 1, 0), i.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), i.setFromMatrixColumn(this, 2), this);
  }
  makeBasis(e, t, i) {
    return this.set(e.x, t.x, i.x, 0, e.y, t.y, i.y, 0, e.z, t.z, i.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(e) {
    if (e.determinantAffine() === 0) return this.identity();
    let t = this.elements, i = e.elements, r = 1 / Fr.setFromMatrixColumn(e, 0).length(), s = 1 / Fr.setFromMatrixColumn(e, 1).length(), o = 1 / Fr.setFromMatrixColumn(e, 2).length();
    return t[0] = i[0] * r, t[1] = i[1] * r, t[2] = i[2] * r, t[3] = 0, t[4] = i[4] * s, t[5] = i[5] * s, t[6] = i[6] * s, t[7] = 0, t[8] = i[8] * o, t[9] = i[9] * o, t[10] = i[10] * o, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    let t = this.elements, i = e.x, r = e.y, s = e.z, o = Math.cos(i), a = Math.sin(i), l = Math.cos(r), c = Math.sin(r), h = Math.cos(s), f = Math.sin(s);
    if (e.order === "XYZ") {
      let u = o * h, p = o * f, g = a * h, x = a * f;
      t[0] = l * h, t[4] = -l * f, t[8] = c, t[1] = p + g * c, t[5] = u - x * c, t[9] = -a * l, t[2] = x - u * c, t[6] = g + p * c, t[10] = o * l;
    } else if (e.order === "YXZ") {
      let u = l * h, p = l * f, g = c * h, x = c * f;
      t[0] = u + x * a, t[4] = g * a - p, t[8] = o * c, t[1] = o * f, t[5] = o * h, t[9] = -a, t[2] = p * a - g, t[6] = x + u * a, t[10] = o * l;
    } else if (e.order === "ZXY") {
      let u = l * h, p = l * f, g = c * h, x = c * f;
      t[0] = u - x * a, t[4] = -o * f, t[8] = g + p * a, t[1] = p + g * a, t[5] = o * h, t[9] = x - u * a, t[2] = -o * c, t[6] = a, t[10] = o * l;
    } else if (e.order === "ZYX") {
      let u = o * h, p = o * f, g = a * h, x = a * f;
      t[0] = l * h, t[4] = g * c - p, t[8] = u * c + x, t[1] = l * f, t[5] = x * c + u, t[9] = p * c - g, t[2] = -c, t[6] = a * l, t[10] = o * l;
    } else if (e.order === "YZX") {
      let u = o * l, p = o * c, g = a * l, x = a * c;
      t[0] = l * h, t[4] = x - u * f, t[8] = g * f + p, t[1] = f, t[5] = o * h, t[9] = -a * h, t[2] = -c * h, t[6] = p * f + g, t[10] = u - x * f;
    } else if (e.order === "XZY") {
      let u = o * l, p = o * c, g = a * l, x = a * c;
      t[0] = l * h, t[4] = -f, t[8] = c * h, t[1] = u * f + x, t[5] = o * h, t[9] = p * f - g, t[2] = g * f - p, t[6] = a * h, t[10] = x * f + u;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(g0, e, x0);
  }
  lookAt(e, t, i) {
    let r = this.elements;
    return Ni.subVectors(e, t), Ni.lengthSq() === 0 && (Ni.z = 1), Ni.normalize(), In.crossVectors(i, Ni), In.lengthSq() === 0 && (Math.abs(i.z) === 1 ? Ni.x += 1e-4 : Ni.z += 1e-4, Ni.normalize(), In.crossVectors(i, Ni)), In.normalize(), pa.crossVectors(Ni, In), r[0] = In.x, r[4] = pa.x, r[8] = Ni.x, r[1] = In.y, r[5] = pa.y, r[9] = Ni.y, r[2] = In.z, r[6] = pa.z, r[10] = Ni.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    let i = e.elements, r = t.elements, s = this.elements, o = i[0], a = i[4], l = i[8], c = i[12], h = i[1], f = i[5], u = i[9], p = i[13], g = i[2], x = i[6], d = i[10], m = i[14], _ = i[3], M = i[7], y = i[11], T = i[15], S = r[0], v = r[4], E = r[8], P = r[12], A = r[1], I = r[5], O = r[9], N = r[13], B = r[2], z = r[6], Z = r[10], k = r[14], ie = r[3], q = r[7], ne = r[11], H = r[15];
    return s[0] = o * S + a * A + l * B + c * ie, s[4] = o * v + a * I + l * z + c * q, s[8] = o * E + a * O + l * Z + c * ne, s[12] = o * P + a * N + l * k + c * H, s[1] = h * S + f * A + u * B + p * ie, s[5] = h * v + f * I + u * z + p * q, s[9] = h * E + f * O + u * Z + p * ne, s[13] = h * P + f * N + u * k + p * H, s[2] = g * S + x * A + d * B + m * ie, s[6] = g * v + x * I + d * z + m * q, s[10] = g * E + x * O + d * Z + m * ne, s[14] = g * P + x * N + d * k + m * H, s[3] = _ * S + M * A + y * B + T * ie, s[7] = _ * v + M * I + y * z + T * q, s[11] = _ * E + M * O + y * Z + T * ne, s[15] = _ * P + M * N + y * k + T * H, this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    let e = this.elements, t = e[0], i = e[4], r = e[8], s = e[12], o = e[1], a = e[5], l = e[9], c = e[13], h = e[2], f = e[6], u = e[10], p = e[14], g = e[3], x = e[7], d = e[11], m = e[15], _ = l * p - c * u, M = a * p - c * f, y = a * u - l * f, T = o * p - c * h, S = o * u - l * h, v = o * f - a * h;
    return t * (x * _ - d * M + m * y) - i * (g * _ - d * T + m * S) + r * (g * M - x * T + m * v) - s * (g * y - x * S + d * v);
  }
  determinantAffine() {
    let e = this.elements, t = e[0], i = e[4], r = e[8], s = e[1], o = e[5], a = e[9], l = e[2], c = e[6], h = e[10];
    return t * (o * h - a * c) - i * (s * h - a * l) + r * (s * c - o * l);
  }
  transpose() {
    let e = this.elements, t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, i) {
    let r = this.elements;
    return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = i), this;
  }
  invert() {
    let e = this.elements, t = e[0], i = e[1], r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8], f = e[9], u = e[10], p = e[11], g = e[12], x = e[13], d = e[14], m = e[15], _ = t * a - i * o, M = t * l - r * o, y = t * c - s * o, T = i * l - r * a, S = i * c - s * a, v = r * c - s * l, E = h * x - f * g, P = h * d - u * g, A = h * m - p * g, I = f * d - u * x, O = f * m - p * x, N = u * m - p * d, B = _ * N - M * O + y * I + T * A - S * P + v * E;
    if (B === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let z = 1 / B;
    return e[0] = (a * N - l * O + c * I) * z, e[1] = (r * O - i * N - s * I) * z, e[2] = (x * v - d * S + m * T) * z, e[3] = (u * S - f * v - p * T) * z, e[4] = (l * A - o * N - c * P) * z, e[5] = (t * N - r * A + s * P) * z, e[6] = (d * y - g * v - m * M) * z, e[7] = (h * v - u * y + p * M) * z, e[8] = (o * O - a * A + c * E) * z, e[9] = (i * A - t * O - s * E) * z, e[10] = (g * S - x * y + m * _) * z, e[11] = (f * y - h * S - p * _) * z, e[12] = (a * P - o * I - l * E) * z, e[13] = (t * I - i * P + r * E) * z, e[14] = (x * M - g * T - d * _) * z, e[15] = (h * T - f * M + u * _) * z, this;
  }
  scale(e) {
    let t = this.elements, i = e.x, r = e.y, s = e.z;
    return t[0] *= i, t[4] *= r, t[8] *= s, t[1] *= i, t[5] *= r, t[9] *= s, t[2] *= i, t[6] *= r, t[10] *= s, t[3] *= i, t[7] *= r, t[11] *= s, this;
  }
  getMaxScaleOnAxis() {
    let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], i = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, i, r));
  }
  makeTranslation(e, t, i) {
    return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, i, 0, 0, 0, 1), this;
  }
  makeRotationX(e) {
    let t = Math.cos(e), i = Math.sin(e);
    return this.set(1, 0, 0, 0, 0, t, -i, 0, 0, i, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(e) {
    let t = Math.cos(e), i = Math.sin(e);
    return this.set(t, 0, i, 0, 0, 1, 0, 0, -i, 0, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(e) {
    let t = Math.cos(e), i = Math.sin(e);
    return this.set(t, -i, 0, 0, i, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(e, t) {
    let i = Math.cos(t), r = Math.sin(t), s = 1 - i, o = e.x, a = e.y, l = e.z, c = s * o, h = s * a;
    return this.set(c * o + i, c * a - r * l, c * l + r * a, 0, c * a + r * l, h * a + i, h * l - r * o, 0, c * l - r * a, h * l + r * o, s * l * l + i, 0, 0, 0, 0, 1), this;
  }
  makeScale(e, t, i) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, i, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, i, r, s, o) {
    return this.set(1, i, s, 0, e, 1, o, 0, t, r, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, i) {
    let r = this.elements, s = t._x, o = t._y, a = t._z, l = t._w, c = s + s, h = o + o, f = a + a, u = s * c, p = s * h, g = s * f, x = o * h, d = o * f, m = a * f, _ = l * c, M = l * h, y = l * f, T = i.x, S = i.y, v = i.z;
    return r[0] = (1 - (x + m)) * T, r[1] = (p + y) * T, r[2] = (g - M) * T, r[3] = 0, r[4] = (p - y) * S, r[5] = (1 - (u + m)) * S, r[6] = (d + _) * S, r[7] = 0, r[8] = (g + M) * v, r[9] = (d - _) * v, r[10] = (1 - (u + x)) * v, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
  }
  decompose(e, t, i) {
    let r = this.elements;
    e.x = r[12], e.y = r[13], e.z = r[14];
    let s = this.determinantAffine();
    if (s === 0) return i.set(1, 1, 1), t.identity(), this;
    let o = Fr.set(r[0], r[1], r[2]).length(), a = Fr.set(r[4], r[5], r[6]).length(), l = Fr.set(r[8], r[9], r[10]).length();
    s < 0 && (o = -o), Zi.copy(this);
    let c = 1 / o, h = 1 / a, f = 1 / l;
    return Zi.elements[0] *= c, Zi.elements[1] *= c, Zi.elements[2] *= c, Zi.elements[4] *= h, Zi.elements[5] *= h, Zi.elements[6] *= h, Zi.elements[8] *= f, Zi.elements[9] *= f, Zi.elements[10] *= f, t.setFromRotationMatrix(Zi), i.x = o, i.y = a, i.z = l, this;
  }
  makePerspective(e, t, i, r, s, o, a = ai, l = false) {
    let c = this.elements, h = 2 * s / (t - e), f = 2 * s / (i - r), u = (t + e) / (t - e), p = (i + r) / (i - r), g, x;
    if (l) g = s / (o - s), x = o * s / (o - s);
    else if (a === ai) g = -(o + s) / (o - s), x = -2 * o * s / (o - s);
    else if (a === gn) g = -o / (o - s), x = -o * s / (o - s);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return c[0] = h, c[4] = 0, c[8] = u, c[12] = 0, c[1] = 0, c[5] = f, c[9] = p, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = g, c[14] = x, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  makeOrthographic(e, t, i, r, s, o, a = ai, l = false) {
    let c = this.elements, h = 2 / (t - e), f = 2 / (i - r), u = -(t + e) / (t - e), p = -(i + r) / (i - r), g, x;
    if (l) g = 1 / (o - s), x = o / (o - s);
    else if (a === ai) g = -2 / (o - s), x = -(o + s) / (o - s);
    else if (a === gn) g = -1 / (o - s), x = -s / (o - s);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return c[0] = h, c[4] = 0, c[8] = 0, c[12] = u, c[1] = 0, c[5] = f, c[9] = 0, c[13] = p, c[2] = 0, c[6] = 0, c[10] = g, c[14] = x, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
  }
  equals(e) {
    let t = this.elements, i = e.elements;
    for (let r = 0; r < 16; r++) if (t[r] !== i[r]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let i = 0; i < 16; i++) this.elements[i] = e[i + t];
    return this;
  }
  toArray(e = [], t = 0) {
    let i = this.elements;
    return e[t] = i[0], e[t + 1] = i[1], e[t + 2] = i[2], e[t + 3] = i[3], e[t + 4] = i[4], e[t + 5] = i[5], e[t + 6] = i[6], e[t + 7] = i[7], e[t + 8] = i[8], e[t + 9] = i[9], e[t + 10] = i[10], e[t + 11] = i[11], e[t + 12] = i[12], e[t + 13] = i[13], e[t + 14] = i[14], e[t + 15] = i[15], e;
  }
}, Fr = new C(), Zi = new Pe(), g0 = new C(0, 0, 0), x0 = new C(1, 1, 1), In = new C(), pa = new C(), Ni = new C();
var uu = new Pe(), fu = new wi(), Ti = class n {
  constructor(e = 0, t = 0, i = 0, r = n.DEFAULT_ORDER) {
    this.isEuler = true, this._x = e, this._y = t, this._z = i, this._order = r;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  set(e, t, i, r = this._order) {
    return this._x = e, this._y = t, this._z = i, this._order = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, i = true) {
    let r = e.elements, s = r[0], o = r[4], a = r[8], l = r[1], c = r[5], h = r[9], f = r[2], u = r[6], p = r[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(Qe(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-h, p), this._z = Math.atan2(-o, s)) : (this._x = Math.atan2(u, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Qe(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(a, p), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-f, s), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Qe(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(-f, p), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(l, s));
        break;
      case "ZYX":
        this._y = Math.asin(-Qe(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._x = Math.atan2(u, p), this._z = Math.atan2(l, s)) : (this._x = 0, this._z = Math.atan2(-o, c));
        break;
      case "YZX":
        this._z = Math.asin(Qe(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-f, s)) : (this._x = 0, this._y = Math.atan2(a, p));
        break;
      case "XZY":
        this._z = Math.asin(-Qe(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(u, c), this._y = Math.atan2(a, s)) : (this._x = Math.atan2(-h, p), this._y = 0);
        break;
      default:
        Ie("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, i === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, i) {
    return uu.makeRotationFromQuaternion(e), this.setFromRotationMatrix(uu, t, i);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return fu.setFromEuler(this), this.setFromQuaternion(fu, e);
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
};
Ti.DEFAULT_ORDER = "XYZ";
var Ur = class {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
};
var v0 = 0, pu = new C(), Or = new wi(), xn = new Pe(), da = new C(), so = new C(), _0 = new C(), M0 = new wi(), du = new C(1, 0, 0), mu = new C(0, 1, 0), gu = new C(0, 0, 1), xu = { type: "added" }, y0 = { type: "removed" }, Br = { type: "childadded", child: null }, hc = { type: "childremoved", child: null }, uc = true, fc = true, Tt = class n extends mi {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: v0++ }), this.uuid = ki(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = n.DEFAULT_UP.clone();
    let e = new C(), t = new Ti(), i = new wi(), r = new C(1, 1, 1);
    function s() {
      i.setFromEuler(t, false);
    }
    function o() {
      t.setFromQuaternion(i, void 0, false);
    }
    t._onChange(s), i._onChange(o), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: e }, rotation: { configurable: true, enumerable: true, value: t }, quaternion: { configurable: true, enumerable: true, value: i }, scale: { configurable: true, enumerable: true, value: r }, modelViewMatrix: { value: new Pe() }, normalMatrix: { value: new Ge() } }), this.matrix = new Pe(), this.matrixWorld = new Pe(), this.matrixAutoUpdate = uc, this.matrixWorldAutoUpdate = fc, this.matrixWorldNeedsUpdate = false, this.layers = new Ur(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = false, this.userData = {}, this.pivot = null;
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale), this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
  }
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, true);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, t) {
    return Or.setFromAxisAngle(e, t), this.quaternion.multiply(Or), this;
  }
  rotateOnWorldAxis(e, t) {
    return Or.setFromAxisAngle(e, t), this.quaternion.premultiply(Or), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(du, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(mu, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(gu, e);
  }
  translateOnAxis(e, t) {
    return pu.copy(e).applyQuaternion(this.quaternion), this.position.add(pu.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(du, e);
  }
  translateY(e) {
    return this.translateOnAxis(mu, e);
  }
  translateZ(e) {
    return this.translateOnAxis(gu, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(xn.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, i) {
    e.isVector3 ? da.copy(e) : da.set(e, t, i);
    let r = this.parent;
    this.updateWorldMatrix(true, false), so.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? xn.lookAt(so, da, this.up) : xn.lookAt(da, so, this.up), this.quaternion.setFromRotationMatrix(xn), r && (xn.extractRotation(r.matrixWorld), Or.setFromRotationMatrix(xn), this.quaternion.premultiply(Or.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
      return this;
    }
    return e === this ? (ft("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(xu), Br.child = e, this.dispatchEvent(Br), Br.child = null) : ft("Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let i = 0; i < arguments.length; i++) this.remove(arguments[i]);
      return this;
    }
    let t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(y0), hc.child = e, this.dispatchEvent(hc), hc.child = null), this;
  }
  removeFromParent() {
    let e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(true, false), xn.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false), xn.multiply(e.parent.matrixWorld)), e.applyMatrix4(xn), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(false, true), e.dispatchEvent(xu), Br.child = e, this.dispatchEvent(Br), Br.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let i = 0, r = this.children.length; i < r; i++) {
      let o = this.children[i].getObjectByProperty(e, t);
      if (o !== void 0) return o;
    }
  }
  getObjectsByProperty(e, t, i = []) {
    this[e] === t && i.push(this);
    let r = this.children;
    for (let s = 0, o = r.length; s < o; s++) r[s].getObjectsByProperty(e, t, i);
    return i;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(so, e, _0), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(so, M0, e), e;
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(true, false);
    let t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  raycast() {
  }
  intersectsFrustum() {
    return true;
  }
  traverse(e) {
    e(this);
    let t = this.children;
    for (let i = 0, r = t.length; i < r; i++) t[i].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === false) return;
    e(this);
    let t = this.children;
    for (let i = 0, r = t.length; i < r; i++) t[i].traverseVisible(e);
  }
  traverseAncestors(e) {
    let t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale);
    let e = this.pivot;
    if (e !== null) {
      let t = e.x, i = e.y, r = e.z, s = this.matrix.elements;
      s[12] += t - s[0] * t - s[4] * i - s[8] * r, s[13] += i - s[1] * t - s[5] * i - s[9] * r, s[14] += r - s[2] * t - s[6] * i - s[10] * r;
    }
    this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, e = true);
    let t = this.children;
    for (let i = 0, r = t.length; i < r; i++) t[i].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t, i = false) {
    let r = this.parent;
    if (e === true && r !== null && r.updateWorldMatrix(true, false) === true && (i = true), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || i) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, i = true), t === true) {
      let s = this.children;
      for (let o = 0, a = s.length; o < a; o++) s[o].updateWorldMatrix(false, true, i);
    }
    return i;
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string", i = {};
    t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, i.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" });
    let r = {};
    r.uuid = this.uuid, r.type = this.type, r.name = this.name, r.castShadow = this.castShadow, r.receiveShadow = this.receiveShadow, r.visible = this.visible, r.frustumCulled = this.frustumCulled, r.renderOrder = this.renderOrder, r.static = this.static, r.matrixAutoUpdate = this.matrixAutoUpdate, r.matrixWorldAutoUpdate = this.matrixWorldAutoUpdate, Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.pivot !== null && (r.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (r.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (r.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isMesh && (r.count = this.count), this.isInstancedMesh && (r.type = "InstancedMesh", r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON()), this.morphTexture !== null && (r.morphTexture = this.morphTexture.toJSON(e))), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map((a) => ({ ...a, boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0, boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0 })), r.instanceInfo = this._instanceInfo.map((a) => ({ ...a })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));
    function s(a, l) {
      return a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(e)), l.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (r.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      r.geometry = s(e.geometries, this.geometry);
      let a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        let l = a.shapes;
        if (Array.isArray(l)) for (let c = 0, h = l.length; c < h; c++) {
          let f = l[c];
          s(e.shapes, f);
        }
        else s(e.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      let a = [];
      for (let l = 0, c = this.material.length; l < c; l++) a.push(s(e.materials, this.material[l]));
      r.material = a;
    } else r.material = s(e.materials, this.material);
    if (this.children.length > 0) {
      r.children = [];
      for (let a = 0; a < this.children.length; a++) r.children.push(this.children[a].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      r.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        let l = this.animations[a];
        r.animations.push(s(e.animations, l));
      }
    }
    if (t) {
      let a = o(e.geometries), l = o(e.materials), c = o(e.textures), h = o(e.images), f = o(e.shapes), u = o(e.skeletons), p = o(e.animations), g = o(e.nodes);
      a.length > 0 && (i.geometries = a), l.length > 0 && (i.materials = l), c.length > 0 && (i.textures = c), h.length > 0 && (i.images = h), f.length > 0 && (i.shapes = f), u.length > 0 && (i.skeletons = u), p.length > 0 && (i.animations = p), g.length > 0 && (i.nodes = g);
    }
    return i.object = r, i;
    function o(a) {
      let l = [];
      for (let c in a) {
        let h = a[c];
        delete h.metadata, l.push(h);
      }
      return l;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = true) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === true) for (let i = 0; i < e.children.length; i++) {
      let r = e.children[i];
      this.add(r.clone());
    }
    return this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  static get DEFAULT_MATRIX_AUTO_UPDATE() {
    return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'), uc;
  }
  static set DEFAULT_MATRIX_AUTO_UPDATE(e) {
    li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'), uc = e;
  }
  static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE() {
    return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'), fc;
  }
  static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e) {
    li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'), fc = e;
  }
};
Tt.DEFAULT_UP = new C(0, 1, 0);
var At = class extends Tt {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
};
var S0 = { type: "move" }, zr = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new At(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new At(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new C(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new C()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new At(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new C(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new C(), this._grip.eventsEnabled = false), this._grip;
  }
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
  }
  connect(e) {
    if (e && e.hand) {
      let t = this._hand;
      if (t) for (let i of e.hand.values()) this._getHandJoint(t, i);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false), this._hand !== null && (this._hand.visible = false), this;
  }
  update(e, t, i) {
    let r = null, s = null, o = null, a = this._targetRay, l = this._grip, c = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (c && e.hand) {
        o = true;
        for (let x of e.hand.values()) {
          let d = t.getJointPose(x, i), m = this._getHandJoint(c, x);
          d !== null && (m.matrix.fromArray(d.transform.matrix), m.matrix.decompose(m.position, m.quaternion, m.scale), m.matrixWorldNeedsUpdate = true, m.jointRadius = d.radius), m.visible = d !== null;
        }
        let h = c.joints["index-finger-tip"], f = c.joints["thumb-tip"], u = h.position.distanceTo(f.position), p = 0.02, g = 5e-3;
        c.inputState.pinching && u > p + g ? (c.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this })) : !c.inputState.pinching && u <= p - g && (c.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
      } else l !== null && e.gripSpace && (s = t.getPose(e.gripSpace, i), s !== null && (l.matrix.fromArray(s.transform.matrix), l.matrix.decompose(l.position, l.quaternion, l.scale), l.matrixWorldNeedsUpdate = true, s.linearVelocity ? (l.hasLinearVelocity = true, l.linearVelocity.copy(s.linearVelocity)) : l.hasLinearVelocity = false, s.angularVelocity ? (l.hasAngularVelocity = true, l.angularVelocity.copy(s.angularVelocity)) : l.hasAngularVelocity = false, l.eventsEnabled && l.dispatchEvent({ type: "gripUpdated", data: e, target: this })));
      a !== null && (r = t.getPose(e.targetRaySpace, i), r === null && s !== null && (r = s), r !== null && (a.matrix.fromArray(r.transform.matrix), a.matrix.decompose(a.position, a.quaternion, a.scale), a.matrixWorldNeedsUpdate = true, r.linearVelocity ? (a.hasLinearVelocity = true, a.linearVelocity.copy(r.linearVelocity)) : a.hasLinearVelocity = false, r.angularVelocity ? (a.hasAngularVelocity = true, a.angularVelocity.copy(r.angularVelocity)) : a.hasAngularVelocity = false, this.dispatchEvent(S0)));
    }
    return a !== null && (a.visible = r !== null), l !== null && (l.visible = s !== null), c !== null && (c.visible = o !== null), this;
  }
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      let i = new At();
      i.matrixAutoUpdate = false, i.visible = false, e.joints[t.jointName] = i, e.add(i);
    }
    return e.joints[t.jointName];
  }
};
var vu = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, Ji = { h: 0, s: 0, l: 0 }, ir = { h: 0, s: 0, l: 0 };
function pc(n, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? n + (e - n) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? n + (e - n) * 6 * (2 / 3 - t) : n;
}
var ve = class {
  constructor(e, t, i) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, i);
  }
  set(e, t, i) {
    if (t === void 0 && i === void 0) {
      let r = e;
      r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r);
    } else this.setRGB(e, t, i);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = kt) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, st.colorSpaceToWorking(this, t), this;
  }
  setRGB(e, t, i, r = st.workingColorSpace) {
    return this.r = e, this.g = t, this.b = i, st.colorSpaceToWorking(this, r), this;
  }
  setHSL(e, t, i, r = st.workingColorSpace) {
    if (e = su(e, 1), t = Qe(t, 0, 1), i = Qe(i, 0, 1), t === 0) this.r = this.g = this.b = i;
    else {
      let s = i <= 0.5 ? i * (1 + t) : i + t - i * t, o = 2 * i - s;
      this.r = pc(o, s, e + 1 / 3), this.g = pc(o, s, e), this.b = pc(o, s, e - 1 / 3);
    }
    return st.colorSpaceToWorking(this, r), this;
  }
  setStyle(e, t = kt) {
    function i(s) {
      s !== void 0 && parseFloat(s) < 1 && Ie("Color: Alpha component of " + e + " will be ignored.");
    }
    let r;
    if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let s, o = r[1], a = r[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a)) return i(s[4]), this.setRGB(Math.min(255, parseInt(s[1], 10)) / 255, Math.min(255, parseInt(s[2], 10)) / 255, Math.min(255, parseInt(s[3], 10)) / 255, t);
          if (s = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a)) return i(s[4]), this.setRGB(Math.min(100, parseFloat(s[1])) / 100, Math.min(100, parseFloat(s[2])) / 100, Math.min(100, parseFloat(s[3])) / 100, t);
          break;
        case "hsl":
        case "hsla":
          if (s = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a)) return i(s[4]), this.setHSL(parseFloat(s[1]) / 360, parseFloat(s[2]) / 100, parseFloat(s[3]) / 100, t);
          break;
        default:
          Ie("Color: Unknown color model " + e);
      }
    } else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      let s = r[1], o = s.length;
      if (o === 3) return this.setRGB(parseInt(s.charAt(0), 16) / 15, parseInt(s.charAt(1), 16) / 15, parseInt(s.charAt(2), 16) / 15, t);
      if (o === 6) return this.setHex(parseInt(s, 16), t);
      Ie("Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = kt) {
    let i = vu[e.toLowerCase()];
    return i !== void 0 ? this.setHex(i, t) : Ie("Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = Ki(e.r), this.g = Ki(e.g), this.b = Ki(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = tr(e.r), this.g = tr(e.g), this.b = tr(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = kt) {
    return st.workingToColorSpace(xi.copy(this), e), Math.round(Qe(xi.r * 255, 0, 255)) * 65536 + Math.round(Qe(xi.g * 255, 0, 255)) * 256 + Math.round(Qe(xi.b * 255, 0, 255));
  }
  getHexString(e = kt) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = st.workingColorSpace) {
    st.workingToColorSpace(xi.copy(this), t);
    let i = xi.r, r = xi.g, s = xi.b, o = Math.max(i, r, s), a = Math.min(i, r, s), l, c, h = (a + o) / 2;
    if (a === o) l = 0, c = 0;
    else {
      let f = o - a;
      switch (c = h <= 0.5 ? f / (o + a) : f / (2 - o - a), o) {
        case i:
          l = (r - s) / f + (r < s ? 6 : 0);
          break;
        case r:
          l = (s - i) / f + 2;
          break;
        case s:
          l = (i - r) / f + 4;
          break;
      }
      l /= 6;
    }
    return e.h = l, e.s = c, e.l = h, e;
  }
  getRGB(e, t = st.workingColorSpace) {
    return st.workingToColorSpace(xi.copy(this), t), e.r = xi.r, e.g = xi.g, e.b = xi.b, e;
  }
  getStyle(e = kt) {
    st.workingToColorSpace(xi.copy(this), e);
    let t = xi.r, i = xi.g, r = xi.b;
    return e !== kt ? `color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(i * 255)},${Math.round(r * 255)})`;
  }
  offsetHSL(e, t, i) {
    return this.getHSL(Ji), this.setHSL(Ji.h + e, Ji.s + t, Ji.l + i);
  }
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  lerpColors(e, t, i) {
    return this.r = e.r + (t.r - e.r) * i, this.g = e.g + (t.g - e.g) * i, this.b = e.b + (t.b - e.b) * i, this;
  }
  lerpHSL(e, t) {
    this.getHSL(Ji), e.getHSL(ir), Ji.s === 0 && (Ji.h = ir.h), ir.s === 0 && (ir.h = Ji.h);
    let i = la(Ji.h, ir.h, t), r = la(Ji.s, ir.s, t), s = la(Ji.l, ir.l, t);
    return this.setHSL(i, r, s), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    let t = this.r, i = this.g, r = this.b, s = e.elements;
    return this.r = s[0] * t + s[3] * i + s[6] * r, this.g = s[1] * t + s[4] * i + s[7] * r, this.b = s[2] * t + s[5] * i + s[8] * r, this;
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}, xi = new ve();
ve.NAMES = vu;
var oo = class n {
  constructor(e, t = 25e-5) {
    this.isFogExp2 = true, this.name = "", this.color = new ve(e), this.density = t;
  }
  clone() {
    return new n(this.color, this.density);
  }
  toJSON() {
    return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
  }
};
var nr = class extends Tt {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Ti(), this.environmentIntensity = 1, this.environmentRotation = new Ti(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), this.background = e.background !== null ? e.background.clone() : null, this.environment = e.environment !== null ? e.environment.clone() : null, this.fog = e.fog !== null ? e.fog.clone() : null, this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), this.overrideMaterial = e.overrideMaterial !== null ? e.overrideMaterial.clone() : null, this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), t.object.backgroundBlurriness = this.backgroundBlurriness, t.object.backgroundIntensity = this.backgroundIntensity, t.object.backgroundRotation = this.backgroundRotation.toArray(), t.object.environmentIntensity = this.environmentIntensity, t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
};
var $i = new C(), vn = new C(), dc = new C(), _n = new C(), kr = new C(), Hr = new C(), _u = new C(), mc = new C(), gc = new C(), xc = new C(), vc = new pt(), _c = new pt(), Mc = new pt(), ao = class n {
  constructor(e = new C(), t = new C(), i = new C()) {
    this.a = e, this.b = t, this.c = i;
  }
  static getNormal(e, t, i, r) {
    r.subVectors(i, t), $i.subVectors(e, t), r.cross($i);
    let s = r.lengthSq();
    return s > 0 ? r.multiplyScalar(1 / Math.sqrt(s)) : r.set(0, 0, 0);
  }
  static getBarycoord(e, t, i, r, s) {
    $i.subVectors(r, t), vn.subVectors(i, t), dc.subVectors(e, t);
    let o = $i.dot($i), a = $i.dot(vn), l = $i.dot(dc), c = vn.dot(vn), h = vn.dot(dc), f = o * c - a * a;
    if (f === 0) return s.set(0, 0, 0), null;
    let u = 1 / f, p = (c * l - a * h) * u, g = (o * h - a * l) * u;
    return s.set(1 - p - g, g, p);
  }
  static containsPoint(e, t, i, r) {
    return this.getBarycoord(e, t, i, r, _n) === null ? false : _n.x >= 0 && _n.y >= 0 && _n.x + _n.y <= 1;
  }
  static getInterpolation(e, t, i, r, s, o, a, l) {
    return this.getBarycoord(e, t, i, r, _n) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(s, _n.x), l.addScaledVector(o, _n.y), l.addScaledVector(a, _n.z), l);
  }
  static getInterpolatedAttribute(e, t, i, r, s, o) {
    return vc.setScalar(0), _c.setScalar(0), Mc.setScalar(0), vc.fromBufferAttribute(e, t), _c.fromBufferAttribute(e, i), Mc.fromBufferAttribute(e, r), o.setScalar(0), o.addScaledVector(vc, s.x), o.addScaledVector(_c, s.y), o.addScaledVector(Mc, s.z), o;
  }
  static isFrontFacing(e, t, i, r) {
    return $i.subVectors(i, t), vn.subVectors(e, t), $i.cross(vn).dot(r) < 0;
  }
  set(e, t, i) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(i), this;
  }
  setFromPointsAndIndices(e, t, i, r) {
    return this.a.copy(e[t]), this.b.copy(e[i]), this.c.copy(e[r]), this;
  }
  setFromAttributeAndIndices(e, t, i, r) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, i), this.c.fromBufferAttribute(e, r), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return $i.subVectors(this.c, this.b), vn.subVectors(this.a, this.b), $i.cross(vn).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return n.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return n.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, i, r, s) {
    return n.getInterpolation(e, this.a, this.b, this.c, t, i, r, s);
  }
  containsPoint(e) {
    return n.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return n.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    let i = this.a, r = this.b, s = this.c, o, a;
    kr.subVectors(r, i), Hr.subVectors(s, i), mc.subVectors(e, i);
    let l = kr.dot(mc), c = Hr.dot(mc);
    if (l <= 0 && c <= 0) return t.copy(i);
    gc.subVectors(e, r);
    let h = kr.dot(gc), f = Hr.dot(gc);
    if (h >= 0 && f <= h) return t.copy(r);
    let u = l * f - h * c;
    if (u <= 0 && l >= 0 && h <= 0 && l - h > 0) return o = l / (l - h), t.copy(i).addScaledVector(kr, o);
    xc.subVectors(e, s);
    let p = kr.dot(xc), g = Hr.dot(xc);
    if (g >= 0 && p <= g) return t.copy(s);
    let x = p * c - l * g;
    if (x <= 0 && c >= 0 && g <= 0) return a = c / (c - g), t.copy(i).addScaledVector(Hr, a);
    let d = h * g - p * f;
    if (d <= 0 && f - h >= 0 && p - g >= 0) return _u.subVectors(s, r), a = (f - h) / (f - h + (p - g)), t.copy(r).addScaledVector(_u, a);
    let m = 1 / (d + x + u);
    return o = x * m, a = u * m, t.copy(i).addScaledVector(kr, o).addScaledVector(Hr, a);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
};
var Hi = class {
  constructor(e = new C(1 / 0, 1 / 0, 1 / 0), t = new C(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, i = e.length; t < i; t += 3) this.expandByPoint(Qi.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, i = e.count; t < i; t++) this.expandByPoint(Qi.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, i = e.length; t < i; t++) this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    let i = Qi.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(i), this.max.copy(e).add(i), this;
  }
  setFromObject(e, t = false) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  expandByObject(e, t = false) {
    e.updateWorldMatrix(false, false);
    let i = e.geometry;
    if (i !== void 0) {
      let s = i.getAttribute("position");
      if (t === true && s !== void 0 && e.isInstancedMesh !== true && e.isBatchedMesh !== true) for (let o = 0, a = s.count; o < a; o++) e.isMesh === true ? e.getVertexPosition(o, Qi) : Qi.fromBufferAttribute(s, o), Qi.applyMatrix4(e.matrixWorld), this.expandByPoint(Qi);
      else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), ma.copy(e.boundingBox)) : (i.boundingBox === null && i.computeBoundingBox(), ma.copy(i.boundingBox)), ma.applyMatrix4(e.matrixWorld), this.union(ma);
    }
    let r = e.children;
    for (let s = 0, o = r.length; s < o; s++) this.expandByObject(r[s], t);
    return this;
  }
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  getParameter(e, t) {
    return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  intersectsSphere(e) {
    return e.isEmpty() ? false : (this.clampPoint(e.center, Qi), Qi.distanceToSquared(e.center) <= e.radius * e.radius);
  }
  intersectsPlane(e) {
    let t, i;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, i = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, i = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, i += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, i += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, i += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, i += e.normal.z * this.min.z), t <= -e.constant && i >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty() || (this.getCenter(lo), ga.subVectors(this.max, lo), Gr.subVectors(e.a, lo), Vr.subVectors(e.b, lo), Wr.subVectors(e.c, lo), !yc(b0, Gr, Vr, Wr, ga))) return false;
    Nn.subVectors(Vr, Gr), Fn.subVectors(Wr, Vr), rr.subVectors(Gr, Wr);
    let t = [0, -Nn.z, Nn.y, 0, -Fn.z, Fn.y, 0, -rr.z, rr.y, Nn.z, 0, -Nn.x, Fn.z, 0, -Fn.x, rr.z, 0, -rr.x, -Nn.y, Nn.x, 0, -Fn.y, Fn.x, 0, -rr.y, rr.x, 0];
    return yc(t, Gr, Vr, Wr, ga) ? (xa.crossVectors(Nn, Fn), t = [xa.x, xa.y, xa.z], yc(t, Gr, Vr, Wr, ga)) : false;
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, Qi).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(Qi).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (Mn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Mn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Mn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Mn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Mn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Mn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Mn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Mn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Mn), this);
  }
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(e) {
    return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
  }
}, Mn = [new C(), new C(), new C(), new C(), new C(), new C(), new C(), new C()], Qi = new C(), ma = new Hi(), Gr = new C(), Vr = new C(), Wr = new C(), Nn = new C(), Fn = new C(), rr = new C(), lo = new C(), ga = new C(), xa = new C(), sr = new C(), b0 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
function yc(n, e, t, i, r) {
  for (let s = 0, o = n.length - 3; s <= o; s += 3) {
    sr.fromArray(n, s);
    let a = r.x * Math.abs(sr.x) + r.y * Math.abs(sr.y) + r.z * Math.abs(sr.z), l = e.dot(sr), c = t.dot(sr), h = i.dot(sr);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > a) return false;
  }
  return true;
}
var Jt = new C(), va = new $(), E0 = 0, Ot = class extends mi {
  constructor(e, t, i = false) {
    if (super(), Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: E0++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = i, this.usage = Qh, this.updateRanges = [], this.gpuType = Zt, this.version = 0, this._normalizationScale = e !== void 0 ? ca(e) : void 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this._normalizationScale = e._normalizationScale, this;
  }
  copyAt(e, t, i) {
    e *= this.itemSize, i *= t.itemSize;
    for (let r = 0, s = this.itemSize; r < s; r++) this.array[e + r] = t.array[i + r];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2) for (let t = 0, i = this.count; t < i; t++) va.fromBufferAttribute(this, t), va.applyMatrix3(e), this.setXY(t, va.x, va.y);
    else if (this.itemSize === 3) for (let t = 0, i = this.count; t < i; t++) Jt.fromBufferAttribute(this, t), Jt.applyMatrix3(e), this.setXYZ(t, Jt.x, Jt.y, Jt.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, i = this.count; t < i; t++) Jt.fromBufferAttribute(this, t), Jt.applyMatrix4(e), this.setXYZ(t, Jt.x, Jt.y, Jt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, i = this.count; t < i; t++) Jt.fromBufferAttribute(this, t), Jt.applyNormalMatrix(e), this.setXYZ(t, Jt.x, Jt.y, Jt.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, i = this.count; t < i; t++) Jt.fromBufferAttribute(this, t), Jt.transformDirection(e), this.setXYZ(t, Jt.x, Jt.y, Jt.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let i = this.array[e * this.itemSize + t];
    return this.normalized && (i = this._denormalize(i)), i;
  }
  setComponent(e, t, i) {
    return this.normalized && (i = this._normalize(i)), this.array[e * this.itemSize + t] = i, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setX(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setY(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = this._denormalize(t)), t;
  }
  setW(e, t) {
    return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, i) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), i = this._normalize(i)), this.array[e + 0] = t, this.array[e + 1] = i, this;
  }
  setXYZ(e, t, i, r) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), i = this._normalize(i), r = this._normalize(r)), this.array[e + 0] = t, this.array[e + 1] = i, this.array[e + 2] = r, this;
  }
  setXYZW(e, t, i, r, s) {
    return e *= this.itemSize, this.normalized && (t = this._normalize(t), i = this._normalize(i), r = this._normalize(r), s = this._normalize(s)), this.array[e + 0] = t, this.array[e + 1] = i, this.array[e + 2] = r, this.array[e + 3] = s, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    let e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return e.name = this.name, e.usage = this.usage, e.gpuType = this.gpuType, e;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  _denormalize(e) {
    let t = this._normalizationScale;
    return t !== void 0 ? Math.max(e / t, -1) : ou(e, this.array);
  }
  _normalize(e) {
    let t = this._normalizationScale;
    return t !== void 0 ? Math.round(e * t) : au(e, this.array);
  }
};
var Xr = class extends Ot {
  constructor(e, t, i) {
    super(new Uint16Array(e), t, i);
  }
};
var qr = class extends Ot {
  constructor(e, t, i) {
    super(new Uint32Array(e), t, i);
  }
};
var ke = class extends Ot {
  constructor(e, t, i) {
    super(new Float32Array(e), t, i);
  }
};
var w0 = new Hi(), co = new C(), Sc = new C(), Ai = class {
  constructor(e = new C(), t = -1) {
    this.isSphere = true, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    let i = this.center;
    t !== void 0 ? i.copy(t) : w0.setFromPoints(e).getCenter(i);
    let r = 0;
    for (let s = 0, o = e.length; s < o; s++) r = Math.max(r, i.distanceToSquared(e[s]));
    return this.radius = Math.sqrt(r), this;
  }
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(e) {
    return this.radius >= 0 && e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    if (this.isEmpty() || e.isEmpty()) return false;
    let t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, t) {
    let i = this.center.distanceToSquared(e);
    return t.copy(e), i > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  translate(e) {
    return this.center.add(e), this;
  }
  expandByPoint(e) {
    if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
    co.subVectors(e, this.center);
    let t = co.lengthSq();
    if (t > this.radius * this.radius) {
      let i = Math.sqrt(t), r = (i - this.radius) * 0.5;
      this.center.addScaledVector(co, r / i), this.radius += r;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === true ? this.radius = Math.max(this.radius, e.radius) : (Sc.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(co.copy(e.center).add(Sc)), this.expandByPoint(co.copy(e.center).sub(Sc))), this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(e) {
    return this.radius = e.radius, this.center.fromArray(e.center), this;
  }
};
var T0 = 0, Gi = new Pe(), bc = new Tt(), Yr = new C(), Fi = new Hi(), ho = new Hi(), hn = new C(), _a = new C(), Ma = new C(), nt = class n extends mi {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: T0++ }), this.uuid = ki(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {}, this._transformed = false;
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (eu(e) ? qr : Xr)(e, 1) : this.index = e, this;
  }
  setIndirect(e, t = 0) {
    return this.indirect = e, this.indirectOffset = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, t, i = 0) {
    this.groups.push({ start: e, count: t, materialIndex: i });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  applyMatrix4(e) {
    let t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = true);
    let i = this.attributes.normal;
    if (i !== void 0) {
      let s = new Ge().getNormalMatrix(e);
      i.applyNormalMatrix(s), i.needsUpdate = true;
    }
    let r = this.attributes.tangent;
    return r !== void 0 && (r.transformDirection(e), r.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = true, this;
  }
  applyQuaternion(e) {
    return Gi.makeRotationFromQuaternion(e), this.applyMatrix4(Gi), this;
  }
  rotateX(e) {
    return Gi.makeRotationX(e), this.applyMatrix4(Gi), this;
  }
  rotateY(e) {
    return Gi.makeRotationY(e), this.applyMatrix4(Gi), this;
  }
  rotateZ(e) {
    return Gi.makeRotationZ(e), this.applyMatrix4(Gi), this;
  }
  translate(e, t, i) {
    return Gi.makeTranslation(e, t, i), this.applyMatrix4(Gi), this;
  }
  scale(e, t, i) {
    return Gi.makeScale(e, t, i), this.applyMatrix4(Gi), this;
  }
  lookAt(e) {
    return bc.lookAt(e), bc.updateMatrix(), this.applyMatrix4(bc.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Yr).negate(), this.translate(Yr.x, Yr.y, Yr.z), this;
  }
  setFromPoints(e) {
    let t = this.getAttribute("position");
    if (t === void 0) {
      let i = [];
      for (let r = 0, s = e.length; r < s; r++) {
        let o = e[r];
        i.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new ke(i, 3));
    } else {
      let i = Math.min(e.length, t.count);
      for (let r = 0; r < i; r++) {
        let s = e[r];
        t.setXYZ(r, s.x, s.y, s.z || 0);
      }
      e.length > t.count && Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Hi());
    let e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new C(-1 / 0, -1 / 0, -1 / 0), new C(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t) for (let i = 0, r = t.length; i < r; i++) {
        let s = t[i];
        Fi.setFromBufferAttribute(s), this.morphTargetsRelative ? (_a.addVectors(this.boundingBox.min, Fi.min), Ma.addVectors(this.boundingBox.max, Fi.max), this.boundingBox.expandByPoint(_a), this.boundingBox.expandByPoint(Ma)) : (this.boundingBox.expandByPoint(Fi.min), this.boundingBox.expandByPoint(Fi.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Ai());
    let e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new C(), 1 / 0);
      return;
    }
    if (e) {
      let i = this.boundingSphere.center;
      if (Fi.setFromBufferAttribute(e), t) for (let s = 0, o = t.length; s < o; s++) {
        let a = t[s];
        ho.setFromBufferAttribute(a), this.morphTargetsRelative ? (_a.addVectors(Fi.min, ho.min), Ma.addVectors(Fi.max, ho.max), Fi.expandByPoint(_a), Fi.expandByPoint(Ma)) : (Fi.expandByPoint(ho.min), Fi.expandByPoint(ho.max));
      }
      Fi.getCenter(i);
      let r = 0;
      for (let s = 0, o = e.count; s < o; s++) hn.fromBufferAttribute(e, s), r = Math.max(r, i.distanceToSquared(hn));
      if (t) for (let s = 0, o = t.length; s < o; s++) {
        let a = t[s], l = this.morphTargetsRelative;
        for (let c = 0, h = a.count; c < h; c++) hn.fromBufferAttribute(a, c), l && (Yr.fromBufferAttribute(e, c), hn.add(Yr)), r = Math.max(r, i.distanceToSquared(hn));
      }
      this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    let e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    let i = t.position, r = t.normal, s = t.uv, o = this.getAttribute("tangent");
    (o === void 0 || o.count !== i.count) && (o = new Ot(new Float32Array(4 * i.count), 4), this.setAttribute("tangent", o));
    let a = [], l = [], c = new Uint8Array(i.count);
    for (let P = 0; P < i.count; P++) a[P] = new C(), l[P] = new C();
    let h = new C(), f = new C(), u = new C(), p = new $(), g = new $(), x = new $(), d = new C(), m = new C();
    function _(P, A, I) {
      c[P] = c[A] = c[I] = 1, h.fromBufferAttribute(i, P), f.fromBufferAttribute(i, A), u.fromBufferAttribute(i, I), p.fromBufferAttribute(s, P), g.fromBufferAttribute(s, A), x.fromBufferAttribute(s, I), f.sub(h), u.sub(h), g.sub(p), x.sub(p);
      let O = 1 / (g.x * x.y - x.x * g.y);
      isFinite(O) && (d.copy(f).multiplyScalar(x.y).addScaledVector(u, -g.y).multiplyScalar(O), m.copy(u).multiplyScalar(g.x).addScaledVector(f, -x.x).multiplyScalar(O), a[P].add(d), a[A].add(d), a[I].add(d), l[P].add(m), l[A].add(m), l[I].add(m));
    }
    let M = this.groups;
    M.length === 0 && (M = [{ start: 0, count: e.count }]);
    for (let P = 0, A = M.length; P < A; ++P) {
      let I = M[P], O = I.start, N = I.count;
      for (let B = O, z = Math.min(e.count, O + N); B < z; B += 3) _(e.getX(B + 0), e.getX(B + 1), e.getX(B + 2));
    }
    let y = new C(), T = new C(), S = new C(), v = new C();
    function E(P) {
      S.fromBufferAttribute(r, P), v.copy(S);
      let A = a[P];
      y.copy(A), y.sub(S.multiplyScalar(S.dot(A))).normalize(), y.lengthSq() === 0 && (Math.abs(v.x) < 0.9 ? y.set(1, 0, 0) : y.set(0, 1, 0), y.crossVectors(v, y).normalize()), T.crossVectors(v, A);
      let O = T.dot(l[P]) < 0 ? -1 : 1;
      o.setXYZW(P, y.x, y.y, y.z, O);
    }
    for (let P = 0, A = i.count; P < A; ++P) c[P] && E(P);
    this._transformed = true;
  }
  computeVertexNormals() {
    let e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let i = this.getAttribute("normal");
      if (i === void 0 || i.count !== t.count) i = new Ot(new Float32Array(t.count * 3), 3), this.setAttribute("normal", i);
      else for (let u = 0, p = i.count; u < p; u++) i.setXYZ(u, 0, 0, 0);
      let r = new C(), s = new C(), o = new C(), a = new C(), l = new C(), c = new C(), h = new C(), f = new C();
      if (e) for (let u = 0, p = e.count; u < p; u += 3) {
        let g = e.getX(u + 0), x = e.getX(u + 1), d = e.getX(u + 2);
        r.fromBufferAttribute(t, g), s.fromBufferAttribute(t, x), o.fromBufferAttribute(t, d), h.subVectors(o, s), f.subVectors(r, s), h.cross(f), a.fromBufferAttribute(i, g), l.fromBufferAttribute(i, x), c.fromBufferAttribute(i, d), a.add(h), l.add(h), c.add(h), i.setXYZ(g, a.x, a.y, a.z), i.setXYZ(x, l.x, l.y, l.z), i.setXYZ(d, c.x, c.y, c.z);
      }
      else for (let u = 0, p = t.count; u < p; u += 3) r.fromBufferAttribute(t, u + 0), s.fromBufferAttribute(t, u + 1), o.fromBufferAttribute(t, u + 2), h.subVectors(o, s), f.subVectors(r, s), h.cross(f), i.setXYZ(u + 0, h.x, h.y, h.z), i.setXYZ(u + 1, h.x, h.y, h.z), i.setXYZ(u + 2, h.x, h.y, h.z);
      this.normalizeNormals(), i.needsUpdate = true;
    }
  }
  normalizeNormals() {
    let e = this.attributes.normal;
    for (let t = 0, i = e.count; t < i; t++) hn.fromBufferAttribute(e, t), hn.normalize(), e.setXYZ(t, hn.x, hn.y, hn.z);
  }
  toNonIndexed() {
    function e(a, l) {
      let c = a.array, h = a.itemSize, f = a.normalized, u = new c.constructor(l.length * h), p = 0, g = 0;
      for (let x = 0, d = l.length; x < d; x++) {
        a.isInterleavedBufferAttribute ? p = l[x] * a.data.stride + a.offset : p = l[x] * h;
        for (let m = 0; m < h; m++) u[g++] = c[p++];
      }
      return new Ot(u, h, f);
    }
    if (this.index === null) return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    let t = new n(), i = this.index.array, r = this.attributes;
    for (let a in r) {
      let l = r[a], c = e(l, i);
      t.setAttribute(a, c);
    }
    let s = this.morphAttributes;
    for (let a in s) {
      let l = [], c = s[a];
      for (let h = 0, f = c.length; h < f; h++) {
        let u = c[h], p = e(u, i);
        l.push(p);
      }
      t.morphAttributes[a] = l;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    let o = this.groups;
    for (let a = 0, l = o.length; a < l; a++) {
      let c = o[a];
      t.addGroup(c.start, c.count, c.materialIndex);
    }
    return t;
  }
  toJSON() {
    let e = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === true ? "BufferGeometry" : this.type, e.name = this.name, Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== true) {
      let l = this.parameters;
      for (let c in l) l[c] !== void 0 && (e[c] = l[c]);
      return e;
    }
    e.data = { attributes: {} };
    let t = this.index;
    t !== null && (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
    let i = this.attributes;
    for (let l in i) {
      let c = i[l];
      e.data.attributes[l] = c.toJSON(e.data);
    }
    let r = {}, s = false;
    for (let l in this.morphAttributes) {
      let c = this.morphAttributes[l], h = [];
      for (let f = 0, u = c.length; f < u; f++) {
        let p = c[f];
        h.push(p.toJSON(e.data));
      }
      h.length > 0 && (r[l] = h, s = true);
    }
    s && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
    let o = this.groups;
    o.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(o)));
    let a = this.boundingSphere;
    return a !== null && (e.data.boundingSphere = a.toJSON()), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    let t = {};
    this.name = e.name;
    let i = e.index;
    i !== null && this.setIndex(i.clone());
    let r = e.attributes;
    for (let c in r) {
      let h = r[c];
      this.setAttribute(c, h.clone(t));
    }
    let s = e.morphAttributes;
    for (let c in s) {
      let h = [], f = s[c];
      for (let u = 0, p = f.length; u < p; u++) h.push(f[u].clone(t));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    let o = e.groups;
    for (let c = 0, h = o.length; c < h; c++) {
      let f = o[c];
      this.addGroup(f.start, f.count, f.materialIndex);
    }
    let a = e.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    let l = e.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
};
var Ec = new C(), A0 = new C(), R0 = new Ge(), vi = class {
  constructor(e = new C(1, 0, 0), t = 0) {
    this.isPlane = true, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, i, r) {
    return this.normal.set(e, t, i), this.constant = r, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, i) {
    let r = Ec.subVectors(i, t).cross(A0.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(r, e), this;
  }
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  normalize() {
    let e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, t, i = true) {
    let r = e.delta(Ec), s = this.normal.dot(r);
    if (s === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    let o = -(e.start.dot(this.normal) + this.constant) / s;
    return i === true && (o < 0 || o > 1) ? null : t.copy(e.start).addScaledVector(r, o);
  }
  intersectsLine(e) {
    let t = this.distanceToPoint(e.start), i = this.distanceToPoint(e.end);
    return t < 0 && i > 0 || i < 0 && t > 0;
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, t) {
    let i = t || R0.getNormalMatrix(e), r = this.coplanarPoint(Ec).applyMatrix4(e), s = this.normal.applyMatrix3(i).normalize();
    return this.constant = -r.dot(s), this;
  }
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { normal: this.normal.toArray(), constant: this.constant };
  }
  fromJSON(e) {
    return this.normal.fromArray(e.normal), this.constant = e.constant, this;
  }
};
var C0 = 0, _i = class extends mi {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: C0++ }), this.uuid = ki(), this.name = "", this.type = "Material", this.blending = Rn, this.side = Bi, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = Ho, this.blendDst = xr, this.blendEquation = Cn, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new ve(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Pn, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = qh, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = na, this.stencilZFail = na, this.stencilZPass = na, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.allowOverride = true, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0) for (let t in e) {
      let i = e[t];
      if (i === void 0) {
        Ie(`Material: parameter '${t}' has value of undefined.`);
        continue;
      }
      let r = this[t];
      if (r === void 0) {
        Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);
        continue;
      }
      r && r.isColor ? r.set(i) : r && r.isVector2 && i && i.isVector2 || r && r.isEuler && i && i.isEuler || r && r.isVector3 && i && i.isVector3 ? r.copy(i) : this[t] = i;
    }
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string";
    t && (e = { textures: {}, images: {} });
    let i = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    i.uuid = this.uuid, i.type = this.type, i.blending = this.blending, i.side = this.side, i.shadowSide = this.shadowSide, i.vertexColors = this.vertexColors, i.opacity = this.opacity, i.transparent = this.transparent, i.blendSrc = this.blendSrc, i.blendDst = this.blendDst, i.blendEquation = this.blendEquation, i.blendSrcAlpha = this.blendSrcAlpha, i.blendDstAlpha = this.blendDstAlpha, i.blendEquationAlpha = this.blendEquationAlpha, i.blendColor = this.blendColor.getHex(), i.blendAlpha = this.blendAlpha, i.depthFunc = this.depthFunc, i.depthTest = this.depthTest, i.depthWrite = this.depthWrite, i.colorWrite = this.colorWrite, i.clipIntersection = this.clipIntersection, i.clipShadows = this.clipShadows, i.stencilWriteMask = this.stencilWriteMask, i.stencilFunc = this.stencilFunc, i.stencilRef = this.stencilRef, i.stencilFuncMask = this.stencilFuncMask, i.stencilFail = this.stencilFail, i.stencilZFail = this.stencilZFail, i.stencilZPass = this.stencilZPass, i.stencilWrite = this.stencilWrite, i.polygonOffset = this.polygonOffset, i.polygonOffsetFactor = this.polygonOffsetFactor, i.polygonOffsetUnits = this.polygonOffsetUnits, i.dithering = this.dithering, i.alphaTest = this.alphaTest, i.alphaHash = this.alphaHash, i.alphaToCoverage = this.alphaToCoverage, i.premultipliedAlpha = this.premultipliedAlpha, i.forceSinglePass = this.forceSinglePass, i.allowOverride = this.allowOverride, i.visible = this.visible, i.toneMapped = this.toneMapped, i.name = this.name, this.color && this.color.isColor && (i.color = this.color.getHex()), this.roughness !== void 0 && (i.roughness = this.roughness), this.metalness !== void 0 && (i.metalness = this.metalness), this.sheen !== void 0 && (i.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (i.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (i.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (i.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (i.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (i.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (i.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (i.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (i.shininess = this.shininess), this.clearcoat !== void 0 && (i.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (i.clearcoatRoughness = this.clearcoatRoughness), this.diffuseRoughness !== void 0 && (i.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (i.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (i.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (i.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (i.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, i.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (i.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (i.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (i.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (i.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (i.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (i.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessMinimum !== void 0 && (i.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), this.iridescenceThicknessMaximum !== void 0 && (i.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (i.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (i.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (i.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (i.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (i.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (i.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (i.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (i.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (i.lightMap = this.lightMap.toJSON(e).uuid, i.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (i.aoMap = this.aoMap.toJSON(e).uuid, i.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (i.bumpMap = this.bumpMap.toJSON(e).uuid, i.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (i.normalMap = this.normalMap.toJSON(e).uuid, i.normalMapType = this.normalMapType, i.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (i.displacementMap = this.displacementMap.toJSON(e).uuid, i.displacementScale = this.displacementScale, i.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (i.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (i.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (i.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (i.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (i.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (i.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (i.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (i.combine = this.combine)), this.envMapRotation !== void 0 && (i.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (i.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (i.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (i.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (i.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (i.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (i.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (i.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (i.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && (i.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (i.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (i.size = this.size), this.sizeAttenuation !== void 0 && (i.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (i.clippingPlanes = this.clippingPlanes.map((s) => s.toJSON())), this.rotation !== void 0 && (i.rotation = this.rotation), this.depthPacking !== void 0 && (i.depthPacking = this.depthPacking), this.linewidth !== void 0 && (i.linewidth = this.linewidth), this.linecap !== void 0 && (i.linecap = this.linecap), this.linejoin !== void 0 && (i.linejoin = this.linejoin), this.dashSize !== void 0 && (i.dashSize = this.dashSize), this.gapSize !== void 0 && (i.gapSize = this.gapSize), this.scale !== void 0 && (i.scale = this.scale), this.wireframe !== void 0 && (i.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (i.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (i.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (i.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (i.flatShading = this.flatShading), this.fog !== void 0 && (i.fog = this.fog), Object.keys(this.userData).length > 0 && (i.userData = this.userData);
    function r(s) {
      let o = [];
      for (let a in s) {
        let l = s[a];
        delete l.metadata, o.push(l);
      }
      return o;
    }
    if (t) {
      let s = r(e.textures), o = r(e.images);
      s.length > 0 && (i.textures = s), o.length > 0 && (i.images = o);
    }
    return i;
  }
  fromJSON(e, t) {
    if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new ve().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum), e.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1]), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance === null ? 1 / 0 : e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.clippingPlanes !== void 0 && (this.clippingPlanes = e.clippingPlanes.map((i) => new vi().fromJSON(i))), e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection), e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows), e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.linecap !== void 0 && (this.linecap = e.linecap), e.linejoin !== void 0 && (this.linejoin = e.linejoin), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (typeof e.vertexColors == "number" ? this.vertexColors = e.vertexColors > 0 : this.vertexColors = e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = t[e.map] || null), e.matcap !== void 0 && (this.matcap = t[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
      let i = e.normalScale;
      Array.isArray(i) === false && (i = [i, i]), this.normalScale = new $().fromArray(i);
    }
    return e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null), e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale), e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias), e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null), e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null), e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null), e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity), e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null), e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null), e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null), e.envMap !== void 0 && (this.envMap = t[e.envMap] || null), e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation), e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity), e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity), e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio), e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null), e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity), e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null), e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity), e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null), e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null), e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null), e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null), e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new $().fromArray(e.clearcoatNormalScale)), e.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = t[e.diffuseRoughnessMap] || null), e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null), e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null), e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null), e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null), e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null), e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null), e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    let t = e.clippingPlanes, i = null;
    if (t !== null) {
      let r = t.length;
      i = new Array(r);
      for (let s = 0; s !== r; ++s) i[s] = t[s].clone();
    }
    return this.clippingPlanes = i, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
};
var yn = new C(), wc = new C(), ya = new C(), Sa = new C(), Un = class {
  constructor(e = new C(), t = new C(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  recast(e) {
    return this.origin.copy(this.at(e, yn)), this;
  }
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    let i = t.dot(this.direction);
    return i < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, i);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    let t = yn.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (yn.copy(this.origin).addScaledVector(this.direction, t), yn.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, i, r) {
    wc.copy(e).add(t).multiplyScalar(0.5), ya.copy(t).sub(e).normalize(), Sa.copy(this.origin).sub(wc);
    let s = e.distanceTo(t) * 0.5, o = -this.direction.dot(ya), a = Sa.dot(this.direction), l = -Sa.dot(ya), c = Sa.lengthSq(), h = Math.abs(1 - o * o), f, u, p, g;
    if (h > 0) if (f = o * l - a, u = o * a - l, g = s * h, f >= 0) if (u >= -g) if (u <= g) {
      let x = 1 / h;
      f *= x, u *= x, p = f * (f + o * u + 2 * a) + u * (o * f + u + 2 * l) + c;
    } else u = s, f = Math.max(0, -(o * u + a)), p = -f * f + u * (u + 2 * l) + c;
    else u = -s, f = Math.max(0, -(o * u + a)), p = -f * f + u * (u + 2 * l) + c;
    else u <= -g ? (f = Math.max(0, -(-o * s + a)), u = f > 0 ? -s : Math.min(Math.max(-s, -l), s), p = -f * f + u * (u + 2 * l) + c) : u <= g ? (f = 0, u = Math.min(Math.max(-s, -l), s), p = u * (u + 2 * l) + c) : (f = Math.max(0, -(o * s + a)), u = f > 0 ? s : Math.min(Math.max(-s, -l), s), p = -f * f + u * (u + 2 * l) + c);
    else u = o > 0 ? -s : s, f = Math.max(0, -(o * u + a)), p = -f * f + u * (u + 2 * l) + c;
    return i && i.copy(this.origin).addScaledVector(this.direction, f), r && r.copy(wc).addScaledVector(ya, u), p;
  }
  intersectSphere(e, t) {
    if (e.radius < 0) return null;
    yn.subVectors(e.center, this.origin);
    let i = yn.dot(this.direction), r = yn.dot(yn) - i * i, s = e.radius * e.radius;
    if (r > s) return null;
    let o = Math.sqrt(s - r), a = i - o, l = i + o;
    return l < 0 ? null : a < 0 ? this.at(l, t) : this.at(a, t);
  }
  intersectsSphere(e) {
    return e.radius < 0 ? false : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    let t = e.normal.dot(this.direction);
    if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    let i = -(this.origin.dot(e.normal) + e.constant) / t;
    return i >= 0 ? i : null;
  }
  intersectPlane(e, t) {
    let i = this.distanceToPlane(e);
    return i === null ? null : this.at(i, t);
  }
  intersectsPlane(e) {
    let t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  intersectBox(e, t) {
    let i, r, s, o, a, l, c = 1 / this.direction.x, h = 1 / this.direction.y, f = 1 / this.direction.z, u = this.origin;
    return c >= 0 ? (i = (e.min.x - u.x) * c, r = (e.max.x - u.x) * c) : (i = (e.max.x - u.x) * c, r = (e.min.x - u.x) * c), h >= 0 ? (s = (e.min.y - u.y) * h, o = (e.max.y - u.y) * h) : (s = (e.max.y - u.y) * h, o = (e.min.y - u.y) * h), i > o || s > r || ((s > i || isNaN(i)) && (i = s), (o < r || isNaN(r)) && (r = o), f >= 0 ? (a = (e.min.z - u.z) * f, l = (e.max.z - u.z) * f) : (a = (e.max.z - u.z) * f, l = (e.min.z - u.z) * f), i > l || a > r) || ((a > i || i !== i) && (i = a), (l < r || r !== r) && (r = l), r < 0) ? null : this.at(i >= 0 ? i : r, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, yn) !== null;
  }
  intersectTriangle(e, t, i, r, s) {
    let o = this.origin, a = this.direction, l = a.x, c = a.y, h = a.z, f = e.x - o.x, u = e.y - o.y, p = e.z - o.z, g = t.x - o.x, x = t.y - o.y, d = t.z - o.z, m = i.x - o.x, _ = i.y - o.y, M = i.z - o.z, y = Math.abs(l), T = Math.abs(c), S = Math.abs(h), v, E, P, A, I, O, N, B, z, Z, k, ie;
    if (y >= T && y >= S ? (P = l, O = f, z = g, ie = m, l >= 0 ? (v = c, E = h, A = u, I = p, N = x, B = d, Z = _, k = M) : (v = h, E = c, A = p, I = u, N = d, B = x, Z = M, k = _)) : T >= S ? (P = c, O = u, z = x, ie = _, c >= 0 ? (v = h, E = l, A = p, I = f, N = d, B = g, Z = M, k = m) : (v = l, E = h, A = f, I = p, N = g, B = d, Z = m, k = M)) : (P = h, O = p, z = d, ie = M, h >= 0 ? (v = l, E = c, A = f, I = u, N = g, B = x, Z = m, k = _) : (v = c, E = l, A = u, I = f, N = x, B = g, Z = _, k = m)), P === 0) return null;
    let q = v / P, ne = E / P, H = 1 / P, ae = A - q * O, Te = I - ne * O, Y = N - q * z, oe = B - ne * z, ue = Z - q * ie, De = k - ne * ie, de = ue * oe - De * Y, ze = ae * De - Te * ue, bt = Y * Te - oe * ae;
    if (r) {
      if (de < 0 || ze < 0 || bt < 0) return null;
    } else if ((de < 0 || ze < 0 || bt < 0) && (de > 0 || ze > 0 || bt > 0)) return null;
    let Ve = de + ze + bt;
    if (Ve === 0) return null;
    let rt = H * (de * O + ze * z + bt * ie);
    return (Ve > 0 ? rt < 0 : rt > 0) ? null : this.at(rt / Ve, s);
  }
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var ct = class extends _i {
  constructor(e) {
    super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new ve(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ti(), this.combine = Go, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
};
var Mu = new Pe(), or = new Un(), ba = new Ai(), yu = new C(), Ea = new C(), wa = new C(), Ta = new C(), Su = new C(), bu = new C(), Eu = new C(), Aa = new $(), Ra = new $(), Ca = new $(), Tc = new pt(), Pa = new pt(), wu = new C(), La = new C(), Fe = class extends Tt {
  constructor(e = new nt(), t = new ct()) {
    super(), this.isMesh = true, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this.count = e.count, this;
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, i = Object.keys(t);
    if (i.length > 0) {
      let r = t[i[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = r.length; s < o; s++) {
          let a = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    return this.getVertexAttribute("position", e, t);
  }
  getVertexAttribute(e, t, i) {
    let r = this.geometry, s = r.attributes[e], o = r.morphAttributes[e], a = r.morphTargetsRelative;
    i.fromBufferAttribute(s, t);
    let l = this.morphTargetInfluences;
    if (o && l) {
      Pa.setScalar(0);
      for (let c = 0, h = o.length; c < h; c++) {
        let f = l[c];
        f !== 0 && (Tc.fromBufferAttribute(o[c], t), a ? Pa.addScaledVector(Tc, f) : Pa.addScaledVector(Tc.sub(i), f));
      }
      i.add(Pa);
    }
    return i;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    let i = this.geometry, r = this.material, s = this.matrixWorld;
    r !== void 0 && (i.boundingSphere === null && i.computeBoundingSphere(), ba.copy(i.boundingSphere), ba.applyMatrix4(s), or.copy(e.ray).recast(e.near), !(ba.containsPoint(or.origin) === false && (or.intersectSphere(ba, yu) === null || or.origin.distanceToSquared(yu) > (e.far - e.near) ** 2)) && (Mu.copy(s).invert(), or.copy(e.ray).applyMatrix4(Mu), !(i.boundingBox !== null && or.intersectsBox(i.boundingBox) === false) && this._computeIntersections(e, t, or)));
  }
  _computeIntersections(e, t, i) {
    let r, s = this.geometry, o = this.material, a = s.index, l = s.attributes.position, c = s.attributes.uv, h = s.attributes.uv1, f = s.attributes.normal, u = s.groups, p = s.drawRange;
    if (a !== null) if (Array.isArray(o)) for (let g = 0, x = u.length; g < x; g++) {
      let d = u[g], m = o[d.materialIndex], _ = Math.max(d.start, p.start), M = Math.min(a.count, Math.min(d.start + d.count, p.start + p.count));
      for (let y = _, T = M; y < T; y += 3) {
        let S = a.getX(y), v = a.getX(y + 1), E = a.getX(y + 2);
        r = Da(this, m, e, i, c, h, f, S, v, E), r && (r.faceIndex = Math.floor(y / 3), r.face.materialIndex = d.materialIndex, t.push(r));
      }
    }
    else {
      let g = Math.max(0, p.start), x = Math.min(a.count, p.start + p.count);
      for (let d = g, m = x; d < m; d += 3) {
        let _ = a.getX(d), M = a.getX(d + 1), y = a.getX(d + 2);
        r = Da(this, o, e, i, c, h, f, _, M, y), r && (r.faceIndex = Math.floor(d / 3), t.push(r));
      }
    }
    else if (l !== void 0) if (Array.isArray(o)) for (let g = 0, x = u.length; g < x; g++) {
      let d = u[g], m = o[d.materialIndex], _ = Math.max(d.start, p.start), M = Math.min(l.count, Math.min(d.start + d.count, p.start + p.count));
      for (let y = _, T = M; y < T; y += 3) {
        let S = y, v = y + 1, E = y + 2;
        r = Da(this, m, e, i, c, h, f, S, v, E), r && (r.faceIndex = Math.floor(y / 3), r.face.materialIndex = d.materialIndex, t.push(r));
      }
    }
    else {
      let g = Math.max(0, p.start), x = Math.min(l.count, p.start + p.count);
      for (let d = g, m = x; d < m; d += 3) {
        let _ = d, M = d + 1, y = d + 2;
        r = Da(this, o, e, i, c, h, f, _, M, y), r && (r.faceIndex = Math.floor(d / 3), t.push(r));
      }
    }
  }
};
function P0(n, e, t, i, r, s, o, a) {
  let l;
  if (e.side === Nt ? l = i.intersectTriangle(o, s, r, true, a) : l = i.intersectTriangle(r, s, o, e.side === Bi, a), l === null) return null;
  La.copy(a), La.applyMatrix4(n.matrixWorld);
  let c = t.ray.origin.distanceTo(La);
  return c < t.near || c > t.far ? null : { distance: c, point: La.clone(), object: n };
}
function Da(n, e, t, i, r, s, o, a, l, c) {
  n.getVertexAttribute("position", a, Ea), n.getVertexAttribute("position", l, wa), n.getVertexAttribute("position", c, Ta);
  let h = P0(n, e, t, i, Ea, wa, Ta, wu);
  if (h) {
    let f = new C();
    ao.getBarycoord(wu, Ea, wa, Ta, f), r && (n.getVertexAttribute("uv", a, Aa), n.getVertexAttribute("uv", l, Ra), n.getVertexAttribute("uv", c, Ca), h.uv = new $().addScaledVector(Aa, f.x).addScaledVector(Ra, f.y).addScaledVector(Ca, f.z)), s && (n.getVertexAttribute("uv1", a, Aa), n.getVertexAttribute("uv1", l, Ra), n.getVertexAttribute("uv1", c, Ca), h.uv1 = new $().addScaledVector(Aa, f.x).addScaledVector(Ra, f.y).addScaledVector(Ca, f.z)), o && (n.getVertexAttribute("normal", a, Su), n.getVertexAttribute("normal", l, bu), n.getVertexAttribute("normal", c, Eu), h.normal = new C().addScaledVector(Su, f.x).addScaledVector(bu, f.y).addScaledVector(Eu, f.z), h.normal.dot(i.direction) > 0 && h.normal.multiplyScalar(-1));
    let u = { a, b: l, c, normal: new C(), materialIndex: 0 };
    ao.getNormal(Ea, wa, Ta, u.normal), h.face = u, h.barycoord = f;
  }
  return h;
}
var Kr = class extends Ht {
  constructor(e = null, t = 1, i = 1, r, s, o, a, l, c = wt, h = wt, f, u) {
    super(null, o, a, l, c, h, r, s, f, u), this.isDataTexture = true, this.image = { data: e, width: t, height: i }, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
};
var un = class extends Ot {
  constructor(e, t, i, r = 1) {
    super(e, t, i), this.isInstancedBufferAttribute = true, this.meshPerAttribute = r;
  }
  copy(e) {
    return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = true, e;
  }
};
var Zr = new Pe(), Tu = new Pe(), Ia = [], Au = new Hi(), L0 = new Pe(), uo = new Fe(), fo = new Ai(), Ui = class extends Fe {
  constructor(e, t, i) {
    super(e, t), this.isInstancedMesh = true, this.instanceMatrix = new un(new Float32Array(i * 16), 16), this.instanceColor = null, this.morphTexture = null, this.previousMorphTexture = null, this.count = i, this.boundingBox = null, this.boundingSphere = null;
    for (let r = 0; r < i; r++) this.setMatrixAt(r, L0);
  }
  computeBoundingBox() {
    let e = this.geometry, t = this.count;
    this.boundingBox === null && (this.boundingBox = new Hi()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let i = 0; i < t; i++) this.getMatrixAt(i, Zr), Au.copy(e.boundingBox).applyMatrix4(Zr), this.boundingBox.union(Au);
  }
  computeBoundingSphere() {
    let e = this.geometry, t = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Ai()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let i = 0; i < t; i++) this.getMatrixAt(i, Zr), fo.copy(e.boundingSphere).applyMatrix4(Zr), this.boundingSphere.union(fo);
  }
  copy(e, t) {
    return super.copy(e, t), this.instanceMatrix.copy(e.instanceMatrix), this.morphTexture = e.morphTexture !== null ? e.morphTexture.clone() : null, this.instanceColor = e.instanceColor !== null ? e.instanceColor.clone() : null, this.count = e.count, this.boundingBox = e.boundingBox !== null ? e.boundingBox.clone() : null, this.boundingSphere = e.boundingSphere !== null ? e.boundingSphere.clone() : null, this;
  }
  getColorAt(e, t) {
    return this.instanceColor === null ? t.setRGB(1, 1, 1) : t.fromArray(this.instanceColor.array, e * 3);
  }
  getMatrixAt(e, t) {
    return t.fromArray(this.instanceMatrix.array, e * 16);
  }
  getMorphAt(e, t) {
    let i = t.morphTargetInfluences, r = this.morphTexture.source.data.data, s = i.length + 1, o = e * s + 1;
    for (let a = 0; a < i.length; a++) i[a] = r[o + a];
  }
  raycast(e, t) {
    let i = this.matrixWorld, r = this.count;
    if (uo.geometry = this.geometry, uo.material = this.material, uo.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), fo.copy(this.boundingSphere), fo.applyMatrix4(i), e.ray.intersectsSphere(fo) !== false)) for (let s = 0; s < r; s++) {
      this.getMatrixAt(s, Zr), Tu.multiplyMatrices(i, Zr), uo.matrixWorld = Tu, uo.raycast(e, Ia);
      for (let o = 0, a = Ia.length; o < a; o++) {
        let l = Ia[o];
        l.instanceId = s, l.object = this, t.push(l);
      }
      Ia.length = 0;
    }
  }
  setColorAt(e, t) {
    return this.instanceColor === null && (this.instanceColor = new un(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array, e * 3), this;
  }
  setMatrixAt(e, t) {
    return t.toArray(this.instanceMatrix.array, e * 16), this;
  }
  setMorphAt(e, t) {
    let i = t.morphTargetInfluences, r = i.length + 1;
    this.morphTexture === null && (this.morphTexture = new Kr(new Float32Array(r * this.count), r, this.count, br, Zt));
    let s = this.morphTexture.source.data.data, o = 0;
    for (let c = 0; c < i.length; c++) o += i[c];
    let a = this.geometry.morphTargetsRelative ? 1 : 1 - o, l = r * e;
    return s[l] = a, s.set(i, l + 1), this;
  }
  updateMorphTargets() {
  }
  dispose() {
    super.dispose(), this.instanceMatrix.dispose(), this.instanceColor !== null && this.instanceColor.dispose(), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this.previousMorphTexture !== null && (this.previousMorphTexture.dispose(), this.previousMorphTexture = null);
  }
};
var ar = new Ai(), D0 = new $(0.5, 0.5), Na = new C(), ji = class {
  constructor(e = new vi(), t = new vi(), i = new vi(), r = new vi(), s = new vi(), o = new vi()) {
    this.planes = [e, t, i, r, s, o];
  }
  set(e, t, i, r, s, o) {
    let a = this.planes;
    return a[0].copy(e), a[1].copy(t), a[2].copy(i), a[3].copy(r), a[4].copy(s), a[5].copy(o), this;
  }
  copy(e) {
    let t = this.planes;
    for (let i = 0; i < 6; i++) t[i].copy(e.planes[i]);
    return this;
  }
  setFromProjectionMatrix(e, t = ai, i = false) {
    let r = this.planes, s = e.elements, o = s[0], a = s[1], l = s[2], c = s[3], h = s[4], f = s[5], u = s[6], p = s[7], g = s[8], x = s[9], d = s[10], m = s[11], _ = s[12], M = s[13], y = s[14], T = s[15];
    if (r[0].setComponents(c - o, p - h, m - g, T - _).normalize(), r[1].setComponents(c + o, p + h, m + g, T + _).normalize(), r[2].setComponents(c + a, p + f, m + x, T + M).normalize(), r[3].setComponents(c - a, p - f, m - x, T - M).normalize(), i) r[4].setComponents(l, u, d, y).normalize(), r[5].setComponents(c - l, p - u, m - d, T - y).normalize();
    else if (r[4].setComponents(c - l, p - u, m - d, T - y).normalize(), t === ai) r[5].setComponents(c + l, p + u, m + d, T + y).normalize();
    else if (t === gn) r[5].setComponents(l, u, d, y).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      let t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(ar);
  }
  intersectsSprite(e) {
    ar.center.set(0, 0, 0);
    let t = D0.distanceTo(e.center);
    return ar.radius = 0.7071067811865476 + t, ar.applyMatrix4(e.matrixWorld), this.intersectsSphere(ar);
  }
  intersectsSphere(e) {
    let t = this.planes, i = e.center, r = -e.radius;
    for (let s = 0; s < 6; s++) if (t[s].distanceToPoint(i) < r) return false;
    return true;
  }
  intersectsBox(e) {
    let t = this.planes;
    for (let i = 0; i < 6; i++) {
      let r = t[i];
      if (Na.x = r.normal.x > 0 ? e.max.x : e.min.x, Na.y = r.normal.y > 0 ? e.max.y : e.min.y, Na.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(Na) < 0) return false;
    }
    return true;
  }
  containsPoint(e) {
    let t = this.planes;
    for (let i = 0; i < 6; i++) if (t[i].distanceToPoint(e) < 0) return false;
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var Ru = new Pe(), Fa = class n {
  constructor() {
    this.coordinateSystem = ai, this._frustums = [], this._count = 0;
  }
  setFromArrayCamera(e) {
    let t = e.cameras, i = this._frustums;
    for (let r = 0; r < t.length; r++) {
      let s = t[r];
      Ru.multiplyMatrices(s.projectionMatrix, s.matrixWorldInverse), i[r] === void 0 && (i[r] = new ji()), i[r].setFromProjectionMatrix(Ru, s.coordinateSystem, s.reversedDepth);
    }
    return this._count = t.length, this;
  }
  getFrustum(e) {
    return this._frustums[e];
  }
  intersectsObject(e) {
    let t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsObject(e)) return true;
    return false;
  }
  intersectsSprite(e) {
    let t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsSprite(e)) return true;
    return false;
  }
  intersectsSphere(e) {
    let t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsSphere(e)) return true;
    return false;
  }
  intersectsBox(e) {
    let t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].intersectsBox(e)) return true;
    return false;
  }
  containsPoint(e) {
    let t = this._frustums;
    for (let i = 0; i < this._count; i++) if (t[i].containsPoint(e)) return true;
    return false;
  }
  copy(e) {
    this.coordinateSystem = e.coordinateSystem;
    let t = this._frustums, i = e._frustums;
    for (let r = 0; r < e._count; r++) t[r] === void 0 && (t[r] = new ji()), t[r].copy(i[r]);
    return this._count = e._count, this;
  }
  clone() {
    return new n().copy(this);
  }
};
var Ua = class extends _i {
  constructor(e) {
    super(), this.isLineBasicMaterial = true, this.type = "LineBasicMaterial", this.color = new ve(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
  }
};
var za = new C(), ka = new C(), Cu = new Pe(), po = new Un(), Oa = new Ai(), Ac = new C(), Pu = new C(), Ha = class extends Tt {
  constructor(e = new nt(), t = new Ua()) {
    super(), this.isLine = true, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  computeLineDistances() {
    let e = this.geometry;
    if (e.index === null) {
      let t = e.attributes.position, i = [0];
      for (let r = 1, s = t.count; r < s; r++) za.fromBufferAttribute(t, r - 1), ka.fromBufferAttribute(t, r), i[r] = i[r - 1], i[r] += za.distanceTo(ka);
      e.setAttribute("lineDistance", new ke(i, 1));
    } else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    let i = this.geometry, r = this.matrixWorld, s = e.params.Line.threshold, o = i.drawRange;
    if (i.boundingSphere === null && i.computeBoundingSphere(), Oa.copy(i.boundingSphere), Oa.applyMatrix4(r), Oa.radius += s, e.ray.intersectsSphere(Oa) === false) return;
    Cu.copy(r).invert(), po.copy(e.ray).applyMatrix4(Cu);
    let a = s / r.getMaxScaleOnAxis(), l = a * a, c = this.isLineSegments ? 2 : 1, h = i.index, u = i.attributes.position;
    if (h !== null) {
      let p = Math.max(0, o.start), g = Math.min(h.count, o.start + o.count);
      for (let x = p, d = g - 1; x < d; x += c) {
        let m = h.getX(x), _ = h.getX(x + 1), M = Ba(this, e, po, l, m, _, x);
        M && t.push(M);
      }
      if (this.isLineLoop) {
        let x = h.getX(g - 1), d = h.getX(p), m = Ba(this, e, po, l, x, d, g - 1);
        m && t.push(m);
      }
    } else {
      let p = Math.max(0, o.start), g = Math.min(u.count, o.start + o.count);
      for (let x = p, d = g - 1; x < d; x += c) {
        let m = Ba(this, e, po, l, x, x + 1, x);
        m && t.push(m);
      }
      if (this.isLineLoop) {
        let x = Ba(this, e, po, l, g - 1, p, g - 1);
        x && t.push(x);
      }
    }
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, i = Object.keys(t);
    if (i.length > 0) {
      let r = t[i[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = r.length; s < o; s++) {
          let a = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
        }
      }
    }
  }
};
function Ba(n, e, t, i, r, s, o) {
  let a = n.geometry.attributes.position;
  if (za.fromBufferAttribute(a, r), ka.fromBufferAttribute(a, s), t.distanceSqToSegment(za, ka, Ac, Pu) > i) return;
  Ac.applyMatrix4(n.matrixWorld);
  let c = e.ray.origin.distanceTo(Ac);
  if (!(c < e.near || c > e.far)) return { distance: c, point: Pu.clone().applyMatrix4(n.matrixWorld), index: o, face: null, faceIndex: null, barycoord: null, object: n };
}
var Lu = new C(), Du = new C(), mo = class extends Ha {
  constructor(e, t) {
    super(e, t), this.isLineSegments = true, this.type = "LineSegments";
  }
  computeLineDistances() {
    let e = this.geometry;
    if (e.index === null) {
      let t = e.attributes.position, i = [];
      for (let r = 0, s = t.count; r < s; r += 2) Lu.fromBufferAttribute(t, r), Du.fromBufferAttribute(t, r + 1), i[r] = r === 0 ? 0 : i[r - 1], i[r + 1] = i[r] + Lu.distanceTo(Du);
      e.setAttribute("lineDistance", new ke(i, 1));
    } else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
};
var Ga = class extends _i {
  constructor(e) {
    super(), this.isPointsMaterial = true, this.type = "PointsMaterial", this.color = new ve(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
  }
};
var Iu = new Pe(), Rc = new Un(), Va = new Ai(), Wa = new C(), go = class extends Tt {
  constructor(e = new nt(), t = new Ga()) {
    super(), this.isPoints = true, this.type = "Points", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  intersectsFrustum(e) {
    return e.intersectsObject(this);
  }
  raycast(e, t) {
    let i = this.geometry, r = this.matrixWorld, s = e.params.Points.threshold, o = i.drawRange;
    if (i.boundingSphere === null && i.computeBoundingSphere(), Va.copy(i.boundingSphere), Va.applyMatrix4(r), Va.radius += s, e.ray.intersectsSphere(Va) === false) return;
    Iu.copy(r).invert(), Rc.copy(e.ray).applyMatrix4(Iu);
    let a = s / r.getMaxScaleOnAxis(), l = a * a, c = i.index, f = i.attributes.position;
    if (c !== null) {
      let u = Math.max(0, o.start), p = Math.min(c.count, o.start + o.count);
      for (let g = u, x = p; g < x; g++) {
        let d = c.getX(g);
        Wa.fromBufferAttribute(f, d), Nu(Wa, d, l, r, e, t, this);
      }
    } else {
      let u = Math.max(0, o.start), p = Math.min(f.count, o.start + o.count);
      for (let g = u, x = p; g < x; g++) Wa.fromBufferAttribute(f, g), Nu(Wa, g, l, r, e, t, this);
    }
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, i = Object.keys(t);
    if (i.length > 0) {
      let r = t[i[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = r.length; s < o; s++) {
          let a = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
        }
      }
    }
  }
};
function Nu(n, e, t, i, r, s, o) {
  let a = Rc.distanceSqToPoint(n);
  if (a < t) {
    let l = new C();
    Rc.closestPointToPoint(n, l), l.applyMatrix4(i);
    let c = r.ray.origin.distanceTo(l);
    if (c < r.near || c > r.far) return;
    s.push({ distance: c, distanceToRay: Math.sqrt(a), point: l, index: e, face: null, faceIndex: null, barycoord: null, object: o });
  }
}
var Jr = class extends Ht {
  constructor(e = [], t = bi, i, r, s, o, a, l, c, h) {
    super(e, t, i, r, s, o, a, l, c, h), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
};
var Vi = class extends Ht {
  constructor(e, t, i, r, s, o, a, l, c) {
    super(e, t, i, r, s, o, a, l, c), this.isCanvasTexture = true, this.needsUpdate = true;
  }
};
var Oi = class extends Ht {
  constructor(e, t, i = si, r, s, o, a = wt, l = wt, c, h = Ei, f = 1) {
    if (h !== Ei && h !== Pi) throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    let u = { width: e, height: t, depth: f };
    super(u, r, s, o, a, l, h, i, c), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new Dn(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.compareFunction = this.compareFunction, t;
  }
};
var $r = class extends Oi {
  constructor(e, t = si, i = bi, r, s, o = wt, a = wt, l, c = Ei) {
    let h = { width: e, height: e, depth: 1 }, f = [h, h, h, h, h, h];
    super(e, e, t, i, r, s, o, a, l, c), this.image = f, this.isCubeDepthTexture = true, this.isCubeTexture = true;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
};
var Qr = class extends Ht {
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = true;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
};
var ei = class n extends nt {
  constructor(e = 1, t = 1, i = 1, r = 1, s = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: i, widthSegments: r, heightSegments: s, depthSegments: o };
    let a = this;
    r = Math.floor(r), s = Math.floor(s), o = Math.floor(o);
    let l = [], c = [], h = [], f = [], u = 0, p = 0;
    g("z", "y", "x", -1, -1, i, t, e, o, s, 0), g("z", "y", "x", 1, -1, i, t, -e, o, s, 1), g("x", "z", "y", 1, 1, e, i, t, r, o, 2), g("x", "z", "y", 1, -1, e, i, -t, r, o, 3), g("x", "y", "z", 1, -1, e, t, i, r, s, 4), g("x", "y", "z", -1, -1, e, t, -i, r, s, 5), this.setIndex(l), this.setAttribute("position", new ke(c, 3)), this.setAttribute("normal", new ke(h, 3)), this.setAttribute("uv", new ke(f, 2));
    function g(x, d, m, _, M, y, T, S, v, E, P) {
      let A = y / v, I = T / E, O = y / 2, N = T / 2, B = S / 2, z = v + 1, Z = E + 1, k = 0, ie = 0, q = new C();
      for (let ne = 0; ne < Z; ne++) {
        let H = ne * I - N;
        for (let ae = 0; ae < z; ae++) {
          let Te = ae * A - O;
          q[x] = Te * _, q[d] = H * M, q[m] = B, c.push(q.x, q.y, q.z), q[x] = 0, q[d] = 0, q[m] = S > 0 ? 1 : -1, h.push(q.x, q.y, q.z), f.push(ae / v), f.push(1 - ne / E), k += 1;
        }
      }
      for (let ne = 0; ne < E; ne++) for (let H = 0; H < v; H++) {
        let ae = u + H + z * ne, Te = u + H + z * (ne + 1), Y = u + (H + 1) + z * (ne + 1), oe = u + (H + 1) + z * ne;
        l.push(ae, Te, oe), l.push(Te, Y, oe), ie += 6;
      }
      a.addGroup(p, ie, P), p += ie, u += k;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new n(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
};
var lr = class n extends nt {
  constructor(e = 1, t = 32, i = 0, r = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = { radius: e, segments: t, thetaStart: i, thetaLength: r }, t = Math.max(3, t);
    let s = [], o = [], a = [], l = [], c = new C(), h = new $();
    o.push(0, 0, 0), a.push(0, 0, 1), l.push(0.5, 0.5);
    for (let f = 0, u = 3; f <= t; f++, u += 3) {
      let p = i + f / t * r;
      c.x = e * Math.cos(p), c.y = e * Math.sin(p), o.push(c.x, c.y, c.z), a.push(0, 0, 1), h.x = (o[u] / e + 1) / 2, h.y = (o[u + 1] / e + 1) / 2, l.push(h.x, h.y);
    }
    for (let f = 1; f <= t; f++) s.push(f, f + 1, 0);
    this.setIndex(s), this.setAttribute("position", new ke(o, 3)), this.setAttribute("normal", new ke(a, 3)), this.setAttribute("uv", new ke(l, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new n(e.radius, e.segments, e.thetaStart, e.thetaLength);
  }
};
var $t = class n extends nt {
  constructor(e = 1, t = 1, i = 1, r = 32, s = 1, o = false, a = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: e, radiusBottom: t, height: i, radialSegments: r, heightSegments: s, openEnded: o, thetaStart: a, thetaLength: l };
    let c = this;
    r = Math.floor(r), s = Math.floor(s);
    let h = [], f = [], u = [], p = [], g = 0, x = [], d = i / 2, m = 0;
    _(), o === false && (e > 0 && M(true), t > 0 && M(false)), this.setIndex(h), this.setAttribute("position", new ke(f, 3)), this.setAttribute("normal", new ke(u, 3)), this.setAttribute("uv", new ke(p, 2));
    function _() {
      let y = new C(), T = new C(), S = 0, v = (t - e) / i;
      for (let E = 0; E <= s; E++) {
        let P = [], A = E / s, I = A * (t - e) + e;
        for (let O = 0; O <= r; O++) {
          let N = O / r, B = N * l + a, z = Math.sin(B), Z = Math.cos(B);
          T.x = I * z, T.y = -A * i + d, T.z = I * Z, f.push(T.x, T.y, T.z), y.set(z, v, Z).normalize(), u.push(y.x, y.y, y.z), p.push(N, 1 - A), P.push(g++);
        }
        x.push(P);
      }
      for (let E = 0; E < r; E++) for (let P = 0; P < s; P++) {
        let A = x[P][E], I = x[P + 1][E], O = x[P + 1][E + 1], N = x[P][E + 1];
        (e > 0 || P !== 0) && (h.push(A, I, N), S += 3), (t > 0 || P !== s - 1) && (h.push(I, O, N), S += 3);
      }
      c.addGroup(m, S, 0), m += S;
    }
    function M(y) {
      let T = g, S = new $(), v = new C(), E = 0, P = y === true ? e : t, A = y === true ? 1 : -1;
      for (let O = 1; O <= r; O++) f.push(0, d * A, 0), u.push(0, A, 0), p.push(0.5, 0.5), g++;
      let I = g;
      for (let O = 0; O <= r; O++) {
        let B = O / r * l + a, z = Math.cos(B), Z = Math.sin(B);
        v.x = P * Z, v.y = d * A, v.z = P * z, f.push(v.x, v.y, v.z), u.push(0, A, 0), S.x = z * 0.5 + 0.5, S.y = Z * 0.5 * A + 0.5, p.push(S.x, S.y), g++;
      }
      for (let O = 0; O < r; O++) {
        let N = T + O, B = I + O;
        y === true ? h.push(B, B + 1, N) : h.push(B + 1, B, N), E += 3;
      }
      c.addGroup(m, E, y === true ? 1 : 2), m += E;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new n(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
};
var Xa = class n extends nt {
  constructor(e = [], t = [], i = 1, r = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: e, indices: t, radius: i, detail: r };
    let s = [], o = [];
    a(r), c(i), h(), this.setAttribute("position", new ke(s, 3)), this.setAttribute("normal", new ke(s.slice(), 3)), this.setAttribute("uv", new ke(o, 2)), r === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function a(_) {
      let M = new C(), y = new C(), T = new C();
      for (let S = 0; S < t.length; S += 3) p(t[S + 0], M), p(t[S + 1], y), p(t[S + 2], T), l(M, y, T, _);
    }
    function l(_, M, y, T) {
      let S = T + 1, v = [];
      for (let E = 0; E <= S; E++) {
        v[E] = [];
        let P = _.clone().lerp(y, E / S), A = M.clone().lerp(y, E / S), I = S - E;
        for (let O = 0; O <= I; O++) O === 0 && E === S ? v[E][O] = P : v[E][O] = P.clone().lerp(A, O / I);
      }
      for (let E = 0; E < S; E++) for (let P = 0; P < 2 * (S - E) - 1; P++) {
        let A = Math.floor(P / 2);
        P % 2 === 0 ? (u(v[E][A + 1]), u(v[E + 1][A]), u(v[E][A])) : (u(v[E][A + 1]), u(v[E + 1][A + 1]), u(v[E + 1][A]));
      }
    }
    function c(_) {
      let M = new C();
      for (let y = 0; y < s.length; y += 3) M.x = s[y + 0], M.y = s[y + 1], M.z = s[y + 2], M.normalize().multiplyScalar(_), s[y + 0] = M.x, s[y + 1] = M.y, s[y + 2] = M.z;
    }
    function h() {
      let _ = new C();
      for (let M = 0; M < s.length; M += 3) {
        _.x = s[M + 0], _.y = s[M + 1], _.z = s[M + 2];
        let y = d(_) / 2 / Math.PI + 0.5, T = m(_) / Math.PI + 0.5;
        o.push(y, 1 - T);
      }
      g(), f();
    }
    function f() {
      for (let _ = 0; _ < o.length; _ += 6) {
        let M = o[_ + 0], y = o[_ + 2], T = o[_ + 4], S = Math.max(M, y, T), v = Math.min(M, y, T);
        S > 0.9 && v < 0.1 && (M < 0.2 && (o[_ + 0] += 1), y < 0.2 && (o[_ + 2] += 1), T < 0.2 && (o[_ + 4] += 1));
      }
    }
    function u(_) {
      s.push(_.x, _.y, _.z);
    }
    function p(_, M) {
      let y = _ * 3;
      M.x = e[y + 0], M.y = e[y + 1], M.z = e[y + 2];
    }
    function g() {
      let _ = new C(), M = new C(), y = new C(), T = new C(), S = new $(), v = new $(), E = new $();
      for (let P = 0, A = 0; P < s.length; P += 9, A += 6) {
        _.set(s[P + 0], s[P + 1], s[P + 2]), M.set(s[P + 3], s[P + 4], s[P + 5]), y.set(s[P + 6], s[P + 7], s[P + 8]), S.set(o[A + 0], o[A + 1]), v.set(o[A + 2], o[A + 3]), E.set(o[A + 4], o[A + 5]), T.copy(_).add(M).add(y).divideScalar(3);
        let I = d(T);
        x(S, A + 0, _, I), x(v, A + 2, M, I), x(E, A + 4, y, I);
      }
    }
    function x(_, M, y, T) {
      T < 0 && _.x === 1 && (o[M] = _.x - 1), y.x === 0 && y.z === 0 && (o[M] = T / 2 / Math.PI + 0.5);
    }
    function d(_) {
      return Math.atan2(_.z, -_.x);
    }
    function m(_) {
      return Math.atan2(-_.y, Math.sqrt(_.x * _.x + _.z * _.z));
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new n(e.vertices, e.indices, e.radius, e.detail);
  }
};
var ns = {};
u0(ns, { ArcCurve: () => qa, CatmullRomCurve3: () => Ya, CubicBezierCurve: () => jr, CubicBezierCurve3: () => Ka, EllipseCurve: () => On, LineCurve: () => es, LineCurve3: () => Za, QuadraticBezierCurve: () => ts, QuadraticBezierCurve3: () => Ja, SplineCurve: () => is });
var Xt = class {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = false, this.cacheArcLengths = null;
  }
  getPoint() {
    Ie("Curve: .getPoint() not implemented.");
  }
  getPointAt(e, t) {
    let i = this.getUtoTmapping(e);
    return this.getPoint(i, t);
  }
  getPoints(e = 5) {
    let t = [];
    for (let i = 0; i <= e; i++) t.push(this.getPoint(i / e));
    return t;
  }
  getSpacedPoints(e = 5) {
    let t = [];
    for (let i = 0; i <= e; i++) t.push(this.getPointAt(i / e));
    return t;
  }
  getLength() {
    let e = this.getLengths();
    return e[e.length - 1];
  }
  getLengths(e = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = false;
    let t = [], i, r = this.getPoint(0), s = 0;
    t.push(0);
    for (let o = 1; o <= e; o++) i = this.getPoint(o / e), s += i.distanceTo(r), t.push(s), r = i;
    return this.cacheArcLengths = t, t;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(e, t = null) {
    let i = this.getLengths(), r = 0, s = i.length, o;
    t ? o = t : o = e * i[s - 1];
    let a = 0, l = s - 1, c;
    for (; a <= l; ) if (r = Math.floor(a + (l - a) / 2), c = i[r] - o, c < 0) a = r + 1;
    else if (c > 0) l = r - 1;
    else {
      l = r;
      break;
    }
    if (r = l, i[r] === o) return r / (s - 1);
    let h = i[r], u = i[r + 1] - h, p = (o - h) / u;
    return (r + p) / (s - 1);
  }
  getTangent(e, t) {
    let r = e - 1e-4, s = e + 1e-4;
    r < 0 && (r = 0), s > 1 && (s = 1);
    let o = this.getPoint(r), a = this.getPoint(s), l = t || (o.isVector2 ? new $() : new C());
    return l.copy(a).sub(o).normalize(), l;
  }
  getTangentAt(e, t) {
    let i = this.getUtoTmapping(e);
    return this.getTangent(i, t);
  }
  computeFrenetFrames(e, t = false) {
    let i = new C(), r = [], s = [], o = [], a = new C(), l = new Pe();
    for (let p = 0; p <= e; p++) {
      let g = p / e;
      r[p] = this.getTangentAt(g, new C());
    }
    s[0] = new C(), o[0] = new C();
    let c = Number.MAX_VALUE, h = Math.abs(r[0].x), f = Math.abs(r[0].y), u = Math.abs(r[0].z);
    h <= c && (c = h, i.set(1, 0, 0)), f <= c && (c = f, i.set(0, 1, 0)), u <= c && i.set(0, 0, 1), a.crossVectors(r[0], i).normalize(), s[0].crossVectors(r[0], a), o[0].crossVectors(r[0], s[0]);
    for (let p = 1; p <= e; p++) {
      if (s[p] = s[p - 1].clone(), o[p] = o[p - 1].clone(), a.crossVectors(r[p - 1], r[p]), a.length() > Number.EPSILON) {
        a.normalize();
        let g = Math.acos(Qe(r[p - 1].dot(r[p]), -1, 1));
        s[p].applyMatrix4(l.makeRotationAxis(a, g));
      }
      o[p].crossVectors(r[p], s[p]);
    }
    if (t === true) {
      let p = Math.acos(Qe(s[0].dot(s[e]), -1, 1));
      p /= e, r[0].dot(a.crossVectors(s[0], s[e])) > 0 && (p = -p);
      for (let g = 1; g <= e; g++) s[g].applyMatrix4(l.makeRotationAxis(r[g], p * g)), o[g].crossVectors(r[g], s[g]);
    }
    return { tangents: r, normals: s, binormals: o };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this.cacheArcLengths = null, this;
  }
  toJSON() {
    let e = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
    return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
  }
  fromJSON(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this.cacheArcLengths = null, this;
  }
};
var On = class extends Xt {
  constructor(e = 0, t = 0, i = 1, r = 1, s = 0, o = Math.PI * 2, a = false, l = 0) {
    super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = i, this.yRadius = r, this.aStartAngle = s, this.aEndAngle = o, this.aClockwise = a, this.aRotation = l;
  }
  getPoint(e, t = new $()) {
    let i = t, r = Math.PI * 2, s = this.aEndAngle - this.aStartAngle, o = Math.abs(s) < Number.EPSILON;
    for (; s < 0; ) s += r;
    for (; s > r; ) s -= r;
    s < Number.EPSILON && (o ? s = 0 : s = r), this.aClockwise === true && !o && (s === r ? s = -r : s = s - r);
    let a = this.aStartAngle + e * s, l = this.aX + this.xRadius * Math.cos(a), c = this.aY + this.yRadius * Math.sin(a);
    if (this.aRotation !== 0) {
      let h = Math.cos(this.aRotation), f = Math.sin(this.aRotation), u = l - this.aX, p = c - this.aY;
      l = u * h - p * f + this.aX, c = u * f + p * h + this.aY;
    }
    return i.set(l, c);
  }
  copy(e) {
    return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle, e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
};
var qa = class extends On {
  constructor(e, t, i, r, s, o) {
    super(e, t, i, i, r, s, o), this.isArcCurve = true, this.type = "ArcCurve";
  }
};
function Dc() {
  let n = 0, e = 0, t = 0, i = 0;
  function r(s, o, a, l) {
    n = s, e = a, t = -3 * s + 3 * o - 2 * a - l, i = 2 * s - 2 * o + a + l;
  }
  return { initCatmullRom: function(s, o, a, l, c) {
    r(o, a, c * (a - s), c * (l - o));
  }, initNonuniformCatmullRom: function(s, o, a, l, c, h, f) {
    let u = (o - s) / c - (a - s) / (c + h) + (a - o) / h, p = (a - o) / h - (l - o) / (h + f) + (l - a) / f;
    u *= h, p *= h, r(o, a, u, p);
  }, calc: function(s) {
    let o = s * s, a = o * s;
    return n + e * s + t * o + i * a;
  } };
}
var Fu = new C(), Uu = new C(), Cc = new Dc(), Pc = new Dc(), Lc = new Dc(), Ya = class extends Xt {
  constructor(e = [], t = false, i = "centripetal", r = 0.5) {
    super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = i, this.tension = r;
  }
  getPoint(e, t = new C()) {
    let i = t, r = this.points, s = r.length, o = (s - (this.closed ? 0 : 1)) * e, a = Math.floor(o), l = o - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / s) + 1) * s : l === 0 && a === s - 1 && (a = s - 2, l = 1);
    let c, h;
    this.closed || a > 0 ? c = r[(a - 1) % s] : (Uu.subVectors(r[0], r[1]).add(r[0]), c = Uu);
    let f = r[a % s], u = r[(a + 1) % s];
    if (this.closed || a + 2 < s ? h = r[(a + 2) % s] : (Fu.subVectors(r[s - 1], r[s - 2]).add(r[s - 1]), h = Fu), this.curveType === "centripetal" || this.curveType === "chordal") {
      let p = this.curveType === "chordal" ? 0.5 : 0.25, g = Math.pow(c.distanceToSquared(f), p), x = Math.pow(f.distanceToSquared(u), p), d = Math.pow(u.distanceToSquared(h), p);
      x < 1e-4 && (x = 1), g < 1e-4 && (g = x), d < 1e-4 && (d = x), Cc.initNonuniformCatmullRom(c.x, f.x, u.x, h.x, g, x, d), Pc.initNonuniformCatmullRom(c.y, f.y, u.y, h.y, g, x, d), Lc.initNonuniformCatmullRom(c.z, f.z, u.z, h.z, g, x, d);
    } else this.curveType === "catmullrom" && (Cc.initCatmullRom(c.x, f.x, u.x, h.x, this.tension), Pc.initCatmullRom(c.y, f.y, u.y, h.y, this.tension), Lc.initCatmullRom(c.z, f.z, u.z, h.z, this.tension));
    return i.set(Cc.calc(l), Pc.calc(l), Lc.calc(l)), i;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      let r = e.points[t];
      this.points.push(r.clone());
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
  toJSON() {
    let e = super.toJSON();
    e.points = [];
    for (let t = 0, i = this.points.length; t < i; t++) {
      let r = this.points[t];
      e.points.push(r.toArray());
    }
    return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      let r = e.points[t];
      this.points.push(new C().fromArray(r));
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
};
function Ic(n, e, t, i, r) {
  let s = (i - e) * 0.5, o = (r - t) * 0.5, a = n * n, l = n * a;
  return (2 * t - 2 * i + s + o) * l + (-3 * t + 3 * i - 2 * s - o) * a + s * n + t;
}
function I0(n, e) {
  let t = 1 - n;
  return t * t * e;
}
function N0(n, e) {
  return 2 * (1 - n) * n * e;
}
function F0(n, e) {
  return n * n * e;
}
function cr(n, e, t, i) {
  return I0(n, e) + N0(n, t) + F0(n, i);
}
function U0(n, e) {
  let t = 1 - n;
  return t * t * t * e;
}
function O0(n, e) {
  let t = 1 - n;
  return 3 * t * t * n * e;
}
function B0(n, e) {
  return 3 * (1 - n) * n * n * e;
}
function z0(n, e) {
  return n * n * n * e;
}
function hr(n, e, t, i, r) {
  return U0(n, e) + O0(n, t) + B0(n, i) + z0(n, r);
}
var jr = class extends Xt {
  constructor(e = new $(), t = new $(), i = new $(), r = new $()) {
    super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = i, this.v3 = r;
  }
  getPoint(e, t = new $()) {
    let i = t, r = this.v0, s = this.v1, o = this.v2, a = this.v3;
    return i.set(hr(e, r.x, s.x, o.x, a.x), hr(e, r.y, s.y, o.y, a.y)), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
};
var Ka = class extends Xt {
  constructor(e = new C(), t = new C(), i = new C(), r = new C()) {
    super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = i, this.v3 = r;
  }
  getPoint(e, t = new C()) {
    let i = t, r = this.v0, s = this.v1, o = this.v2, a = this.v3;
    return i.set(hr(e, r.x, s.x, o.x, a.x), hr(e, r.y, s.y, o.y, a.y), hr(e, r.z, s.z, o.z, a.z)), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
};
var es = class extends Xt {
  constructor(e = new $(), t = new $()) {
    super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new $()) {
    let i = t;
    return e === 1 ? i.copy(this.v2) : (i.copy(this.v2).sub(this.v1), i.multiplyScalar(e).add(this.v1)), i;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new $()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
};
var Za = class extends Xt {
  constructor(e = new C(), t = new C()) {
    super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new C()) {
    let i = t;
    return e === 1 ? i.copy(this.v2) : (i.copy(this.v2).sub(this.v1), i.multiplyScalar(e).add(this.v1)), i;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new C()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
};
var ts = class extends Xt {
  constructor(e = new $(), t = new $(), i = new $()) {
    super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = i;
  }
  getPoint(e, t = new $()) {
    let i = t, r = this.v0, s = this.v1, o = this.v2;
    return i.set(cr(e, r.x, s.x, o.x), cr(e, r.y, s.y, o.y)), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
};
var Ja = class extends Xt {
  constructor(e = new C(), t = new C(), i = new C()) {
    super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = i;
  }
  getPoint(e, t = new C()) {
    let i = t, r = this.v0, s = this.v1, o = this.v2;
    return i.set(cr(e, r.x, s.x, o.x), cr(e, r.y, s.y, o.y), cr(e, r.z, s.z, o.z)), i;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
};
var is = class extends Xt {
  constructor(e = []) {
    super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = e;
  }
  getPoint(e, t = new $()) {
    let i = t, r = this.points, s = (r.length - 1) * e, o = Math.floor(s), a = s - o, l = r[o === 0 ? o : o - 1], c = r[o], h = r[o > r.length - 2 ? r.length - 1 : o + 1], f = r[o > r.length - 3 ? r.length - 1 : o + 2];
    return i.set(Ic(a, l.x, c.x, h.x, f.x), Ic(a, l.y, c.y, h.y, f.y)), i;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      let r = e.points[t];
      this.points.push(r.clone());
    }
    return this;
  }
  toJSON() {
    let e = super.toJSON();
    e.points = [];
    for (let t = 0, i = this.points.length; t < i; t++) {
      let r = this.points[t];
      e.points.push(r.toArray());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, i = e.points.length; t < i; t++) {
      let r = e.points[t];
      this.points.push(new $().fromArray(r));
    }
    return this;
  }
};
var $a = class extends Xt {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = false, this.cacheLengths = null;
  }
  add(e) {
    this.curves.push(e);
  }
  closePath() {
    let e = this.curves[0].getPoint(0), t = this.curves[this.curves.length - 1].getPoint(1);
    if (!e.equals(t)) {
      let i = e.isVector2 === true ? "LineCurve" : "LineCurve3";
      this.curves.push(new ns[i](t, e));
    }
    return this;
  }
  getPoint(e, t) {
    let i = e * this.getLength(), r = this.getCurveLengths(), s = 0;
    for (; s < r.length; ) {
      if (r[s] >= i) {
        let o = r[s] - i, a = this.curves[s], l = a.getLength(), c = l === 0 ? 0 : 1 - o / l;
        return a.getPointAt(c, t);
      }
      s++;
    }
    return null;
  }
  getLength() {
    let e = this.getCurveLengths();
    return e[e.length - 1];
  }
  updateArcLengths() {
    this.needsUpdate = true, this.cacheLengths = null, this.getCurveLengths();
  }
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
    let e = [], t = 0;
    for (let i = 0, r = this.curves.length; i < r; i++) t += this.curves[i].getLength(), e.push(t);
    return this.cacheLengths = e, e;
  }
  getSpacedPoints(e = 40) {
    let t = [];
    for (let i = 0; i <= e; i++) t.push(this.getPoint(i / e));
    return this.autoClose && t.push(t[0]), t;
  }
  getPoints(e = 12) {
    let t = [], i;
    for (let r = 0, s = this.curves; r < s.length; r++) {
      let o = s[r], a = o.isEllipseCurve ? e * 2 : o.isLineCurve || o.isLineCurve3 ? 1 : o.isSplineCurve ? e * o.points.length : e, l = o.getPoints(a);
      for (let c = 0; c < l.length; c++) {
        let h = l[c];
        i && i.equals(h) || (t.push(h), i = h);
      }
    }
    return this.autoClose && t.length > 1 && !t[t.length - 1].equals(t[0]) && t.push(t[0]), t;
  }
  copy(e) {
    super.copy(e), this.curves = [];
    for (let t = 0, i = e.curves.length; t < i; t++) {
      let r = e.curves[t];
      this.curves.push(r.clone());
    }
    return this.autoClose = e.autoClose, this.cacheLengths = null, this;
  }
  toJSON() {
    let e = super.toJSON();
    e.autoClose = this.autoClose, e.curves = [];
    for (let t = 0, i = this.curves.length; t < i; t++) {
      let r = this.curves[t];
      e.curves.push(r.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.autoClose = e.autoClose, this.curves = [];
    for (let t = 0, i = e.curves.length; t < i; t++) {
      let r = e.curves[t];
      this.curves.push(new ns[r.type]().fromJSON(r));
    }
    return this.cacheLengths = null, this;
  }
};
var Bn = class extends $a {
  constructor(e) {
    super(), this.type = "Path", this.currentPoint = new $(), e && this.setFromPoints(e);
  }
  setFromPoints(e) {
    this.moveTo(e[0].x, e[0].y);
    for (let t = 1, i = e.length; t < i; t++) this.lineTo(e[t].x, e[t].y);
    return this;
  }
  moveTo(e, t) {
    return this.currentPoint.set(e, t), this;
  }
  lineTo(e, t) {
    let i = new es(this.currentPoint.clone(), new $(e, t));
    return this.curves.push(i), this.currentPoint.set(e, t), this;
  }
  quadraticCurveTo(e, t, i, r) {
    let s = new ts(this.currentPoint.clone(), new $(e, t), new $(i, r));
    return this.curves.push(s), this.currentPoint.set(i, r), this;
  }
  bezierCurveTo(e, t, i, r, s, o) {
    let a = new jr(this.currentPoint.clone(), new $(e, t), new $(i, r), new $(s, o));
    return this.curves.push(a), this.currentPoint.set(s, o), this;
  }
  splineThru(e) {
    let t = [this.currentPoint.clone()].concat(e), i = new is(t);
    return this.curves.push(i), this.currentPoint.copy(e[e.length - 1]), this;
  }
  arc(e, t, i, r, s, o) {
    let a = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(e + a, t + l, i, r, s, o), this;
  }
  absarc(e, t, i, r, s, o) {
    return this.absellipse(e, t, i, i, r, s, o), this;
  }
  ellipse(e, t, i, r, s, o, a, l) {
    let c = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(e + c, t + h, i, r, s, o, a, l), this;
  }
  absellipse(e, t, i, r, s, o, a, l) {
    let c = new On(e, t, i, r, s, o, a, l);
    if (this.curves.length > 0) {
      let f = c.getPoint(0);
      f.equals(this.currentPoint) || this.lineTo(f.x, f.y);
    }
    this.curves.push(c);
    let h = c.getPoint(1);
    return this.currentPoint.copy(h), this;
  }
  copy(e) {
    return super.copy(e), this.currentPoint.copy(e.currentPoint), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.currentPoint = this.currentPoint.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.currentPoint.fromArray(e.currentPoint), this;
  }
};
var ci = class extends Bn {
  constructor(e) {
    super(e), this.uuid = ki(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(e) {
    let t = [];
    for (let i = 0, r = this.holes.length; i < r; i++) t[i] = this.holes[i].getPoints(e);
    return t;
  }
  extractPoints(e) {
    return { shape: this.getPoints(e), holes: this.getPointsHoles(e) };
  }
  copy(e) {
    super.copy(e), this.holes = [];
    for (let t = 0, i = e.holes.length; t < i; t++) {
      let r = e.holes[t];
      this.holes.push(r.clone());
    }
    return this;
  }
  toJSON() {
    let e = super.toJSON();
    e.uuid = this.uuid, e.holes = [];
    for (let t = 0, i = this.holes.length; t < i; t++) {
      let r = this.holes[t];
      e.holes.push(r.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.uuid = e.uuid, this.holes = [];
    for (let t = 0, i = e.holes.length; t < i; t++) {
      let r = e.holes[t];
      this.holes.push(new Bn().fromJSON(r));
    }
    return this;
  }
};
function Uc(n, e, t = 2) {
  let i = e && e.length, r = i ? e[0] * t : n.length, s = Bu(n, 0, r, t, true), o = [];
  if (!s || s.next === s.prev) return o;
  let a, l, c;
  if (i && (s = W0(n, e, s, t)), n.length > 80 * t) {
    a = n[0], l = n[1];
    let h = a, f = l;
    for (let u = t; u < r; u += t) {
      let p = n[u], g = n[u + 1];
      p < a && (a = p), g < l && (l = g), p > h && (h = p), g > f && (f = g);
    }
    c = Math.max(h - a, f - l), c = c !== 0 ? 32767 / c : 0;
  }
  return vo(s, o, t, a, l, c, 0), o;
}
function Bu(n, e, t, i, r) {
  let s;
  if (r === tg(n, e, t, i) > 0) for (let o = e; o < t; o += i) s = Ou(o / i | 0, n[o], n[o + 1], s);
  else for (let o = t - i; o >= e; o -= i) s = Ou(o / i | 0, n[o], n[o + 1], s);
  return s && rs(s, s.next) && (Mo(s), s = s.next), s;
}
function ur(n, e) {
  if (!n) return n;
  e || (e = n);
  let t = n, i;
  do
    if (i = false, !t.steiner && (rs(t, t.next) || Gt(t.prev, t, t.next) === 0)) {
      if (Mo(t), t = e = t.prev, t === t.next) break;
      i = true;
    } else t = t.next;
  while (i || t !== e);
  return e;
}
function vo(n, e, t, i, r, s, o) {
  if (!n) return;
  !o && s && Z0(n, i, r, s);
  let a = n;
  for (; n.prev !== n.next; ) {
    let l = n.prev, c = n.next;
    if (s ? H0(n, i, r, s) : k0(n)) {
      e.push(l.i, n.i, c.i), Mo(n), n = c.next, a = c.next;
      continue;
    }
    if (n = c, n === a) {
      o ? o === 1 ? (n = G0(ur(n), e), vo(n, e, t, i, r, s, 2)) : o === 2 && V0(n, e, t, i, r, s) : vo(ur(n), e, t, i, r, s, 1);
      break;
    }
  }
}
function k0(n) {
  let e = n.prev, t = n, i = n.next;
  if (Gt(e, t, i) >= 0) return false;
  let r = e.x, s = t.x, o = i.x, a = e.y, l = t.y, c = i.y, h = Math.min(r, s, o), f = Math.min(a, l, c), u = Math.max(r, s, o), p = Math.max(a, l, c), g = i.next;
  for (; g !== e; ) {
    if (g.x >= h && g.x <= u && g.y >= f && g.y <= p && xo(r, a, s, l, o, c, g.x, g.y) && Gt(g.prev, g, g.next) >= 0) return false;
    g = g.next;
  }
  return true;
}
function H0(n, e, t, i) {
  let r = n.prev, s = n, o = n.next;
  if (Gt(r, s, o) >= 0) return false;
  let a = r.x, l = s.x, c = o.x, h = r.y, f = s.y, u = o.y, p = Math.min(a, l, c), g = Math.min(h, f, u), x = Math.max(a, l, c), d = Math.max(h, f, u), m = Nc(p, g, e, t, i), _ = Nc(x, d, e, t, i), M = n.prevZ, y = n.nextZ;
  for (; M && M.z >= m && y && y.z <= _; ) {
    if (M.x >= p && M.x <= x && M.y >= g && M.y <= d && M !== r && M !== o && xo(a, h, l, f, c, u, M.x, M.y) && Gt(M.prev, M, M.next) >= 0 || (M = M.prevZ, y.x >= p && y.x <= x && y.y >= g && y.y <= d && y !== r && y !== o && xo(a, h, l, f, c, u, y.x, y.y) && Gt(y.prev, y, y.next) >= 0)) return false;
    y = y.nextZ;
  }
  for (; M && M.z >= m; ) {
    if (M.x >= p && M.x <= x && M.y >= g && M.y <= d && M !== r && M !== o && xo(a, h, l, f, c, u, M.x, M.y) && Gt(M.prev, M, M.next) >= 0) return false;
    M = M.prevZ;
  }
  for (; y && y.z <= _; ) {
    if (y.x >= p && y.x <= x && y.y >= g && y.y <= d && y !== r && y !== o && xo(a, h, l, f, c, u, y.x, y.y) && Gt(y.prev, y, y.next) >= 0) return false;
    y = y.nextZ;
  }
  return true;
}
function G0(n, e) {
  let t = n;
  do {
    let i = t.prev, r = t.next.next;
    !rs(i, r) && ku(i, t, t.next, r) && _o(i, r) && _o(r, i) && (e.push(i.i, t.i, r.i), Mo(t), Mo(t.next), t = n = r), t = t.next;
  } while (t !== n);
  return ur(t);
}
function V0(n, e, t, i, r, s) {
  let o = n;
  do {
    let a = o.next.next;
    for (; a !== o.prev; ) {
      if (o.i !== a.i && Q0(o, a)) {
        let l = Hu(o, a);
        o = ur(o, o.next), l = ur(l, l.next), vo(o, e, t, i, r, s, 0), vo(l, e, t, i, r, s, 0);
        return;
      }
      a = a.next;
    }
    o = o.next;
  } while (o !== n);
}
function W0(n, e, t, i) {
  let r = [];
  for (let s = 0, o = e.length; s < o; s++) {
    let a = e[s] * i, l = s < o - 1 ? e[s + 1] * i : n.length, c = Bu(n, a, l, i, false);
    c === c.next && (c.steiner = true), r.push($0(c));
  }
  r.sort(X0);
  for (let s = 0; s < r.length; s++) t = q0(r[s], t);
  return t;
}
function X0(n, e) {
  let t = n.x - e.x;
  if (t === 0 && (t = n.y - e.y, t === 0)) {
    let i = (n.next.y - n.y) / (n.next.x - n.x), r = (e.next.y - e.y) / (e.next.x - e.x);
    t = i - r;
  }
  return t;
}
function q0(n, e) {
  let t = Y0(n, e);
  if (!t) return e;
  let i = Hu(t, n);
  return ur(i, i.next), ur(t, t.next);
}
function Y0(n, e) {
  let t = e, i = n.x, r = n.y, s = -1 / 0, o;
  if (rs(n, t)) return t;
  do {
    if (rs(n, t.next)) return t.next;
    if (r <= t.y && r >= t.next.y && t.next.y !== t.y) {
      let f = t.x + (r - t.y) * (t.next.x - t.x) / (t.next.y - t.y);
      if (f <= i && f > s && (s = f, o = t.x < t.next.x ? t : t.next, f === i)) return o;
    }
    t = t.next;
  } while (t !== e);
  if (!o) return null;
  let a = o, l = o.x, c = o.y, h = 1 / 0;
  t = o;
  do {
    if (i >= t.x && t.x >= l && i !== t.x && zu(r < c ? i : s, r, l, c, r < c ? s : i, r, t.x, t.y)) {
      let f = Math.abs(r - t.y) / (i - t.x);
      _o(t, n) && (f < h || f === h && (t.x > o.x || t.x === o.x && K0(o, t))) && (o = t, h = f);
    }
    t = t.next;
  } while (t !== a);
  return o;
}
function K0(n, e) {
  return Gt(n.prev, n, e.prev) < 0 && Gt(e.next, n, n.next) < 0;
}
function Z0(n, e, t, i) {
  let r = n;
  do
    r.z === 0 && (r.z = Nc(r.x, r.y, e, t, i)), r.prevZ = r.prev, r.nextZ = r.next, r = r.next;
  while (r !== n);
  r.prevZ.nextZ = null, r.prevZ = null, J0(r);
}
function J0(n) {
  let e, t = 1;
  do {
    let i = n, r;
    n = null;
    let s = null;
    for (e = 0; i; ) {
      e++;
      let o = i, a = 0;
      for (let c = 0; c < t && (a++, o = o.nextZ, !!o); c++) ;
      let l = t;
      for (; a > 0 || l > 0 && o; ) a !== 0 && (l === 0 || !o || i.z <= o.z) ? (r = i, i = i.nextZ, a--) : (r = o, o = o.nextZ, l--), s ? s.nextZ = r : n = r, r.prevZ = s, s = r;
      i = o;
    }
    s.nextZ = null, t *= 2;
  } while (e > 1);
  return n;
}
function Nc(n, e, t, i, r) {
  return n = (n - t) * r | 0, e = (e - i) * r | 0, n = (n | n << 8) & 16711935, n = (n | n << 4) & 252645135, n = (n | n << 2) & 858993459, n = (n | n << 1) & 1431655765, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765, n | e << 1;
}
function $0(n) {
  let e = n, t = n;
  do
    (e.x < t.x || e.x === t.x && e.y < t.y) && (t = e), e = e.next;
  while (e !== n);
  return t;
}
function zu(n, e, t, i, r, s, o, a) {
  return (r - o) * (e - a) >= (n - o) * (s - a) && (n - o) * (i - a) >= (t - o) * (e - a) && (t - o) * (s - a) >= (r - o) * (i - a);
}
function xo(n, e, t, i, r, s, o, a) {
  return !(n === o && e === a) && zu(n, e, t, i, r, s, o, a);
}
function Q0(n, e) {
  return n.next.i !== e.i && n.prev.i !== e.i && !j0(n, e) && (_o(n, e) && _o(e, n) && eg(n, e) && (Gt(n.prev, n, e.prev) || Gt(n, e.prev, e)) || rs(n, e) && Gt(n.prev, n, n.next) > 0 && Gt(e.prev, e, e.next) > 0);
}
function Gt(n, e, t) {
  return (e.y - n.y) * (t.x - e.x) - (e.x - n.x) * (t.y - e.y);
}
function rs(n, e) {
  return n.x === e.x && n.y === e.y;
}
function ku(n, e, t, i) {
  let r = ja(Gt(n, e, t)), s = ja(Gt(n, e, i)), o = ja(Gt(t, i, n)), a = ja(Gt(t, i, e));
  return !!(r !== s && o !== a || r === 0 && Qa(n, t, e) || s === 0 && Qa(n, i, e) || o === 0 && Qa(t, n, i) || a === 0 && Qa(t, e, i));
}
function Qa(n, e, t) {
  return e.x <= Math.max(n.x, t.x) && e.x >= Math.min(n.x, t.x) && e.y <= Math.max(n.y, t.y) && e.y >= Math.min(n.y, t.y);
}
function ja(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}
function j0(n, e) {
  let t = n;
  do {
    if (t.i !== n.i && t.next.i !== n.i && t.i !== e.i && t.next.i !== e.i && ku(t, t.next, n, e)) return true;
    t = t.next;
  } while (t !== n);
  return false;
}
function _o(n, e) {
  return Gt(n.prev, n, n.next) < 0 ? Gt(n, e, n.next) >= 0 && Gt(n, n.prev, e) >= 0 : Gt(n, e, n.prev) < 0 || Gt(n, n.next, e) < 0;
}
function eg(n, e) {
  let t = n, i = false, r = (n.x + e.x) / 2, s = (n.y + e.y) / 2;
  do
    t.y > s != t.next.y > s && t.next.y !== t.y && r < (t.next.x - t.x) * (s - t.y) / (t.next.y - t.y) + t.x && (i = !i), t = t.next;
  while (t !== n);
  return i;
}
function Hu(n, e) {
  let t = Fc(n.i, n.x, n.y), i = Fc(e.i, e.x, e.y), r = n.next, s = e.prev;
  return n.next = e, e.prev = n, t.next = r, r.prev = t, i.next = t, t.prev = i, s.next = i, i.prev = s, i;
}
function Ou(n, e, t, i) {
  let r = Fc(n, e, t);
  return i ? (r.next = i.next, r.prev = i, i.next.prev = r, i.next = r) : (r.prev = r, r.next = r), r;
}
function Mo(n) {
  n.next.prev = n.prev, n.prev.next = n.next, n.prevZ && (n.prevZ.nextZ = n.nextZ), n.nextZ && (n.nextZ.prevZ = n.prevZ);
}
function Fc(n, e, t) {
  return { i: n, x: e, y: t, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: false };
}
function tg(n, e, t, i) {
  let r = 0;
  for (let s = e, o = t - i; s < t; s += i) r += (n[o] - n[s]) * (n[s + 1] + n[o + 1]), o = s;
  return r;
}
var el = class {
  static triangulate(e, t, i = 2) {
    return Uc(e, t, i);
  }
};
var en = class n {
  static area(e) {
    let t = e.length, i = 0;
    for (let r = t - 1, s = 0; s < t; r = s++) i += e[r].x * e[s].y - e[s].x * e[r].y;
    return i * 0.5;
  }
  static isClockWise(e) {
    return n.area(e) < 0;
  }
  static triangulateShape(e, t) {
    let i = [], r = [], s = [];
    Gu(e), Vu(i, e);
    let o = e.length;
    t.forEach(Gu);
    for (let l = 0; l < t.length; l++) r.push(o), o += t[l].length, Vu(i, t[l]);
    let a = el.triangulate(i, r);
    for (let l = 0; l < a.length; l += 3) s.push(a.slice(l, l + 3));
    return s;
  }
};
function Gu(n) {
  let e = n.length;
  e > 2 && n[e - 1].equals(n[0]) && n.pop();
}
function Vu(n, e) {
  for (let t = 0; t < e.length; t++) n.push(e[t].x), n.push(e[t].y);
}
var fn = class n extends nt {
  constructor(e = new ci([new $(0.5, 0.5), new $(-0.5, 0.5), new $(-0.5, -0.5), new $(0.5, -0.5)]), t = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: e, options: t }, e = Array.isArray(e) ? e : [e];
    let i = this, r = [], s = [];
    for (let a = 0, l = e.length; a < l; a++) {
      let c = e[a];
      o(c);
    }
    this.setAttribute("position", new ke(r, 3)), this.setAttribute("uv", new ke(s, 2)), this.computeVertexNormals();
    function o(a) {
      let l = [], c = t.curveSegments !== void 0 ? t.curveSegments : 12, h = t.steps !== void 0 ? t.steps : 1, f = t.depth !== void 0 ? t.depth : 1, u = t.bevelEnabled !== void 0 ? t.bevelEnabled : true, p = t.bevelThickness !== void 0 ? t.bevelThickness : 0.2, g = t.bevelSize !== void 0 ? t.bevelSize : p - 0.1, x = t.bevelOffset !== void 0 ? t.bevelOffset : 0, d = t.bevelSegments !== void 0 ? t.bevelSegments : 3, m = t.extrudePath, _ = t.UVGenerator !== void 0 ? t.UVGenerator : ig, M, y = false, T, S, v, E;
      if (m) {
        M = m.getSpacedPoints(h), y = true, u = false;
        let D = m.isCatmullRomCurve3 ? m.closed : false;
        T = m.computeFrenetFrames(h, D), S = new C(), v = new C(), E = new C();
      }
      u || (d = 0, p = 0, g = 0, x = 0);
      let P = a.extractPoints(c), A = P.shape, I = P.holes;
      !en.isClockWise(A) && (A = A.reverse());
      for (let D = 0, W = I.length; D < W; D++) {
        let J = I[D];
        en.isClockWise(J) && (I[D] = J.reverse());
      }
      function N(D) {
        let J = 10000000000000001e-36, se = D[0];
        for (let j = 1; j <= D.length; j++) {
          let Ne = j % D.length, we = D[Ne], qe = we.x - se.x, it = we.y - se.y, xt = qe * qe + it * it, F = Math.max(Math.abs(we.x), Math.abs(we.y), Math.abs(se.x), Math.abs(se.y)), Ut = J * F * F;
          if (xt <= Ut) {
            D.splice(Ne, 1), j--;
            continue;
          }
          se = we;
        }
      }
      N(A), I.forEach(N);
      let B = I.length, z = A;
      for (let D = 0; D < B; D++) {
        let W = I[D];
        A = A.concat(W);
      }
      function Z(D, W, J) {
        return W || ft("ExtrudeGeometry: vec does not exist"), D.clone().addScaledVector(W, J);
      }
      let k = A.length;
      function ie(D, W, J) {
        let se, j, Ne, we = D.x - W.x, qe = D.y - W.y, it = J.x - D.x, xt = J.y - D.y, F = we * we + qe * qe, Ut = we * xt - qe * it;
        if (Math.abs(Ut) > Number.EPSILON) {
          let dt = Math.sqrt(F), Rt = Math.sqrt(it * it + xt * xt), ge = W.x - qe / dt, Vt = W.y + we / dt, Je = J.x - xt / Rt, tt = J.y + it / Rt, R = ((Je - ge) * xt - (tt - Vt) * it) / (we * xt - qe * it);
          se = ge + we * R - D.x, j = Vt + qe * R - D.y;
          let b = se * se + j * j;
          if (b <= 2) return new $(se, j);
          Ne = Math.sqrt(b / 2);
        } else {
          let dt = false;
          we > Number.EPSILON ? it > Number.EPSILON && (dt = true) : we < -Number.EPSILON ? it < -Number.EPSILON && (dt = true) : Math.sign(qe) === Math.sign(xt) && (dt = true), dt ? (se = -qe, j = we, Ne = Math.sqrt(F)) : (se = we, j = qe, Ne = Math.sqrt(F / 2));
        }
        return new $(se / Ne, j / Ne);
      }
      let q = [];
      for (let D = 0, W = z.length, J = W - 1, se = D + 1; D < W; D++, J++, se++) J === W && (J = 0), se === W && (se = 0), q[D] = ie(z[D], z[J], z[se]);
      let ne = [], H, ae = q.concat();
      for (let D = 0, W = B; D < W; D++) {
        let J = I[D];
        H = [];
        for (let se = 0, j = J.length, Ne = j - 1, we = se + 1; se < j; se++, Ne++, we++) Ne === j && (Ne = 0), we === j && (we = 0), H[se] = ie(J[se], J[Ne], J[we]);
        ne.push(H), ae = ae.concat(H);
      }
      let Te;
      if (d === 0) Te = en.triangulateShape(z, I);
      else {
        let D = [], W = [];
        for (let J = 0; J < d; J++) {
          let se = J / d, j = p * Math.cos(se * Math.PI / 2), Ne = g * Math.sin(se * Math.PI / 2) + x;
          for (let we = 0, qe = z.length; we < qe; we++) {
            let it = Z(z[we], q[we], Ne);
            ze(it.x, it.y, -j), se === 0 && D.push(it);
          }
          for (let we = 0, qe = B; we < qe; we++) {
            let it = I[we];
            H = ne[we];
            let xt = [];
            for (let F = 0, Ut = it.length; F < Ut; F++) {
              let dt = Z(it[F], H[F], Ne);
              ze(dt.x, dt.y, -j), se === 0 && xt.push(dt);
            }
            se === 0 && W.push(xt);
          }
        }
        Te = en.triangulateShape(D, W);
      }
      let Y = Te.length, oe = g + x;
      for (let D = 0; D < k; D++) {
        let W = u ? Z(A[D], ae[D], oe) : A[D];
        y ? (v.copy(T.normals[0]).multiplyScalar(W.x), S.copy(T.binormals[0]).multiplyScalar(W.y), E.copy(M[0]).add(v).add(S), ze(E.x, E.y, E.z)) : ze(W.x, W.y, 0);
      }
      for (let D = 1; D <= h; D++) for (let W = 0; W < k; W++) {
        let J = u ? Z(A[W], ae[W], oe) : A[W];
        y ? (v.copy(T.normals[D]).multiplyScalar(J.x), S.copy(T.binormals[D]).multiplyScalar(J.y), E.copy(M[D]).add(v).add(S), ze(E.x, E.y, E.z)) : ze(J.x, J.y, f / h * D);
      }
      for (let D = d - 1; D >= 0; D--) {
        let W = D / d, J = p * Math.cos(W * Math.PI / 2), se = g * Math.sin(W * Math.PI / 2) + x;
        for (let j = 0, Ne = z.length; j < Ne; j++) {
          let we = Z(z[j], q[j], se);
          ze(we.x, we.y, f + J);
        }
        for (let j = 0, Ne = I.length; j < Ne; j++) {
          let we = I[j];
          H = ne[j];
          for (let qe = 0, it = we.length; qe < it; qe++) {
            let xt = Z(we[qe], H[qe], se);
            y ? ze(xt.x, xt.y + M[h - 1].y, M[h - 1].x + J) : ze(xt.x, xt.y, f + J);
          }
        }
      }
      ue(), De();
      function ue() {
        let D = r.length / 3;
        if (u) {
          let W = 0, J = k * W;
          for (let se = 0; se < Y; se++) {
            let j = Te[se];
            bt(j[2] + J, j[1] + J, j[0] + J);
          }
          W = h + d * 2, J = k * W;
          for (let se = 0; se < Y; se++) {
            let j = Te[se];
            bt(j[0] + J, j[1] + J, j[2] + J);
          }
        } else {
          for (let W = 0; W < Y; W++) {
            let J = Te[W];
            bt(J[2], J[1], J[0]);
          }
          for (let W = 0; W < Y; W++) {
            let J = Te[W];
            bt(J[0] + k * h, J[1] + k * h, J[2] + k * h);
          }
        }
        i.addGroup(D, r.length / 3 - D, 0);
      }
      function De() {
        let D = r.length / 3, W = 0;
        de(z, W), W += z.length;
        for (let J = 0, se = I.length; J < se; J++) {
          let j = I[J];
          de(j, W), W += j.length;
        }
        i.addGroup(D, r.length / 3 - D, 1);
      }
      function de(D, W) {
        let J = D.length;
        for (; --J >= 0; ) {
          let se = J, j = J - 1;
          j < 0 && (j = D.length - 1);
          for (let Ne = 0, we = h + d * 2; Ne < we; Ne++) {
            let qe = k * Ne, it = k * (Ne + 1), xt = W + se + qe, F = W + j + qe, Ut = W + j + it, dt = W + se + it;
            Ve(xt, F, Ut, dt);
          }
        }
      }
      function ze(D, W, J) {
        l.push(D), l.push(W), l.push(J);
      }
      function bt(D, W, J) {
        rt(D), rt(W), rt(J);
        let se = r.length / 3, j = _.generateTopUV(i, r, se - 3, se - 2, se - 1);
        et(j[0]), et(j[1]), et(j[2]);
      }
      function Ve(D, W, J, se) {
        rt(D), rt(W), rt(se), rt(W), rt(J), rt(se);
        let j = r.length / 3, Ne = _.generateSideWallUV(i, r, j - 6, j - 3, j - 2, j - 1);
        et(Ne[0]), et(Ne[1]), et(Ne[3]), et(Ne[1]), et(Ne[2]), et(Ne[3]);
      }
      function rt(D) {
        r.push(l[D * 3 + 0]), r.push(l[D * 3 + 1]), r.push(l[D * 3 + 2]);
      }
      function et(D) {
        s.push(D.x), s.push(D.y);
      }
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  toJSON() {
    let e = super.toJSON(), t = this.parameters.shapes, i = this.parameters.options;
    return ng(t, i, e);
  }
  static fromJSON(e, t) {
    let i = [];
    for (let s = 0, o = e.shapes.length; s < o; s++) {
      let a = t[e.shapes[s]];
      i.push(a);
    }
    let r = e.options.extrudePath;
    return r !== void 0 && (e.options.extrudePath = new ns[r.type]().fromJSON(r)), new n(i, e.options);
  }
}, ig = { generateTopUV: function(n, e, t, i, r) {
  let s = e[t * 3], o = e[t * 3 + 1], a = e[i * 3], l = e[i * 3 + 1], c = e[r * 3], h = e[r * 3 + 1];
  return [new $(s, o), new $(a, l), new $(c, h)];
}, generateSideWallUV: function(n, e, t, i, r, s) {
  let o = e[t * 3], a = e[t * 3 + 1], l = e[t * 3 + 2], c = e[i * 3], h = e[i * 3 + 1], f = e[i * 3 + 2], u = e[r * 3], p = e[r * 3 + 1], g = e[r * 3 + 2], x = e[s * 3], d = e[s * 3 + 1], m = e[s * 3 + 2];
  return Math.abs(a - h) < Math.abs(o - c) ? [new $(o, 1 - l), new $(c, 1 - f), new $(u, 1 - g), new $(x, 1 - m)] : [new $(a, 1 - l), new $(h, 1 - f), new $(p, 1 - g), new $(d, 1 - m)];
} };
function ng(n, e, t) {
  if (t.shapes = [], Array.isArray(n)) for (let i = 0, r = n.length; i < r; i++) {
    let s = n[i];
    t.shapes.push(s.uuid);
  }
  else t.shapes.push(n.uuid);
  return t.options = Object.assign({}, e), e.extrudePath !== void 0 && (t.options.extrudePath = e.extrudePath.toJSON()), t;
}
var tl = class n extends nt {
  constructor(e = [new $(0, -0.5), new $(0.5, 0), new $(0, 0.5)], t = 12, i = 0, r = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = { points: e, segments: t, phiStart: i, phiLength: r }, t = Math.floor(t), r = Qe(r, 0, Math.PI * 2);
    let s = [], o = [], a = [], l = [], c = [], h = 1 / t, f = new C(), u = new $(), p = new C(), g = new C(), x = new C(), d = 0, m = 0;
    for (let _ = 0; _ <= e.length - 1; _++) switch (_) {
      case 0:
        d = e[_ + 1].x - e[_].x, m = e[_ + 1].y - e[_].y, p.x = m * 1, p.y = -d, p.z = m * 0, x.copy(p), p.normalize(), l.push(p.x, p.y, p.z);
        break;
      case e.length - 1:
        x.normalize(), l.push(x.x, x.y, x.z);
        break;
      default:
        d = e[_ + 1].x - e[_].x, m = e[_ + 1].y - e[_].y, p.x = m * 1, p.y = -d, p.z = m * 0, g.copy(p), p.x += x.x, p.y += x.y, p.z += x.z, p.normalize(), l.push(p.x, p.y, p.z), x.copy(g);
    }
    for (let _ = 0; _ <= t; _++) {
      let M = i + _ * h * r, y = Math.sin(M), T = Math.cos(M);
      for (let S = 0; S <= e.length - 1; S++) {
        f.x = e[S].x * y, f.y = e[S].y, f.z = e[S].x * T, o.push(f.x, f.y, f.z), u.x = _ / t, u.y = S / (e.length - 1), a.push(u.x, u.y);
        let v = l[3 * S + 0] * y, E = l[3 * S + 1], P = l[3 * S + 0] * T;
        c.push(v, E, P);
      }
    }
    for (let _ = 0; _ < t; _++) for (let M = 0; M < e.length - 1; M++) {
      let y = M + _ * e.length, T = y, S = y + e.length, v = y + e.length + 1, E = y + 1;
      s.push(T, S, E), s.push(v, E, S);
    }
    this.setIndex(s), this.setAttribute("position", new ke(o, 3)), this.setAttribute("uv", new ke(a, 2)), this.setAttribute("normal", new ke(c, 3));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new n(e.points, e.segments, e.phiStart, e.phiLength);
  }
};
var il = class n extends Xa {
  constructor(e = 1, t = 0) {
    let i = [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], r = [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2];
    super(i, r, e, t), this.type = "OctahedronGeometry", this.parameters = { radius: e, detail: t };
  }
  static fromJSON(e) {
    return new n(e.radius, e.detail);
  }
};
var Mt = class n extends nt {
  constructor(e = 1, t = 1, i = 1, r = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: i, heightSegments: r };
    let s = e / 2, o = t / 2, a = Math.floor(i), l = Math.floor(r), c = a + 1, h = l + 1, f = e / a, u = t / l, p = [], g = [], x = [], d = [];
    for (let m = 0; m < h; m++) {
      let _ = m * u - o;
      for (let M = 0; M < c; M++) {
        let y = M * f - s;
        g.push(y, -_, 0), x.push(0, 0, 1), d.push(M / a), d.push(1 - m / l);
      }
    }
    for (let m = 0; m < l; m++) for (let _ = 0; _ < a; _++) {
      let M = _ + c * m, y = _ + c * (m + 1), T = _ + 1 + c * (m + 1), S = _ + 1 + c * m;
      p.push(M, y, S), p.push(y, T, S);
    }
    this.setIndex(p), this.setAttribute("position", new ke(g, 3)), this.setAttribute("normal", new ke(x, 3)), this.setAttribute("uv", new ke(d, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new n(e.width, e.height, e.widthSegments, e.heightSegments);
  }
};
var nl = class n extends nt {
  constructor(e = 0.5, t = 1, i = 32, r = 1, s = 0, o = Math.PI * 2) {
    super(), this.type = "RingGeometry", this.parameters = { innerRadius: e, outerRadius: t, thetaSegments: i, phiSegments: r, thetaStart: s, thetaLength: o }, i = Math.max(3, i), r = Math.max(1, r);
    let a = [], l = [], c = [], h = [], f = e, u = (t - e) / r, p = new C(), g = new $();
    for (let x = 0; x <= r; x++) {
      for (let d = 0; d <= i; d++) {
        let m = s + d / i * o;
        p.x = f * Math.cos(m), p.y = f * Math.sin(m), l.push(p.x, p.y, p.z), c.push(0, 0, 1), g.x = (p.x / t + 1) / 2, g.y = (p.y / t + 1) / 2, h.push(g.x, g.y);
      }
      f += u;
    }
    for (let x = 0; x < r; x++) {
      let d = x * (i + 1);
      for (let m = 0; m < i; m++) {
        let _ = m + d, M = _, y = _ + i + 1, T = _ + i + 2, S = _ + 1;
        a.push(M, y, S), a.push(y, T, S);
      }
    }
    this.setIndex(a), this.setAttribute("position", new ke(l, 3)), this.setAttribute("normal", new ke(c, 3)), this.setAttribute("uv", new ke(h, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new n(e.innerRadius, e.outerRadius, e.thetaSegments, e.phiSegments, e.thetaStart, e.thetaLength);
  }
};
var rl = class n extends nt {
  constructor(e = new ci([new $(0, 0.5), new $(-0.5, -0.5), new $(0.5, -0.5)]), t = 12) {
    super(), this.type = "ShapeGeometry", this.parameters = { shapes: e, curveSegments: t };
    let i = [], r = [], s = [], o = [], a = 0, l = 0;
    if (Array.isArray(e) === false) c(e);
    else for (let h = 0; h < e.length; h++) c(e[h]), this.addGroup(a, l, h), a += l, l = 0;
    this.setIndex(i), this.setAttribute("position", new ke(r, 3)), this.setAttribute("normal", new ke(s, 3)), this.setAttribute("uv", new ke(o, 2));
    function c(h) {
      let f = r.length / 3, u = h.extractPoints(t), p = u.shape, g = u.holes;
      en.isClockWise(p) === false && (p = p.reverse());
      for (let d = 0, m = g.length; d < m; d++) {
        let _ = g[d];
        en.isClockWise(_) === true && (g[d] = _.reverse());
      }
      let x = en.triangulateShape(p, g);
      for (let d = 0, m = g.length; d < m; d++) {
        let _ = g[d];
        p = p.concat(_);
      }
      for (let d = 0, m = p.length; d < m; d++) {
        let _ = p[d];
        r.push(_.x, _.y, 0), s.push(0, 0, 1), o.push(_.x, _.y);
      }
      for (let d = 0, m = x.length; d < m; d++) {
        let _ = x[d], M = _[0] + f, y = _[1] + f, T = _[2] + f;
        i.push(M, y, T), l += 3;
      }
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  toJSON() {
    let e = super.toJSON(), t = this.parameters.shapes;
    return rg(t, e);
  }
  static fromJSON(e, t) {
    let i = [];
    for (let r = 0, s = e.shapes.length; r < s; r++) {
      let o = t[e.shapes[r]];
      i.push(o);
    }
    return new n(i, e.curveSegments);
  }
};
function rg(n, e) {
  if (e.shapes = [], Array.isArray(n)) for (let t = 0, i = n.length; t < i; t++) {
    let r = n[t];
    e.shapes.push(r.uuid);
  }
  else e.shapes.push(n.uuid);
  return e;
}
var ss = class n extends nt {
  constructor(e = 1, t = 32, i = 16, r = 0, s = Math.PI * 2, o = 0, a = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: e, widthSegments: t, heightSegments: i, phiStart: r, phiLength: s, thetaStart: o, thetaLength: a }, t = Math.max(3, Math.floor(t)), i = Math.max(2, Math.floor(i));
    let l = Math.min(o + a, Math.PI), c = 0, h = [], f = new C(), u = new C(), p = [], g = [], x = [], d = [];
    for (let m = 0; m <= i; m++) {
      let _ = [], M = m / i, y = o + M * a, T = e * Math.cos(y), S = Math.sqrt(e * e - T * T), v = 0;
      m === 0 && o === 0 ? v = 0.5 / t : m === i && l === Math.PI && (v = -0.5 / t);
      for (let E = 0; E <= t; E++) {
        let P = E / t, A = r + P * s;
        f.x = -S * Math.cos(A), f.y = T, f.z = S * Math.sin(A), g.push(f.x, f.y, f.z), u.copy(f).normalize(), x.push(u.x, u.y, u.z), d.push(P + v, 1 - M), _.push(c++);
      }
      h.push(_);
    }
    for (let m = 0; m < i; m++) for (let _ = 0; _ < t; _++) {
      let M = h[m][_ + 1], y = h[m][_], T = h[m + 1][_], S = h[m + 1][_ + 1];
      (m !== 0 || o > 0) && p.push(M, y, S), (m !== i - 1 || l < Math.PI) && p.push(y, T, S);
    }
    this.setIndex(p), this.setAttribute("position", new ke(g, 3)), this.setAttribute("normal", new ke(x, 3)), this.setAttribute("uv", new ke(d, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new n(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
  }
};
var tn = class n extends nt {
  constructor(e = 1, t = 0.4, i = 12, r = 48, s = Math.PI * 2, o = 0, a = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = { radius: e, tube: t, radialSegments: i, tubularSegments: r, arc: s, thetaStart: o, thetaLength: a }, i = Math.floor(i), r = Math.floor(r);
    let l = [], c = [], h = [], f = [], u = new C(), p = new C(), g = new C();
    for (let x = 0; x <= i; x++) {
      let d = o + x / i * a;
      for (let m = 0; m <= r; m++) {
        let _ = m / r * s;
        p.x = (e + t * Math.cos(d)) * Math.cos(_), p.y = (e + t * Math.cos(d)) * Math.sin(_), p.z = t * Math.sin(d), c.push(p.x, p.y, p.z), u.x = e * Math.cos(_), u.y = e * Math.sin(_), g.subVectors(p, u).normalize(), h.push(g.x, g.y, g.z), f.push(m / r), f.push(x / i);
      }
    }
    for (let x = 1; x <= i; x++) for (let d = 1; d <= r; d++) {
      let m = (r + 1) * x + d - 1, _ = (r + 1) * (x - 1) + d - 1, M = (r + 1) * (x - 1) + d, y = (r + 1) * x + d;
      l.push(m, _, y), l.push(_, M, y);
    }
    this.setIndex(l), this.setAttribute("position", new ke(c, 3)), this.setAttribute("normal", new ke(h, 3)), this.setAttribute("uv", new ke(f, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new n(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc, e.thetaStart, e.thetaLength);
  }
};
function Sn(n) {
  let e = {};
  for (let t in n) {
    e[t] = {};
    for (let i in n[t]) {
      let r = n[t][i];
      if (Wu(r)) r.isRenderTargetTexture ? (Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][i] = null) : e[t][i] = r.clone();
      else if (Array.isArray(r)) if (Wu(r[0])) {
        let s = [];
        for (let o = 0, a = r.length; o < a; o++) s[o] = r[o].clone();
        e[t][i] = s;
      } else e[t][i] = r.slice();
      else e[t][i] = r;
    }
  }
  return e;
}
function Mi(n) {
  let e = {};
  for (let t = 0; t < n.length; t++) {
    let i = Sn(n[t]);
    for (let r in i) e[r] = i[r];
  }
  return e;
}
function Wu(n) {
  return n && (n.isColor || n.isMatrix3 || n.isMatrix4 || n.isVector2 || n.isVector3 || n.isVector4 || n.isTexture || n.isQuaternion);
}
function Xu(n) {
  let e = [];
  for (let t = 0; t < n.length; t++) e.push(n[t].clone());
  return e;
}
function sl(n) {
  let e = n.getRenderTarget();
  return e === null ? n.outputColorSpace : e.isXRRenderTarget === true ? e.texture.colorSpace : st.workingColorSpace;
}
var qu = { clone: Sn, merge: Mi };
var Yu = `
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;
var Ku = `
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;
var yt = class extends _i {
  constructor(e) {
    super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Yu, this.fragmentShader = Ku, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Sn(e.uniforms), this.uniformsGroups = Xu(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.linewidth = e.linewidth, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (let r in this.uniforms) {
      let o = this.uniforms[r].value;
      o && o.isTexture ? t.uniforms[r] = { type: "t", value: o.toJSON(e).uuid } : o && o.isColor ? t.uniforms[r] = { type: "c", value: o.getHex() } : o && o.isVector2 ? t.uniforms[r] = { type: "v2", value: o.toArray() } : o && o.isVector3 ? t.uniforms[r] = { type: "v3", value: o.toArray() } : o && o.isVector4 ? t.uniforms[r] = { type: "v4", value: o.toArray() } : o && o.isMatrix3 ? t.uniforms[r] = { type: "m3", value: o.toArray() } : o && o.isMatrix4 ? t.uniforms[r] = { type: "m4", value: o.toArray() } : t.uniforms[r] = { value: o };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    let i = {};
    for (let r in this.extensions) this.extensions[r] === true && (i[r] = true);
    return Object.keys(i).length > 0 && (t.extensions = i), t;
  }
  fromJSON(e, t) {
    if (super.fromJSON(e, t), e.uniforms !== void 0) for (let i in e.uniforms) {
      let r = e.uniforms[i];
      switch (this.uniforms[i] = {}, r.type) {
        case "t":
          this.uniforms[i].value = t[r.value] || null;
          break;
        case "c":
          this.uniforms[i].value = new ve().setHex(r.value);
          break;
        case "v2":
          this.uniforms[i].value = new $().fromArray(r.value);
          break;
        case "v3":
          this.uniforms[i].value = new C().fromArray(r.value);
          break;
        case "v4":
          this.uniforms[i].value = new pt().fromArray(r.value);
          break;
        case "m3":
          this.uniforms[i].value = new Ge().fromArray(r.value);
          break;
        case "m4":
          this.uniforms[i].value = new Pe().fromArray(r.value);
          break;
        default:
          this.uniforms[i].value = r.value;
      }
    }
    if (e.defines !== void 0 && (this.defines = e.defines), e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader), e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader), e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion), e.extensions !== void 0) for (let i in e.extensions) this.extensions[i] = e.extensions[i];
    return e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this;
  }
};
var ol = class extends yt {
  constructor(e) {
    super(e), this.isRawShaderMaterial = true, this.type = "RawShaderMaterial";
  }
};
var Ri = class extends _i {
  constructor(e) {
    super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new ve(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ve(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = no, this.normalScale = new $(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ti(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
};
var os = class extends Ri {
  constructor(e) {
    super(), this.isMeshPhysicalMaterial = true, this.defines = { STANDARD: "", PHYSICAL: "" }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new $(1, 1), this.clearcoatNormalMap = null, this.diffuseRoughnessMap = null, this.ior = 1.5, this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessMinimum = 100, this.iridescenceThicknessMaximum = 400, this.iridescenceThicknessMap = null, this.sheenColor = new ve(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new ve(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new ve(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._diffuseRoughness = 0, this._dispersion = 0, this._iridescence = 0, this._retroreflectivity = 0, this._sheen = 0, this._transmission = 0, this.setValues(e);
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(e) {
    this._anisotropy > 0 != e > 0 && this.version++, this._anisotropy = e;
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(e) {
    this._clearcoat > 0 != e > 0 && this.version++, this._clearcoat = e;
  }
  get diffuseRoughness() {
    return this._diffuseRoughness;
  }
  set diffuseRoughness(e) {
    this._diffuseRoughness > 0 != e > 0 && this.version++, this._diffuseRoughness = e;
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(e) {
    this._iridescence > 0 != e > 0 && this.version++, this._iridescence = e;
  }
  get dispersion() {
    return this._dispersion;
  }
  set dispersion(e) {
    this._dispersion > 0 != e > 0 && this.version++, this._dispersion = e;
  }
  get reflectivity() {
    return Qe(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
  }
  set reflectivity(e) {
    this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
  }
  get retroreflectivity() {
    return this._retroreflectivity;
  }
  set retroreflectivity(e) {
    this._retroreflectivity > 0 != e > 0 && this.version++, this._retroreflectivity = e;
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(e) {
    this._sheen > 0 != e > 0 && this.version++, this._sheen = e;
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(e) {
    this._transmission > 0 != e > 0 && this.version++, this._transmission = e;
  }
  get iridescenceThicknessRange() {
    return li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'), [this.iridescenceThicknessMinimum, this.iridescenceThicknessMaximum];
  }
  set iridescenceThicknessRange(e) {
    li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'), this.iridescenceThicknessMinimum = e[0], this.iridescenceThicknessMaximum = e[1];
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "", PHYSICAL: "" }, this.anisotropy = e.anisotropy, this.anisotropyRotation = e.anisotropyRotation, this.anisotropyMap = e.anisotropyMap, this.clearcoat = e.clearcoat, this.clearcoatMap = e.clearcoatMap, this.clearcoatRoughness = e.clearcoatRoughness, this.clearcoatRoughnessMap = e.clearcoatRoughnessMap, this.clearcoatNormalMap = e.clearcoatNormalMap, this.clearcoatNormalScale.copy(e.clearcoatNormalScale), this.diffuseRoughness = e.diffuseRoughness, this.diffuseRoughnessMap = e.diffuseRoughnessMap, this.dispersion = e.dispersion, this.ior = e.ior, this.iridescence = e.iridescence, this.iridescenceMap = e.iridescenceMap, this.iridescenceIOR = e.iridescenceIOR, this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum, this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum, this.iridescenceThicknessMap = e.iridescenceThicknessMap, this.retroreflectivity = e.retroreflectivity, this.sheen = e.sheen, this.sheenColor.copy(e.sheenColor), this.sheenColorMap = e.sheenColorMap, this.sheenRoughness = e.sheenRoughness, this.sheenRoughnessMap = e.sheenRoughnessMap, this.transmission = e.transmission, this.transmissionMap = e.transmissionMap, this.thickness = e.thickness, this.thicknessMap = e.thicknessMap, this.attenuationDistance = e.attenuationDistance, this.attenuationColor.copy(e.attenuationColor), this.specularIntensity = e.specularIntensity, this.specularIntensityMap = e.specularIntensityMap, this.specularColor.copy(e.specularColor), this.specularColorMap = e.specularColorMap, this;
  }
};
var al = class extends _i {
  constructor(e) {
    super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = Wh, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
};
var ll = class extends _i {
  constructor(e) {
    super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
};
var zn = class extends Tt {
  static registerNode(e) {
    this.prototype._lightNode = e;
  }
  constructor(e, t = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new ve(e), this.intensity = t;
  }
  copy(e, t) {
    return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, t;
  }
};
var yo = class extends zn {
  constructor(e, t, i) {
    super(e, i), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(Tt.DEFAULT_UP), this.updateMatrix(), this.groundColor = new ve(t);
  }
  copy(e, t) {
    return super.copy(e, t), this.groundColor.copy(e.groundColor), this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.groundColor = this.groundColor.getHex(), t;
  }
};
var Oc = new Pe(), Zu = new C(), Ju = new C(), as = class {
  constructor(e) {
    this.camera = e, this.intensity = 1, this.bias = 0, this.biasNode = null, this.filterNode = null, this.shadowNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new $(512, 512), this.mapType = Yt, this.map = null, this.mapPass = null, this.matrix = new Pe(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new ji(), this._frameExtents = new $(1, 1), this._viewportCount = 1, this._viewports = [new pt(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getCamera() {
    return this.camera;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e) {
    let t = this.camera;
    Zu.setFromMatrixPosition(e.matrixWorld), t.position.copy(Zu), Ju.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(Ju), t.updateMatrixWorld(), this._updateMatrix(t, this.matrix, this._frustum);
  }
  _updateMatrix(e, t, i, r) {
    Oc.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), i.setFromProjectionMatrix(Oc, e.coordinateSystem, e.reversedDepth);
    let s = this._frameExtents, o = r ? r.z / s.x : 1, a = r ? r.w / s.y : 1, l = r ? r.x / s.x : 0, c = r ? r.y / s.y : 0;
    e.coordinateSystem === gn || e.reversedDepth ? t.set(0.5 * o, 0, 0, 0.5 * o + l, 0, 0.5 * a, 0, 0.5 * a + c, 0, 0, 1, 0, 0, 0, 0, 1) : t.set(0.5 * o, 0, 0, 0.5 * o + l, 0, 0.5 * a, 0, 0.5 * a + c, 0, 0, 0.5, 0.5, 0, 0, 0, 1), t.multiply(Oc);
  }
  getViewport(e) {
    return this._viewports[e];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(e) {
    return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.autoUpdate = e.autoUpdate, this.needsUpdate = e.needsUpdate, this.normalBias = e.normalBias, this.blurSamples = e.blurSamples, this.mapSize.copy(e.mapSize), this.mapType = e.mapType, this.biasNode = e.biasNode, this.filterNode = e.filterNode, this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    let e = {};
    return e.intensity = this.intensity, e.bias = this.bias, e.normalBias = this.normalBias, e.radius = this.radius, e.autoUpdate = this.autoUpdate, e.blurSamples = this.blurSamples, e.mapSize = this.mapSize.toArray(), e.mapType = this.mapType, e.camera = this.camera.toJSON(false).object, delete e.camera.matrix, e;
  }
};
var cl = new C(), hl = new wi(), pn = new C(), bn = class extends Tt {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new Pe(), this.projectionMatrix = new Pe(), this.projectionMatrixInverse = new Pe(), this.coordinateSystem = ai, this._reversedDepth = false;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorld.decompose(cl, hl, pn), pn.x === 1 && pn.y === 1 && pn.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(cl, hl, pn.set(1, 1, 1)).invert();
  }
  updateWorldMatrix(e, t, i = false) {
    let r = super.updateWorldMatrix(e, t, i);
    return this.matrixWorld.decompose(cl, hl, pn), pn.x === 1 && pn.y === 1 && pn.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(cl, hl, pn.set(1, 1, 1)).invert(), r;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var kn = new C(), $u = new $(), Qu = new $(), Bt = class extends bn {
  constructor(e = 50, t = 1, i = 0.1, r = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = i, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    let t = 0.5 * this.getFilmHeight() / e;
    this.fov = er * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let e = Math.tan(aa * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return er * 2 * Math.atan(Math.tan(aa * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, i) {
    kn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(kn.x, kn.y).multiplyScalar(-e / kn.z), kn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), i.set(kn.x, kn.y).multiplyScalar(-e / kn.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, $u, Qu), t.subVectors(Qu, $u);
  }
  setViewOffset(e, t, i, r, s, o) {
    this.aspect = e / t, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = i, this.view.offsetY = r, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = this.near, t = e * Math.tan(aa * 0.5 * this.fov) / this.zoom, i = 2 * t, r = this.aspect * i, s = -0.5 * r, o = this.view;
    if (this.view !== null && this.view.enabled) {
      let l = o.fullWidth, c = o.fullHeight;
      s += o.offsetX * r / l, t -= o.offsetY * i / c, r *= o.width / l, i *= o.height / c;
    }
    let a = this.filmOffset;
    a !== 0 && (s += e * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + r, t, t - i, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
};
var ul = class extends as {
  constructor() {
    super(new Bt(50, 1, 0.5, 500)), this.isSpotLightShadow = true, this.focus = 1, this.aspect = 1;
  }
  updateMatrices(e) {
    let t = this.camera, i = er * 2 * e.angle * this.focus, r = this.mapSize.width / this.mapSize.height * this.aspect, s = e.distance || t.far;
    (i !== t.fov || r !== t.aspect || s !== t.far) && (t.fov = i, t.aspect = r, t.far = s, t.updateProjectionMatrix()), super.updateMatrices(e);
  }
  copy(e) {
    return super.copy(e), this.focus = e.focus, this.aspect = e.aspect, this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.focus = this.focus, e.aspect = this.aspect, e;
  }
};
var So = class extends zn {
  constructor(e, t, i = 0, r = Math.PI / 3, s = 0, o = 2) {
    super(e, t), this.isSpotLight = true, this.type = "SpotLight", this.position.copy(Tt.DEFAULT_UP), this.updateMatrix(), this.target = new Tt(), this.distance = i, this.angle = r, this.penumbra = s, this.decay = o, this.map = null, this.shadow = new ul();
  }
  get power() {
    return this.intensity * Math.PI;
  }
  set power(e) {
    this.intensity = e / Math.PI;
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(e, t) {
    return super.copy(e, t), this.distance = e.distance, this.angle = e.angle, this.penumbra = e.penumbra, this.decay = e.decay, this.target = e.target.clone(), this.map = e.map, this.shadow = e.shadow.clone(), this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.distance = this.distance, t.object.angle = this.angle, t.object.decay = this.decay, t.object.penumbra = this.penumbra, t.object.target = this.target.uuid, this.map && this.map.isTexture && (t.object.map = this.map.toJSON(e).uuid), t.object.shadow = this.shadow.toJSON(), t;
  }
};
var En = class extends bn {
  constructor(e = -1, t = 1, i = 1, r = -1, s = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = i, this.bottom = r, this.near = s, this.far = o, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, i, r, s, o) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = i, this.view.offsetY = r, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), i = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2, s = i - e, o = i + e, a = r + t, l = r - t;
    if (this.view !== null && this.view.enabled) {
      let c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      s += c * this.view.offsetX, o = s + c * this.view.width, a -= h * this.view.offsetY, l = a - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(s, o, a, l, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
};
var fl = class extends as {
  constructor() {
    super(new En(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
};
var bo = class extends zn {
  constructor(e, t) {
    super(e, t), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(Tt.DEFAULT_UP), this.updateMatrix(), this.target = new Tt(), this.shadow = new fl();
  }
  dispose() {
    super.dispose(), this.shadow.dispose();
  }
  copy(e, t) {
    return super.copy(e, t), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.shadow = this.shadow.toJSON(), t.object.target = this.target.uuid, t;
  }
};
var ls = -90, cs = 1, nn = class extends Tt {
  constructor(e, t, i) {
    super(), this.type = "CubeCamera", this.renderTarget = i, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let r = new Bt(ls, cs, e, t);
    r.layers = this.layers, this.add(r);
    let s = new Bt(ls, cs, e, t);
    s.layers = this.layers, this.add(s);
    let o = new Bt(ls, cs, e, t);
    o.layers = this.layers, this.add(o);
    let a = new Bt(ls, cs, e, t);
    a.layers = this.layers, this.add(a);
    let l = new Bt(ls, cs, e, t);
    l.layers = this.layers, this.add(l);
    let c = new Bt(ls, cs, e, t);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    let e = this.coordinateSystem, t = this.children.concat(), [i, r, s, o, a, l] = t;
    for (let c of t) this.remove(c);
    if (e === ai) i.up.set(0, 1, 0), i.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), s.up.set(0, 0, -1), s.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (e === gn) i.up.set(0, -1, 0), i.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), s.up.set(0, 0, 1), s.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (let c of t) this.add(c), c.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    let { renderTarget: i, activeMipmapLevel: r } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    let [s, o, a, l, c, h] = this.children, f = e.getRenderTarget(), u = e.getActiveCubeFace(), p = e.getActiveMipmapLevel(), g = e.xr.enabled;
    e.xr.enabled = false;
    let x = i.texture.mipmapsAutoUpdate;
    i.texture.mipmapsAutoUpdate = false;
    let d = false;
    e.isWebGLRenderer === true ? d = e.state.buffers.depth.getReversed() : d = e.reversedDepthBuffer, e.setRenderTarget(i, 0, r), d && e.autoClear === false && e.clearDepth(), e.render(t, s), e.setRenderTarget(i, 1, r), d && e.autoClear === false && e.clearDepth(), e.render(t, o), e.setRenderTarget(i, 2, r), d && e.autoClear === false && e.clearDepth(), e.render(t, a), e.setRenderTarget(i, 3, r), d && e.autoClear === false && e.clearDepth(), e.render(t, l), e.setRenderTarget(i, 4, r), d && e.autoClear === false && e.clearDepth(), e.render(t, c), i.texture.mipmapsAutoUpdate = x, e.setRenderTarget(i, 5, r), d && e.autoClear === false && e.clearDepth(), e.render(t, h), e.setRenderTarget(f, u, p), e.xr.enabled = g, i.texture.needsPMREMUpdate = true;
  }
};
var pl = class extends Bt {
  constructor(e = []) {
    super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = e, this.perCameraFrustumCulled = false;
  }
};
function Bc(n, e, t, i) {
  let r = sg(i);
  switch (t) {
    case ta:
      return n * e;
    case br:
      return n * e / r.components * r.byteLength;
    case Er:
      return n * e / r.components * r.byteLength;
    case Ii:
      return n * e * 2 / r.components * r.byteLength;
    case wr:
      return n * e * 2 / r.components * r.byteLength;
    case ia:
      return n * e * 3 / r.components * r.byteLength;
    case di:
      return n * e * 4 / r.components * r.byteLength;
    case Tr:
      return n * e * 4 / r.components * r.byteLength;
    case Ar:
    case Rr:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Cr:
    case Pr:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Rs:
    case Ps:
      return Math.max(n, 16) * Math.max(e, 8) / 4;
    case As:
    case Cs:
      return Math.max(n, 8) * Math.max(e, 8) / 2;
    case Ls:
    case Ds:
    case Ns:
    case Fs:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Is:
    case Jn:
    case Us:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Os:
      return Math.floor((n + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Bs:
      return Math.floor((n + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case zs:
      return Math.floor((n + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case ks:
      return Math.floor((n + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Hs:
      return Math.floor((n + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case Gs:
      return Math.floor((n + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Vs:
      return Math.floor((n + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case Ws:
      return Math.floor((n + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case Xs:
      return Math.floor((n + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case qs:
      return Math.floor((n + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case Ys:
      return Math.floor((n + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Ks:
      return Math.floor((n + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Zs:
      return Math.floor((n + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Js:
      return Math.floor((n + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case $s:
    case Qs:
    case js:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 16;
    case eo:
    case to:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 8;
    case $n:
    case io:
      return Math.ceil(n / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function sg(n) {
  switch (n) {
    case Yt:
    case $o:
      return { byteLength: 1, components: 1 };
    case mn:
    case Qo:
    case Dt:
      return { byteLength: 2, components: 1 };
    case yr:
    case Sr:
      return { byteLength: 2, components: 4 };
    case si:
    case Mr:
    case Zt:
      return { byteLength: 4, components: 1 };
    case jo:
    case ea:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "188" } }));
typeof window < "u" && (window.__THREE__ ? Ie("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "188");
function dl() {
  let n = null, e = false, t = null, i = null;
  function r(s, o) {
    i = n.requestAnimationFrame(r), t(s, o);
  }
  return { start: function() {
    e !== true && t !== null && n !== null && (i = n.requestAnimationFrame(r), e = true);
  }, stop: function() {
    n !== null && n.cancelAnimationFrame(i), e = false;
  }, setAnimationLoop: function(s) {
    t = s;
  }, setContext: function(s) {
    n = s;
  } };
}
function ju(n) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(l, c) {
    let h = l.array, f = l.usage, u = h.byteLength, p = n.createBuffer();
    n.bindBuffer(c, p), n.bufferData(c, h, f), l.onUploadCallback();
    let g;
    if (h instanceof Float32Array) g = n.FLOAT;
    else if (typeof Float16Array < "u" && h instanceof Float16Array) g = n.HALF_FLOAT;
    else if (h instanceof Uint16Array) g = n.UNSIGNED_SHORT;
    else if (h instanceof Int16Array) g = n.SHORT;
    else if (h instanceof Uint32Array) g = n.UNSIGNED_INT;
    else if (h instanceof Int32Array) g = n.INT;
    else if (h instanceof Int8Array) g = n.BYTE;
    else if (h instanceof Uint8Array) g = n.UNSIGNED_BYTE;
    else if (h instanceof Uint8ClampedArray) g = n.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + h);
    return { buffer: p, type: g, bytesPerElement: h.BYTES_PER_ELEMENT, version: l.version, size: u };
  }
  function i(l, c, h) {
    let f = c.array, u = c.updateRanges;
    if (n.bindBuffer(h, l), u.length === 0) n.bufferSubData(h, 0, f);
    else {
      u.sort(r);
      let p = 0;
      for (let g = 1; g < u.length; g++) {
        let x = u[p], d = u[g];
        d.start <= x.start + x.count + 1 ? x.count = Math.max(x.count, d.start + d.count - x.start) : (++p, u[p] = d);
      }
      u.length = p + 1;
      for (let g = 0, x = u.length; g < x; g++) {
        let d = u[g];
        n.bufferSubData(h, d.start * f.BYTES_PER_ELEMENT, f, d.start, d.count);
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function r(l, c) {
    return l.start - c.start;
  }
  function s(l) {
    return l.isInterleavedBufferAttribute && (l = l.data), e.get(l);
  }
  function o(l) {
    l.isInterleavedBufferAttribute && (l = l.data);
    let c = e.get(l);
    c && (n.deleteBuffer(c.buffer), e.delete(l));
  }
  function a(l, c) {
    if (l.isInterleavedBufferAttribute && (l = l.data), l.isGLBufferAttribute) {
      let f = e.get(l);
      (!f || f.version < l.version) && e.set(l, { buffer: l.buffer, type: l.type, bytesPerElement: l.elementSize, version: l.version });
      return;
    }
    let h = e.get(l);
    if (h === void 0) e.set(l, t(l, c));
    else if (h.version < l.version) {
      if (h.size !== l.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      i(h.buffer, l, c), h.version = l.version;
    }
  }
  return { get: s, remove: o, update: a };
}
var ef = `
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;
var tf = `
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (ατ)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids ατ == 0. Could also do ατ =1-ατ
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`;
var nf = `
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;
var rf = `
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;
var sf = `
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;
var of = `
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;
var af = `
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;

	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif

	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif

	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( STANDARD )

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );

		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );

		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );

	#endif

#endif
`;
var lf = `
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;
var cf = `
#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif

	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {

		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );

	}

	float getIndirectIndex( const in int i ) {

		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );

	}

#endif

#ifdef USE_BATCHING_COLOR

	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {

		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );

	}

#endif
`;
var hf = `
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;
var uf = `
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;
var ff = `
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;
var pf = `

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
	return 0.25;

}

float D_BlinnPhong( const in float shininess, const in float dotNH ) {

	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );

}

vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( specularColor, 1.0, dotVH );

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`;
var df = `

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/publication/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;

		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;

	}

	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`;
var mf = `
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`;
var gf = `
#if NUM_CLIPPING_PLANES > 0

	vec4 plane;

	#ifdef ALPHA_TO_COVERAGE

		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			if ( clipOpacity == 0.0 ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			float unionClipOpacity = 1.0;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			}
			#pragma unroll_loop_end

			clipOpacity *= 1.0 - unionClipOpacity;

		#endif

		diffuseColor.a *= clipOpacity;

		if ( diffuseColor.a == 0.0 ) discard;

	#else

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			bool clipped = true;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;

			}
			#pragma unroll_loop_end

			if ( clipped ) discard;

		#endif

	#endif

#endif
`;
var xf = `
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;
var vf = `
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;
var _f = `
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;
var Mf = `
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`;
var yf = `
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`;
var Sf = `
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`;
var bf = `
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	vColor = vec4( 1.0 );

#endif

#ifdef USE_COLOR_ALPHA

	vColor *= color;

#elif defined( USE_COLOR )

	vColor.rgb *= color;

#endif

#ifdef USE_INSTANCING_COLOR

	vColor.rgb *= instanceColor.rgb;

#endif

#ifdef USE_BATCHING_COLOR

	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );

#endif
`;
var Ef = `
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
highp float rand( const in vec2 uv ) {

	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );

	return fract( sin( sn ) * c );

}

#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif

struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};

struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};

#ifdef USE_ALPHAHASH

	varying vec3 vPosition;

#endif

vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

}

#define inverseTransformDirection transformDirectionByInverseViewMatrix // @deprecated r185

vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );

}

vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`;
var wf = `

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = im * transformedTangent;

	#endif

#endif

transformedNormal = normalMatrix * transformedNormal;

#ifdef FLIP_SIDED

	transformedNormal = - transformedNormal;

#endif

#ifdef USE_TANGENT

	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;

#endif
`;
var Tf = `
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;
var Af = `
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;
var Rf = `
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;
var Cf = `
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;
var Pf = `
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;
var Lf = `

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;
var Df = `
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vec3 reflectVec = reflect( cameraToFrag, worldNormal );

		#else

			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );

		#endif

	#else

		vec3 reflectVec = vReflect;

	#endif

	#ifdef ENVMAP_TYPE_CUBE

		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );

		#ifdef ENVMAP_BLENDING_MULTIPLY

			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );

		#elif defined( ENVMAP_BLENDING_MIX )

			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );

		#elif defined( ENVMAP_BLENDING_ADD )

			outgoingLight += envColor.xyz * specularStrength * reflectivity;

		#endif

	#endif

#endif
`;
var If = `
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;

	#ifdef ENVMAP_TYPE_PMREM

		// Invert PMREMGenerator.lodToRoughness(). Matches Filament's perceptualRoughnessToLod().
		// https://github.com/google/filament/blob/main/shaders/src/surface_light_indirect.fs
		float roughnessToMip( const in float roughness ) {

			float r = clamp( roughness, 0.0, 1.0 );

			return ENVMAP_MAX_LOD * r * ( 2.0 - r );

		}

	#endif

#endif
`;
var Nf = `
#ifdef USE_ENVMAP

	uniform float reflectivity;

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif

#endif
`;
var Ff = `
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`;
var Uf = `
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vWorldPosition = worldPosition.xyz;

	#else

		vec3 cameraToVertex;

		if ( isOrthographic ) {

			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );

		}

		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vReflect = reflect( cameraToVertex, worldNormal );

		#else

			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );

		#endif

	#endif

#endif
`;
var Of = `
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;
var Bf = `
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;
var zf = `
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;
var kf = `
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`;
var Hf = `

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( textureLod( gradientMap, coord, 0.0 ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`;
var Gf = `
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;
var Vf = `
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;
var Wf = `
varying vec3 vViewPosition;

struct LambertMaterial {

	vec3 diffuseColor;
	float specularStrength;

};

void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;
var Xf = `
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );

	if ( cutoffDistance > 0.0 ) {

		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

	}

	return distanceFalloff;

}

float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

	return smoothstep( coneCosine, penumbraCosine, angleCosine );

}

#if NUM_SUN_LIGHTS > 0

	struct SunLight {
		vec3 direction;
		vec3 color;
	};

	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];

	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {

		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;

	}

#endif


#if NUM_DIR_LIGHTS > 0

	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};

	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];

	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {

		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;

	}

#endif


#if NUM_POINT_LIGHTS > 0

	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};

	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = pointLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float lightDistance = length( lVector );

		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );

	}

#endif


#if NUM_SPOT_LIGHTS > 0

	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};

	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = spotLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float angleCos = dot( light.direction, spotLight.direction );

		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );

		if ( spotAttenuation > 0.0 ) {

			float lightDistance = length( lVector );

			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );

		} else {

			light.color = vec3( 0.0 );
			light.visible = false;

		}

	}

#endif


#if NUM_RECT_AREA_LIGHTS > 0

	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];

#endif


#if NUM_HEMI_LIGHTS > 0

	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};

	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];

	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {

		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;

		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );

		return irradiance;

	}

	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {

		// GGX prefiltering of a sharp sky/ground horizon: Student-t marginal at low roughness, cosine irradiance at roughness = 1
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );

		// Box filtered over the pixel footprint, so the horizon doesn't alias on smooth surfaces
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );

		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;

	}

#endif

// Physical materials reflect ambient and hemisphere lights as a distant environment, looked up like getIBLRadiance()
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {

	// A uniform environment reflects its irradiance / PI at any roughness
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;

	#if ( NUM_HEMI_LIGHTS > 0 )

		// Mixing the lookup with the normal is more accurate for rough objects, see getIBLRadiance()
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );

		}
		#pragma unroll_loop_end

	#endif

	return radiance;

}

#include <lightprobes_pars_fragment>
`;
var qf = `
#ifdef USE_ANISOTROPY

	// https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );

		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

	}

#endif

#ifdef USE_ENVMAP

	vec3 getIBLIrradiance( const in vec3 normal ) {

		#ifdef ENVMAP_TYPE_PMREM

			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );

			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );

			return PI * envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {

		#ifdef ENVMAP_TYPE_PMREM

			vec3 reflectVec = reflect( - viewDir, normal );

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );

			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );

			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );

			return envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	#ifdef USE_RETROREFLECTION

		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {

			#ifdef ENVMAP_TYPE_PMREM

				// The retroreflective lobe returns light toward its source, so the environment is sampled along the view direction
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );

				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );

				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );

				return envMapColor.rgb * envMapIntensity;

			#else

				return vec3( 0.0 );

			#endif

		}

	#endif

	#ifdef USE_ANISOTROPY

		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

			#ifdef ENVMAP_TYPE_PMREM

				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );

			#else

				return vec3( 0.0 );

			#endif

		}

		#ifdef USE_RETROREFLECTION

			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

				#ifdef ENVMAP_TYPE_PMREM

					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );

				#else

					return vec3( 0.0 );

				#endif

			}

		#endif

	#endif

#endif
`;
var Yf = `
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;
var Kf = `
varying vec3 vViewPosition;

struct ToonMaterial {

	vec3 diffuseColor;

};

void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;
var Zf = `
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;
var Jf = `
varying vec3 vViewPosition;

struct BlinnPhongMaterial {

	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;

};

void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;

}

void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;
var $f = `
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

// Minimum roughness, so even a perfect mirror samples a prefiltered level of the environment map.
// Matches Filament's desktop MIN_PERCEPTUAL_ROUGHNESS: https://github.com/google/filament/blob/main/shaders/src/surface_material.fs
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );

#ifdef USE_DIFFUSE_ROUGHNESS

	float diffuseRoughnessFactor = diffuseRoughness;

	#ifdef USE_DIFFUSE_ROUGHNESSMAP

		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;

	#endif

	material.diffuseRoughness = saturate( diffuseRoughnessFactor );

#endif

#ifdef IOR

	material.ior = ior;

	#ifdef USE_SPECULAR

		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;

		#ifdef USE_SPECULAR_COLORMAP

			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;

		#endif

		#ifdef USE_SPECULAR_INTENSITYMAP

			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;

		#endif

		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );

	#else

		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;

	#endif

	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );

#else

	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;

#endif

#ifdef USE_CLEARCOAT

	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;

	#ifdef USE_CLEARCOATMAP

		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;

	#endif

	#ifdef USE_CLEARCOAT_ROUGHNESSMAP

		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;

	#endif

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );

#endif

#ifdef USE_DISPERSION

	material.dispersion = dispersion;

#endif

#ifdef USE_RETROREFLECTION

	material.retroreflectivity = retroreflectivity;

#endif

#ifdef USE_IRIDESCENCE

	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;

	#ifdef USE_IRIDESCENCEMAP

		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;

	#endif

	#ifdef USE_IRIDESCENCE_THICKNESSMAP

		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;

	#else

		material.iridescenceThickness = iridescenceThicknessMaximum;

	#endif

#endif

#ifdef USE_SHEEN

	material.sheenColor = sheenColor;

	#ifdef USE_SHEEN_COLORMAP

		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;

	#endif

	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );

	#ifdef USE_SHEEN_ROUGHNESSMAP

		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;

	#endif

#endif

#ifdef USE_ANISOTROPY

	#ifdef USE_ANISOTROPYMAP

		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;

	#else

		vec2 anisotropyV = anisotropyVector;

	#endif

	material.anisotropy = length( anisotropyV );

	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`;
var Qf = `

uniform sampler2D dfgLUT;

struct PhysicalMaterial {

	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;

	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;

	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif

	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif

	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif

	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif

	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif

	#ifdef IOR
		float ior;
	#endif

	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif

	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif

};

// temporary
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );

vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
  float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
  float x2 = x * x;
  float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );

  return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}

#ifdef USE_DIFFUSE_ROUGHNESS

	// Portsmouth et al. 2025, "EON: A Practical Energy-Preserving Rough Diffuse BRDF"
	// https://jcgt.org/published/0014/01/06/
	const float EON_EPSILON = 1e-7;

	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {

		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );

		return A * ( 1.0 + roughness * gOverPi );

	}

	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {

		vec3 rho = saturate( diffuseColor );

		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );

		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;

		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );

		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );

		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );

		return singleScatter + multiScatter;

	}

	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {

		vec3 rho = saturate( diffuseColor );

		if ( roughness <= EON_EPSILON ) return rho;

		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );

		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );

	}

#endif

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney’s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
#ifdef USE_ANISOTROPY

	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {

		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );

	}

	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {

		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;

		return RECIPROCAL_PI * a2 * pow2 ( w2 );

	}

#endif

#ifdef USE_CLEARCOAT

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

		float alpha = pow2( roughness ); // UE4's roughness

		vec3 halfDir = normalize( lightDir + viewDir );

		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );

		vec3 F = F_Schlick( f0, f90, dotVH );

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

		return F * ( V * D );

	}

#endif

vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {

	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

	float alpha = pow2( roughness ); // UE4's roughness

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( f0, f90, dotVH );

	#ifdef USE_IRIDESCENCE

		F = mix( F, material.iridescenceFresnel, material.iridescence );

	#endif

	#ifdef USE_ANISOTROPY

		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );

		float alphaT = max( material.alphaT, alpha );

		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );

		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );

	#else

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

	#endif

	return F * ( V * D );

}

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see reference)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/main/shaders/src/surface_brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/main/shaders/src/surface_brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );

}

vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );

	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );

	return sheenColor * ( D * V );

}

#endif

// This is a curve-fit approximation to the "Charlie sheen" BRDF integrated over the hemisphere from
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF".
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );

	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;

	float DG = exp( a * dotNV + b );

	return saturate( DG );

}

vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;

	return specularColor * fab.x + specularF90 * fab.y;

}

// Fdez-Agüera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif

	#ifdef USE_IRIDESCENCE

		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );

	#else

		vec3 Fr = specularColor;

	#endif

	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;

	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

	singleScatter += FssEss;
	multiScatter += Fms * Ems;

}

#if NUM_RECT_AREA_LIGHTS > 0

	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;

		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;

		vec2 uv = LTC_Uv( normal, viewDir, roughness );

		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );

		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );

		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );

		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );

		#ifdef USE_CLEARCOAT

			vec3 Ncc = geometryClearcoatNormal;

			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );

			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );

			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);

			// LTC Fresnel Approximation for clearcoat
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;

			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );

		#endif

	}

#endif

void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );

	vec3 irradiance = dotNL * directLight.color;

	#ifdef USE_CLEARCOAT

		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );

		vec3 ccIrradiance = dotNLcc * directLight.color;

		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );

	#endif

	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif

	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );

	#ifdef USE_RETROREFLECTION

		// Minimal Retroreflective Microfacet Model:
		// https://jcgt.org/published/0015/01/04/
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );

		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );

	#endif

	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;

	// Light reflected by the specular interface is not available to the diffuse layer ( glTF fresnel_mix )
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );

	#ifdef USE_RETROREFLECTION

		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );

		F = mix( F, retroF, saturate( material.retroreflectivity ) );

	#endif

	#ifdef USE_DIFFUSE_ROUGHNESS

		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );

	#else

		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );

	#endif

	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}

void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	// Energy reflected by the specular lobe is not available to the diffuse layer
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );

	#else

		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );

	#endif

	#ifdef USE_DIFFUSE_ROUGHNESS

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		// Irradiance has already integrated the cosine term, so use the directional
		// albedo to approximate EON under locally uniform incident radiance.
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );

	#else

		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );

	#endif

	#ifdef USE_SHEEN

		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );

		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;

		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;

		diffuse *= sheenEnergyComp;

	#endif

	reflectedLight.indirectDiffuse += diffuse;

}

void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {

	#ifdef USE_CLEARCOAT

		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );

	#endif

	// Compute multiscattering separately for dielectric and metallic, then mix

	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );

	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );

	#else

		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );

	#endif

	// Mix based on metalness
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );

	// The multiple scattering lobe has the shape of the single scattering lobe, so it scales the radiance, see
	// Turquin, "Practical multiple scattering compensation for microfacet models"
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );

	#ifdef USE_SHEEN

		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );

		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;

		indirectSpecular *= sheenEnergyComp;

	#endif

	reflectedLight.indirectSpecular += indirectSpecular;

}

#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}

// Jimenez et al. 2016, "Practical Realtime Strategies for Accurate Indirect Occlusion"
// Light surfaces bounce light back into their crevices, so they darken less
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {

	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;

	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );

}
`;
var jf = `
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

vec3 geometryClearcoatNormal = vec3( 0.0 );

#ifdef USE_CLEARCOAT

	geometryClearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometryViewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );

		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );

	#endif

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometryPosition, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometryPosition, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )

	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {

		sunLight = sunLights[ i ];

		getSunLightInfo( sunLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );

		}
		#pragma unroll_loop_end

	#endif

	#if NUM_LIGHT_PROBE_GRIDS > 0

		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );

		// Sample the last grid whose cells contain the fragment.

		int probeGrid = - 1;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {

			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;

		}
		#pragma unroll_loop_end

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {

			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	// Same lookups as the environment map in lights_fragment_maps
	#ifdef USE_ANISOTROPY

		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

	#else

		vec3 radianceNormal = geometryNormal;

	#endif

	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );

	#ifdef USE_RETROREFLECTION

		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );

	#endif

	vec3 clearcoatRadiance = vec3( 0.0 );

	#ifdef USE_CLEARCOAT

		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );

	#endif

#endif
`;
var ep = `
#if defined( RE_IndirectDiffuse )

	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

		irradiance += lightMapIrradiance;

	#endif

	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )

		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )

			irradiance += getIBLIrradiance( geometryNormal );

		#endif

	#endif

#endif

#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )

	#ifdef USE_ANISOTROPY

		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

	#else

		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );

	#endif

	#ifdef USE_RETROREFLECTION

		#ifdef USE_ANISOTROPY

			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

		#else

			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );

		#endif

		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );

	#endif

	radiance += iblRadiance;

	#ifdef USE_CLEARCOAT

		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );

	#endif

#endif
`;
var tp = `
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;
var ip = `
#if NUM_LIGHT_PROBE_GRIDS > 0

// Single atlas 3D texture that stores all 7 SH sub-volumes stacked along Z.
// Atlas depth = 7 * ( nz + 2 ) where nz = probesResolution.z.
// Each sub-volume occupies ( nz + 2 ) slices: 1 padding + nz data + 1 padding.
// Padding is a copy of the first / last data slice and prevents color bleeding
// when the hardware linear filter reads across a sub-volume boundary.
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];

uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];

bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {

	vec3 spacing = ( probesMax - probesMin ) / probesResolution;

	// An axis with a single probe isn't offset along the normal, since that offset would span the whole grid.

	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );

	// Grow the bounds by 1% of a cell, so fragments on the bounds aren't left out by
	// precision errors or samples outside of the triangle.

	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );

}

vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {

	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;

	// Offset sample position along normal by half a probe spacing
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;

	// The bounds hold one cell per probe, so they map directly to the probe grid.
	// Clamp to the texel centers of the outermost probes (XY and Z).
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );

	// Atlas UV mapping along Z:
	//   paddedSlices = nz + 2  (1 padding texel at each end of every sub-volume)
	//   atlasDepth   = 7 * paddedSlices
	//   For sub-volume t the first DATA texel sits at atlas slice t*paddedSlices + 1.
	//   Given probe-grid texel-centre UVZ = ( iz + 0.5 ) / nz the atlas UV is:
	//     atlasUvZ = ( uvw.z * nz + t * paddedSlices + 1 ) / atlasDepth
	//
	// uvZBase encodes the nz-scaled Z plus the intra-volume offset (+ 1 for padding),
	// so adding t*paddedSlices steps to each successive sub-volume.
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;

	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );

	// Unpack 9 vec3 SH L2 coefficients
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;

	// Evaluate L2 irradiance
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;

	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );

	return max( result, vec3( 0.0 ) );

}

#endif
`;
var np = `
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;
var rp = `
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;
var sp = `
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;
var op = `
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;
var ap = `
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;
var lp = `
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;
var cp = `
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

	#if defined( USE_POINTS_UV )

		vec2 uv = vUv;

	#else

		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;

	#endif

#endif

#ifdef USE_MAP

	diffuseColor *= texture2D( map, uv );

#endif

#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, uv ).g;

#endif
`;
var hp = `
#if defined( USE_POINTS_UV )

	varying vec2 vUv;

#else

	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

		uniform mat3 uvTransform;

	#endif

#endif

#ifdef USE_MAP

	uniform sampler2D map;

#endif

#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;
var up = `
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;
var fp = `
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;
var pp = `
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;
var dp = `
#if defined( USE_MORPHCOLORS )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting

	#if defined( USE_COLOR_ALPHA )

		vColor *= morphTargetBaseInfluence;

	#elif defined( USE_COLOR )

		vColor.rgb *= morphTargetBaseInfluence;

	#endif

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		#if defined( USE_COLOR_ALPHA )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];

		#elif defined( USE_COLOR )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];

		#endif

	}

#endif
`;
var mp = `
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;
var gp = `
#ifdef USE_MORPHTARGETS

	#ifndef USE_INSTANCING_MORPH

		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	#endif

	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;

	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {

		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;

		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );

	}

#endif
`;
var xp = `
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;
var vp = `
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

#ifdef FLAT_SHADED

	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );

#else

	vec3 normal = normalize( vNormal );

	#ifdef DOUBLE_SIDED

		normal *= faceDirection;

	#endif

#endif

#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )

	#ifdef USE_TANGENT

		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);

	#endif

	#ifdef DOUBLE_SIDED

		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;

	#endif

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	#ifdef USE_TANGENT

		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

	#endif

	#ifdef DOUBLE_SIDED

		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;

	#endif

#endif

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`;
var _p = `

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

	#ifdef FLIP_SIDED

		normal = - normal;

	#endif

	#ifdef DOUBLE_SIDED

		normal = normal * faceDirection;

	#endif

	normal = normalize( normalMatrix * normal );

#elif defined( USE_NORMALMAP_TANGENTSPACE )

	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;

	#if defined( USE_PACKED_NORMALMAP )

		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );

	#endif

	mapN.xy *= normalScale;

	normal = normalize( tbn * mapN );

#elif defined( USE_BUMPMAP )

	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );

#endif
`;
var Mp = `
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;
var yp = `
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;
var Sp = `
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

		#ifdef FLIP_SIDED

			vBitangent = - vBitangent;

		#endif

	#endif

#endif
`;
var bp = `
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`;
var Ep = `
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;
var wp = `
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;
var Tp = `

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`;
var Ap = `

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;
var Rp = `
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( min( max( outgoingLight, vec3( 0.0 ) ), vec3( 40.0 ) ), diffuseColor.a );
`;
var Cp = `
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)
const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;

const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );

const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );

vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}

vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	// the 0.9999 tweak is unimportant, very tiny empirical improvement
	// return vec3( vuf * Inv255, gf * PackUpscale, bf * 0.9999 );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}

vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}

float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}

float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}

float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}

vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}

vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {

	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;

	#else

		return depth * ( near - far ) - near;

	#endif
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER

		return ( near * far ) / ( ( near - far ) * depth - near );

	#else

		return ( near * far ) / ( ( far - near ) * depth - far );

	#endif
}
`;
var Pp = `
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;
var Lp = `
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;
var Dp = `
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;
var Ip = `
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`;
var Np = `
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;
var Fp = `
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;
var Up = `
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// must match the cascade count in SunLightShadow

		#define SUN_LIGHT_CASCADES 2

		#if defined( SHADOWMAP_TYPE_PCF )

			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];

		#else

			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];

		#endif

		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;

		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];

	#endif

	#if NUM_DIR_LIGHT_SHADOWS > 0

		#if defined( SHADOWMAP_TYPE_PCF )

			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];

		#else

			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];

		#endif

		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		#if defined( SHADOWMAP_TYPE_PCF )

			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		#else

			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		#endif

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		#if defined( SHADOWMAP_TYPE_PCF )

			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];

		#elif defined( SHADOWMAP_TYPE_BASIC )

			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];

		#endif

		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	#if defined( SHADOWMAP_TYPE_PCF )

		// Interleaved Gradient Noise for randomizing sampling patterns
		float interleavedGradientNoise( vec2 position ) {

			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );

		}

		// Vogel disk sampling for uniform circular distribution
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {

			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;

		}

	#endif

	#if defined( SHADOWMAP_TYPE_PCF )

		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

			float shadow = 1.0;

			shadowCoord.xyz /= shadowCoord.w;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				shadowCoord.z -= shadowBias;

			#else

				shadowCoord.z += shadowBias;

			#endif

			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

			if ( frustumTest ) {

				// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
				// 5 samples using Vogel disk + IGN = effectively 20 filtered taps with better distribution
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;

				// Use IGN to rotate sampling pattern per pixel
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;

				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#elif defined( SHADOWMAP_TYPE_VSM )

		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

			float shadow = 1.0;

			shadowCoord.xyz /= shadowCoord.w;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				shadowCoord.z -= shadowBias;

			#else

				shadowCoord.z += shadowBias;

			#endif

			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

			if ( frustumTest ) {

				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;

				float mean = distribution.x;
				float variance = distribution.y * distribution.y;

				#ifdef USE_REVERSED_DEPTH_BUFFER

					float hard_shadow = step( mean, shadowCoord.z );

				#else

					float hard_shadow = step( shadowCoord.z, mean );

				#endif
				
				// Early return if fully lit
				if ( hard_shadow == 1.0 ) {

					shadow = 1.0;

				} else {

					// Variance must be non-zero to avoid division by zero
					variance = max( variance, 0.0000001 );

					// Distance from mean
					float d = shadowCoord.z - mean;

					// Chebyshev's inequality for upper bound on probability
					float p_max = variance / ( variance + d * d );

					// Reduce light bleeding by remapping [amount, 1] to [0, 1]
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );

					shadow = max( hard_shadow, p_max );

				}

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#else // SHADOWMAP_TYPE_BASIC

		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

			float shadow = 1.0;

			shadowCoord.xyz /= shadowCoord.w;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				shadowCoord.z -= shadowBias;

			#else

				shadowCoord.z += shadowBias;

			#endif

			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

			if ( frustumTest ) {

				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;

				#ifdef USE_REVERSED_DEPTH_BUFFER

					shadow = step( depth, shadowCoord.z );

				#else

					shadow = step( shadowCoord.z, depth );

				#endif

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#endif

	#if NUM_SUN_LIGHT_SHADOWS > 0

		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {

			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;

			float shadow = 1.0;

			// walk the cascades back to front so each fade band can blend with the shadow behind it

			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {

				// ( begin, end, fade start ) view depths of the cascade

				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];

				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {

					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);

					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );

				}

			}

			return shadow;

		}

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

	#if defined( SHADOWMAP_TYPE_PCF )

	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = 1.0;

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// Direction from light to fragment
		vec3 bd3D = normalize( lightToPosition );

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// Each sample is compared against the depth of the point next to the fragment in its direction,
			// on whichever face of the cube it falls, so the comparison is the same on every face. A face
			// stores the depth along its own axis, which for the point at direction * lightDistance is
			// lightDistance * max( |x|, |y|, |z| ) of the direction, and perspective depth is a + b / z.
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#else

				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#endif

			// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
			// Use Vogel disk + IGN sampling for better quality
			float texelSize = shadowRadius / shadowMapSize.x;

			// Build a tangent-space coordinate system for applying offsets
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );

			// Use IGN to rotate sampling pattern per pixel
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;

			shadow = 0.0;

			for ( int i = 0; i < 5; i ++ ) {

				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );

				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );

				shadow += texture( shadowMap, vec4( direction, dp ) );

			}

			shadow *= 0.2;

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	#elif defined( SHADOWMAP_TYPE_BASIC )

	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = 1.0;

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// viewZ to perspective depth

			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;

			// Direction from light to fragment
			vec3 bd3D = normalize( lightToPosition );

			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				depth = 1.0 - depth;

			#endif

			shadow = step( dp, depth );

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	#endif

	#endif

#endif
`;
var Op = `

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// cascade selection and shadow coordinates are computed per fragment

		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;

	#endif

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`;
var Bp = `

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	#ifdef HAS_NORMAL

		// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.

		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );

	#else

		vec3 shadowWorldNormal = vec3( 0.0 ); // fallback, see #21483

	#endif

	vec4 shadowWorldPosition;

#endif

#if defined( USE_SHADOWMAP )

	#if NUM_SUN_LIGHT_SHADOWS > 0

		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;

	#endif

	#if NUM_DIR_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

#if NUM_SPOT_LIGHT_COORDS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {

		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;

	}
	#pragma unroll_loop_end

#endif


`;
var zp = `
float getShadowMask() {

	float shadow = 1.0;

	#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

	SunLightShadow sunLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {

		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_DIR_LIGHT_SHADOWS > 0

	DirectionalLightShadow directionalLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

	SpotLightShadow spotLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {

		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )

	PointLightShadow pointLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`;
var kp = `
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;
var Hp = `
#ifdef USE_SKINNING

	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;

	uniform highp sampler2D boneTexture;

	mat4 getBoneMatrix( const in float i ) {

		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );

		return mat4( v1, v2, v3, v4 );

	}

#endif
`;
var Gp = `
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;
var Vp = `
#ifdef USE_SKINNING

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;

	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;

	#ifdef USE_TANGENT

		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;

	#endif

#endif
`;
var Wp = `
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;
var Xp = `
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;
var qp = `
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;
var Yp = `
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 CineonToneMapping( vec3 color ) {

	// filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);

const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
vec3 agxDefaultContrastApprox( vec3 x ) {

	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;

	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;

}

// AgX Tone Mapping implementation based on Filament, which in turn is based
// on Blender's implementation using rec 2020 primaries
// https://github.com/google/filament/pull/7236
// Inputs and outputs are encoded as Linear-sRGB.

vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	// LOG2_MIN      = -10.0
	// LOG2_MAX      =  +6.5
	// MIDDLE_GRAY   =  0.18
	const float AgxMinEv = - 12.47393;  // log2( pow( 2, LOG2_MIN ) * MIDDLE_GRAY )
	const float AgxMaxEv = 4.026069;    // log2( pow( 2, LOG2_MAX ) * MIDDLE_GRAY )

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	// Gamut mapping. Simple clamp for now.
	color = clamp( color, 0.0, 1.0 );

	return color;

}

// https://modelviewer.dev/examples/tone-mapping

vec3 NeutralToneMapping( vec3 color ) {

	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;

	color *= toneMappingExposure;

	float x = min( color.r, min( color.g, color.b ) );

	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;

	color -= offset;

	float peak = max( color.r, max( color.g, color.b ) );

	if ( peak < StartCompression ) return color;

	float d = 1. - StartCompression;

	float newPeak = 1. - d * d / ( peak + d - StartCompression );

	color *= newPeak / peak;

	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );

	return mix( color, vec3( newPeak ), g );

}

vec3 CustomToneMapping( vec3 color ) { return color; }
`;
var Kp = `
#ifdef USE_TRANSMISSION

	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;

	#endif

	#ifdef USE_THICKNESSMAP

		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;

	#endif

	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );

	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );

	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );

	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );

#endif
`;
var Zp = `
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		uniform sampler2D transmissionMap;

	#endif

	#ifdef USE_THICKNESSMAP

		uniform sampler2D thicknessMap;

	#endif

	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;

	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;

	varying vec3 vWorldPosition;

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

	float w0( float a ) {

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );

	}

	float w1( float a ) {

		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );

	}

	float w2( float a ){

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );

	}

	float w3( float a ) {

		return ( 1.0 / 6.0 ) * ( a * a * a );

	}

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
	float h0( float a ) {

		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );

	}

	float h1( float a ) {

		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );

	}

	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {

		uv = uv * texelSize.zw + 0.5;

		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );

		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );

		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;

		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );

	}

	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {

		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );

	}

	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independent scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +∞, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

		}

	}

	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {

		vec4 transmittedLight;
		vec3 transmittance;

		#ifdef USE_DISPERSION

			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );

			for ( int i = 0; i < 3; i ++ ) {

				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;

				// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				// Sample framebuffer to get pixel the refracted ray hits.
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];

			}

			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;

			// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;

			// Sample framebuffer to get pixel the refracted ray hits.
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif

		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`;
var Jp = `
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	varying vec2 vNormalMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP

	varying vec2 vDiffuseRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_SPECULARMAP

	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;
var $p = `
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;

#endif
#ifdef USE_DISPLACEMENTMAP

	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP

	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SPECULARMAP

	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;
var Qp = `
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	vUv = vec3( uv, 1 ).xy;

#endif
#ifdef USE_MAP

	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ALPHAMAP

	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_LIGHTMAP

	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_AOMAP

	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_BUMPMAP

	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_NORMALMAP

	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_DISPLACEMENTMAP

	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_EMISSIVEMAP

	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_METALNESSMAP

	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ROUGHNESSMAP

	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP

	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ANISOTROPYMAP

	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOATMAP

	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCEMAP

	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_COLORMAP

	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULARMAP

	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP

	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_TRANSMISSIONMAP

	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_THICKNESSMAP

	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;

#endif
`;
var jp = `
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`;
var ed = `
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`, td = `
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;
var id = `
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`, nd = `

uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;

varying vec3 vWorldDirection;

#include <envmap_common_pars_fragment>

#ifndef ENVMAP_TYPE_PMREM

// Samples beyond the edges of a face continue in its plane.
vec3 cubeDirection( int axis, float side, vec2 uv ) {

	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;

}

vec4 sampleBlurred( vec3 direction ) {

	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;

	// Fold the cubic weights into two bilinear samples per axis.
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);

}

#endif

void main() {

	#ifdef ENVMAP_TYPE_PMREM

		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );

	#else

		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;

		if ( backgroundBlurriness > 0.0 ) {

			texColor = sampleBlurred( direction );

		} else {

			texColor = textureCube( envMap, direction );

		}

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;
var rd = `
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`, sd = `
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;
var od = `
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
varying vec2 vHighPrecisionZW;

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vHighPrecisionZW = gl_Position.zw;

}
`, ad = `
#if DEPTH_PACKING == 3200

	uniform float opacity;

#endif

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

varying vec2 vHighPrecisionZW;

void main() {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#if DEPTH_PACKING == 3200

		diffuseColor.a = opacity;

	#endif

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	#include <logdepthbuf_fragment>

	// Higher precision equivalent of gl_FragCoord.z

	#ifdef USE_REVERSED_DEPTH_BUFFER

		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];

	#else

		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;

	#endif

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		// TODO Deprecate
		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );

	#elif DEPTH_PACKING == 3203

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );

	#endif

}
`;
var ld = `
#define DISTANCE

varying vec3 vWorldPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>

	vWorldPosition = worldPosition.xyz;

}
`, cd = `
#define DISTANCE

uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;

#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );

}
`;
var hd = `
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`, ud = `
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;
var fd = `
uniform float scale;
attribute float lineDistance;

varying float vLineDistance;

#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	vLineDistance = scale * lineDistance;

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`, pd = `
uniform vec3 diffuse;
uniform float opacity;

uniform float dashSize;
uniform float totalSize;

varying float vLineDistance;

#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	if ( mod( vLineDistance, totalSize ) > dashSize ) {

		discard;

	}

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;
var dd = `
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>

}
`, md = `
uniform vec3 diffuse;
uniform float opacity;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
	#include <aomap_fragment>

	reflectedLight.indirectDiffuse *= diffuseColor.rgb;

	vec3 outgoingLight = reflectedLight.indirectDiffuse;

	#include <envmap_fragment>

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;
var gd = `
#define LAMBERT

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`, xd = `
#define LAMBERT

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;
var vd = `
#define MATCAP

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>

#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

	vViewPosition = - mvPosition.xyz;

}
`, _d = `
#define MATCAP

uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;

varying vec3 vViewPosition;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;
var Md = `
#define NORMAL

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	vViewPosition = - mvPosition.xyz;

#endif

}
`, yd = `
#define NORMAL

uniform float opacity;

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );

	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );

	#ifdef OPAQUE

		gl_FragColor.a = 1.0;

	#endif

}
`;
var Sd = `
#define PHONG

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`, bd = `
#define PHONG

uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;
var Ed = `
#define STANDARD

varying vec3 vViewPosition;

#ifdef USE_TRANSMISSION

	varying vec3 vWorldPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

#ifdef USE_TRANSMISSION

	vWorldPosition = worldPosition.xyz;

#endif
}
`, wd = `
#define STANDARD

#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef IOR
	uniform float ior;
#endif

#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;

	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif

	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif

#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif

#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;

	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif

#ifdef USE_DISPERSION
	uniform float dispersion;
#endif

#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif

#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif

#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;

	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif

	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif

#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;

	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif

varying vec3 vViewPosition;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;

	#include <transmission_fragment>

	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;

	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif

	#ifdef USE_CLEARCOAT

		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );

		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );

		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;

	#endif

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;
var Td = `
#define TOON

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`, Ad = `
#define TOON

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;
var Rd = `
uniform float size;
uniform float scale;

#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_POINTS_UV

	varying vec2 vUv;
	uniform mat3 uvTransform;

#endif

void main() {

	#ifdef USE_POINTS_UV

		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	#endif

	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>

	gl_PointSize = size;

	#ifdef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );

	#endif

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>

}
`, Cd = `
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;
var Pd = `
#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>

void main() {

	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`, Ld = `
uniform vec3 color;
uniform float opacity;

#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>

void main() {

	#include <logdepthbuf_fragment>

	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;
var Dd = `
uniform float rotation;
uniform vec2 center;

#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	vec4 mvPosition = modelViewMatrix[ 3 ];

	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );

	#ifndef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) scale *= - mvPosition.z;

	#endif

	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;

	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;

	mvPosition.xy += rotatedPosition;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`, Id = `
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`;
var ot = { alphahash_fragment: ef, alphahash_pars_fragment: tf, alphamap_fragment: nf, alphamap_pars_fragment: rf, alphatest_fragment: sf, alphatest_pars_fragment: of, aomap_fragment: af, aomap_pars_fragment: lf, batching_pars_vertex: cf, batching_vertex: hf, begin_vertex: uf, beginnormal_vertex: ff, bsdfs: pf, iridescence_fragment: df, bumpmap_pars_fragment: mf, clipping_planes_fragment: gf, clipping_planes_pars_fragment: xf, clipping_planes_pars_vertex: vf, clipping_planes_vertex: _f, color_fragment: Mf, color_pars_fragment: yf, color_pars_vertex: Sf, color_vertex: bf, common: Ef, defaultnormal_vertex: wf, displacementmap_pars_vertex: Tf, displacementmap_vertex: Af, emissivemap_fragment: Rf, emissivemap_pars_fragment: Cf, colorspace_fragment: Pf, colorspace_pars_fragment: Lf, envmap_fragment: Df, envmap_common_pars_fragment: If, envmap_pars_fragment: Nf, envmap_pars_vertex: Ff, envmap_physical_pars_fragment: qf, envmap_vertex: Uf, fog_vertex: Of, fog_pars_vertex: Bf, fog_fragment: zf, fog_pars_fragment: kf, gradientmap_pars_fragment: Hf, lightmap_pars_fragment: Gf, lights_lambert_fragment: Vf, lights_lambert_pars_fragment: Wf, lights_pars_begin: Xf, lights_toon_fragment: Yf, lights_toon_pars_fragment: Kf, lights_phong_fragment: Zf, lights_phong_pars_fragment: Jf, lights_physical_fragment: $f, lights_physical_pars_fragment: Qf, lights_fragment_begin: jf, lights_fragment_maps: ep, lights_fragment_end: tp, lightprobes_pars_fragment: ip, logdepthbuf_fragment: np, logdepthbuf_pars_fragment: rp, logdepthbuf_pars_vertex: sp, logdepthbuf_vertex: op, map_fragment: ap, map_pars_fragment: lp, map_particle_fragment: cp, map_particle_pars_fragment: hp, metalnessmap_fragment: up, metalnessmap_pars_fragment: fp, morphinstance_vertex: pp, morphcolor_vertex: dp, morphnormal_vertex: mp, morphtarget_pars_vertex: gp, morphtarget_vertex: xp, normal_fragment_begin: vp, normal_fragment_maps: _p, normal_pars_fragment: Mp, normal_pars_vertex: yp, normal_vertex: Sp, normalmap_pars_fragment: bp, clearcoat_normal_fragment_begin: Ep, clearcoat_normal_fragment_maps: wp, clearcoat_pars_fragment: Tp, iridescence_pars_fragment: Ap, opaque_fragment: Rp, packing: Cp, premultiplied_alpha_fragment: Pp, project_vertex: Lp, dithering_fragment: Dp, dithering_pars_fragment: Ip, roughnessmap_fragment: Np, roughnessmap_pars_fragment: Fp, shadowmap_pars_fragment: Up, shadowmap_pars_vertex: Op, shadowmap_vertex: Bp, shadowmask_pars_fragment: zp, skinbase_vertex: kp, skinning_pars_vertex: Hp, skinning_vertex: Gp, skinnormal_vertex: Vp, specularmap_fragment: Wp, specularmap_pars_fragment: Xp, tonemapping_fragment: qp, tonemapping_pars_fragment: Yp, transmission_fragment: Kp, transmission_pars_fragment: Zp, uv_pars_fragment: Jp, uv_pars_vertex: $p, uv_vertex: Qp, worldpos_vertex: jp, background_vert: ed, background_frag: td, backgroundCube_vert: id, backgroundCube_frag: nd, cube_vert: rd, cube_frag: sd, depth_vert: od, depth_frag: ad, distance_vert: ld, distance_frag: cd, equirect_vert: hd, equirect_frag: ud, linedashed_vert: fd, linedashed_frag: pd, meshbasic_vert: dd, meshbasic_frag: md, meshlambert_vert: gd, meshlambert_frag: xd, meshmatcap_vert: vd, meshmatcap_frag: _d, meshnormal_vert: Md, meshnormal_frag: yd, meshphong_vert: Sd, meshphong_frag: bd, meshphysical_vert: Ed, meshphysical_frag: wd, meshtoon_vert: Td, meshtoon_frag: Ad, points_vert: Rd, points_frag: Cd, shadow_vert: Pd, shadow_frag: Ld, sprite_vert: Dd, sprite_frag: Id };
var rn = class extends Ft {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = true;
    let i = { width: e, height: e, depth: 1 }, r = [i, i, i, i, i, i];
    this.texture = new Jr(r), this._setTextureOptions(t), this.texture.isRenderTargetTexture = true;
  }
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    let i = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, r = new ei(5, 5, 5), s = new yt({ name: "CubemapFromEquirect", uniforms: Sn(i.uniforms), vertexShader: i.vertexShader, fragmentShader: i.fragmentShader, side: Nt, blending: ln });
    s.uniforms.tEquirect.value = t;
    let o = new Fe(r, s), a = t.minFilter;
    return t.minFilter === pi && (t.minFilter = qt), new nn(1, 10, this).update(e, o), t.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  clear(e, t = true, i = true, r = true) {
    let s = e.getRenderTarget();
    for (let o = 0; o < 6; o++) e.setRenderTarget(this, o), e.clear(t, i, r);
    e.setRenderTarget(s);
  }
};
var hs = class {
  constructor(e, t) {
    this._renderer = e, this._name = t, this._cubeCamera = new nn(1, 10, null), this._boxMesh = new Fe(new ei(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null;
  }
  fromTexture(e, t) {
    let i;
    return e.mapping === bi || e.mapping === Di ? (this._cubemapMaterial === null && (this._cubemapMaterial = Fd(this._name)), i = this._cubemapMaterial, i.uniforms.flipEnvMap.value = e.isRenderTargetTexture === false ? -1 : 1) : (this._equirectMaterial === null && (this._equirectMaterial = Nd(this._name)), i = this._equirectMaterial), i.uniforms.envMap.value = e, this.render(t, 0, i), t;
  }
  render(e, t, i) {
    let r = this._boxMesh, s = this._cubeCamera;
    r.material = i, s.renderTarget = e, s.activeMipmapLevel = t;
    let o = e.width >> t;
    e.viewport.set(0, 0, o, o), s.update(this._renderer, r), e.viewport.set(0, 0, e.width, e.height);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Fd(this._name), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Nd(this._name), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._boxMesh.geometry.dispose();
  }
  _compileMaterial(e) {
    this._boxMesh.material = e, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]);
  }
};
function us(n, e, t) {
  return new rn(n, { minFilter: pi, generateMipmaps: e, type: Dt, colorSpace: Qn, depthBuffer: t });
}
function Hn(n, e, t) {
  return new yt({ name: n, uniforms: e, vertexShader: ot.cube_vert, fragmentShader: t, side: Nt, blending: ln, depthTest: false, depthWrite: false });
}
function Nd(n) {
  return Hn(n + "EquirectangularToCubemap", { envMap: { value: null } }, `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`);
}
function Fd(n) {
  return Hn(n + "CubemapToCubemap", { envMap: { value: null }, flipEnvMap: { value: -1 } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`);
}
var bg = 256, Ud = 256, Eg = 512, ml = class {
  constructor(e) {
    this._cubeMapGenerator = new hs(e, "BackgroundBlur"), this._sourceTarget = null, this._blurMaterial = null;
  }
  fromTexture(e, t, i = null) {
    let r = t * 9 - 1, s = (r < 0 ? Math.max(r + 1, 0) : Math.pow(2, r)) / 64, o = Math.min(Math.max(ro(6 / s), 16), bg), a = Math.min(2 * o, Ud), l = 2 / a, c = 2 / o, h = Math.max(Math.sqrt(Math.max(s * s - c * c / 3 - l * l / 6, 0)), 0.25 * c);
    i !== null && i.width !== o && (i.dispose(), i = null), i === null && (i = us(o, false, false), i.texture.minFilter = qt);
    let f = this._getSourceTarget(e);
    this._blurMaterial === null && (this._blurMaterial = wg());
    let u = this._blurMaterial.uniforms;
    return u.envMap.value = f.texture, u.falloff.value = -0.5 / (h * h), u.level.value = Math.log2(f.width / a), u.sourceSize.value = a, u.radius.value = o > 16 ? Math.ceil(4 * h / l) : 0, this._cubeMapGenerator.render(i, 0, this._blurMaterial), i;
  }
  dispose() {
    this._sourceTarget !== null && this._sourceTarget.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._cubeMapGenerator.dispose();
  }
  _getSourceTarget(e) {
    let t = e.image, r = e.mapping === bi || e.mapping === Di ? t[0].width || t[0].image.width : t.width / 8, s = Math.min(Math.max(ro(r), Ud), Eg);
    return this._sourceTarget !== null && this._sourceTarget.width !== s && (this._sourceTarget.dispose(), this._sourceTarget = null), this._sourceTarget === null && (this._sourceTarget = us(s, true, false)), this._cubeMapGenerator.fromTexture(e, this._sourceTarget), this._sourceTarget;
  }
};
function wg() {
  return Hn("BackgroundBlur", { envMap: { value: null }, falloff: { value: 0 }, level: { value: 0 }, sourceSize: { value: 0 }, radius: { value: 0 } }, `

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`);
}
var Ae = { common: { diffuse: { value: new ve(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Ge() }, alphaMap: { value: null }, alphaMapTransform: { value: new Ge() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Ge() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new Ge() }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 }, dfgLUT: { value: null } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Ge() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Ge() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new Ge() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Ge() }, normalScale: { value: new $(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Ge() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Ge() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Ge() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Ge() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new ve(16777215) } }, lights: { ambientLightColor: { value: [] }, sunLights: { value: [], properties: { direction: {}, color: {} } }, sunLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, sunShadowMatrix: { value: [] }, sunShadowCascade: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null }, probesSH: { value: [] }, probesMin: { value: [] }, probesMax: { value: [] }, probesResolution: { value: [] }, probesIntensity: { value: [] } }, points: { diffuse: { value: new ve(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Ge() }, alphaTest: { value: 0 }, uvTransform: { value: new Ge() } }, sprite: { diffuse: { value: new ve(16777215) }, opacity: { value: 1 }, center: { value: new $(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Ge() }, alphaMap: { value: null }, alphaMapTransform: { value: new Ge() }, alphaTest: { value: 0 } } };
var Wi = { basic: { uniforms: Mi([Ae.common, Ae.specularmap, Ae.envmap, Ae.aomap, Ae.lightmap, Ae.fog]), vertexShader: ot.meshbasic_vert, fragmentShader: ot.meshbasic_frag }, lambert: { uniforms: Mi([Ae.common, Ae.specularmap, Ae.envmap, Ae.aomap, Ae.lightmap, Ae.emissivemap, Ae.bumpmap, Ae.normalmap, Ae.displacementmap, Ae.fog, Ae.lights, { emissive: { value: new ve(0) }, envMapIntensity: { value: 1 } }]), vertexShader: ot.meshlambert_vert, fragmentShader: ot.meshlambert_frag }, phong: { uniforms: Mi([Ae.common, Ae.specularmap, Ae.envmap, Ae.aomap, Ae.lightmap, Ae.emissivemap, Ae.bumpmap, Ae.normalmap, Ae.displacementmap, Ae.fog, Ae.lights, { emissive: { value: new ve(0) }, specular: { value: new ve(1118481) }, shininess: { value: 30 }, envMapIntensity: { value: 1 } }]), vertexShader: ot.meshphong_vert, fragmentShader: ot.meshphong_frag }, standard: { uniforms: Mi([Ae.common, Ae.envmap, Ae.aomap, Ae.lightmap, Ae.emissivemap, Ae.bumpmap, Ae.normalmap, Ae.displacementmap, Ae.roughnessmap, Ae.metalnessmap, Ae.fog, Ae.lights, { emissive: { value: new ve(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: ot.meshphysical_vert, fragmentShader: ot.meshphysical_frag }, toon: { uniforms: Mi([Ae.common, Ae.aomap, Ae.lightmap, Ae.emissivemap, Ae.bumpmap, Ae.normalmap, Ae.displacementmap, Ae.gradientmap, Ae.fog, Ae.lights, { emissive: { value: new ve(0) } }]), vertexShader: ot.meshtoon_vert, fragmentShader: ot.meshtoon_frag }, matcap: { uniforms: Mi([Ae.common, Ae.bumpmap, Ae.normalmap, Ae.displacementmap, Ae.fog, { matcap: { value: null } }]), vertexShader: ot.meshmatcap_vert, fragmentShader: ot.meshmatcap_frag }, points: { uniforms: Mi([Ae.points, Ae.fog]), vertexShader: ot.points_vert, fragmentShader: ot.points_frag }, dashed: { uniforms: Mi([Ae.common, Ae.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: ot.linedashed_vert, fragmentShader: ot.linedashed_frag }, depth: { uniforms: Mi([Ae.common, Ae.displacementmap]), vertexShader: ot.depth_vert, fragmentShader: ot.depth_frag }, normal: { uniforms: Mi([Ae.common, Ae.bumpmap, Ae.normalmap, Ae.displacementmap, { opacity: { value: 1 } }]), vertexShader: ot.meshnormal_vert, fragmentShader: ot.meshnormal_frag }, sprite: { uniforms: Mi([Ae.sprite, Ae.fog]), vertexShader: ot.sprite_vert, fragmentShader: ot.sprite_frag }, background: { uniforms: { uvTransform: { value: new Ge() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: ot.background_vert, fragmentShader: ot.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new Ge() } }, vertexShader: ot.backgroundCube_vert, fragmentShader: ot.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: ot.cube_vert, fragmentShader: ot.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: ot.equirect_vert, fragmentShader: ot.equirect_frag }, distance: { uniforms: Mi([Ae.common, Ae.displacementmap, { referencePosition: { value: new C() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: ot.distance_vert, fragmentShader: ot.distance_frag }, shadow: { uniforms: Mi([Ae.lights, Ae.fog, { color: { value: new ve(0) }, opacity: { value: 1 } }]), vertexShader: ot.shadow_vert, fragmentShader: ot.shadow_frag } };
Wi.physical = { uniforms: Mi([Wi.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Ge() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Ge() }, clearcoatNormalScale: { value: new $(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Ge() }, diffuseRoughness: { value: 0 }, diffuseRoughnessMap: { value: null }, diffuseRoughnessMapTransform: { value: new Ge() }, dispersion: { value: 0 }, retroreflectivity: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Ge() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Ge() }, sheen: { value: 0 }, sheenColor: { value: new ve(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Ge() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Ge() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new Ge() }, transmissionSamplerSize: { value: new $() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Ge() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new ve(0) }, specularColor: { value: new ve(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Ge() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Ge() }, anisotropyVector: { value: new $() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Ge() } }]), vertexShader: ot.meshphysical_vert, fragmentShader: ot.meshphysical_frag };
var gl = { r: 0, b: 0, g: 0 }, Tg = new Pe(), Od = new Ge();
Od.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Bd(n, e, t, i, r, s) {
  let o = new ve(0), a = r === true ? 0 : 1, l, c, h = null, f = 0, u = null, p = /* @__PURE__ */ new WeakMap(), g = null;
  function x(T) {
    let S = T.isScene === true ? T.background : null;
    if (S && S.isTexture) {
      let v = S.mapping;
      (v === bi || v === Di || v === vr || v === _r) && T.backgroundBlurriness > 0 && S.isPMREMTexture === false ? S = d(T) : S = e.get(S);
    }
    return S;
  }
  function d(T) {
    let S = T.background, v = p.get(T);
    v === void 0 && (v = { texture: null, version: 0, blurriness: 0, renderTarget: null, onTextureDispose: function() {
      v.texture.removeEventListener("dispose", v.onTextureDispose), v.texture = null, v.renderTarget.dispose(), v.renderTarget = null;
    } }, p.set(T, v));
    let E = T.backgroundBlurriness;
    if (v.texture !== S || v.version !== S.pmremVersion || v.blurriness !== E) {
      let P = S.image;
      if (!(P && (S.isCubeTexture === true ? P.length === 6 && P.includes(void 0) === false : P.height > 0))) return null;
      g === null && (g = new ml(n)), v.renderTarget = g.fromTexture(S, E, v.renderTarget), v.texture !== S && (v.texture !== null && v.texture.removeEventListener("dispose", v.onTextureDispose), S.addEventListener("dispose", v.onTextureDispose), v.texture = S), v.version = S.pmremVersion, v.blurriness = E;
    }
    return v.renderTarget.texture;
  }
  function m(T) {
    let S = false, v = x(T);
    v === null ? M(o, a) : v && v.isColor && (M(v, 1), S = true);
    let E = n.xr.getEnvironmentBlendMode();
    E === "additive" ? t.buffers.color.setClear(0, 0, 0, 1, s) : E === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, s), (n.autoClear || S) && (t.buffers.depth.setTest(true), t.buffers.depth.setMask(true), t.buffers.color.setMask(true), n.clear(n.autoClearColor, n.autoClearDepth, n.autoClearStencil));
  }
  function _(T, S) {
    let v = x(S);
    v && v.isCubeTexture ? (c === void 0 && (c = new Fe(new ei(1, 1, 1), new yt({ name: "BackgroundCubeMaterial", uniforms: Sn(Wi.backgroundCube.uniforms), vertexShader: Wi.backgroundCube.vertexShader, fragmentShader: Wi.backgroundCube.fragmentShader, side: Nt, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), c.geometry.deleteAttribute("normal"), c.geometry.deleteAttribute("uv"), c.onBeforeRender = function(E, P, A) {
      this.matrixWorld.copyPosition(A.matrixWorld);
    }, Object.defineProperty(c.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), i.update(c)), c.material.uniforms.envMap.value = v, c.material.uniforms.backgroundBlurriness.value = S.backgroundBlurriness, c.material.uniforms.backgroundIntensity.value = S.backgroundIntensity, c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(S.backgroundRotation)).transpose(), v.isRenderTargetTexture === false && c.material.uniforms.backgroundRotation.value.premultiply(Od), c.material.toneMapped = st.getTransfer(v.colorSpace) !== _t, (h !== v || f !== v.version || u !== n.toneMapping) && (c.material.needsUpdate = true, h = v, f = v.version, u = n.toneMapping), c.layers.enableAll(), T.unshift(c, c.geometry, c.material, 0, 0, null)) : v && v.isTexture && (l === void 0 && (l = new Fe(new Mt(2, 2), new yt({ name: "BackgroundMaterial", uniforms: Sn(Wi.background.uniforms), vertexShader: Wi.background.vertexShader, fragmentShader: Wi.background.fragmentShader, side: Bi, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), i.update(l)), l.material.uniforms.t2D.value = v, l.material.uniforms.backgroundIntensity.value = S.backgroundIntensity, l.material.toneMapped = st.getTransfer(v.colorSpace) !== _t, v.matrixAutoUpdate === true && v.updateMatrix(), l.material.uniforms.uvTransform.value.copy(v.matrix), (h !== v || f !== v.version || u !== n.toneMapping) && (l.material.needsUpdate = true, h = v, f = v.version, u = n.toneMapping), l.layers.enableAll(), T.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function M(T, S) {
    T.getRGB(gl, sl(n)), t.buffers.color.setClear(gl.r, gl.g, gl.b, S, s);
  }
  function y() {
    c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0), l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0), p = /* @__PURE__ */ new WeakMap(), g !== null && (g.dispose(), g = null);
  }
  return { getClearColor: function() {
    return o;
  }, setClearColor: function(T, S = 1) {
    o.set(T), a = S, M(o, a);
  }, getClearAlpha: function() {
    return a;
  }, setClearAlpha: function(T) {
    a = T, M(o, a);
  }, render: m, addToRenderList: _, dispose: y };
}
function zd(n, e) {
  let t = n.getParameter(n.MAX_VERTEX_ATTRIBS), i = {}, r = u(null), s = r, o = false;
  function a(I, O, N, B, z) {
    let Z = false, k = f(I, B, N, O);
    s !== k && (s = k, c(s.object)), Z = p(I, B, N, z), Z && g(I, B, N, z), z !== null && e.update(z, n.ELEMENT_ARRAY_BUFFER), (Z || o) && (o = false, y(I, O, N, B), z !== null && n.bindBuffer(n.ELEMENT_ARRAY_BUFFER, e.get(z).buffer));
  }
  function l() {
    return n.createVertexArray();
  }
  function c(I) {
    return n.bindVertexArray(I);
  }
  function h(I) {
    return n.deleteVertexArray(I);
  }
  function f(I, O, N, B) {
    let z = B.wireframe === true, Z = i[O.id];
    Z === void 0 && (Z = {}, i[O.id] = Z);
    let k = I.isInstancedMesh === true ? I.id : 0, ie = Z[k];
    ie === void 0 && (ie = {}, Z[k] = ie);
    let q = ie[N.id];
    q === void 0 && (q = {}, ie[N.id] = q);
    let ne = q[z];
    return ne === void 0 && (ne = u(l()), q[z] = ne), ne;
  }
  function u(I) {
    let O = [], N = [], B = [];
    for (let z = 0; z < t; z++) O[z] = 0, N[z] = 0, B[z] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: O, enabledAttributes: N, attributeDivisors: B, object: I, attributes: {}, index: null };
  }
  function p(I, O, N, B) {
    let z = s.attributes, Z = O.attributes, k = 0, ie = N.getAttributes();
    for (let q in ie) if (ie[q].location >= 0) {
      let H = z[q], ae = Z[q];
      if (ae === void 0 && (q === "instanceMatrix" && I.instanceMatrix && (ae = I.instanceMatrix), q === "instanceColor" && I.instanceColor && (ae = I.instanceColor)), H === void 0 || H.attribute !== ae || ae && H.data !== ae.data) return true;
      k++;
    }
    return s.attributesNum !== k || s.index !== B;
  }
  function g(I, O, N, B) {
    let z = {}, Z = O.attributes, k = 0, ie = N.getAttributes();
    for (let q in ie) if (ie[q].location >= 0) {
      let H = Z[q];
      H === void 0 && (q === "instanceMatrix" && I.instanceMatrix && (H = I.instanceMatrix), q === "instanceColor" && I.instanceColor && (H = I.instanceColor));
      let ae = {};
      ae.attribute = H, H && H.data && (ae.data = H.data), z[q] = ae, k++;
    }
    s.attributes = z, s.attributesNum = k, s.index = B;
  }
  function x() {
    let I = s.newAttributes;
    for (let O = 0, N = I.length; O < N; O++) I[O] = 0;
  }
  function d(I) {
    m(I, 0);
  }
  function m(I, O) {
    let N = s.newAttributes, B = s.enabledAttributes, z = s.attributeDivisors;
    N[I] = 1, B[I] === 0 && (n.enableVertexAttribArray(I), B[I] = 1), z[I] !== O && (n.vertexAttribDivisor(I, O), z[I] = O);
  }
  function _() {
    let I = s.newAttributes, O = s.enabledAttributes;
    for (let N = 0, B = O.length; N < B; N++) O[N] !== I[N] && (n.disableVertexAttribArray(N), O[N] = 0);
  }
  function M(I, O, N, B, z, Z, k) {
    k === true ? n.vertexAttribIPointer(I, O, N, z, Z) : n.vertexAttribPointer(I, O, N, B, z, Z);
  }
  function y(I, O, N, B) {
    x();
    let z = B.attributes, Z = N.getAttributes(), k = O.defaultAttributeValues;
    for (let ie in Z) {
      let q = Z[ie];
      if (q.location >= 0) {
        let ne = z[ie];
        if (ne === void 0 && (ie === "instanceMatrix" && I.instanceMatrix && (ne = I.instanceMatrix), ie === "instanceColor" && I.instanceColor && (ne = I.instanceColor)), ne !== void 0) {
          let H = ne.normalized, ae = ne.itemSize, Te = e.get(ne);
          if (Te === void 0) continue;
          let Y = Te.buffer, oe = Te.type, ue = Te.bytesPerElement, De = oe === n.INT || oe === n.UNSIGNED_INT || ne.gpuType === Mr;
          if (ne.isInterleavedBufferAttribute) {
            let de = ne.data, ze = de.isInterleavedBuffer === true ? de.stride : de.itemSize, bt = ne.offset;
            if (de.isInstancedInterleavedBuffer || de.isInstancedBufferAttribute) {
              for (let Ve = 0; Ve < q.locationSize; Ve++) m(q.location + Ve, de.meshPerAttribute);
              I.isInstancedMesh !== true && B._maxInstanceCount === void 0 && (B._maxInstanceCount = de.meshPerAttribute * de.count);
            } else for (let Ve = 0; Ve < q.locationSize; Ve++) d(q.location + Ve);
            n.bindBuffer(n.ARRAY_BUFFER, Y);
            for (let Ve = 0; Ve < q.locationSize; Ve++) M(q.location + Ve, ae / q.locationSize, oe, H, ze * ue, (bt + ae / q.locationSize * Ve) * ue, De);
          } else {
            if (ne.isInstancedBufferAttribute) {
              for (let de = 0; de < q.locationSize; de++) m(q.location + de, ne.meshPerAttribute);
              I.isInstancedMesh !== true && B._maxInstanceCount === void 0 && (B._maxInstanceCount = ne.meshPerAttribute * ne.count);
            } else for (let de = 0; de < q.locationSize; de++) d(q.location + de);
            n.bindBuffer(n.ARRAY_BUFFER, Y);
            for (let de = 0; de < q.locationSize; de++) M(q.location + de, ae / q.locationSize, oe, H, ae * ue, ae / q.locationSize * de * ue, De);
          }
        } else if (k !== void 0) {
          let H = k[ie];
          if (H !== void 0) switch (H.length) {
            case 2:
              n.vertexAttrib2fv(q.location, H);
              break;
            case 3:
              n.vertexAttrib3fv(q.location, H);
              break;
            case 4:
              n.vertexAttrib4fv(q.location, H);
              break;
            default:
              n.vertexAttrib1fv(q.location, H);
          }
        }
      }
    }
    _();
  }
  function T() {
    P();
    for (let I in i) {
      let O = i[I];
      for (let N in O) {
        let B = O[N];
        for (let z in B) {
          let Z = B[z];
          for (let k in Z) h(Z[k].object), delete Z[k];
          delete B[z];
        }
      }
      delete i[I];
    }
  }
  function S(I) {
    if (i[I.id] === void 0) return;
    let O = i[I.id];
    for (let N in O) {
      let B = O[N];
      for (let z in B) {
        let Z = B[z];
        for (let k in Z) h(Z[k].object), delete Z[k];
        delete B[z];
      }
    }
    delete i[I.id];
  }
  function v(I) {
    for (let O in i) {
      let N = i[O];
      for (let B in N) {
        let z = N[B];
        if (z[I.id] === void 0) continue;
        let Z = z[I.id];
        for (let k in Z) h(Z[k].object), delete Z[k];
        delete z[I.id];
      }
    }
  }
  function E(I) {
    for (let O in i) {
      let N = i[O], B = I.isInstancedMesh === true ? I.id : 0, z = N[B];
      if (z !== void 0) {
        for (let Z in z) {
          let k = z[Z];
          for (let ie in k) h(k[ie].object), delete k[ie];
          delete z[Z];
        }
        delete N[B], Object.keys(N).length === 0 && delete i[O];
      }
    }
  }
  function P() {
    A(), o = true, s !== r && (s = r, c(s.object));
  }
  function A() {
    r.geometry = null, r.program = null, r.wireframe = false;
  }
  return { setup: a, reset: P, resetDefaultState: A, dispose: T, releaseStatesOfGeometry: S, releaseStatesOfObject: E, releaseStatesOfProgram: v, initAttributes: x, enableAttribute: d, disableUnusedAttributes: _ };
}
function kd(n, e, t) {
  let i;
  function r(l) {
    i = l;
  }
  function s(l, c) {
    n.drawArrays(i, l, c), t.update(c, i, 1);
  }
  function o(l, c, h) {
    h !== 0 && (n.drawArraysInstanced(i, l, c, h), t.update(c, i, h));
  }
  function a(l, c, h) {
    if (h === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, l, 0, c, 0, h);
    let u = 0;
    for (let p = 0; p < h; p++) u += c[p];
    t.update(u, i, 1);
  }
  this.setMode = r, this.render = s, this.renderInstances = o, this.renderMultiDraw = a;
}
function Hd(n, e, t, i) {
  let r;
  function s() {
    if (r !== void 0) return r;
    if (e.has("EXT_texture_filter_anisotropic") === true) {
      let v = e.get("EXT_texture_filter_anisotropic");
      r = n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else r = 0;
    return r;
  }
  function o(v) {
    return !(v !== di && i.convert(v) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(v) {
    let E = v === Dt && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(v !== Yt && v !== Zt && !E && i.convert(v) !== n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE));
  }
  function l(v) {
    if (v === "highp") {
      if (n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.HIGH_FLOAT).precision > 0 && n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.HIGH_FLOAT).precision > 0) return "highp";
      v = "mediump";
    }
    return v === "mediump" && n.getShaderPrecisionFormat(n.VERTEX_SHADER, n.MEDIUM_FLOAT).precision > 0 && n.getShaderPrecisionFormat(n.FRAGMENT_SHADER, n.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp", h = l(c);
  h !== c && (Ie("WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  let f = t.reversedDepthBuffer === true && e.has("EXT_clip_control"), u = t.logarithmicDepthBuffer === true && f === false;
  t.reversedDepthBuffer === true && f === false && Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."), t.logarithmicDepthBuffer === true && f === true && Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");
  let p = n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS), g = n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS), x = n.getParameter(n.MAX_TEXTURE_SIZE), d = n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE), m = n.getParameter(n.MAX_VERTEX_ATTRIBS), _ = n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS), M = n.getParameter(n.MAX_VARYING_VECTORS), y = n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS), T = n.getParameter(n.MAX_SAMPLES), S = n.getParameter(n.SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: s, getMaxPrecision: l, textureFormatReadable: o, textureTypeReadable: a, precision: c, logarithmicDepthBuffer: u, reversedDepthBuffer: f, maxTextures: p, maxVertexTextures: g, maxTextureSize: x, maxCubemapSize: d, maxAttributes: m, maxVertexUniforms: _, maxVaryings: M, maxFragmentUniforms: y, maxSamples: T, samples: S };
}
function Gd(n) {
  let e = this, t = null, i = 0, r = false, s = false, o = new vi(), a = new Ge(), l = { value: null, needsUpdate: false };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(f, u) {
    let p = f.length !== 0 || u || i !== 0 || r;
    return r = u, i = f.length, p;
  }, this.beginShadows = function() {
    s = true, h(null);
  }, this.endShadows = function() {
    s = false;
  }, this.setGlobalState = function(f, u) {
    t = h(f, u, 0);
  }, this.setState = function(f, u, p) {
    let g = f.clippingPlanes, x = f.clipIntersection, d = f.clipShadows, m = n.get(f);
    if (!r || g === null || g.length === 0 || s && !d) s ? h(null) : c();
    else {
      let _ = s ? 0 : i, M = _ * 4, y = m.clippingState || null;
      l.value = y, y = h(g, u, M, p);
      for (let T = 0; T !== M; ++T) y[T] = t[T];
      m.clippingState = y, this.numIntersection = x ? this.numPlanes : 0, this.numPlanes += _;
    }
  };
  function c() {
    l.value !== t && (l.value = t, l.needsUpdate = i > 0), e.numPlanes = i, e.numIntersection = 0;
  }
  function h(f, u, p, g) {
    let x = f !== null ? f.length : 0, d = null;
    if (x !== 0) {
      if (d = l.value, g !== true || d === null) {
        let m = p + x * 4, _ = u.matrixWorldInverse;
        a.getNormalMatrix(_), (d === null || d.length < m) && (d = new Float32Array(m));
        for (let M = 0, y = p; M !== x; ++M, y += 4) o.copy(f[M]).applyMatrix4(_, a), o.normal.toArray(d, y), d[y + 3] = o.constant;
      }
      l.value = d, l.needsUpdate = true;
    }
    return e.numPlanes = x, e.numIntersection = 0, d;
  }
}
var Vd = 256, Ag = 3, Rg = 20, Wd = 256, Xd = 16, Cg = 3, Pg = new C(), Lg = new ve(), Gn = class n {
  constructor(e) {
    this._renderer = e, this._cubeSize = 0, this._sourceTarget = null, this._cubeMapGenerator = new hs(e, "PMREM"), this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null;
  }
  fromScene(e, t = 0, i = 0.1, r = 100, s = {}) {
    let { size: o = 256, position: a = Pg } = s, l = this._renderer;
    this._setSize(o);
    let c = this._allocateTarget(), h = this._getSourceTarget(true);
    t > 0 && (h.texture.mipmapsAutoUpdate = false);
    let f = l.autoClear, u = l.autoClearColor, p = l.autoClearDepth, g = l.autoClearStencil, x = e.background;
    l.autoClear = true, l.autoClearColor = true, l.autoClearDepth = true, l.autoClearStencil = true, x === null && (e.background = l.getClearColor(Lg));
    let d = new nn(i, r, h);
    return d.position.copy(a), d.update(l, e), l.autoClear = f, l.autoClearColor = u, l.autoClearDepth = p, l.autoClearStencil = g, e.background = x, t > 0 && (h.texture.mipmapsAutoUpdate = true, this._blur(c, t)), this._applyPMREM(c), c;
  }
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  compileCubemapShader() {
    this._cubeMapGenerator.compileCubemapShader();
  }
  compileEquirectangularShader() {
    this._cubeMapGenerator.compileEquirectangularShader();
  }
  dispose() {
    this._sourceTarget !== null && this._sourceTarget.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._integrationMaterial !== null && this._integrationMaterial.dispose(), this._cubeMapGenerator.dispose();
  }
  static lodToRoughness(e, t) {
    return t > 0 ? 1 - Math.sqrt(1 - e / t) : 0;
  }
  _setSize(e) {
    this._cubeSize = Math.max(Vd, ro(e));
  }
  _fromTexture(e, t) {
    e.mapping === bi || e.mapping === Di ? this._setSize(e.image.length === 0 ? Vd : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4);
    let i = t || this._allocateTarget();
    return this._cubeMapGenerator.fromTexture(e, this._getSourceTarget()), this._applyPMREM(i), i;
  }
  _allocateTarget() {
    let e = this._cubeSize, t = us(e, false, false), i = Math.log2(e) - Ag;
    for (let r = 0; r <= i; r++) t.texture.mipmaps.push({ width: e >> r, height: e >> r });
    return t.texture.name = "PMREM", t.texture.isPMREMTexture = true, t;
  }
  _getSourceTarget(e = false) {
    let t = this._cubeSize, i = this._sourceTarget;
    return (i === null || i.width !== t || e && i.depthBuffer === false) && (i !== null && i.dispose(), this._sourceTarget = us(t, true, e)), this._sourceTarget;
  }
  _applyPMREM(e) {
    this._ggxMaterial === null && (this._ggxMaterial = Dg(), this._integrationMaterial = Ig());
    let t = this._cubeSize, i = e.texture.mipmaps.length - 1, r = this._ggxMaterial.uniforms;
    r.envMap.value = this._sourceTarget.texture;
    let s = this._integrationMaterial.uniforms;
    s.envMap.value = this._sourceTarget.texture, s.sourceLod.value = Math.log2(t / Xd);
    for (let o = 0; o <= i; o++) {
      let a = n.lodToRoughness(o, i);
      if (o > i - Cg) s.roughness.value = a, this._cubeMapGenerator.render(e, o, this._integrationMaterial);
      else {
        let l = a > 0 ? Math.log2(t) + 0.5 * Math.log2(6 / (Wd * Math.pow(a, 4))) + 0.5 : 0;
        r.roughness.value = a, r.lodBias.value = l, this._cubeMapGenerator.render(e, o, this._ggxMaterial);
      }
    }
  }
  _blur(e, t) {
    this._blurMaterial === null && (this._blurMaterial = Ng());
    let i = this._blurMaterial, r = i.uniforms, s = this._sourceTarget;
    r.sigma.value = Math.min(t, Math.PI) / Math.SQRT2, r.envMap.value = s.texture, this._cubeMapGenerator.render(e, 0, i), r.envMap.value = e.texture, this._cubeMapGenerator.render(s, 0, i);
  }
};
function Dg() {
  return Hn("PMREMGGXConvolution", { envMap: { value: null }, roughness: { value: 0 }, lodBias: { value: 0 } }, `

		#define GGX_SAMPLES ${Wd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function Ig() {
  return Hn("PMREMGGXIntegration", { envMap: { value: null }, roughness: { value: 0 }, sourceLod: { value: 0 }, sourceSize: { value: Xd } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
}
function Ng() {
  return Hn("PMREMSphericalGaussianBlur", { envMap: { value: null }, sigma: { value: 0 } }, `

		#define SAMPLES ${Rg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`);
}
function qd(n) {
  let e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), i = null;
  function r(u, p = false) {
    return u == null ? null : p ? o(u) : s(u);
  }
  function s(u) {
    if (u && u.isTexture) {
      let p = u.mapping;
      if (p === vr || p === _r) if (e.has(u)) {
        let g = e.get(u).texture;
        return a(g, u.mapping);
      } else {
        let g = u.image;
        if (g && g.height > 0) {
          let x = new rn(g.height);
          return x.fromEquirectangularTexture(n, u), e.set(u, x), u.addEventListener("dispose", c), a(x.texture, u.mapping);
        } else return null;
      }
    }
    return u;
  }
  function o(u) {
    if (u && u.isTexture && u.isPMREMTexture !== true) {
      let p = u.mapping, g = p === vr || p === _r, x = p === bi || p === Di;
      if (g || x) {
        let d = t.get(u), m = d !== void 0 ? d.texture.pmremVersion : 0;
        if (u.isRenderTargetTexture && u.pmremVersion !== m) return i === null && (i = new Gn(n)), d = g ? i.fromEquirectangular(u, d) : i.fromCubemap(u, d), d.texture.pmremVersion = u.pmremVersion, t.set(u, d), d.texture;
        if (d !== void 0) return d.texture;
        {
          let _ = u.image;
          return g && _ && _.height > 0 || x && _ && l(_) ? (i === null && (i = new Gn(n)), d = g ? i.fromEquirectangular(u) : i.fromCubemap(u), d.texture.pmremVersion = u.pmremVersion, t.set(u, d), u.addEventListener("dispose", h), d.texture) : null;
        }
      }
    }
    return u;
  }
  function a(u, p) {
    return p === vr ? u.mapping = bi : p === _r && (u.mapping = Di), u;
  }
  function l(u) {
    let p = 0, g = 6;
    for (let x = 0; x < g; x++) u[x] !== void 0 && p++;
    return p === g;
  }
  function c(u) {
    let p = u.target;
    p.removeEventListener("dispose", c);
    let g = e.get(p);
    g !== void 0 && (e.delete(p), g.dispose());
  }
  function h(u) {
    let p = u.target;
    p.removeEventListener("dispose", h);
    let g = t.get(p);
    g !== void 0 && (t.delete(p), g.dispose());
  }
  function f() {
    e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), i !== null && (i.dispose(), i = null);
  }
  return { get: r, dispose: f };
}
function Yd(n) {
  let e = {};
  function t(i) {
    if (e[i] !== void 0) return e[i];
    let r = n.getExtension(i);
    return e[i] = r, r;
  }
  return { has: function(i) {
    return t(i) !== null;
  }, init: function() {
    t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
  }, get: function(i) {
    let r = t(i);
    return r === null && li("WebGLRenderer: " + i + " extension not supported."), r;
  } };
}
function Kd(n, e, t, i) {
  let r = {}, s = /* @__PURE__ */ new WeakMap(), o = new FinalizationRegistry((g) => delete r[g]);
  function a(g) {
    l(g.target);
  }
  function l(g) {
    g.index !== null && e.remove(g.index);
    for (let d in g.attributes) e.remove(g.attributes[d]);
    g.removeEventListener("dispose", a), delete r[g.id], o.unregister(g);
    let x = s.get(g);
    x && (e.remove(x), s.delete(g)), i.releaseStatesOfGeometry(g), g.isInstancedBufferGeometry === true && delete g._maxInstanceCount, t.memory.geometries--;
  }
  function c(g, x) {
    return r[x.id] !== void 0 || (x.addEventListener("dispose", a), r[x.id] = new WeakRef(x), o.register(x, x.id, x), t.memory.geometries++), x;
  }
  function h(g) {
    let x = g.attributes;
    for (let d in x) e.update(x[d], n.ARRAY_BUFFER);
  }
  function f(g) {
    let x = g.index, d = g.attributes.position, m = 0;
    if (d === void 0) return;
    let _ = x !== null ? x.count : d.count - 1, M = d.count >= 65535 ? qr : Xr, y = new M(Math.ceil(_ / 3) * 6, 1), T = y.array;
    if (x !== null) {
      let v = x.array;
      m = x.version;
      for (let E = 0, P = 0; E < _; E += 3) {
        let A = v[E + 0], I = v[E + 1], O = v[E + 2];
        T[P++] = A, T[P++] = I, T[P++] = I, T[P++] = O, T[P++] = O, T[P++] = A;
      }
    } else {
      m = d.version;
      for (let v = 0, E = 0; v < _; v += 3) {
        let P = v + 0, A = v + 1, I = v + 2;
        T[E++] = P, T[E++] = A, T[E++] = A, T[E++] = I, T[E++] = I, T[E++] = P;
      }
    }
    y.version = m;
    let S = s.get(g);
    S && e.remove(S), s.set(g, y);
  }
  function u(g) {
    let x = s.get(g);
    if (x) {
      let d = g.index;
      d !== null && x.version < d.version && f(g);
    } else f(g);
    return s.get(g);
  }
  function p() {
    for (let g in r) {
      let x = r[g].deref();
      x !== void 0 && l(x);
    }
  }
  return { get: c, update: h, getWireframeAttribute: u, dispose: p };
}
function Zd(n, e, t) {
  let i;
  function r(f) {
    i = f;
  }
  let s, o;
  function a(f) {
    s = f.type, o = f.bytesPerElement;
  }
  function l(f, u) {
    n.drawElements(i, u, s, f * o), t.update(u, i, 1);
  }
  function c(f, u, p) {
    p !== 0 && (n.drawElementsInstanced(i, u, s, f * o, p), t.update(u, i, p));
  }
  function h(f, u, p) {
    if (p === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, u, 0, s, f, 0, p);
    let x = 0;
    for (let d = 0; d < p; d++) x += u[d];
    t.update(x, i, 1);
  }
  this.setMode = r, this.setIndex = a, this.render = l, this.renderInstances = c, this.renderMultiDraw = h;
}
function Jd(n) {
  let e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function i(s, o, a) {
    switch (t.calls++, o) {
      case n.TRIANGLES:
        t.triangles += a * (s / 3);
        break;
      case n.LINES:
        t.lines += a * (s / 2);
        break;
      case n.LINE_STRIP:
        t.lines += a * (s - 1);
        break;
      case n.LINE_LOOP:
        t.lines += a * s;
        break;
      case n.POINTS:
        t.points += a * s;
        break;
      default:
        ft("WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function r() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return { memory: e, render: t, programs: null, autoReset: true, reset: r, update: i };
}
function $d(n, e, t) {
  let i = /* @__PURE__ */ new WeakMap(), r = new pt();
  function s(o, a, l) {
    let c = o.morphTargetInfluences, h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, f = h !== void 0 ? h.length : 0, u = i.get(a);
    if (u === void 0 || u.count !== f) {
      let P = function() {
        v.dispose(), i.delete(a), a.removeEventListener("dispose", P);
      };
      u !== void 0 && u.texture.dispose();
      let p = a.morphAttributes.position !== void 0, g = a.morphAttributes.normal !== void 0, x = a.morphAttributes.color !== void 0, d = a.morphAttributes.position || [], m = a.morphAttributes.normal || [], _ = a.morphAttributes.color || [], M = 0;
      p === true && (M = 1), g === true && (M = 2), x === true && (M = 3);
      let y = a.attributes.position.count * M, T = 1;
      y > e.maxTextureSize && (T = Math.ceil(y / e.maxTextureSize), y = e.maxTextureSize);
      let S = new Float32Array(y * T * 4 * f), v = new Nr(S, y, T, f);
      v.type = Zt, v.needsUpdate = true;
      let E = M * 4;
      for (let A = 0; A < f; A++) {
        let I = d[A], O = m[A], N = _[A], B = y * T * 4 * A;
        for (let z = 0; z < I.count; z++) {
          let Z = z * E;
          p === true && (r.fromBufferAttribute(I, z), S[B + Z + 0] = r.x, S[B + Z + 1] = r.y, S[B + Z + 2] = r.z, S[B + Z + 3] = 0), g === true && (r.fromBufferAttribute(O, z), S[B + Z + 4] = r.x, S[B + Z + 5] = r.y, S[B + Z + 6] = r.z, S[B + Z + 7] = 0), x === true && (r.fromBufferAttribute(N, z), S[B + Z + 8] = r.x, S[B + Z + 9] = r.y, S[B + Z + 10] = r.z, S[B + Z + 11] = N.itemSize === 4 ? r.w : 1);
        }
      }
      u = { count: f, texture: v, size: new $(y, T) }, i.set(a, u), a.addEventListener("dispose", P);
    }
    if (o.isInstancedMesh === true && o.morphTexture !== null) l.getUniforms().setValue(n, "morphTexture", o.morphTexture, t);
    else {
      let p = 0;
      for (let x = 0; x < c.length; x++) p += c[x];
      let g = a.morphTargetsRelative ? 1 : 1 - p;
      l.getUniforms().setValue(n, "morphTargetBaseInfluence", g), l.getUniforms().setValue(n, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(n, "morphTargetsTexture", u.texture, t), l.getUniforms().setValue(n, "morphTargetsTextureSize", u.size);
  }
  return { update: s };
}
function Qd(n, e, t, i, r) {
  let s = /* @__PURE__ */ new WeakMap();
  function o(c) {
    let h = r.render.frame, f = c.geometry, u = e.get(c, f);
    if (s.get(u) !== h && (e.update(u), s.set(u, h)), c.isInstancedMesh && (c.hasEventListener("dispose", l) === false && c.addEventListener("dispose", l), s.get(c) !== h && (t.update(c.instanceMatrix, n.ARRAY_BUFFER), c.instanceColor !== null && t.update(c.instanceColor, n.ARRAY_BUFFER), s.set(c, h))), c.isSkinnedMesh) {
      let p = c.skeleton;
      s.get(p) !== h && (p.update(), s.set(p, h));
    }
    return u;
  }
  function a() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function l(c) {
    let h = c.target;
    h.removeEventListener("dispose", l), i.releaseStatesOfObject(h), t.remove(h.instanceMatrix), h.instanceColor !== null && t.remove(h.instanceColor);
  }
  return { update: o, dispose: a };
}
var Fg = { [Vo]: "LINEAR_TONE_MAPPING", [Wo]: "REINHARD_TONE_MAPPING", [Xo]: "CINEON_TONE_MAPPING", [qo]: "ACES_FILMIC_TONE_MAPPING", [Ko]: "AGX_TONE_MAPPING", [Zo]: "NEUTRAL_TONE_MAPPING", [Yo]: "CUSTOM_TONE_MAPPING" };
function jd(n, e, t, i, r, s) {
  let o = new Ft(e, t, { type: n, depthBuffer: r, stencilBuffer: s, samples: i ? 4 : 0, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, resolveDepthBuffer: false, resolveStencilBuffer: false }), a = null, l = null, c = null, h = new nt();
  h.setAttribute("position", new ke([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), h.setAttribute("uv", new ke([0, 2, 0, 0, 2, 0], 2));
  let f = new ol({ uniforms: { tDiffuse: { value: null } }, vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`, fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`, depthTest: false, depthWrite: false }), u = new Fe(h, f), p = new En(-1, 1, 1, -1, 0, 1), g = null, x = null, d = false, m, _ = null, M = [], y = false, T = performance.now();
  this.setSize = function(S, v) {
    o.setSize(S, v), a !== null && a.setSize(S, v), l !== null && l.setSize(S, v);
    for (let E = 0; E < M.length; E++) {
      let P = M[E];
      P.setSize && P.setSize(S, v);
    }
  }, this.setEffects = function(S) {
    M = S, y = M.length > 0 && M[0].isRenderPass === true;
    let v = o.width, E = o.height;
    M.length > 0 && a === null && (a = new Ft(v, E, { type: Dt, depthBuffer: false, stencilBuffer: false }), l = new Ft(v, E, { type: Dt, depthBuffer: false, stencilBuffer: false }));
    let P = r === true && M.some((A) => A.needsDepthTexture === true);
    P !== (o.depthTexture !== null) && (P === true && c === null && (c = new Oi(v, E), s === true && (c.format = Pi, c.type = Yi)), o.dispose(), o.depthTexture = P ? c : null, o.resolveDepthBuffer = P, o.storeMultisampledDepthBuffer = P);
    for (let A = 0; A < M.length; A++) {
      let I = M[A];
      I.setSize && I.setSize(v, E), P && I.needsDepthTexture === true && I.setDepthTexture && I.setDepthTexture(c);
    }
  }, this.begin = function(S, v) {
    if (d || S.toneMapping === Si && M.length === 0) return false;
    if (_ = v, v !== null) {
      let E = v.width, P = v.height;
      (o.width !== E || o.height !== P) && this.setSize(E, P);
    }
    return y === false && S.setRenderTarget(o), m = S.toneMapping, S.toneMapping = Si, true;
  }, this.hasRenderPass = function() {
    return y;
  }, this.end = function(S) {
    S.toneMapping = m, d = true;
    let v = performance.now(), E = (v - T) / 1e3;
    T = v;
    let P = o, A = a;
    for (let I = 0; I < M.length; I++) {
      let O = M[I];
      O.enabled !== false && (O.render(S, A, P, E), O.needsSwap !== false && (P = A, A = A === a ? l : a));
    }
    if (g !== S.outputColorSpace || x !== S.toneMapping) {
      g = S.outputColorSpace, x = S.toneMapping, f.defines = {}, st.getTransfer(g) === _t && (f.defines.SRGB_TRANSFER = "");
      let I = Fg[x];
      I && (f.defines[I] = ""), f.needsUpdate = true;
    }
    f.uniforms.tDiffuse.value = P.texture, S.setRenderTarget(_), S.render(u, p), _ = null, d = false;
  }, this.isCompositing = function() {
    return d;
  }, this.dispose = function() {
    o.dispose(), a !== null && a.dispose(), l !== null && l.dispose(), c !== null && c.dispose(), h.dispose(), f.dispose();
  };
}
var om = new Ht(), am = new Oi(1, 1), lm = new $r(1), cm = new Nr(), hm = new fa(), um = new Jr(), em = [], tm = [], im = new Float32Array(16), nm = new Float32Array(9), rm = new Float32Array(4);
function fs(n, e, t) {
  let i = n[0];
  if (i <= 0 || i > 0) return n;
  let r = e * t, s = em[r];
  if (s === void 0 && (s = new Float32Array(r), em[r] = s), e !== 0) {
    i.toArray(s, 0);
    for (let o = 1, a = 0; o !== e; ++o) a += t, n[o].toArray(s, a);
  }
  return s;
}
function ti(n, e) {
  if (n.length !== e.length) return false;
  for (let t = 0, i = n.length; t < i; t++) if (n[t] !== e[t]) return false;
  return true;
}
function ii(n, e) {
  for (let t = 0, i = e.length; t < i; t++) n[t] = e[t];
}
function xl(n, e) {
  let t = tm[e];
  t === void 0 && (t = new Int32Array(e), tm[e] = t);
  for (let i = 0; i !== e; ++i) t[i] = n.allocateTextureUnit();
  return t;
}
function Ug(n, e) {
  let t = this.cache;
  t[0] !== e && (n.uniform1f(this.addr, e), t[0] = e);
}
function Og(n, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (n.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (ti(t, e)) return;
    n.uniform2fv(this.addr, e), ii(t, e);
  }
}
function Bg(n, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (n.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (ti(t, e)) return;
    n.uniform3fv(this.addr, e), ii(t, e);
  }
}
function zg(n, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (ti(t, e)) return;
    n.uniform4fv(this.addr, e), ii(t, e);
  }
}
function kg(n, e) {
  let t = this.cache, i = e.elements;
  if (i === void 0) {
    if (ti(t, e)) return;
    n.uniformMatrix2fv(this.addr, false, e), ii(t, e);
  } else {
    if (ti(t, i)) return;
    rm.set(i), n.uniformMatrix2fv(this.addr, false, rm), ii(t, i);
  }
}
function Hg(n, e) {
  let t = this.cache, i = e.elements;
  if (i === void 0) {
    if (ti(t, e)) return;
    n.uniformMatrix3fv(this.addr, false, e), ii(t, e);
  } else {
    if (ti(t, i)) return;
    nm.set(i), n.uniformMatrix3fv(this.addr, false, nm), ii(t, i);
  }
}
function Gg(n, e) {
  let t = this.cache, i = e.elements;
  if (i === void 0) {
    if (ti(t, e)) return;
    n.uniformMatrix4fv(this.addr, false, e), ii(t, e);
  } else {
    if (ti(t, i)) return;
    im.set(i), n.uniformMatrix4fv(this.addr, false, im), ii(t, i);
  }
}
function Vg(n, e) {
  let t = this.cache;
  e = Number(e), t[0] !== e && (n.uniform1i(this.addr, e), t[0] = e);
}
function Wg(n, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (n.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (ti(t, e)) return;
    n.uniform2iv(this.addr, e), ii(t, e);
  }
}
function Xg(n, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (ti(t, e)) return;
    n.uniform3iv(this.addr, e), ii(t, e);
  }
}
function qg(n, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (ti(t, e)) return;
    n.uniform4iv(this.addr, e), ii(t, e);
  }
}
function Yg(n, e) {
  let t = this.cache;
  t[0] !== e && (n.uniform1ui(this.addr, e), t[0] = e);
}
function Kg(n, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (n.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (ti(t, e)) return;
    n.uniform2uiv(this.addr, e), ii(t, e);
  }
}
function Zg(n, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (n.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (ti(t, e)) return;
    n.uniform3uiv(this.addr, e), ii(t, e);
  }
}
function Jg(n, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (n.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (ti(t, e)) return;
    n.uniform4uiv(this.addr, e), ii(t, e);
  }
}
function vl(n) {
  return n.version === 0 && (n.compareFunction = oa, n.needsUpdate = true), n;
}
function $g(n, e, t) {
  let i = this.cache, r = t.allocateTextureUnit();
  i[0] !== r && (n.uniform1i(this.addr, r), i[0] = r);
  let s;
  this.type === n.SAMPLER_2D_SHADOW ? s = vl(am) : s = om, t.setTexture2D(e || s, r);
}
function Qg(n, e, t) {
  let i = this.cache, r = t.allocateTextureUnit();
  i[0] !== r && (n.uniform1i(this.addr, r), i[0] = r), t.setTexture3D(e || hm, r);
}
function jg(n, e, t) {
  let i = this.cache, r = t.allocateTextureUnit();
  i[0] !== r && (n.uniform1i(this.addr, r), i[0] = r);
  let s;
  this.type === n.SAMPLER_CUBE_SHADOW ? s = vl(lm) : s = um, t.setTextureCube(e || s, r);
}
function ex(n, e, t) {
  let i = this.cache, r = t.allocateTextureUnit();
  i[0] !== r && (n.uniform1i(this.addr, r), i[0] = r), t.setTexture2DArray(e || cm, r);
}
function tx(n) {
  switch (n) {
    case 5126:
      return Ug;
    case 35664:
      return Og;
    case 35665:
      return Bg;
    case 35666:
      return zg;
    case 35674:
      return kg;
    case 35675:
      return Hg;
    case 35676:
      return Gg;
    case 5124:
    case 35670:
      return Vg;
    case 35667:
    case 35671:
      return Wg;
    case 35668:
    case 35672:
      return Xg;
    case 35669:
    case 35673:
      return qg;
    case 5125:
      return Yg;
    case 36294:
      return Kg;
    case 36295:
      return Zg;
    case 36296:
      return Jg;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return $g;
    case 35679:
    case 36299:
    case 36307:
      return Qg;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return jg;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return ex;
  }
}
function ix(n, e) {
  n.uniform1fv(this.addr, e);
}
function nx(n, e) {
  let t = fs(e, this.size, 2);
  n.uniform2fv(this.addr, t);
}
function rx(n, e) {
  let t = fs(e, this.size, 3);
  n.uniform3fv(this.addr, t);
}
function sx(n, e) {
  let t = fs(e, this.size, 4);
  n.uniform4fv(this.addr, t);
}
function ox(n, e) {
  let t = fs(e, this.size, 4);
  n.uniformMatrix2fv(this.addr, false, t);
}
function ax(n, e) {
  let t = fs(e, this.size, 9);
  n.uniformMatrix3fv(this.addr, false, t);
}
function lx(n, e) {
  let t = fs(e, this.size, 16);
  n.uniformMatrix4fv(this.addr, false, t);
}
function cx(n, e) {
  n.uniform1iv(this.addr, e);
}
function hx(n, e) {
  n.uniform2iv(this.addr, e);
}
function ux(n, e) {
  n.uniform3iv(this.addr, e);
}
function fx(n, e) {
  n.uniform4iv(this.addr, e);
}
function px(n, e) {
  n.uniform1uiv(this.addr, e);
}
function dx(n, e) {
  n.uniform2uiv(this.addr, e);
}
function mx(n, e) {
  n.uniform3uiv(this.addr, e);
}
function gx(n, e) {
  n.uniform4uiv(this.addr, e);
}
function xx(n, e, t) {
  let i = this.cache, r = e.length, s = xl(t, r);
  ti(i, s) || (n.uniform1iv(this.addr, s), ii(i, s));
  let o;
  this.type === n.SAMPLER_2D_SHADOW ? o = vl(am) : o = om;
  for (let a = 0; a !== r; ++a) t.setTexture2D(e[a] || o, s[a]);
}
function vx(n, e, t) {
  let i = this.cache, r = e.length, s = xl(t, r);
  ti(i, s) || (n.uniform1iv(this.addr, s), ii(i, s));
  for (let o = 0; o !== r; ++o) t.setTexture3D(e[o] || hm, s[o]);
}
function _x(n, e, t) {
  let i = this.cache, r = e.length, s = xl(t, r);
  ti(i, s) || (n.uniform1iv(this.addr, s), ii(i, s));
  let o;
  this.type === n.SAMPLER_CUBE_SHADOW ? o = vl(lm) : o = um;
  for (let a = 0; a !== r; ++a) t.setTextureCube(e[a] || o, s[a]);
}
function Mx(n, e, t) {
  let i = this.cache, r = e.length, s = xl(t, r);
  ti(i, s) || (n.uniform1iv(this.addr, s), ii(i, s));
  for (let o = 0; o !== r; ++o) t.setTexture2DArray(e[o] || cm, s[o]);
}
function yx(n) {
  switch (n) {
    case 5126:
      return ix;
    case 35664:
      return nx;
    case 35665:
      return rx;
    case 35666:
      return sx;
    case 35674:
      return ox;
    case 35675:
      return ax;
    case 35676:
      return lx;
    case 5124:
    case 35670:
      return cx;
    case 35667:
    case 35671:
      return hx;
    case 35668:
    case 35672:
      return ux;
    case 35669:
    case 35673:
      return fx;
    case 5125:
      return px;
    case 36294:
      return dx;
    case 36295:
      return mx;
    case 36296:
      return gx;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return xx;
    case 35679:
    case 36299:
    case 36307:
      return vx;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return _x;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Mx;
  }
}
var Hc = class {
  constructor(e, t, i) {
    this.id = e, this.addr = i, this.cache = [], this.type = t.type, this.setValue = tx(t.type);
  }
}, Gc = class {
  constructor(e, t, i) {
    this.id = e, this.addr = i, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = yx(t.type);
  }
}, Vc = class {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, i) {
    let r = this.seq;
    for (let s = 0, o = r.length; s !== o; ++s) {
      let a = r[s];
      a.setValue(e, t[a.id], i);
    }
  }
}, kc = /(\w+)(\])?(\[|\.)?/g;
function sm(n, e) {
  n.seq.push(e), n.map[e.id] = e;
}
function Sx(n, e, t) {
  let i = n.name, r = i.length;
  for (kc.lastIndex = 0; ; ) {
    let s = kc.exec(i), o = kc.lastIndex, a = s[1], l = s[2] === "]", c = s[3];
    if (l && (a = a | 0), c === void 0 || c === "[" && o + 2 === r) {
      sm(t, c === void 0 ? new Hc(a, n, e) : new Gc(a, n, e));
      break;
    } else {
      let f = t.map[a];
      f === void 0 && (f = new Vc(a), sm(t, f)), t = f;
    }
  }
}
var Vn = class {
  constructor(e, t) {
    this.seq = [], this.map = {};
    let i = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let o = 0; o < i; ++o) {
      let a = e.getActiveUniform(t, o), l = e.getUniformLocation(t, a.name);
      Sx(a, l, this);
    }
    let r = [], s = [];
    for (let o of this.seq) o.type === e.SAMPLER_2D_SHADOW || o.type === e.SAMPLER_CUBE_SHADOW || o.type === e.SAMPLER_2D_ARRAY_SHADOW ? r.push(o) : s.push(o);
    r.length > 0 && (this.seq = r.concat(s));
  }
  setValue(e, t, i, r) {
    let s = this.map[t];
    s !== void 0 && s.setValue(e, i, r);
  }
  setOptional(e, t, i) {
    let r = t[i];
    r !== void 0 && this.setValue(e, i, r);
  }
  static upload(e, t, i, r) {
    for (let s = 0, o = t.length; s !== o; ++s) {
      let a = t[s], l = i[a.id];
      l.needsUpdate !== false && a.setValue(e, l.value, r);
    }
  }
  static seqWithValue(e, t) {
    let i = [];
    for (let r = 0, s = e.length; r !== s; ++r) {
      let o = e[r];
      o.id in t && i.push(o);
    }
    return i;
  }
};
function Wc(n, e, t) {
  let i = n.createShader(e);
  return n.shaderSource(i, t), n.compileShader(i), i;
}
var bx = 37297, Ex = 0;
function wx(n, e) {
  let t = n.split(`
`), i = [], r = Math.max(e - 6, 0), s = Math.min(e + 6, t.length);
  for (let o = r; o < s; o++) {
    let a = o + 1;
    i.push(`${a === e ? ">" : " "} ${a}: ${t[o]}`);
  }
  return i.join(`
`);
}
var fm = new Ge();
function Tx(n) {
  st._getMatrix(fm, st.workingColorSpace, n);
  let e = `mat3( ${fm.elements.map((t) => t.toFixed(4))} )`;
  switch (st.getTransfer(n)) {
    case jn:
      return [e, "LinearTransferOETF"];
    case _t:
      return [e, "sRGBTransferOETF"];
    default:
      return Ie("WebGLProgram: Unsupported color space: ", n), [e, "LinearTransferOETF"];
  }
}
function pm(n, e, t) {
  let i = n.getShaderParameter(e, n.COMPILE_STATUS), s = (n.getShaderInfoLog(e) || "").trim();
  if (i && s === "") return "";
  let o = /ERROR: 0:(\d+)/.exec(s);
  if (o) {
    let a = parseInt(o[1]);
    return t.toUpperCase() + `

` + s + `

` + wx(n.getShaderSource(e), a);
  } else return s;
}
function Ax(n, e) {
  let t = Tx(e);
  return [`vec4 ${n}( vec4 value ) {`, `	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`, "}"].join(`
`);
}
var Rx = { [Vo]: "Linear", [Wo]: "Reinhard", [Xo]: "Cineon", [qo]: "ACESFilmic", [Ko]: "AgX", [Zo]: "Neutral", [Yo]: "Custom" };
function Cx(n, e) {
  let t = Rx[e];
  return t === void 0 ? (Ie("WebGLProgram: Unsupported toneMapping:", e), "vec3 " + n + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + n + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
var _l = new C();
function Px() {
  st.getLuminanceCoefficients(_l);
  let n = _l.x.toFixed(4), e = _l.y.toFixed(4), t = _l.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${n}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function Lx(n) {
  return [n.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", n.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Eo).join(`
`);
}
function Dx(n) {
  let e = [];
  for (let t in n) {
    let i = n[t];
    i !== false && e.push("#define " + t + " " + i);
  }
  return e.join(`
`);
}
function Ix(n, e) {
  let t = {}, i = n.getProgramParameter(e, n.ACTIVE_ATTRIBUTES);
  for (let r = 0; r < i; r++) {
    let s = n.getActiveAttrib(e, r), o = s.name, a = 1;
    s.type === n.FLOAT_MAT2 && (a = 2), s.type === n.FLOAT_MAT3 && (a = 3), s.type === n.FLOAT_MAT4 && (a = 4), t[o] = { type: s.type, location: n.getAttribLocation(e, o), locationSize: a };
  }
  return t;
}
function Eo(n) {
  return n !== "";
}
function dm(n, e) {
  let t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return n.replace(/NUM_SUN_LIGHTS/g, e.numSunLights).replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, e.numLightProbeGrids);
}
function mm(n, e) {
  return n.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
var Nx = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Xc(n) {
  return n.replace(Nx, Fx);
}
function Fx(n, e) {
  let t = ot[e];
  if (t === void 0) throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
  return Xc(t);
}
var Ux = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function gm(n) {
  return n.replace(Ux, Ox);
}
function Ox(n, e, t, i) {
  let r = "";
  for (let s = parseInt(e); s < parseInt(t); s++) r += i.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
  return r;
}
function xm(n) {
  let e = `precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;
  return n.precision === "highp" ? e += `
#define HIGH_PRECISION` : n.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : n.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
var Bx = { [An]: "SHADOWMAP_TYPE_PCF", [Zn]: "SHADOWMAP_TYPE_VSM" };
function zx(n) {
  return Bx[n.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
}
var kx = { [Di]: "ENVMAP_MODE_REFRACTION" };
function Hx(n) {
  return n.envMap === false ? "ENVMAP_MODE_REFLECTION" : kx[n.envMapMode] || "ENVMAP_MODE_REFLECTION";
}
var Gx = { [Go]: "ENVMAP_BLENDING_MULTIPLY", [Hh]: "ENVMAP_BLENDING_MIX", [Gh]: "ENVMAP_BLENDING_ADD" };
function Vx(n) {
  return n.envMap === false ? "ENVMAP_BLENDING_NONE" : Gx[n.combine] || "ENVMAP_BLENDING_NONE";
}
function vm(n, e, t, i) {
  let r = n.getContext(), s = t.defines, o = t.vertexShader, a = t.fragmentShader, l = zx(t), c = t.envMapPMREM === true ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE", h = Hx(t), f = Vx(t), u = Lx(t), p = Dx(s), g = r.createProgram(), x, d, m = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (x = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, p].filter(Eo).join(`
`), x.length > 0 && (x += `
`), d = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, p].filter(Eo).join(`
`), d.length > 0 && (d += `
`)) : (x = [xm(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, p, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "", t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + h : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "", t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "", t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "", t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "", t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "", t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "", t.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + t.diffuseRoughnessMapUv : "", t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "", t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "", t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "", t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "", t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexNormals ? "#define HAS_NORMAL" : "", t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "", t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === false ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "", t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(Eo).join(`
`), d = [xm(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, p, t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + c : "", t.envMap ? "#define " + h : "", t.envMap ? "#define " + f : "", t.envMapPMREM ? "#define ENVMAP_MAX_LOD " + t.envMapMaxLod + ".0" : "", t.envMapPMREM ? "#define ENVMAP_SIZE " + t.envMapSize + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "", t.retroreflection ? "#define USE_RETROREFLECTION" : "", t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "", t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== Si ? "#define TONE_MAPPING" : "", t.toneMapping !== Si ? ot.tonemapping_pars_fragment : "", t.toneMapping !== Si ? Cx("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", ot.colorspace_pars_fragment, Ax("linearToOutputTexel", t.outputColorSpace), Px(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(Eo).join(`
`)), o = Xc(o), o = dm(o, t), o = mm(o, t), a = Xc(a), a = dm(a, t), a = mm(a, t), o = gm(o), a = gm(a), t.isRawShaderMaterial !== true && (m = `#version 300 es
`, x = [u, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + x, d = ["#define varying in", t.glslVersion === rc ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === rc ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + d);
  let _ = m + x + o, M = m + d + a, y = Wc(r, r.VERTEX_SHADER, _), T = Wc(r, r.FRAGMENT_SHADER, M);
  r.attachShader(g, y), r.attachShader(g, T), t.index0AttributeName !== void 0 ? r.bindAttribLocation(g, 0, t.index0AttributeName) : t.hasPositionAttribute === true && r.bindAttribLocation(g, 0, "position"), r.linkProgram(g);
  function S(A) {
    if (n.debug.checkShaderErrors) {
      let I = r.getProgramInfoLog(g) || "", O = r.getShaderInfoLog(y) || "", N = r.getShaderInfoLog(T) || "", B = I.trim(), z = O.trim(), Z = N.trim(), k = true, ie = true;
      if (r.getProgramParameter(g, r.LINK_STATUS) === false) if (k = false, typeof n.debug.onShaderError == "function") n.debug.onShaderError(r, g, y, T);
      else {
        let q = pm(r, y, "vertex"), ne = pm(r, T, "fragment");
        ft("WebGLProgram: Shader Error " + r.getError() + " - VALIDATE_STATUS " + r.getProgramParameter(g, r.VALIDATE_STATUS) + `

Material Name: ` + A.name + `
Material Type: ` + A.type + `

Program Info Log: ` + B + `
` + q + `
` + ne);
      }
      else B !== "" ? Ie("WebGLProgram: Program Info Log:", B) : (z === "" || Z === "") && (ie = false);
      ie && (A.diagnostics = { runnable: k, programLog: B, vertexShader: { log: z, prefix: x }, fragmentShader: { log: Z, prefix: d } });
    }
    r.deleteShader(y), r.deleteShader(T), v = new Vn(r, g), E = Ix(r, g);
  }
  let v;
  this.getUniforms = function() {
    return v === void 0 && S(this), v;
  };
  let E;
  this.getAttributes = function() {
    return E === void 0 && S(this), E;
  };
  let P = t.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return P === false && (P = r.getProgramParameter(g, bx)), P;
  }, this.destroy = function() {
    i.releaseStatesOfProgram(this), r.deleteProgram(g), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = Ex++, this.cacheKey = e, this.usedTimes = 1, this.program = g, this.vertexShader = y, this.fragmentShader = T, this;
}
var Wx = 0, Ml = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e, t, i) {
    let r = this._getShaderCacheForMaterial(e);
    return r.has(t) === false && (r.add(t), t.usedTimes++), r.has(i) === false && (r.add(i), i.usedTimes++), this;
  }
  remove(e) {
    let t = this.materialCache.get(e);
    for (let i of t) i.usedTimes--, i.usedTimes === 0 && this.shaderCache.delete(i.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderStage(e) {
    return this._getShaderStage(e.vertexShader);
  }
  getFragmentShaderStage(e) {
    return this._getShaderStage(e.fragmentShader);
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    let t = this.materialCache, i = t.get(e);
    return i === void 0 && (i = /* @__PURE__ */ new Set(), t.set(e, i)), i;
  }
  _getShaderStage(e) {
    let t = this.shaderCache, i = t.get(e);
    return i === void 0 && (i = new qc(e), t.set(e, i)), i;
  }
}, qc = class {
  constructor(e) {
    this.id = Wx++, this.code = e, this.usedTimes = 0;
  }
};
function Xx(n) {
  return n === Ii || n === Jn || n === $n;
}
function _m(n, e, t, i, r, s) {
  let o = new Ur(), a = new Ml(), l = /* @__PURE__ */ new Set(), c = [], h = /* @__PURE__ */ new Map(), f = i.logarithmicDepthBuffer, u = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distance", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function p(v) {
    return l.add(v), v === 0 ? "uv" : `uv${v}`;
  }
  function g(v, E, P, A, I, O) {
    let N = A.fog, B = I.geometry, z = v.isMeshStandardMaterial || v.isMeshLambertMaterial || v.isMeshPhongMaterial ? A.environment : null, Z = v.isMeshStandardMaterial || v.isMeshLambertMaterial && !v.envMap || v.isMeshPhongMaterial && !v.envMap, k = e.get(v.envMap || z, Z), ie = u[v.type], q = i.precision;
    v.precision !== null && (q = i.getMaxPrecision(v.precision), q !== v.precision && Ie("WebGLProgram.getParameters:", v.precision, "not supported, using", q, "instead."));
    let ne = B.morphAttributes.position || B.morphAttributes.normal || B.morphAttributes.color, H = ne !== void 0 ? ne.length : 0, ae = 0;
    B.morphAttributes.position !== void 0 && (ae = 1), B.morphAttributes.normal !== void 0 && (ae = 2), B.morphAttributes.color !== void 0 && (ae = 3);
    let Te, Y, oe, ue;
    if (ie) {
      let Ce = Wi[ie];
      Te = Ce.vertexShader, Y = Ce.fragmentShader;
    } else {
      Te = v.vertexShader, Y = v.fragmentShader;
      let Ce = a.getVertexShaderStage(v), ut = a.getFragmentShaderStage(v);
      a.update(v, Ce, ut), oe = Ce.id, ue = ut.id;
    }
    let De = n.getRenderTarget(), de = n.state.buffers.depth.getReversed(), ze = I.isInstancedMesh === true, bt = I.isBatchedMesh === true, Ve = !!v.map, rt = !!v.matcap, et = !!k, D = et && k.isPMREMTexture === true, W = !!v.aoMap, J = !!v.lightMap, se = !!v.bumpMap && v.wireframe === false, j = !!v.normalMap, Ne = !!v.displacementMap, we = !!v.emissiveMap, qe = !!v.metalnessMap, it = !!v.roughnessMap, xt = v.anisotropy > 0, F = v.clearcoat > 0, Ut = v.diffuseRoughness > 0, dt = v.dispersion > 0, Rt = v.retroreflectivity > 0, ge = v.iridescence > 0, Vt = v.sheen > 0, Je = v.transmission > 0, tt = xt && !!v.anisotropyMap, R = F && !!v.clearcoatMap, b = F && !!v.clearcoatNormalMap, G = F && !!v.clearcoatRoughnessMap, le = Ut && !!v.diffuseRoughnessMap, re = ge && !!v.iridescenceMap, xe = ge && !!v.iridescenceThicknessMap, Me = Vt && !!v.sheenColorMap, ee = Vt && !!v.sheenRoughnessMap, te = !!v.specularMap, _e = !!v.specularColorMap, Ue = !!v.specularIntensityMap, L = Je && !!v.transmissionMap, Q = Je && !!v.thicknessMap, ce = !!v.gradientMap, pe = !!v.alphaMap, be = v.alphaTest > 0, Re = !!v.alphaHash, $e = !!v.extensions, he = Si;
    v.toneMapped && (De === null || De.isXRRenderTarget === true) && (he = n.toneMapping);
    let lt = D ? k.isCompressedCubeTexture ? k.image[0].mipmaps : k.mipmaps : null, We = { shaderID: ie, shaderType: v.type, shaderName: v.name, vertexShader: Te, fragmentShader: Y, defines: v.defines, customVertexShaderID: oe, customFragmentShaderID: ue, isRawShaderMaterial: v.isRawShaderMaterial === true, glslVersion: v.glslVersion, precision: q, batching: bt, batchingColor: bt && I._colorsTexture !== null, instancing: ze, instancingColor: ze && I.instanceColor !== null, instancingMorph: ze && I.morphTexture !== null, outputColorSpace: De === null ? n.outputColorSpace : De.isXRRenderTarget === true ? De.texture.colorSpace : st.workingColorSpace, alphaToCoverage: !!v.alphaToCoverage, map: Ve, matcap: rt, envMap: et, envMapMode: et && k.mapping, envMapPMREM: D, envMapMaxLod: D ? lt.length - 1 : null, envMapSize: D ? lt[0].width : null, aoMap: W, lightMap: J, bumpMap: se, normalMap: j, displacementMap: Ne, emissiveMap: we, normalMapObjectSpace: j && v.normalMapType === Xh, normalMapTangentSpace: j && v.normalMapType === no, packedNormalMap: j && v.normalMapType === no && Xx(v.normalMap.format), metalnessMap: qe, roughnessMap: it, anisotropy: xt, anisotropyMap: tt, clearcoat: F, clearcoatMap: R, clearcoatNormalMap: b, clearcoatRoughnessMap: G, diffuseRoughness: Ut, diffuseRoughnessMap: le, dispersion: dt, retroreflection: Rt, iridescence: ge, iridescenceMap: re, iridescenceThicknessMap: xe, sheen: Vt, sheenColorMap: Me, sheenRoughnessMap: ee, specularMap: te, specularColorMap: _e, specularIntensityMap: Ue, transmission: Je, transmissionMap: L, thicknessMap: Q, gradientMap: ce, opaque: v.transparent === false && v.blending === Rn && v.alphaToCoverage === false, alphaMap: pe, alphaTest: be, alphaHash: Re, combine: v.combine, mapUv: Ve && p(v.map.channel), aoMapUv: W && p(v.aoMap.channel), lightMapUv: J && p(v.lightMap.channel), bumpMapUv: se && p(v.bumpMap.channel), normalMapUv: j && p(v.normalMap.channel), displacementMapUv: Ne && p(v.displacementMap.channel), emissiveMapUv: we && p(v.emissiveMap.channel), metalnessMapUv: qe && p(v.metalnessMap.channel), roughnessMapUv: it && p(v.roughnessMap.channel), anisotropyMapUv: tt && p(v.anisotropyMap.channel), clearcoatMapUv: R && p(v.clearcoatMap.channel), clearcoatNormalMapUv: b && p(v.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: G && p(v.clearcoatRoughnessMap.channel), diffuseRoughnessMapUv: le && p(v.diffuseRoughnessMap.channel), iridescenceMapUv: re && p(v.iridescenceMap.channel), iridescenceThicknessMapUv: xe && p(v.iridescenceThicknessMap.channel), sheenColorMapUv: Me && p(v.sheenColorMap.channel), sheenRoughnessMapUv: ee && p(v.sheenRoughnessMap.channel), specularMapUv: te && p(v.specularMap.channel), specularColorMapUv: _e && p(v.specularColorMap.channel), specularIntensityMapUv: Ue && p(v.specularIntensityMap.channel), transmissionMapUv: L && p(v.transmissionMap.channel), thicknessMapUv: Q && p(v.thicknessMap.channel), alphaMapUv: pe && p(v.alphaMap.channel), vertexTangents: !!B.attributes.tangent && (j || xt), vertexNormals: !!B.attributes.normal, vertexColors: v.vertexColors, vertexAlphas: v.vertexColors === true && !!B.attributes.color && B.attributes.color.itemSize === 4, pointsUvs: I.isPoints === true && !!B.attributes.uv && (Ve || pe), fog: !!N, useFog: v.fog === true, fogExp2: !!N && N.isFogExp2, flatShading: v.wireframe === false && (v.flatShading === true || B.attributes.normal === void 0 && j === false && (v.isMeshLambertMaterial || v.isMeshPhongMaterial || v.isMeshStandardMaterial || v.isMeshPhysicalMaterial)), sizeAttenuation: v.sizeAttenuation === true, logarithmicDepthBuffer: f, reversedDepthBuffer: de, skinning: I.isSkinnedMesh === true, hasPositionAttribute: B.attributes.position !== void 0, morphTargets: B.morphAttributes.position !== void 0, morphNormals: B.morphAttributes.normal !== void 0, morphColors: B.morphAttributes.color !== void 0, morphTargetsCount: H, morphTextureStride: ae, numSunLights: E.sun.length, numDirLights: E.directional.length, numPointLights: E.point.length, numSpotLights: E.spot.length, numSpotLightMaps: E.spotLightMap.length, numRectAreaLights: E.rectArea.length, numHemiLights: E.hemi.length, numSunLightShadows: E.sunShadowMap.length, numDirLightShadows: E.directionalShadowMap.length, numPointLightShadows: E.pointShadowMap.length, numSpotLightShadows: E.spotShadowMap.length, numSpotLightShadowsWithMaps: E.numSpotLightShadowsWithMaps, numLightProbeGrids: O.filter((Ce) => Ce.texture !== null).length, numClippingPlanes: s.numPlanes, numClipIntersection: s.numIntersection, dithering: v.dithering, shadowMapEnabled: n.shadowMap.enabled && P.length > 0, shadowMapType: n.shadowMap.type, toneMapping: he, decodeVideoTexture: Ve && v.map.isVideoTexture === true && st.getTransfer(v.map.colorSpace) === _t, decodeVideoTextureEmissive: we && v.emissiveMap.isVideoTexture === true && st.getTransfer(v.emissiveMap.colorSpace) === _t, premultipliedAlpha: v.premultipliedAlpha, doubleSided: v.side === Pt, flipSided: v.side === Nt, useDepthPacking: v.depthPacking >= 0, depthPacking: v.depthPacking || 0, index0AttributeName: v.index0AttributeName, extensionClipCullDistance: $e && v.extensions.clipCullDistance === true && t.has("WEBGL_clip_cull_distance"), extensionMultiDraw: ($e && v.extensions.multiDraw === true || bt) && t.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"), customProgramCacheKey: v.customProgramCacheKey() };
    return We.vertexUv1s = l.has(1), We.vertexUv2s = l.has(2), We.vertexUv3s = l.has(3), l.clear(), We;
  }
  function x(v) {
    let E = [];
    if (v.shaderID ? E.push(v.shaderID) : (E.push(v.customVertexShaderID), E.push(v.customFragmentShaderID)), v.defines !== void 0) for (let P in v.defines) E.push(P), E.push(v.defines[P]);
    return v.isRawShaderMaterial === false && (d(E, v), m(E, v)), E.push(v.customProgramCacheKey), E.join();
  }
  function d(v, E) {
    v.push(E.precision), v.push(E.outputColorSpace), v.push(E.envMapMode), v.push(E.envMapPMREM), v.push(E.envMapMaxLod), v.push(E.envMapSize), v.push(E.mapUv), v.push(E.alphaMapUv), v.push(E.lightMapUv), v.push(E.aoMapUv), v.push(E.bumpMapUv), v.push(E.normalMapUv), v.push(E.displacementMapUv), v.push(E.emissiveMapUv), v.push(E.metalnessMapUv), v.push(E.roughnessMapUv), v.push(E.anisotropyMapUv), v.push(E.clearcoatMapUv), v.push(E.clearcoatNormalMapUv), v.push(E.clearcoatRoughnessMapUv), v.push(E.diffuseRoughnessMapUv), v.push(E.iridescenceMapUv), v.push(E.iridescenceThicknessMapUv), v.push(E.sheenColorMapUv), v.push(E.sheenRoughnessMapUv), v.push(E.specularMapUv), v.push(E.specularColorMapUv), v.push(E.specularIntensityMapUv), v.push(E.transmissionMapUv), v.push(E.thicknessMapUv), v.push(E.combine), v.push(E.fogExp2), v.push(E.sizeAttenuation), v.push(E.morphTargetsCount), v.push(E.numSunLights), v.push(E.numDirLights), v.push(E.numPointLights), v.push(E.numSpotLights), v.push(E.numSpotLightMaps), v.push(E.numHemiLights), v.push(E.numRectAreaLights), v.push(E.numSunLightShadows), v.push(E.numDirLightShadows), v.push(E.numPointLightShadows), v.push(E.numSpotLightShadows), v.push(E.numSpotLightShadowsWithMaps), v.push(E.numLightProbeGrids), v.push(E.shadowMapType), v.push(E.toneMapping), v.push(E.numClippingPlanes), v.push(E.numClipIntersection), v.push(E.depthPacking);
  }
  function m(v, E) {
    o.disableAll(), E.instancing && o.enable(0), E.instancingColor && o.enable(1), E.instancingMorph && o.enable(2), E.matcap && o.enable(3), E.envMap && o.enable(4), E.normalMapObjectSpace && o.enable(5), E.normalMapTangentSpace && o.enable(6), E.clearcoat && o.enable(7), E.iridescence && o.enable(8), E.alphaTest && o.enable(9), E.vertexColors && o.enable(10), E.vertexAlphas && o.enable(11), E.vertexUv1s && o.enable(12), E.vertexUv2s && o.enable(13), E.vertexUv3s && o.enable(14), E.vertexTangents && o.enable(15), E.anisotropy && o.enable(16), E.alphaHash && o.enable(17), E.batching && o.enable(18), E.dispersion && o.enable(19), E.retroreflection && o.enable(24), E.diffuseRoughness && o.enable(25), E.batchingColor && o.enable(20), E.gradientMap && o.enable(21), E.packedNormalMap && o.enable(22), E.vertexNormals && o.enable(23), v.push(o.mask), o.disableAll(), E.fog && o.enable(0), E.useFog && o.enable(1), E.flatShading && o.enable(2), E.logarithmicDepthBuffer && o.enable(3), E.reversedDepthBuffer && o.enable(4), E.skinning && o.enable(5), E.morphTargets && o.enable(6), E.morphNormals && o.enable(7), E.morphColors && o.enable(8), E.premultipliedAlpha && o.enable(9), E.shadowMapEnabled && o.enable(10), E.doubleSided && o.enable(11), E.flipSided && o.enable(12), E.useDepthPacking && o.enable(13), E.dithering && o.enable(14), E.transmission && o.enable(15), E.sheen && o.enable(16), E.opaque && o.enable(17), E.pointsUvs && o.enable(18), E.decodeVideoTexture && o.enable(19), E.decodeVideoTextureEmissive && o.enable(20), E.alphaToCoverage && o.enable(21), E.numLightProbeGrids > 0 && o.enable(22), E.hasPositionAttribute && o.enable(23), v.push(o.mask);
  }
  function _(v) {
    let E = u[v.type], P;
    if (E) {
      let A = Wi[E];
      P = qu.clone(A.uniforms);
    } else P = v.uniforms;
    return P;
  }
  function M(v, E) {
    let P = h.get(E);
    return P !== void 0 ? ++P.usedTimes : (P = new vm(n, E, v, r), c.push(P), h.set(E, P)), P;
  }
  function y(v) {
    if (--v.usedTimes === 0) {
      let E = c.indexOf(v);
      c[E] = c[c.length - 1], c.pop(), h.delete(v.cacheKey), v.destroy();
    }
  }
  function T(v) {
    a.remove(v);
  }
  function S() {
    a.dispose();
  }
  return { getParameters: g, getProgramCacheKey: x, getUniforms: _, acquireProgram: M, releaseProgram: y, releaseShaderCache: T, programs: c, dispose: S };
}
function Mm() {
  let n = /* @__PURE__ */ new WeakMap();
  function e(o) {
    return n.has(o);
  }
  function t(o) {
    let a = n.get(o);
    return a === void 0 && (a = {}, n.set(o, a)), a;
  }
  function i(o) {
    n.delete(o);
  }
  function r(o, a, l) {
    n.get(o)[a] = l;
  }
  function s() {
    n = /* @__PURE__ */ new WeakMap();
  }
  return { has: e, get: t, remove: i, update: r, dispose: s };
}
function qx(n, e) {
  return n.groupOrder !== e.groupOrder ? n.groupOrder - e.groupOrder : n.renderOrder !== e.renderOrder ? n.renderOrder - e.renderOrder : n.material.id !== e.material.id ? n.material.id - e.material.id : n.materialVariant !== e.materialVariant ? n.materialVariant - e.materialVariant : n.z !== e.z ? n.z - e.z : n.id - e.id;
}
function ym(n, e) {
  return n.groupOrder !== e.groupOrder ? n.groupOrder - e.groupOrder : n.renderOrder !== e.renderOrder ? n.renderOrder - e.renderOrder : n.z !== e.z ? e.z - n.z : n.id - e.id;
}
function Sm() {
  let n = [], e = 0, t = [], i = [], r = [];
  function s() {
    e = 0, t.length = 0, i.length = 0, r.length = 0;
  }
  function o(u) {
    let p = 0;
    return u.isInstancedMesh && (p += 2), u.isSkinnedMesh && (p += 1), p;
  }
  function a(u, p, g, x, d, m) {
    let _ = n[e];
    return _ === void 0 ? (_ = { id: u.id, object: u, geometry: p, material: g, materialVariant: o(u), groupOrder: x, renderOrder: u.renderOrder, z: d, group: m }, n[e] = _) : (_.id = u.id, _.object = u, _.geometry = p, _.material = g, _.materialVariant = o(u), _.groupOrder = x, _.renderOrder = u.renderOrder, _.z = d, _.group = m), e++, _;
  }
  function l(u, p, g, x, d, m, _) {
    _.reversedDepth === true && (d = -d);
    let M = a(u, p, g, x, d, m);
    g.transmission > 0 ? i.push(M) : g.transparent === true ? r.push(M) : t.push(M);
  }
  function c(u, p, g, x, d, m) {
    let _ = a(u, p, g, x, d, m);
    g.transmission > 0 ? i.unshift(_) : g.transparent === true ? r.unshift(_) : t.unshift(_);
  }
  function h(u, p) {
    t.length > 1 && t.sort(u || qx), i.length > 1 && i.sort(p || ym), r.length > 1 && r.sort(p || ym);
  }
  function f() {
    for (let u = e, p = n.length; u < p; u++) {
      let g = n[u];
      if (g.id === null) break;
      g.id = null, g.object = null, g.geometry = null, g.material = null, g.group = null;
    }
  }
  return { opaque: t, transmissive: i, transparent: r, init: s, push: l, unshift: c, finish: f, sort: h };
}
function bm() {
  let n = /* @__PURE__ */ new WeakMap();
  function e(i, r) {
    let s = n.get(i), o;
    return s === void 0 ? (o = new Sm(), n.set(i, [o])) : r >= s.length ? (o = new Sm(), s.push(o)) : o = s[r], o;
  }
  function t() {
    n = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: t };
}
function Yx() {
  let n = {};
  return { get: function(e) {
    if (n[e.id] !== void 0) return n[e.id];
    let t;
    switch (e.type) {
      case "SunLight":
      case "DirectionalLight":
        t = { direction: new C(), color: new ve() };
        break;
      case "SpotLight":
        t = { position: new C(), direction: new C(), color: new ve(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        t = { position: new C(), color: new ve(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        t = { direction: new C(), skyColor: new ve(), groundColor: new ve() };
        break;
      case "RectAreaLight":
        t = { color: new ve(), position: new C(), halfWidth: new C(), halfHeight: new C() };
        break;
    }
    return n[e.id] = t, t;
  } };
}
function Kx() {
  let n = {};
  return { get: function(e) {
    if (n[e.id] !== void 0) return n[e.id];
    let t;
    switch (e.type) {
      case "SunLight":
      case "DirectionalLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new $() };
        break;
      case "SpotLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new $() };
        break;
      case "PointLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new $(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return n[e.id] = t, t;
  } };
}
var Zx = 0;
function Jx(n, e) {
  return (e.castShadow ? 2 : 0) - (n.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (n.map ? 1 : 0);
}
function Em(n) {
  let e = new Yx(), t = Kx(), i = { version: 0, hash: { sunLength: -1, directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numSunShadows: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1 }, ambient: [0, 0, 0], sun: [], sunShadow: [], sunShadowMap: [], sunShadowMatrix: [], sunShadowCascade: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0 }, r = new C(), s = new Pe(), o = new Pe();
  function a(c) {
    let h = 0, f = 0, u = 0, p = 0, g = 0, x = 0, d = 0, m = 0, _ = 0, M = 0, y = 0, T = 0, S = 0, v = 0, E = 0, P = 0;
    c.sort(Jx);
    for (let I = 0, O = c.length; I < O; I++) {
      let N = c[I], B = N.color, z = N.intensity, Z = N.distance, k = null;
      if (N.shadow && N.shadow.map && (N.shadow.map.texture.format === Ii ? k = N.shadow.map.texture : k = N.shadow.map.depthTexture || N.shadow.map.texture), N.isAmbientLight) h += B.r * z, f += B.g * z, u += B.b * z;
      else if (N.isSunLight) {
        let ie = e.get(N);
        if (ie.color.copy(N.color).multiplyScalar(N.intensity), N.castShadow) {
          let q = N.shadow, ne = t.get(N);
          ne.shadowIntensity = q.intensity, ne.shadowBias = q.bias, ne.shadowNormalBias = q.normalBias, ne.shadowRadius = q.radius, ne.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()), i.sunShadow[g] = ne, i.sunShadowMap[g] = k;
          let H = q.getViewportCount();
          for (let ae = 0; ae < H; ae++) i.sunShadowMatrix[x + ae] = q.getMatrix(ae), i.sunShadowCascade[x + ae] = q._cascadeData[ae];
          x += H, g++;
        }
        i.sun[p] = ie, p++;
      } else if (N.isDirectionalLight) {
        let ie = e.get(N);
        if (ie.color.copy(N.color).multiplyScalar(N.intensity), N.castShadow) {
          let q = N.shadow, ne = t.get(N);
          ne.shadowIntensity = q.intensity, ne.shadowBias = q.bias, ne.shadowNormalBias = q.normalBias, ne.shadowRadius = q.radius, ne.shadowMapSize = q.mapSize, i.directionalShadow[d] = ne, i.directionalShadowMap[d] = k, i.directionalShadowMatrix[d] = N.shadow.matrix, T++;
        }
        i.directional[d] = ie, d++;
      } else if (N.isSpotLight) {
        let ie = e.get(N);
        ie.position.setFromMatrixPosition(N.matrixWorld), ie.color.copy(B).multiplyScalar(z), ie.distance = Z, ie.coneCos = Math.cos(N.angle), ie.penumbraCos = Math.cos(N.angle * (1 - N.penumbra)), ie.decay = N.decay, i.spot[_] = ie;
        let q = N.shadow;
        if (N.map && (i.spotLightMap[E] = N.map, E++, q.updateMatrices(N), N.castShadow && P++), i.spotLightMatrix[_] = q.matrix, N.castShadow) {
          let ne = t.get(N);
          ne.shadowIntensity = q.intensity, ne.shadowBias = q.bias, ne.shadowNormalBias = q.normalBias, ne.shadowRadius = q.radius, ne.shadowMapSize = q.mapSize, i.spotShadow[_] = ne, i.spotShadowMap[_] = k, v++;
        }
        _++;
      } else if (N.isRectAreaLight) {
        let ie = e.get(N);
        ie.color.copy(B).multiplyScalar(z), ie.halfWidth.set(N.width * 0.5, 0, 0), ie.halfHeight.set(0, N.height * 0.5, 0), i.rectArea[M] = ie, M++;
      } else if (N.isPointLight) {
        let ie = e.get(N);
        if (ie.color.copy(N.color).multiplyScalar(N.intensity), ie.distance = N.distance, ie.decay = N.decay, N.castShadow) {
          let q = N.shadow, ne = t.get(N);
          ne.shadowIntensity = q.intensity, ne.shadowBias = q.bias, ne.shadowNormalBias = q.normalBias, ne.shadowRadius = q.radius, ne.shadowMapSize = q.mapSize, ne.shadowCameraNear = q.camera.near, ne.shadowCameraFar = q.camera.far, i.pointShadow[m] = ne, i.pointShadowMap[m] = k, i.pointShadowMatrix[m] = N.shadow.matrix, S++;
        }
        i.point[m] = ie, m++;
      } else if (N.isHemisphereLight) {
        let ie = e.get(N);
        ie.skyColor.copy(N.color).multiplyScalar(z), ie.groundColor.copy(N.groundColor).multiplyScalar(z), i.hemi[y] = ie, y++;
      }
    }
    M > 0 && (n.has("OES_texture_float_linear") === true ? (i.rectAreaLTC1 = Ae.LTC_FLOAT_1, i.rectAreaLTC2 = Ae.LTC_FLOAT_2) : (i.rectAreaLTC1 = Ae.LTC_HALF_1, i.rectAreaLTC2 = Ae.LTC_HALF_2)), i.ambient[0] = h, i.ambient[1] = f, i.ambient[2] = u;
    let A = i.hash;
    (A.sunLength !== p || A.directionalLength !== d || A.pointLength !== m || A.spotLength !== _ || A.rectAreaLength !== M || A.hemiLength !== y || A.numSunShadows !== g || A.numDirectionalShadows !== T || A.numPointShadows !== S || A.numSpotShadows !== v || A.numSpotMaps !== E) && (i.sun.length = p, i.directional.length = d, i.spot.length = _, i.rectArea.length = M, i.point.length = m, i.hemi.length = y, i.sunShadow.length = g, i.sunShadowMap.length = g, i.sunShadowMatrix.length = x, i.sunShadowCascade.length = x, i.directionalShadow.length = T, i.directionalShadowMap.length = T, i.directionalShadowMatrix.length = T, i.pointShadow.length = S, i.pointShadowMap.length = S, i.pointShadowMatrix.length = S, i.spotShadow.length = v, i.spotShadowMap.length = v, i.spotLightMatrix.length = v + E - P, i.spotLightMap.length = E, i.numSpotLightShadowsWithMaps = P, A.sunLength = p, A.directionalLength = d, A.pointLength = m, A.spotLength = _, A.rectAreaLength = M, A.hemiLength = y, A.numSunShadows = g, A.numDirectionalShadows = T, A.numPointShadows = S, A.numSpotShadows = v, A.numSpotMaps = E, i.version = Zx++);
  }
  function l(c, h) {
    let f = 0, u = 0, p = 0, g = 0, x = 0, d = 0, m = h.matrixWorldInverse;
    for (let _ = 0, M = c.length; _ < M; _++) {
      let y = c[_];
      if (y.isSunLight) {
        let T = i.sun[f];
        T.direction.setFromMatrixPosition(y.matrixWorld), T.direction.transformDirection(m), f++;
      } else if (y.isDirectionalLight) {
        let T = i.directional[u];
        T.direction.setFromMatrixPosition(y.matrixWorld), r.setFromMatrixPosition(y.target.matrixWorld), T.direction.sub(r), T.direction.transformDirection(m), u++;
      } else if (y.isSpotLight) {
        let T = i.spot[g];
        T.position.setFromMatrixPosition(y.matrixWorld), T.position.applyMatrix4(m), T.direction.setFromMatrixPosition(y.matrixWorld), r.setFromMatrixPosition(y.target.matrixWorld), T.direction.sub(r), T.direction.transformDirection(m), g++;
      } else if (y.isRectAreaLight) {
        let T = i.rectArea[x];
        T.position.setFromMatrixPosition(y.matrixWorld), T.position.applyMatrix4(m), o.identity(), s.copy(y.matrixWorld), s.premultiply(m), o.extractRotation(s), T.halfWidth.set(y.width * 0.5, 0, 0), T.halfHeight.set(0, y.height * 0.5, 0), T.halfWidth.applyMatrix4(o), T.halfHeight.applyMatrix4(o), x++;
      } else if (y.isPointLight) {
        let T = i.point[p];
        T.position.setFromMatrixPosition(y.matrixWorld), T.position.applyMatrix4(m), p++;
      } else if (y.isHemisphereLight) {
        let T = i.hemi[d];
        T.direction.setFromMatrixPosition(y.matrixWorld), T.direction.transformDirection(m), d++;
      }
    }
  }
  return { setup: a, setupView: l, state: i };
}
function wm(n) {
  let e = new Em(n), t = [], i = [], r = [];
  function s(f) {
    h.camera = f, t.length = 0, i.length = 0, r.length = 0;
  }
  function o(f) {
    f.isLightProbeGrid ? r.push(f) : t.push(f);
  }
  function a(f) {
    i.push(f);
  }
  function l() {
    e.setup(t), r.sort((f, u) => f.priority - u.priority || f.id - u.id);
  }
  function c(f) {
    e.setupView(t, f);
  }
  let h = { lightsArray: t, shadowsArray: i, lightProbeGridArray: r, camera: null, lights: e, transmissionRenderTarget: {}, textureUnits: 0 };
  return { init: s, state: h, setupLights: l, setupLightsView: c, pushLight: o, pushShadow: a };
}
function Tm(n) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(r, s = 0) {
    let o = e.get(r), a;
    return o === void 0 ? (a = new wm(n), e.set(r, [a])) : s >= o.length ? (a = new wm(n), o.push(a)) : a = o[s], a;
  }
  function i() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: i };
}
var Am = `
void main() {

	gl_Position = vec4( position, 1.0 );

}
`, Rm = `
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;

void main() {

	const float samples = float( VSM_SAMPLES );

	float mean = 0.0;
	float squared_mean = 0.0;

	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {

		float uvOffset = uvStart + i * uvStride;

		#ifdef HORIZONTAL_PASS

			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;

		#else

			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;

		#endif

	}

	mean = mean / samples;
	squared_mean = squared_mean / samples;

	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );

	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );

}
`;
var Qx = [new C(1, 0, 0), new C(-1, 0, 0), new C(0, 1, 0), new C(0, -1, 0), new C(0, 0, 1), new C(0, 0, -1)], jx = [new C(0, -1, 0), new C(0, -1, 0), new C(0, 0, 1), new C(0, 0, -1), new C(0, -1, 0), new C(0, -1, 0)], Cm = new Pe(), wo = new C(), Yc = new C();
function Pm(n, e, t) {
  let i = new ji(), r = new $(), s = new $(), o = new pt(), a = new al(), l = new ll(), c = {}, h = t.maxTextureSize, f = { [Bi]: Nt, [Nt]: Bi, [Pt]: Pt }, u = new yt({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new $() }, radius: { value: 4 } }, vertexShader: Am, fragmentShader: Rm }), p = u.clone();
  p.defines.HORIZONTAL_PASS = 1;
  let g = new nt();
  g.setAttribute("position", new Ot(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let x = new Fe(g, u), d = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = An;
  let m = this.type;
  this.render = function(S, v, E) {
    if (d.enabled === false || d.autoUpdate === false && d.needsUpdate === false || S.length === 0) return;
    this.type === Eh && (Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = An);
    let P = n.getRenderTarget(), A = n.getActiveCubeFace(), I = n.getActiveMipmapLevel(), O = n.state;
    O.setBlending(ln), O.buffers.depth.getReversed() === true ? O.buffers.color.setClear(0, 0, 0, 0) : O.buffers.color.setClear(1, 1, 1, 1), O.buffers.depth.setTest(true), O.setScissorTest(false);
    let N = m !== this.type;
    N && v.traverse(function(B) {
      B.material && (Array.isArray(B.material) ? B.material.forEach((z) => z.needsUpdate = true) : B.material.needsUpdate = true);
    });
    for (let B = 0, z = S.length; B < z; B++) {
      let Z = S[B], k = Z.shadow;
      if (k === void 0) {
        Ie("WebGLShadowMap:", Z, "has no shadow.");
        continue;
      }
      if (k.autoUpdate === false && k.needsUpdate === false) continue;
      r.copy(k.mapSize);
      let ie = k.getFrameExtents();
      r.multiply(ie), s.copy(k.mapSize), (r.x > h || r.y > h) && (r.x > h && (s.x = Math.floor(h / ie.x), r.x = s.x * ie.x, k.mapSize.x = s.x), r.y > h && (s.y = Math.floor(h / ie.y), r.y = s.y * ie.y, k.mapSize.y = s.y));
      let q = n.state.buffers.depth.getReversed();
      if (k.camera._reversedDepth = q, k.map === null || N === true) {
        if (k.map !== null && (k.map.depthTexture !== null && (k.map.depthTexture.dispose(), k.map.depthTexture = null), k.map.dispose()), this.type === Zn) {
          if (Z.isPointLight) {
            Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
            continue;
          }
          k.map = new Ft(r.x, r.y, { format: Ii, type: Dt, minFilter: qt, magFilter: qt, generateMipmaps: false }), k.map.texture.name = Z.name + ".shadowMap", k.map.depthTexture = new Oi(r.x, r.y, Zt), k.map.depthTexture.name = Z.name + ".shadowMapDepth", k.map.depthTexture.format = Ei, k.map.depthTexture.compareFunction = null, k.map.depthTexture.minFilter = wt, k.map.depthTexture.magFilter = wt;
        } else Z.isPointLight ? (k.map = new rn(r.x), k.map.depthTexture = new $r(r.x, si)) : (k.map = new Ft(r.x, r.y), k.map.depthTexture = new Oi(r.x, r.y, si)), k.map.depthTexture.name = Z.name + ".shadowMap", k.map.depthTexture.format = Ei, this.type === An ? (k.map.depthTexture.compareFunction = q ? sa : ra, k.map.depthTexture.minFilter = qt, k.map.depthTexture.magFilter = qt) : (k.map.depthTexture.compareFunction = null, k.map.depthTexture.minFilter = wt, k.map.depthTexture.magFilter = wt);
        k.camera.updateProjectionMatrix();
      }
      k.map.isWebGLCubeRenderTarget !== true && (k.map.width !== r.x || k.map.height !== r.y) && k.map.setSize(r.x, r.y);
      let ne = k.map.isWebGLCubeRenderTarget ? 6 : k.getViewportCount();
      Z.isPointLight !== true && k.updateMatrices(Z, E);
      let H = (k.camera.layers.mask & 4294967294) !== 0 ? k.camera.layers : E.layers;
      for (let ae = 0; ae < ne; ae++) {
        let Te = k.getCamera(ae);
        if (Z.isPointLight) {
          let Y = k.camera, oe = k.matrix, ue = Z.distance || Y.far;
          ue !== Y.far && (Y.far = ue, Y.updateProjectionMatrix()), wo.setFromMatrixPosition(Z.matrixWorld), Y.position.copy(wo), Yc.copy(Y.position), Yc.add(Qx[ae]), Y.up.copy(jx[ae]), Y.lookAt(Yc), Y.updateMatrixWorld(), oe.makeTranslation(-wo.x, -wo.y, -wo.z), Cm.multiplyMatrices(Y.projectionMatrix, Y.matrixWorldInverse), k._frustum.setFromProjectionMatrix(Cm, Y.coordinateSystem, Y.reversedDepth);
        }
        if (k.map.isWebGLCubeRenderTarget) n.setRenderTarget(k.map, ae), n.clear();
        else {
          ae === 0 && (n.setRenderTarget(k.map), n.clear());
          let Y = k.getViewport(ae);
          o.set(s.x * Y.x, s.y * Y.y, s.x * Y.z, s.y * Y.w), O.viewport(o);
        }
        i = k.getFrustum(ae), y(v, E, Te, Z, H, this.type);
      }
      k.isPointLightShadow !== true && this.type === Zn && _(k, E), k.needsUpdate = false;
    }
    m = this.type, d.needsUpdate = false, n.setRenderTarget(P, A, I);
  };
  function _(S, v) {
    let E = e.update(x);
    u.defines.VSM_SAMPLES !== S.blurSamples && (u.defines.VSM_SAMPLES = S.blurSamples, p.defines.VSM_SAMPLES = S.blurSamples, u.needsUpdate = true, p.needsUpdate = true), S.mapPass === null ? S.mapPass = new Ft(r.x, r.y, { format: Ii, type: Dt }) : (S.mapPass.width !== S.map.width || S.mapPass.height !== S.map.height) && S.mapPass.setSize(S.map.width, S.map.height), u.uniforms.shadow_pass.value = S.map.depthTexture, u.uniforms.resolution.value.set(S.map.width, S.map.height), u.uniforms.radius.value = S.radius, n.setRenderTarget(S.mapPass), n.clear(), n.renderBufferDirect(v, null, E, u, x, null), p.uniforms.shadow_pass.value = S.mapPass.texture, p.uniforms.resolution.value.set(S.map.width, S.map.height), p.uniforms.radius.value = S.radius, n.setRenderTarget(S.map), n.clear(), n.renderBufferDirect(v, null, E, p, x, null);
  }
  function M(S, v, E, P) {
    let A = null, I = E.isPointLight === true ? S.customDistanceMaterial : S.customDepthMaterial;
    if (I !== void 0) A = I;
    else if (A = E.isPointLight === true ? l : a, n.localClippingEnabled && v.clipShadows === true && Array.isArray(v.clippingPlanes) && v.clippingPlanes.length !== 0 || v.displacementMap && v.displacementScale !== 0 || v.alphaMap && v.alphaTest > 0 || v.map && v.alphaTest > 0 || v.alphaToCoverage === true) {
      let O = A.uuid, N = v.uuid, B = c[O];
      B === void 0 && (B = {}, c[O] = B);
      let z = B[N];
      z === void 0 && (z = A.clone(), B[N] = z, v.addEventListener("dispose", T)), A = z;
    }
    if (A.visible = v.visible, A.wireframe = v.wireframe, P === Zn ? A.side = v.shadowSide !== null ? v.shadowSide : v.side : A.side = v.shadowSide !== null ? v.shadowSide : f[v.side], A.alphaMap = v.alphaMap, A.alphaTest = v.alphaToCoverage === true ? 0.5 : v.alphaTest, A.map = v.map, A.clipShadows = v.clipShadows, A.clippingPlanes = v.clippingPlanes, A.clipIntersection = v.clipIntersection, A.displacementMap = v.displacementMap, A.displacementScale = v.displacementScale, A.displacementBias = v.displacementBias, A.wireframeLinewidth = v.wireframeLinewidth, A.linewidth = v.linewidth, E.isPointLight === true && A.isMeshDistanceMaterial === true) {
      let O = n.properties.get(A);
      O.light = E;
    }
    return A;
  }
  function y(S, v, E, P, A, I) {
    if (S.visible === false) return;
    if (S.layers.test(A) && (S.isMesh || S.isLine || S.isPoints) && (S.castShadow || S.receiveShadow && I === Zn) && (!S.frustumCulled || S.intersectsFrustum(i))) {
      S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse, S.matrixWorld);
      let B = e.update(S), z = S.material;
      if (Array.isArray(z)) {
        let Z = B.groups;
        for (let k = 0, ie = Z.length; k < ie; k++) {
          let q = Z[k], ne = z[q.materialIndex];
          if (ne && ne.visible) {
            let H = M(S, ne, P, I);
            S.onBeforeShadow(n, S, v, E, B, H, q), n.renderBufferDirect(E, null, B, H, S, q), S.onAfterShadow(n, S, v, E, B, H, q);
          }
        }
      } else if (z.visible) {
        let Z = M(S, z, P, I);
        S.onBeforeShadow(n, S, v, E, B, Z, null), n.renderBufferDirect(E, null, B, Z, S, null), S.onAfterShadow(n, S, v, E, B, Z, null);
      }
    }
    let N = S.children;
    for (let B = 0, z = N.length; B < z; B++) y(N[B], v, E, P, A, I);
  }
  function T(S) {
    S.target.removeEventListener("dispose", T);
    for (let E in c) {
      let P = c[E], A = S.target.uuid;
      A in P && (P[A].dispose(), delete P[A]);
    }
  }
}
function Lm(n, e) {
  function t() {
    let L = false, Q = new pt(), ce = null, pe = new pt(0, 0, 0, 0);
    return { setMask: function(be) {
      ce !== be && !L && (n.colorMask(be, be, be, be), ce = be);
    }, setLocked: function(be) {
      L = be;
    }, setClear: function(be, Re, $e, he, lt) {
      lt === true && (be *= he, Re *= he, $e *= he), Q.set(be, Re, $e, he), pe.equals(Q) === false && (n.clearColor(be, Re, $e, he), pe.copy(Q));
    }, reset: function() {
      L = false, ce = null, pe.set(-1, 0, 0, 0);
    } };
  }
  function i() {
    let L = false, Q = false, ce = null, pe = null, be = null;
    return { setReversed: function(Re) {
      if (Q !== Re) {
        let $e = e.get("EXT_clip_control");
        Re ? $e.clipControlEXT($e.LOWER_LEFT_EXT, $e.ZERO_TO_ONE_EXT) : $e.clipControlEXT($e.LOWER_LEFT_EXT, $e.NEGATIVE_ONE_TO_ONE_EXT), Q = Re;
        let he = be;
        be = null, this.setClear(he);
      }
    }, getReversed: function() {
      return Q;
    }, setTest: function(Re) {
      Re ? de(n.DEPTH_TEST) : ze(n.DEPTH_TEST);
    }, setMask: function(Re) {
      ce !== Re && !L && (n.depthMask(Re), ce = Re);
    }, setFunc: function(Re) {
      if (Q && (Re = ru[Re]), pe !== Re) {
        switch (Re) {
          case _s:
            n.depthFunc(n.NEVER);
            break;
          case Ms:
            n.depthFunc(n.ALWAYS);
            break;
          case ys:
            n.depthFunc(n.LESS);
            break;
          case Pn:
            n.depthFunc(n.LEQUAL);
            break;
          case Ss:
            n.depthFunc(n.EQUAL);
            break;
          case bs:
            n.depthFunc(n.GEQUAL);
            break;
          case Es:
            n.depthFunc(n.GREATER);
            break;
          case ws:
            n.depthFunc(n.NOTEQUAL);
            break;
          default:
            n.depthFunc(n.LEQUAL);
        }
        pe = Re;
      }
    }, setLocked: function(Re) {
      L = Re;
    }, setClear: function(Re) {
      be !== Re && (be = Re, Q && (Re = 1 - Re), n.clearDepth(Re));
    }, reset: function() {
      L = false, ce = null, pe = null, be = null, Q = false;
    } };
  }
  function r() {
    let L = false, Q = null, ce = null, pe = null, be = null, Re = null, $e = null, he = null, lt = null;
    return { setTest: function(We) {
      L || (We ? de(n.STENCIL_TEST) : ze(n.STENCIL_TEST));
    }, setMask: function(We) {
      Q !== We && !L && (n.stencilMask(We), Q = We);
    }, setFunc: function(We, Ce, ut) {
      (ce !== We || pe !== Ce || be !== ut) && (n.stencilFunc(We, Ce, ut), ce = We, pe = Ce, be = ut);
    }, setOp: function(We, Ce, ut) {
      (Re !== We || $e !== Ce || he !== ut) && (n.stencilOp(We, Ce, ut), Re = We, $e = Ce, he = ut);
    }, setLocked: function(We) {
      L = We;
    }, setClear: function(We) {
      lt !== We && (n.clearStencil(We), lt = We);
    }, reset: function() {
      L = false, Q = null, ce = null, pe = null, be = null, Re = null, $e = null, he = null, lt = null;
    } };
  }
  let s = new t(), o = new i(), a = new r(), l = {}, c = /* @__PURE__ */ new WeakMap(), h = {}, f = {}, u = {}, p = /* @__PURE__ */ new WeakMap(), g = [], x = null, d = false, m = null, _ = null, M = null, y = null, T = null, S = null, v = null, E = new ve(0, 0, 0), P = 0, A = false, I = null, O = null, N = null, B = null, z = null, Z = n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS), k = false, ie = 0, q = n.getParameter(n.VERSION);
  q.indexOf("WebGL") !== -1 ? (ie = parseFloat(/^WebGL (\d)/.exec(q)[1]), k = ie >= 1) : q.indexOf("OpenGL ES") !== -1 && (ie = parseFloat(/^OpenGL ES (\d)/.exec(q)[1]), k = ie >= 2);
  let ne = null, H = {}, ae = n.getParameter(n.SCISSOR_BOX), Te = n.getParameter(n.VIEWPORT), Y = new pt().fromArray(ae), oe = new pt().fromArray(Te);
  function ue(L, Q, ce, pe) {
    let be = new Uint8Array(4), Re = n.createTexture();
    n.bindTexture(L, Re), n.texParameteri(L, n.TEXTURE_MIN_FILTER, n.NEAREST), n.texParameteri(L, n.TEXTURE_MAG_FILTER, n.NEAREST);
    for (let $e = 0; $e < ce; $e++) L === n.TEXTURE_3D || L === n.TEXTURE_2D_ARRAY ? n.texImage3D(Q, 0, n.RGBA, 1, 1, pe, 0, n.RGBA, n.UNSIGNED_BYTE, be) : n.texImage2D(Q + $e, 0, n.RGBA, 1, 1, 0, n.RGBA, n.UNSIGNED_BYTE, be);
    return Re;
  }
  let De = {};
  De[n.TEXTURE_2D] = ue(n.TEXTURE_2D, n.TEXTURE_2D, 1), De[n.TEXTURE_CUBE_MAP] = ue(n.TEXTURE_CUBE_MAP, n.TEXTURE_CUBE_MAP_POSITIVE_X, 6), De[n.TEXTURE_2D_ARRAY] = ue(n.TEXTURE_2D_ARRAY, n.TEXTURE_2D_ARRAY, 1, 1), De[n.TEXTURE_3D] = ue(n.TEXTURE_3D, n.TEXTURE_3D, 1, 1), s.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), de(n.DEPTH_TEST), o.setFunc(Pn), j(false), Ne(jl), de(n.CULL_FACE), J(ln);
  function de(L) {
    h[L] !== true && (n.enable(L), h[L] = true);
  }
  function ze(L) {
    h[L] !== false && (n.disable(L), h[L] = false);
  }
  function bt(L, Q) {
    return L === n.FRAMEBUFFER ? u[n.DRAW_FRAMEBUFFER] === Q && u[n.READ_FRAMEBUFFER] === Q ? false : (n.bindFramebuffer(n.FRAMEBUFFER, Q), u[n.DRAW_FRAMEBUFFER] = Q, u[n.READ_FRAMEBUFFER] = Q, true) : u[L] === Q ? false : (n.bindFramebuffer(L, Q), u[L] = Q, true);
  }
  function Ve(L) {
    return L === n.FRAMEBUFFER && (L = n.DRAW_FRAMEBUFFER), u[L] || null;
  }
  function rt(L, Q) {
    let ce = g, pe = false;
    if (L) {
      ce = p.get(Q), ce === void 0 && (ce = [], p.set(Q, ce));
      let be = L.textures;
      if (ce.length !== be.length || ce[0] !== n.COLOR_ATTACHMENT0) {
        for (let Re = 0, $e = be.length; Re < $e; Re++) ce[Re] = n.COLOR_ATTACHMENT0 + Re;
        ce.length = be.length, pe = true;
      }
    } else ce[0] !== n.BACK && (ce[0] = n.BACK, pe = true);
    pe && n.drawBuffers(ce);
  }
  function et(L) {
    return x !== L ? (n.useProgram(L), x = L, true) : false;
  }
  let D = { [Cn]: n.FUNC_ADD, [wh]: n.FUNC_SUBTRACT, [Th]: n.FUNC_REVERSE_SUBTRACT };
  D[Ah] = n.MIN, D[Rh] = n.MAX;
  let W = { [Ch]: n.ZERO, [ko]: n.ONE, [Ph]: n.SRC_COLOR, [Ho]: n.SRC_ALPHA, [Uh]: n.SRC_ALPHA_SATURATE, [Nh]: n.DST_COLOR, [Dh]: n.DST_ALPHA, [Lh]: n.ONE_MINUS_SRC_COLOR, [xr]: n.ONE_MINUS_SRC_ALPHA, [Fh]: n.ONE_MINUS_DST_COLOR, [Ih]: n.ONE_MINUS_DST_ALPHA, [Oh]: n.CONSTANT_COLOR, [Bh]: n.ONE_MINUS_CONSTANT_COLOR, [zh]: n.CONSTANT_ALPHA, [kh]: n.ONE_MINUS_CONSTANT_ALPHA };
  function J(L, Q, ce, pe, be, Re, $e, he, lt, We) {
    if (L === ln) {
      d === true && (ze(n.BLEND), d = false);
      return;
    }
    if (d === false && (de(n.BLEND), d = true), L !== zo) {
      if (L !== m || We !== A) {
        if ((_ !== Cn || T !== Cn) && (n.blendEquation(n.FUNC_ADD), _ = Cn, T = Cn), We) switch (L) {
          case Rn:
            n.blendFuncSeparate(n.ONE, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
            break;
          case oi:
            n.blendFunc(n.ONE, n.ONE);
            break;
          case ec:
            n.blendFuncSeparate(n.ZERO, n.ONE_MINUS_SRC_COLOR, n.ZERO, n.ONE);
            break;
          case tc:
            n.blendFuncSeparate(n.DST_COLOR, n.ONE_MINUS_SRC_ALPHA, n.ZERO, n.ONE);
            break;
          default:
            ft("WebGLState: Invalid blending: ", L);
            break;
        }
        else switch (L) {
          case Rn:
            n.blendFuncSeparate(n.SRC_ALPHA, n.ONE_MINUS_SRC_ALPHA, n.ONE, n.ONE_MINUS_SRC_ALPHA);
            break;
          case oi:
            n.blendFuncSeparate(n.SRC_ALPHA, n.ONE, n.ONE, n.ONE);
            break;
          case ec:
            ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case tc:
            ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            ft("WebGLState: Invalid blending: ", L);
            break;
        }
        M = null, y = null, S = null, v = null, E.set(0, 0, 0), P = 0, m = L, A = We;
      }
      return;
    }
    be = be || Q, Re = Re || ce, $e = $e || pe, (Q !== _ || be !== T) && (n.blendEquationSeparate(D[Q], D[be]), _ = Q, T = be), (ce !== M || pe !== y || Re !== S || $e !== v) && (n.blendFuncSeparate(W[ce], W[pe], W[Re], W[$e]), M = ce, y = pe, S = Re, v = $e), (he.equals(E) === false || lt !== P) && (n.blendColor(he.r, he.g, he.b, lt), E.copy(he), P = lt), m = L, A = false;
  }
  function se(L, Q) {
    L.side === Pt ? ze(n.CULL_FACE) : de(n.CULL_FACE);
    let ce = L.side === Nt;
    Q && (ce = !ce), j(ce), L.blending === Rn && L.transparent === false ? J(ln) : J(L.blending, L.blendEquation, L.blendSrc, L.blendDst, L.blendEquationAlpha, L.blendSrcAlpha, L.blendDstAlpha, L.blendColor, L.blendAlpha, L.premultipliedAlpha), o.setFunc(L.depthFunc), o.setTest(L.depthTest), o.setMask(L.depthWrite), s.setMask(L.colorWrite);
    let pe = L.stencilWrite;
    a.setTest(pe), pe && (a.setMask(L.stencilWriteMask), a.setFunc(L.stencilFunc, L.stencilRef, L.stencilFuncMask), a.setOp(L.stencilFail, L.stencilZFail, L.stencilZPass)), qe(L.polygonOffset, L.polygonOffsetFactor, L.polygonOffsetUnits), L.alphaToCoverage === true ? de(n.SAMPLE_ALPHA_TO_COVERAGE) : ze(n.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function j(L) {
    I !== L && (L ? n.frontFace(n.CW) : n.frontFace(n.CCW), I = L);
  }
  function Ne(L) {
    L !== Sh ? (de(n.CULL_FACE), L !== O && (L === jl ? n.cullFace(n.BACK) : L === bh ? n.cullFace(n.FRONT) : n.cullFace(n.FRONT_AND_BACK))) : ze(n.CULL_FACE), O = L;
  }
  function we(L) {
    L !== N && (k && n.lineWidth(L), N = L);
  }
  function qe(L, Q, ce) {
    L ? (de(n.POLYGON_OFFSET_FILL), (B !== Q || z !== ce) && (B = Q, z = ce, o.getReversed() && (Q = -Q, ce = -ce), n.polygonOffset(Q, ce))) : ze(n.POLYGON_OFFSET_FILL);
  }
  function it(L) {
    L ? de(n.SCISSOR_TEST) : ze(n.SCISSOR_TEST);
  }
  function xt(L) {
    L === void 0 && (L = n.TEXTURE0 + Z - 1), ne !== L && (n.activeTexture(L), ne = L);
  }
  function F(L, Q, ce) {
    ce === void 0 && (ne === null ? ce = n.TEXTURE0 + Z - 1 : ce = ne);
    let pe = H[ce];
    pe === void 0 && (pe = { type: void 0, texture: void 0 }, H[ce] = pe), (pe.type !== L || pe.texture !== Q) && (ne !== ce && (n.activeTexture(ce), ne = ce), n.bindTexture(L, Q || De[L]), pe.type = L, pe.texture = Q);
  }
  function Ut() {
    let L = H[ne];
    L !== void 0 && L.type !== void 0 && (n.bindTexture(L.type, null), L.type = void 0, L.texture = void 0);
  }
  function dt() {
    try {
      n.compressedTexImage2D(...arguments);
    } catch (L) {
      ft("WebGLState:", L);
    }
  }
  function Rt() {
    try {
      n.compressedTexImage3D(...arguments);
    } catch (L) {
      ft("WebGLState:", L);
    }
  }
  function ge() {
    try {
      n.texSubImage2D(...arguments);
    } catch (L) {
      ft("WebGLState:", L);
    }
  }
  function Vt() {
    try {
      n.texSubImage3D(...arguments);
    } catch (L) {
      ft("WebGLState:", L);
    }
  }
  function Je() {
    try {
      n.compressedTexSubImage2D(...arguments);
    } catch (L) {
      ft("WebGLState:", L);
    }
  }
  function tt() {
    try {
      n.compressedTexSubImage3D(...arguments);
    } catch (L) {
      ft("WebGLState:", L);
    }
  }
  function R() {
    try {
      n.texStorage2D(...arguments);
    } catch (L) {
      ft("WebGLState:", L);
    }
  }
  function b() {
    try {
      n.texStorage3D(...arguments);
    } catch (L) {
      ft("WebGLState:", L);
    }
  }
  function G() {
    try {
      n.texImage2D(...arguments);
    } catch (L) {
      ft("WebGLState:", L);
    }
  }
  function le() {
    try {
      n.texImage3D(...arguments);
    } catch (L) {
      ft("WebGLState:", L);
    }
  }
  function re(L) {
    return f[L] !== void 0 ? f[L] : n.getParameter(L);
  }
  function xe(L, Q) {
    f[L] !== Q && (n.pixelStorei(L, Q), f[L] = Q);
  }
  function Me(L) {
    Y.equals(L) === false && (n.scissor(L.x, L.y, L.z, L.w), Y.copy(L));
  }
  function ee(L) {
    oe.equals(L) === false && (n.viewport(L.x, L.y, L.z, L.w), oe.copy(L));
  }
  function te(L, Q) {
    let ce = c.get(Q);
    ce === void 0 && (ce = /* @__PURE__ */ new WeakMap(), c.set(Q, ce));
    let pe = ce.get(L);
    pe === void 0 && (pe = n.getUniformBlockIndex(Q, L.name), n.uniformBlockBinding(Q, pe, pe), ce.set(L, pe));
  }
  function _e(L, Q, ce) {
    let be = c.get(Q).get(L);
    l[be] !== ce && (n.bindBufferBase(n.UNIFORM_BUFFER, be, ce), l[be] = ce);
  }
  function Ue() {
    n.disable(n.BLEND), n.disable(n.CULL_FACE), n.disable(n.DEPTH_TEST), n.disable(n.POLYGON_OFFSET_FILL), n.disable(n.SCISSOR_TEST), n.disable(n.STENCIL_TEST), n.disable(n.SAMPLE_ALPHA_TO_COVERAGE), n.blendEquation(n.FUNC_ADD), n.blendFunc(n.ONE, n.ZERO), n.blendFuncSeparate(n.ONE, n.ZERO, n.ONE, n.ZERO), n.blendColor(0, 0, 0, 0), n.colorMask(true, true, true, true), n.clearColor(0, 0, 0, 0), n.depthMask(true), n.depthFunc(n.LESS), o.setReversed(false), n.clearDepth(1), n.stencilMask(4294967295), n.stencilFunc(n.ALWAYS, 0, 4294967295), n.stencilOp(n.KEEP, n.KEEP, n.KEEP), n.clearStencil(0), n.cullFace(n.BACK), n.frontFace(n.CCW), n.polygonOffset(0, 0), n.activeTexture(n.TEXTURE0), n.bindFramebuffer(n.FRAMEBUFFER, null), n.bindFramebuffer(n.DRAW_FRAMEBUFFER, null), n.bindFramebuffer(n.READ_FRAMEBUFFER, null), n.useProgram(null), n.lineWidth(1), n.scissor(0, 0, n.canvas.width, n.canvas.height), n.viewport(0, 0, n.canvas.width, n.canvas.height), n.pixelStorei(n.PACK_ALIGNMENT, 4), n.pixelStorei(n.UNPACK_ALIGNMENT, 4), n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, false), n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, n.BROWSER_DEFAULT_WEBGL), n.pixelStorei(n.PACK_ROW_LENGTH, 0), n.pixelStorei(n.PACK_SKIP_PIXELS, 0), n.pixelStorei(n.PACK_SKIP_ROWS, 0), n.pixelStorei(n.UNPACK_ROW_LENGTH, 0), n.pixelStorei(n.UNPACK_IMAGE_HEIGHT, 0), n.pixelStorei(n.UNPACK_SKIP_PIXELS, 0), n.pixelStorei(n.UNPACK_SKIP_ROWS, 0), n.pixelStorei(n.UNPACK_SKIP_IMAGES, 0), h = {}, f = {}, ne = null, H = {}, u = {}, l = {}, p = /* @__PURE__ */ new WeakMap(), g = [], x = null, d = false, m = null, _ = null, M = null, y = null, T = null, S = null, v = null, E = new ve(0, 0, 0), P = 0, A = false, I = null, O = null, N = null, B = null, z = null, Y.set(0, 0, n.canvas.width, n.canvas.height), oe.set(0, 0, n.canvas.width, n.canvas.height), s.reset(), o.reset(), a.reset();
  }
  return { buffers: { color: s, depth: o, stencil: a }, enable: de, disable: ze, bindFramebuffer: bt, getBoundFramebuffer: Ve, drawBuffers: rt, useProgram: et, setBlending: J, setMaterial: se, setFlipSided: j, setCullFace: Ne, setLineWidth: we, setPolygonOffset: qe, setScissorTest: it, activeTexture: xt, bindTexture: F, unbindTexture: Ut, compressedTexImage2D: dt, compressedTexImage3D: Rt, texImage2D: G, texImage3D: le, pixelStorei: xe, getParameter: re, updateUBOMapping: te, uniformBlockBinding: _e, texStorage2D: R, texStorage3D: b, texSubImage2D: ge, texSubImage3D: Vt, compressedTexSubImage2D: Je, compressedTexSubImage3D: tt, scissor: Me, viewport: ee, reset: Ue };
}
function Dm(n, e, t, i, r, s, o) {
  let a = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent), c = new $(), h = /* @__PURE__ */ new WeakMap(), f = /* @__PURE__ */ new Set(), u, p = /* @__PURE__ */ new WeakMap(), g = /* @__PURE__ */ new Set(), x = new FinalizationRegistry((R) => g.delete(R)), d = false;
  try {
    d = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function m(R, b) {
    return d ? new OffscreenCanvas(R, b) : Dr("canvas");
  }
  function _(R, b, G) {
    let le = 1, re = tt(R);
    if ((re.width > G || re.height > G) && (le = G / Math.max(re.width, re.height)), le < 1) if (typeof HTMLImageElement < "u" && R instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && R instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && R instanceof ImageBitmap || typeof VideoFrame < "u" && R instanceof VideoFrame) {
      let xe = Math.floor(le * re.width), Me = Math.floor(le * re.height);
      u === void 0 && (u = m(xe, Me));
      let ee = b ? m(xe, Me) : u;
      return ee.width = xe, ee.height = Me, ee.getContext("2d").drawImage(R, 0, 0, xe, Me), Ie("WebGLRenderer: Texture has been resized from (" + re.width + "x" + re.height + ") to (" + xe + "x" + Me + ")."), ee;
    } else return "data" in R && Ie("WebGLRenderer: Image in DataTexture is too big (" + re.width + "x" + re.height + ")."), R;
    return R;
  }
  function M(R) {
    return R.type === Zt && (e.has("OES_texture_float_linear") === false || e.has("EXT_color_buffer_float") === false) ? false : R.generateMipmaps;
  }
  function y(R) {
    n.generateMipmap(R);
  }
  function T(R) {
    return R.isWebGLCubeRenderTarget ? n.TEXTURE_CUBE_MAP : R.isWebGL3DRenderTarget ? n.TEXTURE_3D : R.isWebGLArrayRenderTarget || R.isCompressedArrayTexture ? n.TEXTURE_2D_ARRAY : n.TEXTURE_2D;
  }
  function S(R, b, G, le, re, xe = false) {
    if (R !== null) {
      if (n[R] !== void 0) return n[R];
      Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + R + "'");
    }
    let Me;
    le && (Me = e.get("EXT_texture_norm16"), Me || Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
    let ee = b;
    if (b === n.RED && (G === n.FLOAT && (ee = n.R32F), G === n.HALF_FLOAT && (ee = n.R16F), G === n.UNSIGNED_BYTE && (ee = n.R8), G === n.UNSIGNED_SHORT && Me && (ee = Me.R16_EXT), G === n.SHORT && Me && (ee = Me.R16_SNORM_EXT)), b === n.RED_INTEGER && (G === n.UNSIGNED_BYTE && (ee = n.R8UI), G === n.UNSIGNED_SHORT && (ee = n.R16UI), G === n.UNSIGNED_INT && (ee = n.R32UI), G === n.BYTE && (ee = n.R8I), G === n.SHORT && (ee = n.R16I), G === n.INT && (ee = n.R32I)), b === n.RG && (G === n.FLOAT && (ee = n.RG32F), G === n.HALF_FLOAT && (ee = n.RG16F), G === n.UNSIGNED_BYTE && (ee = n.RG8), G === n.UNSIGNED_SHORT && Me && (ee = Me.RG16_EXT), G === n.SHORT && Me && (ee = Me.RG16_SNORM_EXT)), b === n.RG_INTEGER && (G === n.UNSIGNED_BYTE && (ee = n.RG8UI), G === n.UNSIGNED_SHORT && (ee = n.RG16UI), G === n.UNSIGNED_INT && (ee = n.RG32UI), G === n.BYTE && (ee = n.RG8I), G === n.SHORT && (ee = n.RG16I), G === n.INT && (ee = n.RG32I)), b === n.RGB_INTEGER && (G === n.UNSIGNED_BYTE && (ee = n.RGB8UI), G === n.UNSIGNED_SHORT && (ee = n.RGB16UI), G === n.UNSIGNED_INT && (ee = n.RGB32UI), G === n.BYTE && (ee = n.RGB8I), G === n.SHORT && (ee = n.RGB16I), G === n.INT && (ee = n.RGB32I)), b === n.RGBA_INTEGER && (G === n.UNSIGNED_BYTE && (ee = n.RGBA8UI), G === n.UNSIGNED_SHORT && (ee = n.RGBA16UI), G === n.UNSIGNED_INT && (ee = n.RGBA32UI), G === n.BYTE && (ee = n.RGBA8I), G === n.SHORT && (ee = n.RGBA16I), G === n.INT && (ee = n.RGBA32I)), b === n.RGB && (G === n.UNSIGNED_SHORT && Me && (ee = Me.RGB16_EXT), G === n.SHORT && Me && (ee = Me.RGB16_SNORM_EXT), G === n.UNSIGNED_INT_5_9_9_9_REV && (ee = n.RGB9_E5), G === n.UNSIGNED_INT_10F_11F_11F_REV && (ee = n.R11F_G11F_B10F)), b === n.RGBA) {
      let te = xe ? jn : st.getTransfer(re);
      G === n.FLOAT && (ee = n.RGBA32F), G === n.HALF_FLOAT && (ee = n.RGBA16F), G === n.UNSIGNED_BYTE && (ee = te === _t ? n.SRGB8_ALPHA8 : n.RGBA8), G === n.UNSIGNED_SHORT && Me && (ee = Me.RGBA16_EXT), G === n.SHORT && Me && (ee = Me.RGBA16_SNORM_EXT), G === n.UNSIGNED_SHORT_4_4_4_4 && (ee = n.RGBA4), G === n.UNSIGNED_SHORT_5_5_5_1 && (ee = n.RGB5_A1);
    }
    return (ee === n.R16F || ee === n.R32F || ee === n.RG16F || ee === n.RG32F || ee === n.RGBA16F || ee === n.RGBA32F) && e.get("EXT_color_buffer_float"), ee;
  }
  function v(R, b) {
    let G;
    return R ? b === null || b === si || b === Yi ? G = n.DEPTH24_STENCIL8 : b === Zt ? G = n.DEPTH32F_STENCIL8 : b === mn && (G = n.DEPTH24_STENCIL8, Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : b === null || b === si || b === Yi ? G = n.DEPTH_COMPONENT24 : b === Zt ? G = n.DEPTH_COMPONENT32F : b === mn && (G = n.DEPTH_COMPONENT16), G;
  }
  function E(R, b) {
    return M(R) === true || R.isFramebufferTexture && R.minFilter !== wt && R.minFilter !== qt ? Math.log2(Math.max(b.width, b.height)) + 1 : R.mipmaps.length > 0 ? R.mipmaps.length : R.isCompressedTexture && Array.isArray(R.image) ? b.mipmaps.length : 1;
  }
  function P(R) {
    let b = new WeakRef(R);
    i.get(R).__ref = b, g.add(b), x.register(R, b, b);
  }
  function A(R) {
    let b = i.get(R).__ref;
    b !== void 0 && (g.delete(b), x.unregister(b));
  }
  function I(R) {
    N(R.target);
  }
  function O(R) {
    B(R.target);
  }
  function N(R) {
    R.removeEventListener("dispose", I), A(R), Z(R), R.isVideoTexture && h.delete(R), R.isHTMLTexture && f.delete(R);
  }
  function B(R) {
    R.removeEventListener("dispose", O), A(R), ie(R);
  }
  function z() {
    for (let R of g) {
      let b = R.deref();
      b !== void 0 && (b.isRenderTarget === true ? B(b) : N(b));
    }
    g.clear(), f.clear();
  }
  function Z(R) {
    let b = i.get(R);
    if (b.__webglInit === void 0) return;
    let G = R.source, le = p.get(G);
    if (le) {
      let re = le[b.__cacheKey];
      re.usedTimes--, re.usedTimes === 0 && k(R), Object.keys(le).length === 0 && p.delete(G);
    }
    i.remove(R);
  }
  function k(R) {
    let b = i.get(R);
    n.deleteTexture(b.__webglTexture);
    let G = R.source, le = p.get(G);
    delete le[b.__cacheKey], o.memory.textures--;
  }
  function ie(R) {
    let b = i.get(R);
    b.__depthDisposeCallback && b.__depthDisposeCallback();
    let G = R.depthTexture;
    if (G && G.renderTarget === R && N(G), R.isWebGLCubeRenderTarget) for (let re = 0; re < 6; re++) {
      if (Array.isArray(b.__webglFramebuffer[re])) for (let xe = 0; xe < b.__webglFramebuffer[re].length; xe++) n.deleteFramebuffer(b.__webglFramebuffer[re][xe]);
      else n.deleteFramebuffer(b.__webglFramebuffer[re]);
      b.__webglDepthbuffer && n.deleteRenderbuffer(b.__webglDepthbuffer[re]);
    }
    else {
      if (Array.isArray(b.__webglFramebuffer)) for (let re = 0; re < b.__webglFramebuffer.length; re++) n.deleteFramebuffer(b.__webglFramebuffer[re]);
      else n.deleteFramebuffer(b.__webglFramebuffer);
      if (b.__webglDepthbuffer && n.deleteRenderbuffer(b.__webglDepthbuffer), b.__webglMultisampledFramebuffer && n.deleteFramebuffer(b.__webglMultisampledFramebuffer), b.__webglColorRenderbuffer) for (let re = 0; re < b.__webglColorRenderbuffer.length; re++) b.__webglColorRenderbuffer[re] && n.deleteRenderbuffer(b.__webglColorRenderbuffer[re]);
      b.__webglDepthRenderbuffer && n.deleteRenderbuffer(b.__webglDepthRenderbuffer);
    }
    let le = R.textures;
    for (let re = 0, xe = le.length; re < xe; re++) {
      let Me = i.get(le[re]);
      Me.__webglTexture && (n.deleteTexture(Me.__webglTexture), o.memory.textures--), i.remove(le[re]);
    }
    i.remove(R);
  }
  let q = 0;
  function ne() {
    q = 0;
  }
  function H() {
    return q;
  }
  function ae(R) {
    q = R;
  }
  function Te() {
    let R = q;
    return R >= r.maxTextures && Ie("WebGLTextures: Trying to use " + (R + 1) + " texture units while this GPU supports only " + r.maxTextures), q += 1, R;
  }
  function Y(R) {
    let b = [];
    return b.push(R.wrapS), b.push(R.wrapT), b.push(R.wrapR || 0), b.push(R.magFilter), b.push(R.minFilter), b.push(R.anisotropy), b.push(R.internalFormat), b.push(R.format), b.push(R.type), b.push(R.generateMipmaps), b.push(R.mipmapsAutoUpdate), b.push(R.premultiplyAlpha), b.push(R.flipY), b.push(R.unpackAlignment), b.push(R.colorSpace), b.join();
  }
  function oe(R, b) {
    let G = i.get(R);
    if (R.isVideoTexture && Vt(R), R.isRenderTargetTexture === false && R.isExternalTexture !== true && R.version > 0 && G.__version !== R.version) {
      let le = R.image;
      if (le === null) Ie("WebGLRenderer: Texture marked for update but no image data found.");
      else if (le.complete === false) Ie("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        J(G, R, b);
        return;
      }
    } else R.isExternalTexture && (G.__webglTexture = R.sourceTexture ? R.sourceTexture : null);
    t.bindTexture(n.TEXTURE_2D, G.__webglTexture, n.TEXTURE0 + b);
  }
  function ue(R, b) {
    let G = i.get(R);
    if (R.isRenderTargetTexture === false && R.version > 0 && G.__version !== R.version) {
      J(G, R, b);
      return;
    } else R.isExternalTexture && (G.__webglTexture = R.sourceTexture ? R.sourceTexture : null);
    t.bindTexture(n.TEXTURE_2D_ARRAY, G.__webglTexture, n.TEXTURE0 + b);
  }
  function De(R, b) {
    let G = i.get(R);
    if (R.isRenderTargetTexture === false && R.version > 0 && G.__version !== R.version) {
      J(G, R, b);
      return;
    }
    t.bindTexture(n.TEXTURE_3D, G.__webglTexture, n.TEXTURE0 + b);
  }
  function de(R, b) {
    let G = i.get(R);
    if (R.version > 0 && G.__version !== R.version) {
      se(G, R, b);
      return;
    }
    t.bindTexture(n.TEXTURE_CUBE_MAP, G.__webglTexture, n.TEXTURE0 + b);
  }
  let ze = { [cn]: n.REPEAT, [Ci]: n.CLAMP_TO_EDGE, [Ts]: n.MIRRORED_REPEAT }, bt = { [wt]: n.NEAREST, [Jo]: n.NEAREST_MIPMAP_NEAREST, [nc]: n.NEAREST_MIPMAP_LINEAR, [qt]: n.LINEAR, [Vh]: n.LINEAR_MIPMAP_NEAREST, [pi]: n.LINEAR_MIPMAP_LINEAR }, Ve = { [Yh]: n.NEVER, [oa]: n.ALWAYS, [Kh]: n.LESS, [ra]: n.LEQUAL, [Zh]: n.EQUAL, [sa]: n.GEQUAL, [Jh]: n.GREATER, [$h]: n.NOTEQUAL };
  function rt(R, b) {
    let G = b.magFilter, le = b.minFilter;
    if (b.type === Zt && b.format !== Ei && b.format !== Pi && e.has("OES_texture_float_linear") === false && ((G !== wt || le !== wt && le !== Jo) && li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."), G = wt, le = le !== wt && le !== qt && b.mipmaps.length > 0 ? Jo : wt), n.texParameteri(R, n.TEXTURE_WRAP_S, ze[b.wrapS]), n.texParameteri(R, n.TEXTURE_WRAP_T, ze[b.wrapT]), (R === n.TEXTURE_3D || R === n.TEXTURE_2D_ARRAY) && n.texParameteri(R, n.TEXTURE_WRAP_R, ze[b.wrapR]), n.texParameteri(R, n.TEXTURE_MAG_FILTER, bt[G]), n.texParameteri(R, n.TEXTURE_MIN_FILTER, bt[le]), b.compareFunction && (n.texParameteri(R, n.TEXTURE_COMPARE_MODE, n.COMPARE_REF_TO_TEXTURE), n.texParameteri(R, n.TEXTURE_COMPARE_FUNC, Ve[b.compareFunction])), e.has("EXT_texture_filter_anisotropic") === true) {
      if (b.magFilter === wt || b.minFilter !== nc && b.minFilter !== pi || b.type === Zt && e.has("OES_texture_float_linear") === false) return;
      if (b.anisotropy > 1 || i.get(b).__currentAnisotropy) {
        let re = e.get("EXT_texture_filter_anisotropic");
        n.texParameterf(R, re.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(b.anisotropy, r.getMaxAnisotropy())), i.get(b).__currentAnisotropy = b.anisotropy;
      }
    }
  }
  function et(R, b) {
    let G = false;
    R.__webglInit === void 0 && (R.__webglInit = true, b.addEventListener("dispose", I), P(b));
    let le = b.source, re = p.get(le);
    re === void 0 && (re = {}, p.set(le, re));
    let xe = Y(b);
    if (xe !== R.__cacheKey) {
      re[xe] === void 0 && (re[xe] = { texture: n.createTexture(), usedTimes: 0 }, o.memory.textures++, G = true), re[xe].usedTimes++;
      let Me = re[R.__cacheKey];
      Me !== void 0 && (re[R.__cacheKey].usedTimes--, Me.usedTimes === 0 && k(b)), R.__cacheKey = xe, R.__webglTexture = re[xe].texture;
    }
    return G;
  }
  function D(R, b, G) {
    return Math.floor(Math.floor(R / G) / b);
  }
  function W(R, b, G, le) {
    let xe = R.updateRanges;
    if (xe.length === 0) t.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, b.width, b.height, G, le, b.data);
    else {
      xe.sort((Ue, L) => Ue.start - L.start);
      let Me = 0;
      for (let Ue = 1; Ue < xe.length; Ue++) {
        let L = xe[Me], Q = xe[Ue], ce = L.start + L.count, pe = D(Q.start, b.width, 4), be = D(L.start, b.width, 4);
        Q.start <= ce + 1 && pe === be && D(Q.start + Q.count - 1, b.width, 4) === pe ? L.count = Math.max(L.count, Q.start + Q.count - L.start) : (++Me, xe[Me] = Q);
      }
      xe.length = Me + 1;
      let ee = t.getParameter(n.UNPACK_ROW_LENGTH), te = t.getParameter(n.UNPACK_SKIP_PIXELS), _e = t.getParameter(n.UNPACK_SKIP_ROWS);
      t.pixelStorei(n.UNPACK_ROW_LENGTH, b.width);
      for (let Ue = 0, L = xe.length; Ue < L; Ue++) {
        let Q = xe[Ue], ce = Math.floor(Q.start / 4), pe = Math.ceil(Q.count / 4), be = ce % b.width, Re = Math.floor(ce / b.width), $e = pe, he = 1;
        t.pixelStorei(n.UNPACK_SKIP_PIXELS, be), t.pixelStorei(n.UNPACK_SKIP_ROWS, Re), t.texSubImage2D(n.TEXTURE_2D, 0, be, Re, $e, he, G, le, b.data);
      }
      R.clearUpdateRanges(), t.pixelStorei(n.UNPACK_ROW_LENGTH, ee), t.pixelStorei(n.UNPACK_SKIP_PIXELS, te), t.pixelStorei(n.UNPACK_SKIP_ROWS, _e);
    }
  }
  function J(R, b, G) {
    let le = n.TEXTURE_2D;
    (b.isDataArrayTexture || b.isCompressedArrayTexture) && (le = n.TEXTURE_2D_ARRAY), b.isData3DTexture && (le = n.TEXTURE_3D);
    let re = et(R, b), xe = b.source;
    t.bindTexture(le, R.__webglTexture, n.TEXTURE0 + G);
    let Me = i.get(xe);
    if (xe.version !== Me.__version || re === true) {
      if (t.activeTexture(n.TEXTURE0 + G), (typeof ImageBitmap < "u" && b.image instanceof ImageBitmap) === false) {
        let he = st.getPrimaries(st.workingColorSpace), lt = b.colorSpace === zi ? null : st.getPrimaries(b.colorSpace), We = b.colorSpace === zi || he === lt ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
        t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, b.flipY), t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, b.premultiplyAlpha), t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, We);
      }
      t.pixelStorei(n.UNPACK_ALIGNMENT, b.unpackAlignment);
      let te = _(b.image, false, r.maxTextureSize);
      te = Je(b, te);
      let _e = s.convert(b.format, b.colorSpace), Ue = s.convert(b.type), L = S(b.internalFormat, _e, Ue, b.normalized, b.colorSpace, b.isVideoTexture);
      rt(le, b);
      let Q, ce = b.mipmaps, pe = b.isVideoTexture !== true, be = Me.__version === void 0 || re === true, Re = xe.dataReady, $e = E(b, te);
      if (b.isDepthTexture) L = v(b.format === Pi, b.type), be && (pe ? t.texStorage2D(n.TEXTURE_2D, 1, L, te.width, te.height) : t.texImage2D(n.TEXTURE_2D, 0, L, te.width, te.height, 0, _e, Ue, null));
      else if (b.isDataTexture) if (ce.length > 0) {
        pe && be && t.texStorage2D(n.TEXTURE_2D, $e, L, ce[0].width, ce[0].height);
        for (let he = 0, lt = ce.length; he < lt; he++) Q = ce[he], pe ? Re && t.texSubImage2D(n.TEXTURE_2D, he, 0, 0, Q.width, Q.height, _e, Ue, Q.data) : t.texImage2D(n.TEXTURE_2D, he, L, Q.width, Q.height, 0, _e, Ue, Q.data);
        b.generateMipmaps = false;
      } else pe ? (be && t.texStorage2D(n.TEXTURE_2D, $e, L, te.width, te.height), Re && W(b, te, _e, Ue)) : t.texImage2D(n.TEXTURE_2D, 0, L, te.width, te.height, 0, _e, Ue, te.data);
      else if (b.isCompressedTexture) if (b.isCompressedArrayTexture) {
        pe && be && t.texStorage3D(n.TEXTURE_2D_ARRAY, $e, L, ce[0].width, ce[0].height, te.depth);
        for (let he = 0, lt = ce.length; he < lt; he++) if (Q = ce[he], b.format !== di) if (_e !== null) if (pe) {
          if (Re) if (b.layerUpdates.size > 0) {
            let We = Bc(Q.width, Q.height, b.format, b.type);
            for (let Ce of b.layerUpdates) {
              let ut = Q.data.subarray(Ce * We / Q.data.BYTES_PER_ELEMENT, (Ce + 1) * We / Q.data.BYTES_PER_ELEMENT);
              t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, he, 0, 0, Ce, Q.width, Q.height, 1, _e, ut);
            }
          } else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY, he, 0, 0, 0, Q.width, Q.height, te.depth, _e, Q.data);
        } else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY, he, L, Q.width, Q.height, te.depth, 0, Q.data, 0, 0);
        else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else pe ? Re && t.texSubImage3D(n.TEXTURE_2D_ARRAY, he, 0, 0, 0, Q.width, Q.height, te.depth, _e, Ue, Q.data) : t.texImage3D(n.TEXTURE_2D_ARRAY, he, L, Q.width, Q.height, te.depth, 0, _e, Ue, Q.data);
        b.layerUpdates.size > 0 && b.clearLayerUpdates();
      } else {
        pe && be && t.texStorage2D(n.TEXTURE_2D, $e, L, ce[0].width, ce[0].height);
        for (let he = 0, lt = ce.length; he < lt; he++) Q = ce[he], b.format !== di ? _e !== null ? pe ? Re && t.compressedTexSubImage2D(n.TEXTURE_2D, he, 0, 0, Q.width, Q.height, _e, Q.data) : t.compressedTexImage2D(n.TEXTURE_2D, he, L, Q.width, Q.height, 0, Q.data) : Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : pe ? Re && t.texSubImage2D(n.TEXTURE_2D, he, 0, 0, Q.width, Q.height, _e, Ue, Q.data) : t.texImage2D(n.TEXTURE_2D, he, L, Q.width, Q.height, 0, _e, Ue, Q.data);
      }
      else if (b.isDataArrayTexture) if (pe) {
        if (be && t.texStorage3D(n.TEXTURE_2D_ARRAY, $e, L, te.width, te.height, te.depth), Re) if (b.layerUpdates.size > 0) {
          let he = Bc(te.width, te.height, b.format, b.type);
          for (let lt of b.layerUpdates) {
            let We = te.data.subarray(lt * he / te.data.BYTES_PER_ELEMENT, (lt + 1) * he / te.data.BYTES_PER_ELEMENT);
            t.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, lt, te.width, te.height, 1, _e, Ue, We);
          }
          b.clearLayerUpdates();
        } else t.texSubImage3D(n.TEXTURE_2D_ARRAY, 0, 0, 0, 0, te.width, te.height, te.depth, _e, Ue, te.data);
      } else t.texImage3D(n.TEXTURE_2D_ARRAY, 0, L, te.width, te.height, te.depth, 0, _e, Ue, te.data);
      else if (b.isData3DTexture) pe ? (be && t.texStorage3D(n.TEXTURE_3D, $e, L, te.width, te.height, te.depth), Re && t.texSubImage3D(n.TEXTURE_3D, 0, 0, 0, 0, te.width, te.height, te.depth, _e, Ue, te.data)) : t.texImage3D(n.TEXTURE_3D, 0, L, te.width, te.height, te.depth, 0, _e, Ue, te.data);
      else if (b.isFramebufferTexture) {
        if (be) if (pe) t.texStorage2D(n.TEXTURE_2D, $e, L, te.width, te.height);
        else {
          let he = te.width, lt = te.height;
          for (let We = 0; We < $e; We++) t.texImage2D(n.TEXTURE_2D, We, L, he, lt, 0, _e, Ue, null), he >>= 1, lt >>= 1;
        }
      } else if (b.isHTMLTexture) {
        if (typeof n.texElementSubImage2D == "function") {
          let he = n.canvas;
          if (he.getAttribute("content") !== "drawable" && he.setAttribute("content", "drawable"), te.hasAttribute("drawable") || te.setAttribute("drawable", ""), te.parentNode !== he) {
            he.appendChild(te), f.add(b), he.onpaint = (ut) => {
              let Kt = ut.changedElements;
              for (let Xi of f) Kt.includes(Xi.image) && (Xi.needsUpdate = true);
            }, he.requestPaint();
            return;
          }
          let lt;
          try {
            lt = he.getElementImageDefaultSize(te);
          } catch (ut) {
            if (ut.name !== "InvalidStateError") throw ut;
            he.requestPaint();
            return;
          }
          let We = Math.ceil(lt.width), Ce = Math.ceil(lt.height);
          if (We === 0 || Ce === 0) return;
          (be || R.__width !== We || R.__height !== Ce) && (t.texImage2D(n.TEXTURE_2D, 0, n.RGBA8, We, Ce, 0, n.RGBA, n.UNSIGNED_BYTE, null), R.__width = We, R.__height = Ce), n.texElementSubImage2D(n.TEXTURE_2D, 0, 0, 0, te, { width: We, height: Ce }), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
        }
      } else if (ce.length > 0) {
        if (pe && be) {
          let he = tt(ce[0]);
          t.texStorage2D(n.TEXTURE_2D, $e, L, he.width, he.height);
        }
        for (let he = 0, lt = ce.length; he < lt; he++) Q = ce[he], pe ? Re && t.texSubImage2D(n.TEXTURE_2D, he, 0, 0, _e, Ue, Q) : t.texImage2D(n.TEXTURE_2D, he, L, _e, Ue, Q);
        b.generateMipmaps = false;
      } else if (pe) {
        if (be) {
          let he = tt(te);
          t.texStorage2D(n.TEXTURE_2D, $e, L, he.width, he.height);
        }
        Re && t.texSubImage2D(n.TEXTURE_2D, 0, 0, 0, _e, Ue, te);
      } else t.texImage2D(n.TEXTURE_2D, 0, L, _e, Ue, te);
      M(b) && b.mipmapsAutoUpdate === true && y(le), Me.__version = xe.version, b.onUpdate && b.onUpdate(b);
    }
    R.__version = b.version;
  }
  function se(R, b, G) {
    if (b.image.length !== 6) return;
    let le = et(R, b), re = b.source;
    t.bindTexture(n.TEXTURE_CUBE_MAP, R.__webglTexture, n.TEXTURE0 + G);
    let xe = i.get(re);
    if (re.version !== xe.__version || le === true) {
      t.activeTexture(n.TEXTURE0 + G);
      let Me = st.getPrimaries(st.workingColorSpace), ee = b.colorSpace === zi ? null : st.getPrimaries(b.colorSpace), te = b.colorSpace === zi || Me === ee ? n.NONE : n.BROWSER_DEFAULT_WEBGL;
      t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, b.flipY), t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL, b.premultiplyAlpha), t.pixelStorei(n.UNPACK_ALIGNMENT, b.unpackAlignment), t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL, te);
      let _e = b.isCompressedTexture || b.image[0].isCompressedTexture, Ue = b.image[0] && b.image[0].isDataTexture, L = [];
      for (let Ce = 0; Ce < 6; Ce++) !_e && !Ue ? L[Ce] = _(b.image[Ce], true, r.maxCubemapSize) : L[Ce] = Ue ? b.image[Ce].image : b.image[Ce], L[Ce] = Je(b, L[Ce]);
      let Q = L[0], ce = s.convert(b.format, b.colorSpace), pe = s.convert(b.type), be = S(b.internalFormat, ce, pe, b.normalized, b.colorSpace), Re = b.isVideoTexture !== true, $e = xe.__version === void 0 || le === true, he = re.dataReady, lt = E(b, Q);
      rt(n.TEXTURE_CUBE_MAP, b);
      let We;
      if (b.isDepthTexture) {
        if (be = v(b.format === Pi, b.type), $e) if (Re) t.texStorage2D(n.TEXTURE_CUBE_MAP, 1, be, Q.width, Q.height);
        else for (let Ce = 0; Ce < 6; Ce++) t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + Ce, 0, be, Q.width, Q.height, 0, ce, pe, null);
      } else if (_e) {
        Re && $e && t.texStorage2D(n.TEXTURE_CUBE_MAP, lt, be, Q.width, Q.height);
        for (let Ce = 0; Ce < 6; Ce++) {
          We = L[Ce].mipmaps;
          for (let ut = 0; ut < We.length; ut++) {
            let Kt = We[ut];
            b.format !== di ? ce !== null ? Re ? he && t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + Ce, ut, 0, 0, Kt.width, Kt.height, ce, Kt.data) : t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + Ce, ut, be, Kt.width, Kt.height, 0, Kt.data) : Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Re ? he && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + Ce, ut, 0, 0, Kt.width, Kt.height, ce, pe, Kt.data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + Ce, ut, be, Kt.width, Kt.height, 0, ce, pe, Kt.data);
          }
        }
      } else {
        if (We = b.mipmaps, Re && $e) {
          We.length > 0 && lt++;
          let Ce = tt(L[0]);
          t.texStorage2D(n.TEXTURE_CUBE_MAP, lt, be, Ce.width, Ce.height);
        }
        for (let Ce = 0; Ce < 6; Ce++) if (Ue) {
          Re ? he && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + Ce, 0, 0, 0, L[Ce].width, L[Ce].height, ce, pe, L[Ce].data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + Ce, 0, be, L[Ce].width, L[Ce].height, 0, ce, pe, L[Ce].data);
          for (let ut = 0; ut < We.length; ut++) {
            let Xi = We[ut].image[Ce].image;
            Re ? he && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + Ce, ut + 1, 0, 0, Xi.width, Xi.height, ce, pe, Xi.data) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + Ce, ut + 1, be, Xi.width, Xi.height, 0, ce, pe, Xi.data);
          }
        } else {
          Re ? he && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + Ce, 0, 0, 0, ce, pe, L[Ce]) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + Ce, 0, be, ce, pe, L[Ce]);
          for (let ut = 0; ut < We.length; ut++) {
            let Kt = We[ut];
            Re ? he && t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + Ce, ut + 1, 0, 0, ce, pe, Kt.image[Ce]) : t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X + Ce, ut + 1, be, ce, pe, Kt.image[Ce]);
          }
        }
      }
      M(b) && b.mipmapsAutoUpdate === true && y(n.TEXTURE_CUBE_MAP), xe.__version = re.version, b.onUpdate && b.onUpdate(b);
    }
    R.__version = b.version;
  }
  function j(R, b, G, le, re, xe) {
    let Me = s.convert(G.format, G.colorSpace), ee = s.convert(G.type), te = S(G.internalFormat, Me, ee, G.normalized, G.colorSpace), _e = i.get(b), Ue = i.get(G);
    if (Ue.__renderTarget = b, !_e.__hasExternalTextures) {
      let L = Math.max(1, b.width >> xe), Q = Math.max(1, b.height >> xe);
      re === n.TEXTURE_3D || re === n.TEXTURE_2D_ARRAY ? t.texImage3D(re, xe, te, L, Q, b.depth, 0, Me, ee, null) : t.texImage2D(re, xe, te, L, Q, 0, Me, ee, null);
    }
    t.bindFramebuffer(n.FRAMEBUFFER, R), ge(b) ? a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, le, re, Ue.__webglTexture, 0, Rt(b)) : (re === n.TEXTURE_2D || re >= n.TEXTURE_CUBE_MAP_POSITIVE_X && re <= n.TEXTURE_CUBE_MAP_NEGATIVE_Z) && n.framebufferTexture2D(n.FRAMEBUFFER, le, re, Ue.__webglTexture, xe), t.bindFramebuffer(n.FRAMEBUFFER, null);
  }
  function Ne(R, b, G) {
    if (n.bindRenderbuffer(n.RENDERBUFFER, R), b.depthBuffer) {
      let le = b.depthTexture, re = le && le.isDepthTexture ? le.type : null, xe = v(b.stencilBuffer, re), Me = b.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
      ge(b) ? a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, Rt(b), xe, b.width, b.height) : G ? n.renderbufferStorageMultisample(n.RENDERBUFFER, Rt(b), xe, b.width, b.height) : n.renderbufferStorage(n.RENDERBUFFER, xe, b.width, b.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, Me, n.RENDERBUFFER, R);
    } else {
      let le = b.textures;
      for (let re = 0; re < le.length; re++) {
        let xe = le[re], Me = s.convert(xe.format, xe.colorSpace), ee = s.convert(xe.type), te = S(xe.internalFormat, Me, ee, xe.normalized, xe.colorSpace);
        ge(b) ? a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER, Rt(b), te, b.width, b.height) : G ? n.renderbufferStorageMultisample(n.RENDERBUFFER, Rt(b), te, b.width, b.height) : n.renderbufferStorage(n.RENDERBUFFER, te, b.width, b.height);
      }
    }
    n.bindRenderbuffer(n.RENDERBUFFER, null);
  }
  function we(R, b, G) {
    let le = b.isWebGLCubeRenderTarget === true;
    if (t.bindFramebuffer(n.FRAMEBUFFER, R), !(b.depthTexture && b.depthTexture.isDepthTexture)) throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
    let re = i.get(b.depthTexture);
    re.__renderTarget = b;
    let xe = le ? b.depthTexture.image[0] : b.depthTexture.image;
    (!re.__webglTexture || xe.width !== b.width || xe.height !== b.height) && (xe.width = b.width, xe.height = b.height, b.depthTexture.needsUpdate = true), le ? de(b.depthTexture, 0) : oe(b.depthTexture, 0);
    let Me = re.__webglTexture, ee = Rt(b), te = le ? n.TEXTURE_CUBE_MAP_POSITIVE_X + G : n.TEXTURE_2D, _e = b.depthTexture.format === Pi ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
    if (b.depthTexture.format === Ei) ge(b) ? a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, _e, te, Me, 0, ee) : n.framebufferTexture2D(n.FRAMEBUFFER, _e, te, Me, 0);
    else if (b.depthTexture.format === Pi) ge(b) ? a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER, _e, te, Me, 0, ee) : n.framebufferTexture2D(n.FRAMEBUFFER, _e, te, Me, 0);
    else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
  }
  function qe(R) {
    let b = i.get(R), G = R.isWebGLCubeRenderTarget === true;
    if (b.__boundDepthTexture !== R.depthTexture) {
      let le = R.depthTexture;
      if (b.__depthDisposeCallback && b.__depthDisposeCallback(), le) {
        let re = () => {
          delete b.__boundDepthTexture, delete b.__depthDisposeCallback, le.removeEventListener("dispose", re);
        };
        le.addEventListener("dispose", re), b.__depthDisposeCallback = re;
      }
      b.__boundDepthTexture = le;
    }
    if (R.depthTexture && !b.__autoAllocateDepthBuffer) if (G) for (let le = 0; le < 6; le++) we(b.__webglFramebuffer[le], R, le);
    else R.texture.mipmaps.length > 0 ? we(b.__webglFramebuffer[0], R, 0) : we(b.__webglFramebuffer, R, 0);
    else if (G) {
      b.__webglDepthbuffer = [];
      for (let le = 0; le < 6; le++) if (t.bindFramebuffer(n.FRAMEBUFFER, b.__webglFramebuffer[le]), b.__webglDepthbuffer[le] === void 0) b.__webglDepthbuffer[le] = n.createRenderbuffer(), Ne(b.__webglDepthbuffer[le], R, false);
      else {
        let re = R.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, xe = b.__webglDepthbuffer[le];
        n.bindRenderbuffer(n.RENDERBUFFER, xe), n.framebufferRenderbuffer(n.FRAMEBUFFER, re, n.RENDERBUFFER, xe);
      }
    } else if (R.texture.mipmaps.length > 0 ? t.bindFramebuffer(n.FRAMEBUFFER, b.__webglFramebuffer[0]) : t.bindFramebuffer(n.FRAMEBUFFER, b.__webglFramebuffer), b.__webglDepthbuffer === void 0) b.__webglDepthbuffer = n.createRenderbuffer(), Ne(b.__webglDepthbuffer, R, false);
    else {
      let re = R.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, xe = b.__webglDepthbuffer;
      n.bindRenderbuffer(n.RENDERBUFFER, xe), n.framebufferRenderbuffer(n.FRAMEBUFFER, re, n.RENDERBUFFER, xe);
    }
    t.bindFramebuffer(n.FRAMEBUFFER, null);
  }
  function it(R, b, G) {
    let le = i.get(R);
    b !== void 0 && j(le.__webglFramebuffer, R, R.texture, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, 0), G !== void 0 && qe(R);
  }
  function xt(R) {
    let b = R.texture, G = i.get(R), le = i.get(b);
    R.addEventListener("dispose", O), P(R);
    let re = R.textures, xe = R.isWebGLCubeRenderTarget === true, Me = re.length > 1;
    if (Me || (le.__webglTexture === void 0 && (le.__webglTexture = n.createTexture()), le.__version = b.version, o.memory.textures++), xe) {
      G.__webglFramebuffer = [];
      for (let ee = 0; ee < 6; ee++) if (b.mipmaps.length > 0) {
        G.__webglFramebuffer[ee] = [];
        for (let te = 0; te < b.mipmaps.length; te++) G.__webglFramebuffer[ee][te] = n.createFramebuffer();
      } else G.__webglFramebuffer[ee] = n.createFramebuffer();
    } else {
      if (b.mipmaps.length > 0) {
        G.__webglFramebuffer = [];
        for (let ee = 0; ee < b.mipmaps.length; ee++) G.__webglFramebuffer[ee] = n.createFramebuffer();
      } else G.__webglFramebuffer = n.createFramebuffer();
      if (Me) for (let ee = 0, te = re.length; ee < te; ee++) {
        let _e = i.get(re[ee]);
        _e.__webglTexture === void 0 && (_e.__webglTexture = n.createTexture(), o.memory.textures++);
      }
      if (R.samples > 0 && ge(R) === false) {
        G.__webglMultisampledFramebuffer = n.createFramebuffer(), G.__webglColorRenderbuffer = [], t.bindFramebuffer(n.FRAMEBUFFER, G.__webglMultisampledFramebuffer);
        for (let ee = 0; ee < re.length; ee++) {
          let te = re[ee];
          G.__webglColorRenderbuffer[ee] = n.createRenderbuffer(), n.bindRenderbuffer(n.RENDERBUFFER, G.__webglColorRenderbuffer[ee]);
          let _e = s.convert(te.format, te.colorSpace), Ue = s.convert(te.type), L = S(te.internalFormat, _e, Ue, te.normalized, te.colorSpace, R.isXRRenderTarget === true), Q = Rt(R);
          n.renderbufferStorageMultisample(n.RENDERBUFFER, Q, L, R.width, R.height), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + ee, n.RENDERBUFFER, G.__webglColorRenderbuffer[ee]);
        }
        n.bindRenderbuffer(n.RENDERBUFFER, null), R.depthBuffer && (G.__webglDepthRenderbuffer = n.createRenderbuffer(), Ne(G.__webglDepthRenderbuffer, R, true)), t.bindFramebuffer(n.FRAMEBUFFER, null);
      }
    }
    if (xe) {
      t.bindTexture(n.TEXTURE_CUBE_MAP, le.__webglTexture), rt(n.TEXTURE_CUBE_MAP, b);
      for (let ee = 0; ee < 6; ee++) if (b.mipmaps.length > 0) for (let te = 0; te < b.mipmaps.length; te++) j(G.__webglFramebuffer[ee][te], R, b, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + ee, te);
      else j(G.__webglFramebuffer[ee], R, b, n.COLOR_ATTACHMENT0, n.TEXTURE_CUBE_MAP_POSITIVE_X + ee, 0);
      M(b) ? y(n.TEXTURE_CUBE_MAP) : b.mipmaps.length > 0 && n.texParameteri(n.TEXTURE_CUBE_MAP, n.TEXTURE_MAX_LEVEL, b.mipmaps.length - 1), t.unbindTexture();
    } else if (Me) {
      for (let ee = 0, te = re.length; ee < te; ee++) {
        let _e = re[ee], Ue = i.get(_e), L = n.TEXTURE_2D;
        (R.isWebGL3DRenderTarget || R.isWebGLArrayRenderTarget) && (L = R.isWebGL3DRenderTarget ? n.TEXTURE_3D : n.TEXTURE_2D_ARRAY), t.bindTexture(L, Ue.__webglTexture), rt(L, _e), j(G.__webglFramebuffer, R, _e, n.COLOR_ATTACHMENT0 + ee, L, 0), M(_e) && y(L);
      }
      t.unbindTexture();
    } else {
      let ee = n.TEXTURE_2D;
      if ((R.isWebGL3DRenderTarget || R.isWebGLArrayRenderTarget) && (ee = R.isWebGL3DRenderTarget ? n.TEXTURE_3D : n.TEXTURE_2D_ARRAY), t.bindTexture(ee, le.__webglTexture), rt(ee, b), b.mipmaps.length > 0) for (let te = 0; te < b.mipmaps.length; te++) j(G.__webglFramebuffer[te], R, b, n.COLOR_ATTACHMENT0, ee, te);
      else j(G.__webglFramebuffer, R, b, n.COLOR_ATTACHMENT0, ee, 0);
      M(b) ? y(ee) : b.mipmaps.length > 0 && n.texParameteri(ee, n.TEXTURE_MAX_LEVEL, b.mipmaps.length - 1), t.unbindTexture();
    }
    R.depthBuffer && qe(R);
  }
  function F(R) {
    let b = R.textures;
    for (let G = 0, le = b.length; G < le; G++) {
      let re = b[G];
      if (M(re) && re.mipmapsAutoUpdate === true) {
        let xe = T(R), Me = i.get(re).__webglTexture;
        t.bindTexture(xe, Me), y(xe), t.unbindTexture();
      }
    }
  }
  let Ut = [];
  function dt(R) {
    if (R.samples > 0) {
      if (ge(R) === false) {
        let b = R.textures, G = R.width, le = R.height, re = n.COLOR_BUFFER_BIT, xe = R.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT, Me = i.get(R), ee = b.length > 1;
        if (ee) for (let _e = 0; _e < b.length; _e++) t.bindFramebuffer(n.FRAMEBUFFER, Me.__webglMultisampledFramebuffer), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + _e, n.RENDERBUFFER, null), t.bindFramebuffer(n.FRAMEBUFFER, Me.__webglFramebuffer), n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + _e, n.TEXTURE_2D, null, 0);
        t.bindFramebuffer(n.READ_FRAMEBUFFER, Me.__webglMultisampledFramebuffer), R.texture.mipmaps.length > 0 ? t.bindFramebuffer(n.DRAW_FRAMEBUFFER, Me.__webglFramebuffer[0]) : t.bindFramebuffer(n.DRAW_FRAMEBUFFER, Me.__webglFramebuffer);
        for (let _e = 0; _e < b.length; _e++) {
          if (R.resolveDepthBuffer && (R.depthBuffer && (re |= n.DEPTH_BUFFER_BIT), R.stencilBuffer && R.resolveStencilBuffer && (re |= n.STENCIL_BUFFER_BIT)), ee) {
            n.framebufferRenderbuffer(n.READ_FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.RENDERBUFFER, Me.__webglColorRenderbuffer[_e]);
            let Ue = i.get(b[_e]).__webglTexture;
            n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, Ue, 0);
          }
          n.blitFramebuffer(0, 0, G, le, 0, 0, G, le, re, n.NEAREST), l === true && (Ut.length = 0, Ut.push(n.COLOR_ATTACHMENT0 + _e), R.depthBuffer && R.storeMultisampledDepthBuffer === false && Ut.push(xe), n.invalidateFramebuffer(n.READ_FRAMEBUFFER, Ut));
        }
        if (t.bindFramebuffer(n.READ_FRAMEBUFFER, null), t.bindFramebuffer(n.DRAW_FRAMEBUFFER, null), ee) for (let _e = 0; _e < b.length; _e++) {
          t.bindFramebuffer(n.FRAMEBUFFER, Me.__webglMultisampledFramebuffer), n.framebufferRenderbuffer(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0 + _e, n.RENDERBUFFER, Me.__webglColorRenderbuffer[_e]);
          let Ue = i.get(b[_e]).__webglTexture;
          t.bindFramebuffer(n.FRAMEBUFFER, Me.__webglFramebuffer), n.framebufferTexture2D(n.DRAW_FRAMEBUFFER, n.COLOR_ATTACHMENT0 + _e, n.TEXTURE_2D, Ue, 0);
        }
        t.bindFramebuffer(n.DRAW_FRAMEBUFFER, Me.__webglMultisampledFramebuffer);
      } else if (R.depthBuffer && R.storeMultisampledDepthBuffer === false && l) {
        let b = R.stencilBuffer ? n.DEPTH_STENCIL_ATTACHMENT : n.DEPTH_ATTACHMENT;
        n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER, [b]);
      }
    }
  }
  function Rt(R) {
    return Math.min(r.maxSamples, R.samples);
  }
  function ge(R) {
    let b = i.get(R);
    return R.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === true && b.__useRenderToTexture !== false;
  }
  function Vt(R) {
    let b = o.render.frame;
    h.get(R) !== b && (h.set(R, b), R.update());
  }
  function Je(R, b) {
    let G = R.colorSpace, le = R.format, re = R.type;
    return R.isCompressedTexture === true || R.isVideoTexture === true || G !== Qn && G !== zi && (st.getTransfer(G) === _t ? (le !== di || re !== Yt) && Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : ft("WebGLTextures: Unsupported texture color space:", G)), b;
  }
  function tt(R) {
    return typeof HTMLImageElement < "u" && R instanceof HTMLImageElement ? (c.width = R.naturalWidth || R.width, c.height = R.naturalHeight || R.height) : typeof VideoFrame < "u" && R instanceof VideoFrame ? (c.width = R.displayWidth, c.height = R.displayHeight) : (c.width = R.width, c.height = R.height), c;
  }
  this.allocateTextureUnit = Te, this.resetTextureUnits = ne, this.getTextureUnits = H, this.setTextureUnits = ae, this.setTexture2D = oe, this.setTexture2DArray = ue, this.setTexture3D = De, this.setTextureCube = de, this.rebindTextures = it, this.setupRenderTarget = xt, this.updateRenderTargetMipmap = F, this.updateMultisampleRenderTarget = dt, this.setupDepthRenderbuffer = qe, this.setupFrameBufferTexture = j, this.useMultisampledRTT = ge, this.dispose = z;
}
function Im(n, e) {
  function t(i, r = zi) {
    let s, o = st.getTransfer(r);
    if (i === Yt) return n.UNSIGNED_BYTE;
    if (i === yr) return n.UNSIGNED_SHORT_4_4_4_4;
    if (i === Sr) return n.UNSIGNED_SHORT_5_5_5_1;
    if (i === jo) return n.UNSIGNED_INT_5_9_9_9_REV;
    if (i === ea) return n.UNSIGNED_INT_10F_11F_11F_REV;
    if (i === $o) return n.BYTE;
    if (i === Qo) return n.SHORT;
    if (i === mn) return n.UNSIGNED_SHORT;
    if (i === Mr) return n.INT;
    if (i === si) return n.UNSIGNED_INT;
    if (i === Zt) return n.FLOAT;
    if (i === Dt) return n.HALF_FLOAT;
    if (i === ta) return n.ALPHA;
    if (i === ia) return n.RGB;
    if (i === di) return n.RGBA;
    if (i === Ei) return n.DEPTH_COMPONENT;
    if (i === Pi) return n.DEPTH_STENCIL;
    if (i === br) return n.RED;
    if (i === Er) return n.RED_INTEGER;
    if (i === Ii) return n.RG;
    if (i === wr) return n.RG_INTEGER;
    if (i === Tr) return n.RGBA_INTEGER;
    if (i === Ar || i === Rr || i === Cr || i === Pr) if (o === _t) if (s = e.get("WEBGL_compressed_texture_s3tc_srgb"), s !== null) {
      if (i === Ar) return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (i === Rr) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (i === Cr) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (i === Pr) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (s = e.get("WEBGL_compressed_texture_s3tc"), s !== null) {
      if (i === Ar) return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (i === Rr) return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (i === Cr) return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (i === Pr) return s.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (i === As || i === Rs || i === Cs || i === Ps) if (s = e.get("WEBGL_compressed_texture_pvrtc"), s !== null) {
      if (i === As) return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (i === Rs) return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (i === Cs) return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (i === Ps) return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (i === Ls || i === Ds || i === Is || i === Ns || i === Fs || i === Jn || i === Us) if (s = e.get("WEBGL_compressed_texture_etc"), s !== null) {
      if (i === Ls || i === Ds) return o === _t ? s.COMPRESSED_SRGB8_ETC2 : s.COMPRESSED_RGB8_ETC2;
      if (i === Is) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : s.COMPRESSED_RGBA8_ETC2_EAC;
      if (i === Ns) return s.COMPRESSED_R11_EAC;
      if (i === Fs) return s.COMPRESSED_SIGNED_R11_EAC;
      if (i === Jn) return s.COMPRESSED_RG11_EAC;
      if (i === Us) return s.COMPRESSED_SIGNED_RG11_EAC;
    } else return null;
    if (i === Os || i === Bs || i === zs || i === ks || i === Hs || i === Gs || i === Vs || i === Ws || i === Xs || i === qs || i === Ys || i === Ks || i === Zs || i === Js) if (s = e.get("WEBGL_compressed_texture_astc"), s !== null) {
      if (i === Os) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : s.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (i === Bs) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : s.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (i === zs) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : s.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (i === ks) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : s.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (i === Hs) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : s.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (i === Gs) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : s.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (i === Vs) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : s.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (i === Ws) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : s.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (i === Xs) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : s.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (i === qs) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : s.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (i === Ys) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : s.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (i === Ks) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : s.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (i === Zs) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : s.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (i === Js) return o === _t ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : s.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (i === $s || i === Qs || i === js) if (s = e.get("EXT_texture_compression_bptc"), s !== null) {
      if (i === $s) return o === _t ? s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (i === Qs) return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (i === js) return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (i === eo || i === to || i === $n || i === io) if (s = e.get("EXT_texture_compression_rgtc"), s !== null) {
      if (i === eo) return s.COMPRESSED_RED_RGTC1_EXT;
      if (i === to) return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (i === $n) return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (i === io) return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return i === Yi ? n.UNSIGNED_INT_24_8 : n[i] !== void 0 ? n[i] : null;
  }
  return { convert: t };
}
var ev = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, tv = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`, yl = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t) {
    if (this.texture === null) {
      let i = new Qr(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = i;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      let t = e.cameras[0].viewport, i = new yt({ vertexShader: ev, fragmentShader: tv, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } } });
      this.mesh = new Fe(new Mt(20, 20), i);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
};
var Sl = class extends mi {
  constructor(e, t) {
    super();
    let i = this, r = null, s = 1, o = null, a = "local-floor", l = 1, c = null, h = null, f = null, u = null, p = null, g = null, x = typeof XRWebGLBinding < "u", d = new yl(), m = {}, _ = t.getContextAttributes(), M = null, y = null, T = [], S = [], v = new $(), E = null, P = null, A = new Bt();
    A.viewport = new pt();
    let I = new Bt();
    I.viewport = new pt();
    let O = [A, I], N = new pl(), B = null, z = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(Y) {
      let oe = T[Y];
      return oe === void 0 && (oe = new zr(), T[Y] = oe), oe.getTargetRaySpace();
    }, this.getControllerGrip = function(Y) {
      let oe = T[Y];
      return oe === void 0 && (oe = new zr(), T[Y] = oe), oe.getGripSpace();
    }, this.getHand = function(Y) {
      let oe = T[Y];
      return oe === void 0 && (oe = new zr(), T[Y] = oe), oe.getHandSpace();
    };
    function Z(Y) {
      let oe = S.indexOf(Y.inputSource);
      if (oe === -1) return;
      let ue = T[oe];
      ue !== void 0 && (ue.update(Y.inputSource, Y.frame, c || o), ue.dispatchEvent({ type: Y.type, data: Y.inputSource }));
    }
    function k() {
      r.removeEventListener("select", Z), r.removeEventListener("selectstart", Z), r.removeEventListener("selectend", Z), r.removeEventListener("squeeze", Z), r.removeEventListener("squeezestart", Z), r.removeEventListener("squeezeend", Z), r.removeEventListener("end", k), r.removeEventListener("inputsourceschange", ie);
      for (let Y = 0; Y < T.length; Y++) {
        let oe = S[Y];
        oe !== null && (S[Y] = null, T[Y].disconnect(oe));
      }
      B = null, z = null, d.reset();
      for (let Y in m) delete m[Y];
      if (e.setRenderTarget(M), p = null, u = null, f = null, r = null, y = null, Te.stop(), i.isPresenting = false, e.setPixelRatio(E), e.setSize(v.width, v.height, false), P !== null) {
        let Y = P.camera;
        Y.fov = P.fov, Y.zoom = P.zoom, Y.updateProjectionMatrix(), P = null;
      }
      i.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Y) {
      s = Y, i.isPresenting === true && Ie("WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Y) {
      a = Y, i.isPresenting === true && Ie("WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || o;
    }, this.setReferenceSpace = function(Y) {
      c = Y;
    }, this.getBaseLayer = function() {
      return u !== null ? u : p;
    }, this.getBinding = function() {
      return f === null && x && (f = new XRWebGLBinding(r, t)), f;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return r;
    }, this.setSession = async function(Y) {
      if (r = Y, r !== null) {
        if (M = e.getRenderTarget(), r.addEventListener("select", Z), r.addEventListener("selectstart", Z), r.addEventListener("selectend", Z), r.addEventListener("squeeze", Z), r.addEventListener("squeezestart", Z), r.addEventListener("squeezeend", Z), r.addEventListener("end", k), r.addEventListener("inputsourceschange", ie), _.xrCompatible !== true && await t.makeXRCompatible(), E = e.getPixelRatio(), e.getSize(v), x && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let ue = null, De = null, de = null;
          _.depth && (de = _.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, ue = _.stencil ? Pi : Ei, De = _.stencil ? Yi : si);
          let ze = { colorFormat: t.RGBA8, depthFormat: de, scaleFactor: s };
          f = this.getBinding(), u = f.createProjectionLayer(ze), r.updateRenderState({ layers: [u] }), e.setPixelRatio(1), e.setSize(u.textureWidth, u.textureHeight, false), y = new Ft(u.textureWidth, u.textureHeight, { format: di, type: Yt, depthTexture: new Oi(u.textureWidth, u.textureHeight, De, void 0, void 0, void 0, void 0, void 0, void 0, ue), stencilBuffer: _.stencil, colorSpace: e.outputColorSpace, samples: _.antialias ? 4 : 0, resolveDepthBuffer: u.ignoreDepthValues === false, resolveStencilBuffer: u.ignoreDepthValues === false, storeMultisampledDepthBuffer: u.ignoreDepthValues === false, storeMultisampledStencilBuffer: u.ignoreDepthValues === false });
        } else {
          let ue = { antialias: _.antialias, alpha: true, depth: _.depth, stencil: _.stencil, framebufferScaleFactor: s };
          p = new XRWebGLLayer(r, t, ue), r.updateRenderState({ baseLayer: p }), e.setPixelRatio(1), e.setSize(p.framebufferWidth, p.framebufferHeight, false), y = new Ft(p.framebufferWidth, p.framebufferHeight, { format: di, type: Yt, colorSpace: e.outputColorSpace, stencilBuffer: _.stencil, resolveDepthBuffer: p.ignoreDepthValues === false, resolveStencilBuffer: p.ignoreDepthValues === false, storeMultisampledDepthBuffer: p.ignoreDepthValues === false, storeMultisampledStencilBuffer: p.ignoreDepthValues === false });
        }
        y.isXRRenderTarget = true, this.setFoveation(l), c = null, o = await r.requestReferenceSpace(a), Te.setContext(r), Te.start(), i.isPresenting = true, i.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (r !== null) return r.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return d.getDepthTexture();
    };
    function ie(Y) {
      for (let oe = 0; oe < Y.removed.length; oe++) {
        let ue = Y.removed[oe], De = S.indexOf(ue);
        De >= 0 && (S[De] = null, T[De].disconnect(ue));
      }
      for (let oe = 0; oe < Y.added.length; oe++) {
        let ue = Y.added[oe], De = S.indexOf(ue);
        if (De === -1) {
          for (let ze = 0; ze < T.length; ze++) if (ze >= S.length) {
            S.push(ue), De = ze;
            break;
          } else if (S[ze] === null) {
            S[ze] = ue, De = ze;
            break;
          }
          if (De === -1) break;
        }
        let de = T[De];
        de && de.connect(ue);
      }
    }
    function q(Y, oe) {
      oe === null ? Y.matrixWorld.copy(Y.matrix) : Y.matrixWorld.multiplyMatrices(oe.matrixWorld, Y.matrix), Y.matrixWorldInverse.copy(Y.matrixWorld).invert();
    }
    this.updateCamera = function(Y) {
      if (r === null) return;
      let oe = Y.near, ue = Y.far;
      d.texture !== null && (d.depthNear > 0 && (oe = d.depthNear), d.depthFar > 0 && (ue = d.depthFar)), N.near = I.near = A.near = oe, N.far = I.far = A.far = ue, (B !== N.near || z !== N.far) && (r.updateRenderState({ depthNear: N.near, depthFar: N.far }), B = N.near, z = N.far), N.layers.mask = Y.layers.mask | 6, A.layers.mask = N.layers.mask & -5, I.layers.mask = N.layers.mask & -3;
      let De = Y.parent, de = N.cameras;
      q(N, De);
      for (let ze = 0; ze < de.length; ze++) q(de[ze], De);
      N.projectionMatrix.copy(A.projectionMatrix), N.projectionMatrixInverse.copy(A.projectionMatrixInverse), P === null && Y.isPerspectiveCamera && (P = { camera: Y, fov: Y.fov, zoom: Y.zoom }), ne(Y, N, De);
    };
    function ne(Y, oe, ue) {
      ue === null ? Y.matrix.copy(oe.matrixWorld) : (Y.matrix.copy(ue.matrixWorld), Y.matrix.invert(), Y.matrix.multiply(oe.matrixWorld)), Y.matrix.decompose(Y.position, Y.quaternion, Y.scale), Y.updateMatrixWorld(true), Y.projectionMatrix.copy(oe.projectionMatrix), Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse), Y.isPerspectiveCamera && (Y.fov = er * 2 * Math.atan(1 / Y.projectionMatrix.elements[5]), Y.zoom = 1);
    }
    this.getCamera = function() {
      return N;
    }, this.getFoveation = function() {
      if (!(u === null && p === null)) return l;
    }, this.setFoveation = function(Y) {
      l = Y, u !== null && (u.fixedFoveation = Y), p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = Y);
    }, this.hasDepthSensing = function() {
      return d.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return d.getMesh(N);
    }, this.getCameraTexture = function(Y) {
      return m[Y];
    };
    let H = null;
    function ae(Y, oe) {
      if (h = oe.getViewerPose(c || o), g = oe, h !== null) {
        let ue = h.views;
        p !== null && (e.setRenderTargetFramebuffer(y, p.framebuffer), e.setRenderTarget(y));
        let De = false;
        ue.length !== N.cameras.length && (N.cameras.length = 0, De = true);
        for (let Ve = 0; Ve < ue.length; Ve++) {
          let rt = ue[Ve], et = null;
          if (p !== null) et = p.getViewport(rt);
          else {
            let W = f.getViewSubImage(u, rt);
            et = W.viewport, Ve === 0 && (e.setRenderTargetTextures(y, W.colorTexture, W.depthStencilTexture), e.setRenderTarget(y));
          }
          let D = O[Ve];
          D === void 0 && (D = new Bt(), D.layers.enable(Ve), D.viewport = new pt(), O[Ve] = D), D.matrix.fromArray(rt.transform.matrix), D.matrix.decompose(D.position, D.quaternion, D.scale), D.projectionMatrix.fromArray(rt.projectionMatrix), D.projectionMatrixInverse.copy(D.projectionMatrix).invert(), D.viewport.set(et.x, et.y, et.width, et.height), Ve === 0 && (N.matrix.copy(D.matrix), N.matrix.decompose(N.position, N.quaternion, N.scale)), De === true && N.cameras.push(D);
        }
        let de = r.enabledFeatures;
        if (de && de.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && x) {
          f = i.getBinding();
          let Ve = f.getDepthInformation(ue[0]);
          Ve && Ve.isValid && Ve.texture && d.init(Ve, r.renderState);
        }
        if (de && de.includes("camera-access") && x) {
          e.state.unbindTexture(), f = i.getBinding();
          for (let Ve = 0; Ve < ue.length; Ve++) {
            let rt = ue[Ve].camera;
            if (rt) {
              let et = m[rt];
              et || (et = new Qr(), m[rt] = et);
              let D = f.getCameraImage(rt);
              et.sourceTexture = D;
            }
          }
        }
      }
      for (let ue = 0; ue < T.length; ue++) {
        let De = S[ue], de = T[ue];
        De !== null && de !== void 0 && de.update(De, oe, c || o);
      }
      H && H(Y, oe), oe.detectedPlanes && i.dispatchEvent({ type: "planesdetected", data: oe }), g = null;
    }
    let Te = new dl();
    Te.setAnimationLoop(ae), this.setAnimationLoop = function(Y) {
      H = Y;
    }, this.dispose = function() {
    };
  }
};
var iv = new Pe(), Nm = new Ge();
Nm.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
function Fm(n, e) {
  function t(d, m) {
    d.matrixAutoUpdate === true && d.updateMatrix(), m.value.copy(d.matrix);
  }
  function i(d, m) {
    m.color.getRGB(d.fogColor.value, sl(n)), m.isFog ? (d.fogNear.value = m.near, d.fogFar.value = m.far) : m.isFogExp2 && (d.fogDensity.value = m.density);
  }
  function r(d, m, _, M, y) {
    m.isNodeMaterial ? m.uniformsNeedUpdate = false : m.isMeshBasicMaterial ? s(d, m) : m.isMeshLambertMaterial ? (s(d, m), m.envMap && (d.envMapIntensity.value = m.envMapIntensity)) : m.isMeshToonMaterial ? (s(d, m), f(d, m)) : m.isMeshPhongMaterial ? (s(d, m), h(d, m), m.envMap && (d.envMapIntensity.value = m.envMapIntensity)) : m.isMeshStandardMaterial ? (s(d, m), u(d, m), m.isMeshPhysicalMaterial && p(d, m, y)) : m.isMeshMatcapMaterial ? (s(d, m), g(d, m)) : m.isMeshDepthMaterial ? s(d, m) : m.isMeshDistanceMaterial ? (s(d, m), x(d, m)) : m.isMeshNormalMaterial ? s(d, m) : m.isLineBasicMaterial ? (o(d, m), m.isLineDashedMaterial && a(d, m)) : m.isPointsMaterial ? l(d, m, _, M) : m.isSpriteMaterial ? c(d, m) : m.isShadowMaterial ? (d.color.value.copy(m.color), d.opacity.value = m.opacity) : m.isShaderMaterial && (m.uniformsNeedUpdate = false);
  }
  function s(d, m) {
    d.opacity.value = m.opacity, m.color && d.diffuse.value.copy(m.color), m.emissive && d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity), m.map && (d.map.value = m.map, t(m.map, d.mapTransform)), m.alphaMap && (d.alphaMap.value = m.alphaMap, t(m.alphaMap, d.alphaMapTransform)), m.bumpMap && (d.bumpMap.value = m.bumpMap, t(m.bumpMap, d.bumpMapTransform), d.bumpScale.value = m.bumpScale, m.side === Nt && (d.bumpScale.value *= -1)), m.normalMap && (d.normalMap.value = m.normalMap, t(m.normalMap, d.normalMapTransform), d.normalScale.value.copy(m.normalScale), m.side === Nt && d.normalScale.value.negate()), m.displacementMap && (d.displacementMap.value = m.displacementMap, t(m.displacementMap, d.displacementMapTransform), d.displacementScale.value = m.displacementScale, d.displacementBias.value = m.displacementBias), m.emissiveMap && (d.emissiveMap.value = m.emissiveMap, t(m.emissiveMap, d.emissiveMapTransform)), m.specularMap && (d.specularMap.value = m.specularMap, t(m.specularMap, d.specularMapTransform)), m.alphaTest > 0 && (d.alphaTest.value = m.alphaTest);
    let _ = e.get(m), M = _.envMap, y = _.envMapRotation;
    M && (d.envMap.value = M, d.envMapRotation.value.setFromMatrix4(iv.makeRotationFromEuler(y)).transpose(), M.isCubeTexture && M.isRenderTargetTexture === false && d.envMapRotation.value.premultiply(Nm), d.reflectivity.value = m.reflectivity, d.ior.value = m.ior, d.refractionRatio.value = m.refractionRatio), m.lightMap && (d.lightMap.value = m.lightMap, d.lightMapIntensity.value = m.lightMapIntensity, t(m.lightMap, d.lightMapTransform)), m.aoMap && (d.aoMap.value = m.aoMap, d.aoMapIntensity.value = m.aoMapIntensity, t(m.aoMap, d.aoMapTransform));
  }
  function o(d, m) {
    d.diffuse.value.copy(m.color), d.opacity.value = m.opacity, m.map && (d.map.value = m.map, t(m.map, d.mapTransform));
  }
  function a(d, m) {
    d.dashSize.value = m.dashSize, d.totalSize.value = m.dashSize + m.gapSize, d.scale.value = m.scale;
  }
  function l(d, m, _, M) {
    d.diffuse.value.copy(m.color), d.opacity.value = m.opacity, d.size.value = m.size * _, d.scale.value = M * 0.5, m.map && (d.map.value = m.map, t(m.map, d.uvTransform)), m.alphaMap && (d.alphaMap.value = m.alphaMap, t(m.alphaMap, d.alphaMapTransform)), m.alphaTest > 0 && (d.alphaTest.value = m.alphaTest);
  }
  function c(d, m) {
    d.diffuse.value.copy(m.color), d.opacity.value = m.opacity, d.rotation.value = m.rotation, m.map && (d.map.value = m.map, t(m.map, d.mapTransform)), m.alphaMap && (d.alphaMap.value = m.alphaMap, t(m.alphaMap, d.alphaMapTransform)), m.alphaTest > 0 && (d.alphaTest.value = m.alphaTest);
  }
  function h(d, m) {
    d.specular.value.copy(m.specular), d.shininess.value = Math.max(m.shininess, 1e-4);
  }
  function f(d, m) {
    m.gradientMap && (d.gradientMap.value = m.gradientMap);
  }
  function u(d, m) {
    d.metalness.value = m.metalness, m.metalnessMap && (d.metalnessMap.value = m.metalnessMap, t(m.metalnessMap, d.metalnessMapTransform)), d.roughness.value = m.roughness, m.roughnessMap && (d.roughnessMap.value = m.roughnessMap, t(m.roughnessMap, d.roughnessMapTransform)), m.envMap && (d.envMapIntensity.value = m.envMapIntensity);
  }
  function p(d, m, _) {
    d.ior.value = m.ior, m.diffuseRoughness > 0 && (d.diffuseRoughness.value = m.diffuseRoughness, m.diffuseRoughnessMap && (d.diffuseRoughnessMap.value = m.diffuseRoughnessMap, t(m.diffuseRoughnessMap, d.diffuseRoughnessMapTransform))), m.sheen > 0 && (d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen), d.sheenRoughness.value = m.sheenRoughness, m.sheenColorMap && (d.sheenColorMap.value = m.sheenColorMap, t(m.sheenColorMap, d.sheenColorMapTransform)), m.sheenRoughnessMap && (d.sheenRoughnessMap.value = m.sheenRoughnessMap, t(m.sheenRoughnessMap, d.sheenRoughnessMapTransform))), m.clearcoat > 0 && (d.clearcoat.value = m.clearcoat, d.clearcoatRoughness.value = m.clearcoatRoughness, m.clearcoatMap && (d.clearcoatMap.value = m.clearcoatMap, t(m.clearcoatMap, d.clearcoatMapTransform)), m.clearcoatRoughnessMap && (d.clearcoatRoughnessMap.value = m.clearcoatRoughnessMap, t(m.clearcoatRoughnessMap, d.clearcoatRoughnessMapTransform)), m.clearcoatNormalMap && (d.clearcoatNormalMap.value = m.clearcoatNormalMap, t(m.clearcoatNormalMap, d.clearcoatNormalMapTransform), d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale), m.side === Nt && d.clearcoatNormalScale.value.negate())), m.dispersion > 0 && (d.dispersion.value = m.dispersion), m.retroreflectivity > 0 && (d.retroreflectivity.value = m.retroreflectivity), m.iridescence > 0 && (d.iridescence.value = m.iridescence, d.iridescenceIOR.value = m.iridescenceIOR, d.iridescenceThicknessMinimum.value = m.iridescenceThicknessMinimum, d.iridescenceThicknessMaximum.value = m.iridescenceThicknessMaximum, m.iridescenceMap && (d.iridescenceMap.value = m.iridescenceMap, t(m.iridescenceMap, d.iridescenceMapTransform)), m.iridescenceThicknessMap && (d.iridescenceThicknessMap.value = m.iridescenceThicknessMap, t(m.iridescenceThicknessMap, d.iridescenceThicknessMapTransform))), m.transmission > 0 && (d.transmission.value = m.transmission, d.transmissionSamplerMap.value = _.texture, d.transmissionSamplerSize.value.set(_.width, _.height), m.transmissionMap && (d.transmissionMap.value = m.transmissionMap, t(m.transmissionMap, d.transmissionMapTransform)), d.thickness.value = m.thickness, m.thicknessMap && (d.thicknessMap.value = m.thicknessMap, t(m.thicknessMap, d.thicknessMapTransform)), d.attenuationDistance.value = m.attenuationDistance, d.attenuationColor.value.copy(m.attenuationColor)), m.anisotropy > 0 && (d.anisotropyVector.value.set(m.anisotropy * Math.cos(m.anisotropyRotation), m.anisotropy * Math.sin(m.anisotropyRotation)), m.anisotropyMap && (d.anisotropyMap.value = m.anisotropyMap, t(m.anisotropyMap, d.anisotropyMapTransform))), d.specularIntensity.value = m.specularIntensity, d.specularColor.value.copy(m.specularColor), m.specularColorMap && (d.specularColorMap.value = m.specularColorMap, t(m.specularColorMap, d.specularColorMapTransform)), m.specularIntensityMap && (d.specularIntensityMap.value = m.specularIntensityMap, t(m.specularIntensityMap, d.specularIntensityMapTransform));
  }
  function g(d, m) {
    m.matcap && (d.matcap.value = m.matcap);
  }
  function x(d, m) {
    let _ = e.get(m).light;
    d.referencePosition.value.setFromMatrixPosition(_.matrixWorld), d.nearDistance.value = _.shadow.camera.near, d.farDistance.value = _.shadow.camera.far;
  }
  return { refreshFogUniforms: i, refreshMaterialUniforms: r };
}
function Um(n, e, t, i) {
  let r = {}, s = {};
  function o(_, M) {
    let y = M.program;
    i.uniformBlockBinding(_, y, r[_.id]);
  }
  function a(_, M) {
    let y = r[_.id];
    y === void 0 && (g(_), y = l(_), r[_.id] = y, _.addEventListener("dispose", d));
    let T = M.program;
    i.updateUBOMapping(_, T);
    let S = e.render.frame;
    s[_.id] !== S && (c(_), s[_.id] = S);
  }
  function l(_) {
    let M = n.createBuffer(), y = _.__size, T = _.usage;
    return n.bindBuffer(n.UNIFORM_BUFFER, M), n.bufferData(n.UNIFORM_BUFFER, y, T), n.bindBuffer(n.UNIFORM_BUFFER, null), M;
  }
  function c(_) {
    let M = r[_.id], y = _.uniforms, T = _.__cache;
    n.bindBuffer(n.UNIFORM_BUFFER, M);
    for (let S = 0, v = y.length; S < v; S++) {
      let E = y[S];
      if (Array.isArray(E)) for (let P = 0, A = E.length; P < A; P++) h(E[P], S, P, T);
      else h(E, S, 0, T);
    }
    n.bindBuffer(n.UNIFORM_BUFFER, null);
  }
  function h(_, M, y, T) {
    if (u(_, M, y, T) === true) {
      let S = _.__offset, v = _.value;
      if (Array.isArray(v)) {
        let E = 0;
        for (let P = 0; P < v.length; P++) {
          let A = v[P], I = x(A, true);
          f(A, _.__data, E), E += I.storage / Float32Array.BYTES_PER_ELEMENT;
        }
      } else f(v, _.__data, 0);
      n.bufferSubData(n.UNIFORM_BUFFER, S, _.__data);
    }
  }
  function f(_, M, y) {
    typeof _ == "number" || typeof _ == "boolean" ? M[y] = _ : _.isMatrix3 ? (M[y] = _.elements[0], M[y + 1] = _.elements[1], M[y + 2] = _.elements[2], M[y + 3] = 0, M[y + 4] = _.elements[3], M[y + 5] = _.elements[4], M[y + 6] = _.elements[5], M[y + 7] = 0, M[y + 8] = _.elements[6], M[y + 9] = _.elements[7], M[y + 10] = _.elements[8], M[y + 11] = 0) : ArrayBuffer.isView(_) ? M.set(_.subarray(0, M.length - y), y) : _.toArray(M, y);
  }
  function u(_, M, y, T) {
    let S = _.value, v = M + "_" + y;
    if (Array.isArray(S)) {
      T[v] === void 0 && (T[v] = []);
      let E = T[v], P = false;
      for (let A = 0; A < S.length; A++) p(S[A], E, A) === true && (P = true);
      return P;
    }
    return p(S, T, v);
  }
  function p(_, M, y) {
    if (M[y] === void 0) return typeof _ == "number" || typeof _ == "boolean" ? M[y] = _ : ArrayBuffer.isView(_) ? M[y] = _.slice() : M[y] = _.clone(), true;
    {
      let T = M[y];
      if (typeof _ == "number" || typeof _ == "boolean") {
        if (T !== _) return M[y] = _, true;
      } else {
        if (ArrayBuffer.isView(_)) return true;
        if (T.equals(_) === false) return T.copy(_), true;
      }
    }
    return false;
  }
  function g(_) {
    let M = _.uniforms, y = 0, T = 16;
    for (let v = 0, E = M.length; v < E; v++) {
      let P = Array.isArray(M[v]) ? M[v] : [M[v]];
      for (let A = 0, I = P.length; A < I; A++) {
        let O = P[A], N = Array.isArray(O.value) ? O.value : [O.value], B = Array.isArray(M[v]) || Array.isArray(O.value), z = y;
        for (let k = 0, ie = N.length; k < ie; k++) {
          let q = N[k], ne = x(q, B), H = y % T, ae = H % ne.boundary, Te = H + ae;
          y += ae, Te !== 0 && T - Te < ne.storage && (y += T - Te), k === 0 && (z = y), y += ne.storage;
        }
        let Z = O.type === "int" ? Int32Array : O.type === "uint" ? Uint32Array : Float32Array;
        O.__data = new Z((y - z) / Float32Array.BYTES_PER_ELEMENT), O.__offset = z;
      }
    }
    let S = y % T;
    return S > 0 && (y += T - S), _.__size = y, _.__cache = {}, this;
  }
  function x(_, M) {
    let y = { boundary: 0, storage: 0 };
    return typeof _ == "number" || typeof _ == "boolean" ? (y.boundary = 4, y.storage = 4) : _.isVector2 ? (y.boundary = 8, y.storage = 8) : _.isVector3 || _.isColor ? (y.boundary = 16, y.storage = 12) : _.isVector4 ? (y.boundary = 16, y.storage = 16) : _.isMatrix3 ? (y.boundary = 16, y.storage = 48) : _.isMatrix4 ? (y.boundary = 16, y.storage = 64) : _.isTexture ? Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(_) ? (y.boundary = 16, y.storage = _.byteLength) : Ie("WebGLRenderer: Unsupported uniform value type.", _), M === true && (y.boundary = 16, y.storage = Math.ceil(y.storage / 16) * 16), y;
  }
  function d(_) {
    let M = _.target;
    M.removeEventListener("dispose", d), n.deleteBuffer(r[M.id]), delete r[M.id], delete s[M.id];
  }
  function m() {
    for (let _ in r) n.deleteBuffer(r[_]);
    r = {}, s = {};
  }
  return { bind: o, update: a, dispose: m };
}
var nv = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]), dn = null;
function Om() {
  return dn === null && (dn = new Kr(nv, 16, 16, Ii, Dt), dn.name = "DFG_LUT", dn.minFilter = qt, dn.magFilter = qt, dn.wrapS = Ci, dn.wrapT = Ci, dn.generateMipmaps = false, dn.needsUpdate = true), dn;
}
var To = class {
  constructor(e = {}) {
    let { canvas: t = tu(), context: i = null, depth: r = true, stencil: s = false, alpha: o = false, antialias: a = false, premultipliedAlpha: l = true, preserveDrawingBuffer: c = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: f = false, reversedDepthBuffer: u = false, outputBufferType: p = Yt } = e;
    this.isWebGLRenderer = true;
    let g;
    if (i !== null) {
      if (typeof WebGLRenderingContext < "u" && i instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      g = i.getContextAttributes().alpha;
    } else g = o;
    let x = p, d = /* @__PURE__ */ new Set([Tr, wr, Er]), m = /* @__PURE__ */ new Set([Yt, si, mn, Yi, yr, Sr]), _ = new Uint32Array(4), M = new Int32Array(4), y = { textures: [], min: [], max: [], resolution: [], intensity: [] }, T = null, S = null, v = [], E = [], P = null;
    this.domElement = t, this.debug = { checkShaderErrors: true, diagnostics: { keywords: false }, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = Si, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    let A = this, I = false, O = null, N = null, B = null, z = null;
    this._outputColorSpace = kt;
    let Z = 0, k = 0, ie = null, q = -1, ne = null, H = new pt(), ae = new pt(), Te = null, Y = new ve(0), oe = 0, ue = t.width, De = t.height, de = 1, ze = null, bt = null, Ve = new pt(0, 0, ue, De), rt = new pt(0, 0, ue, De), et = false, D = new ji(), W = new Fa(), J = false, se = false, j = new Pe(), Ne = new C(), we = new pt(), qe = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, it = false;
    function xt() {
      return ie === null ? de : 1;
    }
    let F = i;
    function Ut(w, U) {
      return t.getContext(w, U);
    }
    let dt, Rt, ge, Vt, Je, tt, R, b, G, le, re, xe, Me, ee, te, _e, Ue, L, Q, ce, pe, be, Re;
    try {
      let w = { alpha: true, depth: r, stencil: s, antialias: a, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: f };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${"188"}`), t.addEventListener("webglcontextlost", lt, false), t.addEventListener("webglcontextrestored", We, false), t.addEventListener("webglcontextcreationerror", Ce, false), F === null) {
        let U = "webgl2";
        if (F = Ut(U, w), F === null) throw Ut(U) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
      }
      $e();
    } catch (w) {
      throw t.removeEventListener("webglcontextlost", lt, false), t.removeEventListener("webglcontextrestored", We, false), t.removeEventListener("webglcontextcreationerror", Ce, false), ft("WebGLRenderer: " + w.message), w;
    }
    function $e() {
      dt = new Yd(F), dt.init(), pe = new Im(F, dt), Rt = new Hd(F, dt, e, pe), ge = new Lm(F, dt), Rt.reversedDepthBuffer && u && ge.buffers.depth.setReversed(true), N = F.createFramebuffer(), B = F.createFramebuffer(), z = F.createFramebuffer(), Vt = new Jd(F), Je = new Mm(), tt = new Dm(F, dt, ge, Je, Rt, pe, Vt), R = new qd(A), b = new ju(F), be = new zd(F, b), G = new Kd(F, b, Vt, be), le = new Qd(F, G, b, be, Vt), L = new $d(F, Rt, tt), te = new Gd(Je), re = new _m(A, R, dt, Rt, be, te), xe = new Fm(A, Je), Me = new bm(), ee = new Tm(dt), Ue = new Bd(A, R, ge, le, g, l), _e = new Pm(A, le, Rt), Re = new Um(F, Vt, Rt, ge), Q = new kd(F, dt, Vt), ce = new Zd(F, dt, Vt), Vt.programs = re.programs, A.capabilities = Rt, A.extensions = dt, A.properties = Je, A.renderLists = Me, A.shadowMap = _e, A.state = ge, A.info = Vt;
    }
    x !== Yt && (P = new jd(x, t.width, t.height, a, r, s));
    let he = new Sl(A, F);
    this.xr = he, this.getContext = function() {
      return F;
    }, this.getContextAttributes = function() {
      return F.getContextAttributes();
    }, this.forceContextLoss = function() {
      let w = dt.get("WEBGL_lose_context");
      w && w.loseContext();
    }, this.forceContextRestore = function() {
      let w = dt.get("WEBGL_lose_context");
      w && w.restoreContext();
    }, this.getPixelRatio = function() {
      return de;
    }, this.setPixelRatio = function(w) {
      w === void 0 || w === de || (de = w, this.setSize(ue, De, false));
    }, this.getSize = function(w) {
      return w.set(ue, De);
    }, this.setSize = function(w, U, K = true) {
      if (he.isPresenting) {
        Ie("WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      ue = w, De = U, t.width = Math.floor(w * de), t.height = Math.floor(U * de), K === true && (t.style.width = w + "px", t.style.height = U + "px"), P !== null && P.setSize(t.width, t.height), this.setViewport(0, 0, w, U);
    }, this.getDrawingBufferSize = function(w) {
      return w.set(ue * de, De * de).floor();
    }, this.setDrawingBufferSize = function(w, U, K) {
      ue = w, De = U, de = K, t.width = Math.floor(w * K), t.height = Math.floor(U * K), P !== null && P.setSize(t.width, t.height), this.setViewport(0, 0, w, U);
    }, this.setEffects = function(w) {
      if (x === Yt) {
        ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
        return;
      }
      if (w) {
        for (let U = 0; U < w.length; U++) if (w[U].isOutputPass === true) {
          Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
          break;
        }
      }
      P.setEffects(w || []);
    }, this.getCurrentViewport = function(w) {
      return w.copy(H);
    }, this.getViewport = function(w) {
      return w.copy(Ve);
    }, this.setViewport = function(w, U, K, V) {
      w.isVector4 ? Ve.set(w.x, w.y, w.z, w.w) : Ve.set(w, U, K, V), ge.viewport(H.copy(Ve).multiplyScalar(xt()).round());
    }, this.getScissor = function(w) {
      return w.copy(rt);
    }, this.setScissor = function(w, U, K, V) {
      w.isVector4 ? rt.set(w.x, w.y, w.z, w.w) : rt.set(w, U, K, V), ge.scissor(ae.copy(rt).multiplyScalar(xt()).round());
    }, this.getScissorTest = function() {
      return et;
    }, this.setScissorTest = function(w) {
      ge.setScissorTest(et = w);
    }, this.setOpaqueSort = function(w) {
      ze = w;
    }, this.setTransparentSort = function(w) {
      bt = w;
    }, this.getClearColor = function(w) {
      return w.copy(Ue.getClearColor());
    }, this.setClearColor = function() {
      Ue.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Ue.getClearAlpha();
    }, this.setClearAlpha = function() {
      Ue.setClearAlpha(...arguments);
    }, this.clear = function(w = true, U = true, K = true) {
      let V = 0;
      if (w) {
        let X = false;
        if (ie !== null) {
          let ye = ie.texture.format;
          X = d.has(ye);
        }
        if (X) {
          let ye = ie.texture.type, Oe = m.has(ye), Se = Ue.getClearColor(), Le = Ue.getClearAlpha(), Ye = Se.r, je = Se.g, vt = Se.b;
          Oe ? (_[0] = Ye, _[1] = je, _[2] = vt, _[3] = Le, F.clearBufferuiv(F.COLOR, 0, _)) : (M[0] = Ye, M[1] = je, M[2] = vt, M[3] = Le, F.clearBufferiv(F.COLOR, 0, M));
        } else V |= F.COLOR_BUFFER_BIT;
      }
      U && (V |= F.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(true)), K && (V |= F.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), V !== 0 && F.clear(V);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.setNodesHandler = function(w) {
      w.setRenderer(this), O = w;
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", lt, false), t.removeEventListener("webglcontextrestored", We, false), t.removeEventListener("webglcontextcreationerror", Ce, false), P !== null && P.dispose(), Ue.dispose(), Me.dispose(), ee.dispose(), tt.dispose(), Je.dispose(), R.dispose(), le.dispose(), G.dispose(), be.dispose(), Re.dispose(), re.dispose(), he.dispose(), he.removeEventListener("sessionstart", fh), he.removeEventListener("sessionend", ph), qn.stop();
    };
    function lt(w) {
      w.preventDefault(), sc("WebGLRenderer: Context Lost."), I = true;
    }
    function We() {
      sc("WebGLRenderer: Context Restored."), I = false;
      let w = Vt.autoReset, U = _e.enabled, K = _e.autoUpdate, V = _e.needsUpdate, X = _e.type;
      $e(), Vt.autoReset = w, _e.enabled = U, _e.autoUpdate = K, _e.needsUpdate = V, _e.type = X;
    }
    function Ce(w) {
      ft("WebGLRenderer: A WebGL context could not be created. Reason: ", w.statusMessage);
    }
    function ut(w) {
      let U = w.target;
      U.removeEventListener("dispose", ut), Kt(U);
    }
    function Kt(w) {
      Xi(w), Je.remove(w);
    }
    function Xi(w) {
      let U = Je.get(w).programs;
      U !== void 0 && (U.forEach(function(K) {
        re.releaseProgram(K);
      }), (w.isShaderMaterial || w.isNodeMaterial) && re.releaseShaderCache(w));
    }
    this.renderBufferDirect = function(w, U, K, V, X, ye) {
      U === null && (U = qe);
      let Oe = X.isMesh && X.matrixWorld.determinantAffine() < 0, Se = a0(w, U, K, V, X);
      ge.setMaterial(V, Oe);
      let Le = K.index, Ye = 1;
      if (V.wireframe === true) {
        if (Le = G.getWireframeAttribute(K), Le === void 0) return;
        Ye = 2;
      }
      let je = K.drawRange, vt = K.attributes.position, He = je.start * Ye, mt = (je.start + je.count) * Ye;
      ye !== null && (He = Math.max(He, ye.start * Ye), mt = Math.min(mt, (ye.start + ye.count) * Ye)), Le !== null ? (He = Math.max(He, 0), mt = Math.min(mt, Le.count)) : vt != null && (He = Math.max(He, 0), mt = Math.min(mt, vt.count));
      let Wt = mt - He;
      if (Wt < 0 || Wt === 1 / 0) return;
      be.setup(X, V, Se, K, Le);
      let Lt, Ct = Q;
      if (Le !== null && (Lt = b.get(Le), Ct = ce, Ct.setIndex(Lt)), X.isMesh) V.wireframe === true ? (ge.setLineWidth(V.wireframeLinewidth * xt()), Ct.setMode(F.LINES)) : Ct.setMode(F.TRIANGLES);
      else if (X.isLine) {
        let ui = V.linewidth;
        ui === void 0 && (ui = 1), ge.setLineWidth(ui * xt()), X.isLineSegments ? Ct.setMode(F.LINES) : X.isLineLoop ? Ct.setMode(F.LINE_LOOP) : Ct.setMode(F.LINE_STRIP);
      } else X.isPoints ? Ct.setMode(F.POINTS) : X.isSprite && Ct.setMode(F.TRIANGLES);
      if (X.isBatchedMesh) if (dt.get("WEBGL_multi_draw")) Ct.renderMultiDraw(X._multiDrawStarts, X._multiDrawCounts, X._multiDrawCount);
      else {
        let ui = X._multiDrawStarts, Be = X._multiDrawCounts, yi = X._multiDrawCount, Et = Le ? b.get(Le).bytesPerElement : 1, Yn = Je.get(V).currentProgram.getUniforms();
        for (let fi = 0; fi < yi; fi++) Yn.setValue(F, "_gl_DrawID", fi), Ct.render(ui[fi] / Et, Be[fi]);
      }
      else if (X.isInstancedMesh) Ct.renderInstances(He, Wt, X.count);
      else if (K.isInstancedBufferGeometry) {
        let ui = K._maxInstanceCount !== void 0 ? K._maxInstanceCount : 1 / 0, Be = Math.min(K.instanceCount, ui);
        Ct.renderInstances(He, Wt, Be);
      } else Ct.render(He, Wt);
    };
    function uh(w, U, K, V) {
      O !== null && w.isNodeMaterial && O.setObject(V, w), J === true && te.setState(w, K, false), w.transparent === true && w.side === Pt && w.forceSinglePass === false ? (w.side = Nt, w.needsUpdate = true, vs(w, U, V), w.side = Bi, w.needsUpdate = true, vs(w, U, V), w.side = Pt) : vs(w, U, V);
    }
    this.compile = function(w, U, K = null) {
      K === null && (K = w), O !== null && O.renderStart(w, U, K), S = ee.get(K), S.init(U), E.push(S), K.traverseVisible(function(X) {
        X.isLight && X.layers.test(U.layers) && (S.pushLight(X), X.castShadow && S.pushShadow(X));
      }), w !== K && w.traverseVisible(function(X) {
        X.isLight && X.layers.test(U.layers) && (S.pushLight(X), X.castShadow && S.pushShadow(X));
      }), S.setupLights(), O !== null && O.updateLights(S.state.lightsArray), se = this.localClippingEnabled, J = te.init(this.clippingPlanes, se), J === true && te.setGlobalState(this.clippingPlanes, U), O !== null && _e.render(S.state.shadowsArray, K, U);
      let V = /* @__PURE__ */ new Set();
      return w.traverse(function(X) {
        if (!(X.isMesh || X.isPoints || X.isLine || X.isSprite)) return;
        let ye = X.material;
        if (ye) if (Array.isArray(ye)) for (let Oe = 0; Oe < ye.length; Oe++) {
          let Se = ye[Oe];
          uh(Se, K, U, X), V.add(Se);
        }
        else uh(ye, K, U, X), V.add(ye);
      }), S = E.pop(), O !== null && O.renderEnd(), V;
    }, this.compileAsync = function(w, U, K = null) {
      let V = this.compile(w, U, K);
      return new Promise((X) => {
        function ye() {
          if (V.forEach(function(Oe) {
            let Le = Je.get(Oe).currentProgram;
            (Le === void 0 || Le.isReady()) && V.delete(Oe);
          }), V.size === 0) {
            X(w);
            return;
          }
          setTimeout(ye, 10);
        }
        dt.get("KHR_parallel_shader_compile") !== null ? ye() : setTimeout(ye, 10);
      });
    };
    let $l = null;
    function s0(w) {
      $l && $l(w);
    }
    function fh() {
      qn.stop();
    }
    function ph() {
      qn.start();
    }
    let qn = new dl();
    qn.setAnimationLoop(s0), typeof self < "u" && qn.setContext(self), this.setAnimationLoop = function(w) {
      $l = w, he.setAnimationLoop(w), w === null ? qn.stop() : qn.start();
    }, he.addEventListener("sessionstart", fh), he.addEventListener("sessionend", ph), this.render = function(w, U) {
      if (U !== void 0 && U.isCamera !== true) {
        ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (I === true) return;
      O !== null && O.renderStart(w, U);
      let K = he.enabled === true && he.isPresenting === true, V = P !== null && (ie === null || K) && P.begin(A, ie);
      if (w.matrixWorldAutoUpdate === true && w.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === true && U.updateMatrixWorld(), he.enabled === true && he.isPresenting === true && (P === null || P.isCompositing() === false) && (he.cameraAutoUpdate === true && he.updateCamera(U), U = he.getCamera()), w.isScene === true && w.onBeforeRender(A, w, U, ie), S = ee.get(w, E.length), S.init(U), S.state.textureUnits = tt.getTextureUnits(), E.push(S), j.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), U.isArrayCamera ? W.setFromArrayCamera(U) : D.setFromProjectionMatrix(j, ai, U.reversedDepth), se = this.localClippingEnabled, J = te.init(this.clippingPlanes, se), T = Me.get(w, v.length), T.init(), v.push(T), this.info.render.frame++, he.enabled === true && he.isPresenting === true) {
        let Oe = A.xr.getDepthSensingMesh();
        Oe !== null && Ql(Oe, U, -1 / 0, A.sortObjects);
      }
      Ql(w, U, 0, A.sortObjects), T.finish(), O !== null && O.updateLights(S.state.lightsArray), A.sortObjects === true && T.sort(ze, bt), it = he.enabled === false || he.isPresenting === false || he.hasDepthSensing() === false, it && Ue.addToRenderList(T, w), this.info.autoReset === true && this.info.reset(), J === true && te.beginShadows();
      let X = S.state.shadowsArray;
      if (_e.render(X, w, U), J === true && te.endShadows(), (V && P.hasRenderPass()) === false) {
        let Oe = T.opaque, Se = T.transmissive;
        if (S.setupLights(), U.isArrayCamera) {
          let Le = U.cameras;
          if (Se.length > 0) for (let Ye = 0, je = Le.length; Ye < je; Ye++) {
            let vt = Le[Ye];
            mh(Oe, Se, w, vt);
          }
          it && Ue.render(w);
          for (let Ye = 0, je = Le.length; Ye < je; Ye++) {
            let vt = Le[Ye];
            dh(T, w, vt, vt.viewport);
          }
        } else Se.length > 0 && mh(Oe, Se, w, U), it && Ue.render(w), dh(T, w, U);
      }
      ie !== null && k === 0 && (tt.updateMultisampleRenderTarget(ie), tt.updateRenderTargetMipmap(ie)), V && P.end(A), w.isScene === true && w.onAfterRender(A, w, U), be.resetDefaultState(), q = -1, ne = null, E.pop(), E.length > 0 ? (S = E[E.length - 1], tt.setTextureUnits(S.state.textureUnits), J === true && te.setGlobalState(A.clippingPlanes, S.state.camera)) : S = null, v.pop(), v.length > 0 ? T = v[v.length - 1] : T = null, O !== null && O.renderEnd();
    };
    function Ql(w, U, K, V) {
      if (w.visible === false) return;
      if (w.layers.test(U.layers)) {
        if (w.isGroup) K = w.renderOrder;
        else if (w.isLOD) w.autoUpdate === true && w.update(U);
        else if (w.isLight) S.pushLight(w), w.castShadow && S.pushShadow(w);
        else if (w.isSprite) {
          let Oe = U.isArrayCamera ? W : D;
          if (!w.frustumCulled || w.intersectsFrustum(Oe)) {
            V && we.setFromMatrixPosition(w.matrixWorld).applyMatrix4(j);
            let Se = le.update(w), Le = w.material;
            Le.visible && T.push(w, Se, Le, K, we.z, null, U);
          }
        } else if (w.isMesh || w.isLine || w.isPoints) {
          let Oe = U.isArrayCamera ? W : D;
          if (!w.frustumCulled || w.intersectsFrustum(Oe)) {
            let Se = le.update(w), Le = w.material;
            if (V && (w.boundingSphere !== void 0 ? (w.boundingSphere === null && w.computeBoundingSphere(), we.copy(w.boundingSphere.center)) : (Se.boundingSphere === null && Se.computeBoundingSphere(), we.copy(Se.boundingSphere.center)), we.applyMatrix4(w.matrixWorld).applyMatrix4(j)), Array.isArray(Le)) {
              let Ye = Se.groups;
              for (let je = 0, vt = Ye.length; je < vt; je++) {
                let He = Ye[je], mt = Le[He.materialIndex];
                mt && mt.visible && T.push(w, Se, mt, K, we.z, He, U);
              }
            } else Le.visible && T.push(w, Se, Le, K, we.z, null, U);
          }
        }
      }
      let ye = w.children;
      for (let Oe = 0, Se = ye.length; Oe < Se; Oe++) Ql(ye[Oe], U, K, V);
    }
    function dh(w, U, K, V) {
      let { opaque: X, transmissive: ye, transparent: Oe } = w;
      S.setupLightsView(K), J === true && te.setGlobalState(A.clippingPlanes, K), V && ge.viewport(H.copy(V)), X.length > 0 && Oo(X, U, K), ye.length > 0 && Oo(ye, U, K), Oe.length > 0 && Oo(Oe, U, K), ge.buffers.depth.setTest(true), ge.buffers.depth.setMask(true), ge.buffers.color.setMask(true), ge.setPolygonOffset(false);
    }
    function mh(w, U, K, V) {
      if ((K.isScene === true ? K.overrideMaterial : null) !== null) return;
      if (S.state.transmissionRenderTarget[V.id] === void 0) {
        let He = dt.has("EXT_color_buffer_half_float") || dt.has("EXT_color_buffer_float");
        S.state.transmissionRenderTarget[V.id] = new Ft(1, 1, { generateMipmaps: true, type: He ? Dt : Yt, minFilter: pi, samples: Math.max(4, Rt.samples), stencilBuffer: s, resolveDepthBuffer: false, resolveStencilBuffer: false, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, colorSpace: st.workingColorSpace });
      }
      let ye = S.state.transmissionRenderTarget[V.id], Oe = V.viewport || H;
      ye.setSize(Oe.z * A.transmissionResolutionScale, Oe.w * A.transmissionResolutionScale);
      let Se = A.getRenderTarget(), Le = A.getActiveCubeFace(), Ye = A.getActiveMipmapLevel();
      A.setRenderTarget(ye), A.getClearColor(Y), oe = A.getClearAlpha(), oe < 1 && A.setClearColor(16777215, 0.5), A.clear(), it && Ue.render(K);
      let je = A.toneMapping;
      A.toneMapping = Si;
      let vt = V.viewport;
      if (V.viewport !== void 0 && (V.viewport = void 0), S.setupLightsView(V), J === true && te.setGlobalState(A.clippingPlanes, V), Oo(w, K, V), tt.updateMultisampleRenderTarget(ye), tt.updateRenderTargetMipmap(ye), dt.has("WEBGL_multisampled_render_to_texture") === false) {
        let He = false;
        for (let mt = 0, Wt = U.length; mt < Wt; mt++) {
          let Lt = U[mt], { object: Ct, geometry: ui, material: Be, group: yi } = Lt;
          if (Be.side === Pt && Ct.layers.test(V.layers)) {
            let Et = Be.side;
            Be.side = Nt, Be.needsUpdate = true, gh(Ct, K, V, ui, Be, yi), Be.side = Et, Be.needsUpdate = true, He = true;
          }
        }
        He === true && (tt.updateMultisampleRenderTarget(ye), tt.updateRenderTargetMipmap(ye));
      }
      A.setRenderTarget(Se, Le, Ye), A.setClearColor(Y, oe), vt !== void 0 && (V.viewport = vt), A.toneMapping = je;
    }
    function Oo(w, U, K) {
      let V = U.isScene === true ? U.overrideMaterial : null;
      for (let X = 0, ye = w.length; X < ye; X++) {
        let Oe = w[X], { object: Se, geometry: Le, group: Ye } = Oe, je = Oe.material;
        je.allowOverride === true && V !== null && (je = V), Se.layers.test(K.layers) && gh(Se, U, K, Le, je, Ye);
      }
    }
    function gh(w, U, K, V, X, ye) {
      O !== null && X.isNodeMaterial && O.setObject(w, X), w.onBeforeRender(A, U, K, V, X, ye), w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse, w.matrixWorld), w.normalMatrix.getNormalMatrix(w.modelViewMatrix), X.onBeforeRender(A, U, K, V, w, ye), X.transparent === true && X.side === Pt && X.forceSinglePass === false ? (X.side = Nt, X.needsUpdate = true, A.renderBufferDirect(K, U, V, X, w, ye), X.side = Bi, X.needsUpdate = true, A.renderBufferDirect(K, U, V, X, w, ye), X.side = Pt) : A.renderBufferDirect(K, U, V, X, w, ye), w.onAfterRender(A, U, K, V, X, ye);
    }
    function xh(w) {
      let U = 0;
      for (let K of w) K.texture !== null && U++;
      return U;
    }
    function vs(w, U, K) {
      U.isScene !== true && (U = qe);
      let V = Je.get(w), X = S.state.lights, ye = S.state.shadowsArray, Oe = X.state.version, Se = re.getParameters(w, X.state, ye, U, K, S.state.lightProbeGridArray), Le = re.getProgramCacheKey(Se), Ye = V.programs;
      V.environment = w.isMeshStandardMaterial || w.isMeshLambertMaterial || w.isMeshPhongMaterial ? U.environment : null, V.fog = U.fog;
      let je = w.isMeshStandardMaterial || w.isMeshLambertMaterial && !w.envMap || w.isMeshPhongMaterial && !w.envMap;
      V.envMap = R.get(w.envMap || V.environment, je), V.envMapRotation = V.environment !== null && w.envMap === null ? U.environmentRotation : w.envMapRotation, Ye === void 0 && (w.addEventListener("dispose", ut), Ye = /* @__PURE__ */ new Map(), V.programs = Ye, V.programVariants = /* @__PURE__ */ new Map());
      let vt = Ye.get(Le);
      if (vt !== void 0) {
        if (V.currentProgram === vt && V.lightsStateVersion === Oe) return _h(w, Se), vt;
      } else Se.uniforms = re.getUniforms(w), O !== null && w.isNodeMaterial && O.build(w, K, Se), w.onBeforeCompile(Se, A), vt = re.acquireProgram(Se, Le), Ye.set(Le, vt), V.uniforms = Se.uniforms;
      let He = V.uniforms;
      return (!w.isShaderMaterial && !w.isRawShaderMaterial || w.clipping === true) && (He.clippingPlanes = te.uniform), _h(w, Se), V.needsLights = c0(w), V.lightsStateVersion = Oe, V.needsLights && (He.ambientLightColor.value = X.state.ambient, He.sunLights.value = X.state.sun, He.sunLightShadows.value = X.state.sunShadow, He.directionalLights.value = X.state.directional, He.directionalLightShadows.value = X.state.directionalShadow, He.spotLights.value = X.state.spot, He.spotLightShadows.value = X.state.spotShadow, He.rectAreaLights.value = X.state.rectArea, He.ltc_1.value = X.state.rectAreaLTC1, He.ltc_2.value = X.state.rectAreaLTC2, He.pointLights.value = X.state.point, He.pointLightShadows.value = X.state.pointShadow, He.hemisphereLights.value = X.state.hemi, He.sunShadowMatrix.value = X.state.sunShadowMatrix, He.sunShadowCascade.value = X.state.sunShadowCascade, He.directionalShadowMatrix.value = X.state.directionalShadowMatrix, He.spotLightMatrix.value = X.state.spotLightMatrix, He.spotLightMap.value = X.state.spotLightMap, He.pointShadowMatrix.value = X.state.pointShadowMatrix), V.numLightProbeGrids = xh(S.state.lightProbeGridArray), V.currentProgram = vt, V.uniformsList = null, vt;
    }
    function o0(w, U, K, V, X) {
      let ye = Je.get(w), Oe = ye.currentProgram.id + "," + V + "," + X, Se = ye.programVariants.get(Oe);
      return Se === void 0 ? (Se = vs(w, U, K), ye.programVariants.set(Oe, Se)) : (ye.currentProgram = Se, ye.uniformsList = null, ye.outputColorSpace = V, ye.toneMapping = X), Se;
    }
    function vh(w) {
      if (w.uniformsList === null) {
        let U = w.currentProgram.getUniforms();
        w.uniformsList = Vn.seqWithValue(U.seq, w.uniforms);
      }
      return w.uniformsList;
    }
    function _h(w, U) {
      let K = Je.get(w);
      K.outputColorSpace = U.outputColorSpace, K.batching = U.batching, K.batchingColor = U.batchingColor, K.instancing = U.instancing, K.instancingColor = U.instancingColor, K.instancingMorph = U.instancingMorph, K.skinning = U.skinning, K.morphTargets = U.morphTargets, K.morphNormals = U.morphNormals, K.morphColors = U.morphColors, K.morphTargetsCount = U.morphTargetsCount, K.numClippingPlanes = U.numClippingPlanes, K.numIntersection = U.numClipIntersection, K.vertexAlphas = U.vertexAlphas, K.vertexTangents = U.vertexTangents, K.toneMapping = U.toneMapping;
    }
    function a0(w, U, K, V, X) {
      U.isScene !== true && (U = qe), tt.resetTextureUnits();
      let ye = U.fog, Oe = V.isMeshStandardMaterial || V.isMeshLambertMaterial || V.isMeshPhongMaterial ? U.environment : null, Se = ie === null ? A.outputColorSpace : ie.isXRRenderTarget === true ? ie.texture.colorSpace : st.workingColorSpace, Le = V.isMeshStandardMaterial || V.isMeshLambertMaterial && !V.envMap || V.isMeshPhongMaterial && !V.envMap, Ye = R.get(V.envMap || Oe, Le), je = V.vertexColors === true && !!K.attributes.color && K.attributes.color.itemSize === 4, vt = !!K.attributes.tangent && (!!V.normalMap || V.anisotropy > 0), He = !!K.morphAttributes.position, mt = !!K.morphAttributes.normal, Wt = !!K.morphAttributes.color, Lt = Si;
      V.toneMapped && (ie === null || ie.isXRRenderTarget === true) && (Lt = A.toneMapping);
      let Ct = K.morphAttributes.position || K.morphAttributes.normal || K.morphAttributes.color, ui = Ct !== void 0 ? Ct.length : 0, Be = Je.get(V), yi = S.state.lights;
      if (J === true && (se === true || w !== ne)) {
        let It = w === ne && V.id === q;
        te.setState(V, w, It);
      }
      let Et = false, Yn = false;
      V.version === Be.__version ? Be.needsLights && Be.lightsStateVersion !== yi.state.version || X.isBatchedMesh && Be.batching === false || !X.isBatchedMesh && Be.batching === true || X.isBatchedMesh && Be.batchingColor === true && X._colorsTexture === null || X.isBatchedMesh && Be.batchingColor === false && X._colorsTexture !== null || X.isInstancedMesh && Be.instancing === false || !X.isInstancedMesh && Be.instancing === true || X.isSkinnedMesh && Be.skinning === false || !X.isSkinnedMesh && Be.skinning === true || X.isInstancedMesh && Be.instancingColor === true && X.instanceColor === null || X.isInstancedMesh && Be.instancingColor === false && X.instanceColor !== null || X.isInstancedMesh && Be.instancingMorph === true && X.morphTexture === null || X.isInstancedMesh && Be.instancingMorph === false && X.morphTexture !== null || Be.envMap !== Ye || V.fog === true && Be.fog !== ye || Be.numClippingPlanes !== void 0 && (Be.numClippingPlanes !== te.numPlanes || Be.numIntersection !== te.numIntersection) || Be.vertexAlphas !== je || Be.vertexTangents !== vt || Be.morphTargets !== He || Be.morphNormals !== mt || Be.morphColors !== Wt || Be.morphTargetsCount !== ui || Be.numLightProbeGrids !== xh(S.state.lightProbeGridArray) ? Et = true : (Be.outputColorSpace !== Se || Be.toneMapping !== Lt) && (Yn = true) : (Et = true, Be.__version = V.version);
      let fi = Be.currentProgram;
      (Et === true || Yn === true) && (fi = Yn === true ? o0(V, U, X, Se, Lt) : vs(V, U, X), O && V.isNodeMaterial && O.onUpdateProgram(V, fi, Be));
      let Bo = false, Tn = false, Kn = false, St = fi.getUniforms(), ri = Be.uniforms;
      if (ge.useProgram(fi.program) && (Bo = true, Tn = true, Kn = true), V.id !== q && (q = V.id, Tn = true), Bo || ne !== w) {
        ge.buffers.depth.getReversed() && w.reversedDepth !== true && (w._reversedDepth = true, w.updateProjectionMatrix()), St.setValue(F, "projectionMatrix", w.projectionMatrix), St.setValue(F, "viewMatrix", w.matrixWorldInverse);
        let jt = St.map.cameraPosition;
        jt !== void 0 && jt.setValue(F, Ne.setFromMatrixPosition(w.matrixWorld)), Rt.logarithmicDepthBuffer && St.setValue(F, "logDepthBufFC", 2 / (Math.log(w.far + 1) / Math.LN2)), (V.isMeshPhongMaterial || V.isMeshToonMaterial || V.isMeshLambertMaterial || V.isMeshBasicMaterial || V.isMeshStandardMaterial || V.isShaderMaterial) && St.setValue(F, "isOrthographic", w.isOrthographicCamera === true), ne !== w && (ne = w, Tn = true, Kn = true);
      }
      if (Be.needsLights && (yi.state.sunShadowMap.length > 0 && St.setValue(F, "sunShadowMap", yi.state.sunShadowMap, tt), yi.state.directionalShadowMap.length > 0 && St.setValue(F, "directionalShadowMap", yi.state.directionalShadowMap, tt), yi.state.spotShadowMap.length > 0 && St.setValue(F, "spotShadowMap", yi.state.spotShadowMap, tt), yi.state.pointShadowMap.length > 0 && St.setValue(F, "pointShadowMap", yi.state.pointShadowMap, tt)), X.isSkinnedMesh) {
        St.setOptional(F, X, "bindMatrix"), St.setOptional(F, X, "bindMatrixInverse");
        let It = X.skeleton;
        It && (It.boneTexture === null && It.computeBoneTexture(), St.setValue(F, "boneTexture", It.boneTexture, tt));
      }
      X.isBatchedMesh && (St.setOptional(F, X, "batchingTexture"), St.setValue(F, "batchingTexture", X._matricesTexture, tt), St.setOptional(F, X, "batchingIdTexture"), St.setValue(F, "batchingIdTexture", X._indirectTexture, tt), St.setOptional(F, X, "batchingColorTexture"), X._colorsTexture !== null && St.setValue(F, "batchingColorTexture", X._colorsTexture, tt));
      let qi = K.morphAttributes;
      if ((qi.position !== void 0 || qi.normal !== void 0 || qi.color !== void 0) && L.update(X, K, fi), (Tn || Be.receiveShadow !== X.receiveShadow) && (Be.receiveShadow = X.receiveShadow, St.setValue(F, "receiveShadow", X.receiveShadow)), (V.isMeshStandardMaterial || V.isMeshLambertMaterial || V.isMeshPhongMaterial) && V.envMap === null && U.environment !== null && (ri.envMapIntensity.value = U.environmentIntensity), ri.dfgLUT !== void 0 && (ri.dfgLUT.value = Om()), Tn) {
        if (St.setValue(F, "toneMappingExposure", A.toneMappingExposure), Be.needsLights && l0(ri, Kn), ye && V.fog === true && xe.refreshFogUniforms(ri, ye), xe.refreshMaterialUniforms(ri, V, de, De, S.state.transmissionRenderTarget[w.id]), Be.needsLights && Be.numLightProbeGrids > 0) {
          let It = y, jt = 0;
          for (let an of S.state.lightProbeGridArray) an.texture !== null && (It.textures[jt] = an.texture, It.min[jt] = an.boundingBox.min, It.max[jt] = an.boundingBox.max, It.resolution[jt] = an.resolution, It.intensity[jt] = an.intensity, jt++);
          for (let an in It) It[an].length = jt;
          ri.probesSH.value = It.textures, ri.probesMin.value = It.min, ri.probesMax.value = It.max, ri.probesResolution.value = It.resolution, ri.probesIntensity.value = It.intensity;
        }
        Vn.upload(F, vh(Be), ri, tt);
      }
      if (V.isShaderMaterial && V.uniformsNeedUpdate === true && (Vn.upload(F, vh(Be), ri, tt), V.uniformsNeedUpdate = false), V.isSpriteMaterial && St.setValue(F, "center", X.center), St.setValue(F, "modelViewMatrix", X.modelViewMatrix), St.setValue(F, "normalMatrix", X.normalMatrix), St.setValue(F, "modelMatrix", X.matrixWorld), V.uniformsGroups !== void 0) {
        let It = V.uniformsGroups;
        for (let jt = 0, an = It.length; jt < an; jt++) {
          let yh = It[jt];
          Re.update(yh, fi), Re.bind(yh, fi);
        }
      }
      return fi;
    }
    function l0(w, U) {
      w.ambientLightColor.needsUpdate = U, w.sunLights.needsUpdate = U, w.sunLightShadows.needsUpdate = U, w.directionalLights.needsUpdate = U, w.directionalLightShadows.needsUpdate = U, w.pointLights.needsUpdate = U, w.pointLightShadows.needsUpdate = U, w.spotLights.needsUpdate = U, w.spotLightShadows.needsUpdate = U, w.rectAreaLights.needsUpdate = U, w.hemisphereLights.needsUpdate = U;
    }
    function c0(w) {
      return w.isMeshLambertMaterial || w.isMeshToonMaterial || w.isMeshPhongMaterial || w.isMeshStandardMaterial || w.isShadowMaterial || w.isShaderMaterial && w.lights === true;
    }
    this.getActiveCubeFace = function() {
      return Z;
    }, this.getActiveMipmapLevel = function() {
      return k;
    }, this.getRenderTarget = function() {
      return ie;
    }, this.setRenderTargetTextures = function(w, U, K) {
      let V = Je.get(w);
      V.__autoAllocateDepthBuffer = w.resolveDepthBuffer === false, V.__autoAllocateDepthBuffer === false && (V.__useRenderToTexture = false), Je.get(w.texture).__webglTexture = U, Je.get(w.depthTexture).__webglTexture = V.__autoAllocateDepthBuffer ? void 0 : K, V.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(w, U) {
      let K = Je.get(w);
      K.__webglFramebuffer = U, K.__useDefaultFramebuffer = U === void 0;
    }, this.setRenderTarget = function(w, U = 0, K = 0) {
      ie = w, Z = U, k = K;
      let V = null, X = false, ye = false;
      if (w) {
        let Se = Je.get(w);
        if (Se.__useDefaultFramebuffer !== void 0) {
          ge.bindFramebuffer(F.FRAMEBUFFER, Se.__webglFramebuffer), H.copy(w.viewport), ae.copy(w.scissor), Te = w.scissorTest, ge.viewport(H), ge.scissor(ae), ge.setScissorTest(Te), q = -1;
          return;
        } else if (Se.__webglFramebuffer === void 0) tt.setupRenderTarget(w);
        else if (Se.__hasExternalTextures) tt.rebindTextures(w, Je.get(w.texture).__webglTexture, Je.get(w.depthTexture).__webglTexture);
        else if (w.depthBuffer) {
          let je = w.depthTexture;
          if (Se.__boundDepthTexture !== je) {
            if (je !== null && Je.has(je) && (w.width !== je.image.width || w.height !== je.image.height)) throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
            tt.setupDepthRenderbuffer(w);
          }
        }
        let Le = w.texture;
        (Le.isData3DTexture || Le.isDataArrayTexture || Le.isCompressedArrayTexture) && (ye = true);
        let Ye = Je.get(w).__webglFramebuffer;
        w.isWebGLCubeRenderTarget ? (Array.isArray(Ye[U]) ? V = Ye[U][K] : V = Ye[U], X = true) : w.samples > 0 && tt.useMultisampledRTT(w) === false ? V = Je.get(w).__webglMultisampledFramebuffer : Array.isArray(Ye) ? V = Ye[K] : V = Ye, H.copy(w.viewport), ae.copy(w.scissor), Te = w.scissorTest;
      } else H.copy(Ve).multiplyScalar(de).round(), ae.copy(rt).multiplyScalar(de).round(), Te = et;
      if (K !== 0 && (V = N), ge.bindFramebuffer(F.FRAMEBUFFER, V) && ge.drawBuffers(w, V), ge.viewport(H), ge.scissor(ae), ge.setScissorTest(Te), X) {
        let Se = Je.get(w.texture);
        F.framebufferTexture2D(F.FRAMEBUFFER, F.COLOR_ATTACHMENT0, F.TEXTURE_CUBE_MAP_POSITIVE_X + U, Se.__webglTexture, K);
      } else if (ye) {
        let Se = U;
        for (let Le = 0; Le < w.textures.length; Le++) {
          let Ye = Je.get(w.textures[Le]);
          F.framebufferTextureLayer(F.FRAMEBUFFER, F.COLOR_ATTACHMENT0 + Le, Ye.__webglTexture, K, Se);
        }
      } else if (w !== null && K !== 0) {
        let Se = Je.get(w.texture);
        F.framebufferTexture2D(F.FRAMEBUFFER, F.COLOR_ATTACHMENT0, F.TEXTURE_2D, Se.__webglTexture, K);
      }
      q = -1;
    };
    function Mh(w) {
      let U = Je.get(w);
      return (U.__readFormat !== w.format || U.__readType !== w.type) && (U.__readFormat = w.format, U.__readType = w.type, U.__formatReadable = Rt.textureFormatReadable(w.format), U.__typeReadable = Rt.textureTypeReadable(w.type)), U;
    }
    this.readRenderTargetPixels = function(w, U, K, V, X, ye, Oe, Se = 0) {
      if (!(w && w.isWebGLRenderTarget)) {
        ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Le = Je.get(w).__webglFramebuffer;
      if (w.isWebGLCubeRenderTarget && Oe !== void 0 && (Le = Le[Oe]), Array.isArray(Le) && (Le = Le[0]), Le) {
        let Ye = ge.getBoundFramebuffer(F.READ_FRAMEBUFFER);
        ge.bindFramebuffer(F.READ_FRAMEBUFFER, Le);
        try {
          let je = w.textures[Se], vt = je.format, He = je.type;
          w.textures.length > 1 && F.readBuffer(F.COLOR_ATTACHMENT0 + Se);
          let mt = Mh(je);
          if (mt.__formatReadable === false) {
            ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (mt.__typeReadable === false) {
            ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          U >= 0 && U <= w.width - V && K >= 0 && K <= w.height - X && F.readPixels(U, K, V, X, pe.convert(vt), pe.convert(He), ye);
        } finally {
          ge.bindFramebuffer(F.READ_FRAMEBUFFER, Ye);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(w, U, K, V, X, ye, Oe, Se = 0) {
      if (!(w && w.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Le = Je.get(w).__webglFramebuffer;
      if (w.isWebGLCubeRenderTarget && Oe !== void 0 && (Le = Le[Oe]), Array.isArray(Le) && (Le = Le[0]), Le) if (U >= 0 && U <= w.width - V && K >= 0 && K <= w.height - X) {
        let Ye = ge.getBoundFramebuffer(F.READ_FRAMEBUFFER);
        ge.bindFramebuffer(F.READ_FRAMEBUFFER, Le);
        let je = w.textures[Se], vt = je.format, He = je.type;
        w.textures.length > 1 && F.readBuffer(F.COLOR_ATTACHMENT0 + Se);
        let mt = Mh(je);
        if (mt.__formatReadable === false) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (mt.__typeReadable === false) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        let Wt = F.createBuffer();
        F.bindBuffer(F.PIXEL_PACK_BUFFER, Wt), F.bufferData(F.PIXEL_PACK_BUFFER, ye.byteLength, F.STREAM_READ), F.readPixels(U, K, V, X, pe.convert(vt), pe.convert(He), 0), F.bindBuffer(F.PIXEL_PACK_BUFFER, null), ge.bindFramebuffer(F.READ_FRAMEBUFFER, Ye);
        let Lt = F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return F.flush(), await nu(F, Lt, 4), F.bindBuffer(F.PIXEL_PACK_BUFFER, Wt), F.getBufferSubData(F.PIXEL_PACK_BUFFER, 0, ye), F.bindBuffer(F.PIXEL_PACK_BUFFER, null), F.deleteBuffer(Wt), F.deleteSync(Lt), ye;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(w, U = null, K = 0) {
      let V = Math.pow(2, -K), X = Math.floor(w.image.width * V), ye = Math.floor(w.image.height * V), Oe = U !== null ? U.x : 0, Se = U !== null ? U.y : 0;
      tt.setTexture2D(w, 0), ge.activeTexture(F.TEXTURE0), F.copyTexSubImage2D(F.TEXTURE_2D, K, 0, 0, Oe, Se, X, ye), ge.unbindTexture();
    }, this.copyTextureToTexture = function(w, U, K = null, V = null, X = 0, ye = 0) {
      let Oe, Se, Le, Ye, je, vt, He, mt, Wt, Lt = w.isCompressedTexture ? w.mipmaps[ye] : w.image;
      if (K !== null) Oe = K.max.x - K.min.x, Se = K.max.y - K.min.y, Le = K.isBox3 ? K.max.z - K.min.z : 1, Ye = K.min.x, je = K.min.y, vt = K.isBox3 ? K.min.z : 0;
      else {
        let St = Math.pow(2, -X);
        Oe = Math.floor(w.width * St), Se = Math.floor(w.height * St), w.isDataArrayTexture ? Le = Lt.depth : w.isData3DTexture ? Le = Math.floor(Lt.depth * St) : Le = 1, Ye = 0, je = 0, vt = 0;
      }
      V !== null ? (He = V.x, mt = V.y, Wt = V.z) : (He = 0, mt = 0, Wt = 0);
      let Ct = pe.convert(U.format), ui = pe.convert(U.type), Be;
      U.isData3DTexture ? (tt.setTexture3D(U, 0), Be = F.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (tt.setTexture2DArray(U, 0), Be = F.TEXTURE_2D_ARRAY) : (tt.setTexture2D(U, 0), Be = F.TEXTURE_2D), ge.activeTexture(F.TEXTURE0), ge.pixelStorei(F.UNPACK_FLIP_Y_WEBGL, U.flipY), ge.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), ge.pixelStorei(F.UNPACK_ALIGNMENT, U.unpackAlignment);
      let yi = ge.getParameter(F.UNPACK_ROW_LENGTH), Et = ge.getParameter(F.UNPACK_IMAGE_HEIGHT), Yn = ge.getParameter(F.UNPACK_SKIP_PIXELS), fi = ge.getParameter(F.UNPACK_SKIP_ROWS), Bo = ge.getParameter(F.UNPACK_SKIP_IMAGES);
      ge.pixelStorei(F.UNPACK_ROW_LENGTH, Lt.width), ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT, Lt.height), ge.pixelStorei(F.UNPACK_SKIP_PIXELS, Ye), ge.pixelStorei(F.UNPACK_SKIP_ROWS, je), ge.pixelStorei(F.UNPACK_SKIP_IMAGES, vt);
      let Tn = w.isDataArrayTexture || w.isData3DTexture, Kn = U.isDataArrayTexture || U.isData3DTexture;
      if (w.isDepthTexture) {
        let St = Je.get(w), ri = Je.get(U), qi = Je.get(St.__renderTarget), It = Je.get(ri.__renderTarget);
        ge.bindFramebuffer(F.READ_FRAMEBUFFER, qi.__webglFramebuffer), ge.bindFramebuffer(F.DRAW_FRAMEBUFFER, It.__webglFramebuffer);
        for (let jt = 0; jt < Le; jt++) Tn && (F.framebufferTextureLayer(F.READ_FRAMEBUFFER, F.COLOR_ATTACHMENT0, Je.get(w).__webglTexture, X, vt + jt), F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER, F.COLOR_ATTACHMENT0, Je.get(U).__webglTexture, ye, Wt + jt)), F.blitFramebuffer(Ye, je, Ye + Oe, je + Se, He, mt, He + Oe, mt + Se, F.DEPTH_BUFFER_BIT, F.NEAREST);
        ge.bindFramebuffer(F.READ_FRAMEBUFFER, null), ge.bindFramebuffer(F.DRAW_FRAMEBUFFER, null);
      } else if (X !== 0 || w.isRenderTargetTexture || Je.has(w)) {
        let St = Je.get(w), ri = Je.get(U);
        ge.bindFramebuffer(F.READ_FRAMEBUFFER, B), ge.bindFramebuffer(F.DRAW_FRAMEBUFFER, z);
        for (let qi = 0; qi < Le; qi++) Tn ? F.framebufferTextureLayer(F.READ_FRAMEBUFFER, F.COLOR_ATTACHMENT0, St.__webglTexture, X, vt + qi) : F.framebufferTexture2D(F.READ_FRAMEBUFFER, F.COLOR_ATTACHMENT0, F.TEXTURE_2D, St.__webglTexture, X), Kn ? F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER, F.COLOR_ATTACHMENT0, ri.__webglTexture, ye, Wt + qi) : F.framebufferTexture2D(F.DRAW_FRAMEBUFFER, F.COLOR_ATTACHMENT0, F.TEXTURE_2D, ri.__webglTexture, ye), X !== 0 ? F.blitFramebuffer(Ye, je, Ye + Oe, je + Se, He, mt, He + Oe, mt + Se, F.COLOR_BUFFER_BIT, F.NEAREST) : Kn ? F.copyTexSubImage3D(Be, ye, He, mt, Wt + qi, Ye, je, Oe, Se) : F.copyTexSubImage2D(Be, ye, He, mt, Ye, je, Oe, Se);
        ge.bindFramebuffer(F.READ_FRAMEBUFFER, null), ge.bindFramebuffer(F.DRAW_FRAMEBUFFER, null);
      } else Kn ? w.isDataTexture || w.isData3DTexture ? F.texSubImage3D(Be, ye, He, mt, Wt, Oe, Se, Le, Ct, ui, Lt.data) : U.isCompressedArrayTexture ? F.compressedTexSubImage3D(Be, ye, He, mt, Wt, Lt.width, Lt.height, Le, Ct, Lt.data) : F.texSubImage3D(Be, ye, He, mt, Wt, Oe, Se, Le, Ct, ui, Lt) : w.isDataTexture ? F.texSubImage2D(F.TEXTURE_2D, ye, He, mt, Oe, Se, Ct, ui, Lt.data) : w.isCompressedTexture ? F.compressedTexSubImage2D(F.TEXTURE_2D, ye, He, mt, Lt.width, Lt.height, Ct, Lt.data) : F.texSubImage2D(F.TEXTURE_2D, ye, He, mt, Oe, Se, Ct, ui, Lt);
      ge.pixelStorei(F.UNPACK_ROW_LENGTH, yi), ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT, Et), ge.pixelStorei(F.UNPACK_SKIP_PIXELS, Yn), ge.pixelStorei(F.UNPACK_SKIP_ROWS, fi), ge.pixelStorei(F.UNPACK_SKIP_IMAGES, Bo), ye === 0 && U.generateMipmaps === true && U.mipmapsAutoUpdate === true && F.generateMipmap(Be), ge.unbindTexture();
    }, this.initRenderTarget = function(w) {
      Je.get(w).__webglFramebuffer === void 0 && tt.setupRenderTarget(w);
    }, this.initTexture = function(w) {
      w.isCubeTexture ? tt.setTextureCube(w, 0) : w.isData3DTexture ? tt.setTexture3D(w, 0) : w.isDataArrayTexture || w.isCompressedArrayTexture ? tt.setTexture2DArray(w, 0) : tt.setTexture2D(w, 0), ge.unbindTexture();
    }, this.resetState = function() {
      Z = 0, k = 0, ie = null, ge.reset(), be.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return ai;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    let t = this.getContext();
    t.drawingBufferColorSpace = st._getDrawingBufferColorSpace(e), t.unpackColorSpace = st._getUnpackColorSpace();
  }
};
export { px, g0, w0, br, ca, To, Si, An, En, nt, ke, Fe, yt, $, up, oi, C, ft, Ft, Dt, ec, cl, tp, nl, ci, Nt, ss, nr, rn, pi, nn, ei, ct, ve, lr, Gn, cn, Mt, bn, Bt, Pe, vi, pt, rp, sc, id, dd, ln, td, tc, al, yx, rr, Ri, zx, rc, ru, vd, nv, sp, rf, ws, tr, en, In, hx, Ge, Ti, wi, z0, fn, zf, zr, cs, $t, tl, x0, tn, wf, wr, Vi, Pt, os, At, kt, So, vr, vp, em, Ui, fl, wc, gl, ed, un, vx, ax, wx, Ot, mo, hl, lf, vf, vl, nx, ar, Bn, lx, Ln, zo, ko, xr, go, sg, sa, si, gm, eg, wh, bo, ld, Ba, ba, la, ip, il, el, On, is, M0, st, pd, ho, dn, mx, yo, fx, oo, rl, tg, Oi }
