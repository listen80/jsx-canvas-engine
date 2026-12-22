// src/Engine/const/fonts.js
var e = "ZCOOL KuaiLe", t = `"${e}", "楷体", sans-serif`, n = {
	direction: "ltr",
	fillStyle: "#fff",
	filter: "none",
	font: "16px " + t,
	globalAlpha: 1,
	globalCompositeOperation: "source-over",
	imageSmoothingEnabled: !1,
	lineCap: "butt",
	lineDashOffset: 0,
	lineJoin: "miter",
	lineWidth: 1,
	miterLimit: 10,
	shadowBlur: 0,
	shadowColor: "rgba(0, 0, 0, 0)",
	shadowOffsetX: 0,
	shadowOffsetY: 0,
	strokeStyle: "white",
	textAlign: "center",
	textBaseline: "middle"
}, r = class {
	clearRect() {
		let { context: e } = this, { canvas: t } = e;
		e.clearRect(0, 0, t.width, t.height);
	}
	drawImage(e, t, n) {
		let { pixelRatio: r } = this.config, { props: i } = e, { sposition: a = {}, spixelRatio: o = {}, image: s } = i, { width: c = 0, height: l = 0 } = i.size || {}, { context: u } = this, { sx: d = 0, sy: f = 0 } = a, { swidth: p = c, sheight: m = l } = o, h = this.getImage(s);
		if (h) {
			let e = h.$rasterScale || 1;
			if (h.$wholeImage) {
				u.drawImage(h, t * r, n * r, c * r, l * r);
				return;
			}
			u.drawImage(h, d * r * e, f * r * e, p * r * e, m * r * e, t * r, n * r, c * r, l * r);
		}
	}
	drawBorder(e, t, n) {
		let { pixelRatio: r } = this.config, { context: i } = this, { width: a, color: o } = e.props.border, { width: s = 0, height: c = 0 } = e.props.size || {};
		a && (i.save(), i.lineWidth = a, i.beginPath(), i.rect(t * r + a / 2, n * r + a / 2, s * r - a, c * r - a), i.strokeStyle = o, i.stroke(), i.closePath(), i.restore());
	}
	drawBackgroundImage(e, t, n) {
		let { pixelRatio: r } = this.config, { context: i } = this, a = e.props.bgImage, { width: o = 0, height: s = 0 } = e.props.size || {};
		if (a) {
			i.save();
			try {
				i.beginPath(), i.rect(t * r, n * r, o * r, s * r);
				let e = this.getImage(a);
				if (e) {
					this.$patternCache ||= /* @__PURE__ */ new WeakMap();
					let t = this.$patternCache.get(e);
					if (!t) {
						t = i.createPattern(e, "repeat");
						let n = e.$rasterScale || 1;
						n !== 1 && t.setTransform(new DOMMatrix().scale(1 / n)), this.$patternCache.set(e, t);
					}
					i.fillStyle = t, i.fill(), i.closePath();
				} else this.$loader.loadImageByName?.(a)?.catch(() => {});
			} finally {
				i.restore();
			}
		}
	}
	drawBackgroundColor(e, t, n) {
		let r = e.props.bgColor;
		if (r) {
			let { pixelRatio: i } = this.config, { context: a } = this, { width: o = 0, height: s = 0 } = e.props.size || {};
			a.save(), a.beginPath(), a.fillStyle = r, a.rect(t * i, n * i, o * i, s * i), a.fill(), a.restore(), a.closePath();
		}
	}
	drawTextAt(e, t, n, r) {
		let { context: i } = this, { pixelRatio: a } = this.config, { textAlign: o, textBaseline: s } = i, { width: c = 0, height: l = 0 } = r || {};
		o === "center" && (t += c / 2), s === "middle" && (n += l / 2), i.fillText(e, t * a, n * a);
	}
	drawText(e, t, n) {
		let { text: r, size: i } = e.props;
		this.drawTextAt(r, t, n, i);
	}
	drawTextPrimitiv(e, t, n, r) {
		this.drawTextAt(e, t, n, r.props.size);
	}
	drawLineGradient(e, t, n) {
		let { lineGradient: r } = e.props, { pixelRatio: i } = this.config;
		if (r) {
			let { context: e } = this, { width: a = 13 } = this.config;
			e.fillStyle = r, e.fillRect(t * i, n * i, Math.max(0, (a - t) * i), i);
		}
	}
}, i = 200, a = class {
	constructor() {
		this.items = [];
	}
	emit(e, t, n = {}) {
		let { count: r = 8, color: a = "#ffd54a", speed: o = 1.6, life: s = 420, size: c = .12, gravity: l = 0 } = n;
		for (let n = 0; n < r && this.items.length < i; n++) {
			let i = Math.PI * 2 * n / r + Math.random() * .4, u = o * (.5 + Math.random() * .6);
			this.items.push({
				x: e + .5,
				y: t + .5,
				vx: Math.cos(i) * u,
				vy: Math.sin(i) * u,
				life: s,
				maxLife: s,
				color: a,
				size: c,
				gravity: l
			});
		}
	}
	update(e) {
		let t = Math.min(e, 100) / 1e3;
		for (let n = this.items.length - 1; n >= 0; n--) {
			let r = this.items[n];
			r.life -= e, r.life <= 0 ? this.items.splice(n, 1) : (r.x += r.vx * t, r.y += r.vy * t, r.vy += r.gravity * t);
		}
	}
	draw(e, t, n = 0, r = 0) {
		if (this.items.length) {
			e.save();
			for (let i of this.items) {
				e.globalAlpha = Math.max(0, i.life / i.maxLife), e.fillStyle = i.color;
				let a = Math.max(1, i.size * t);
				e.fillRect((n + i.x) * t - a / 2, (r + i.y) * t - a / 2, a, a);
			}
			e.restore();
		}
	}
	clear() {
		this.items = [];
	}
}, o = {
	left: 0,
	center: -.5,
	right: -1
}, s = {
	top: 0,
	middle: -.5,
	bottom: -1
};
// src/Engine/utils/layout.js
function c(e, t = 0, n = 0) {
	let { position: r, size: i, align: a = "left", verticalAlign: c = "top" } = e || {}, { x: l = 0, y: u = 0 } = r || {}, { width: d = 0, height: f = 0 } = i || {};
	return {
		x: t + l + d * (o[a] ?? 0),
		y: n + u + f * (s[c] ?? 0),
		width: d,
		height: f
	};
}
// src/Engine/utils/type.js
var l = (e) => Object.prototype.toString.call(e).slice(8, -1), u = (e) => {
	let t = typeof e;
	return t === "string" || t === "number";
}, d = (e) => Array.isArray(e), f = (e) => e == null, p = (e) => typeof e == "string", m = (e) => typeof e == "boolean", h = (e) => l(e) === "Object", g = (e) => e && h(e.creator), _ = (e) => e && p(e.creator), v = (e) => u(e) || f(e) || m(e), y = 160, b = class extends r {
	constructor(e, t) {
		super(), this.config = e.screen, this.$loader = t, this.particles = new a(), this.$nodeCache = /* @__PURE__ */ new Map(), this.$lightCache = null, this.light = null, this.$lastFrameTime = performance.now(), this.initCanvas();
	}
	getImage(e) {
		let t = this.$loader.getResource("image");
		return t[e] || t[`Image/${e}`] || t[`Sprite/${e}`];
	}
	initCanvas() {
		let { el: e } = this.config, t = document.createElement("canvas");
		this.canvas = t, this.context = t.getContext("2d");
		let n = document.querySelector(e || "#game") || document.body;
		n && n.appendChild(this.canvas), this.resizeCanvas(), window.addEventListener("resize", () => this.resizeCanvas());
	}
	getDesignSize() {
		let { pixelRatio: e = 32, width: t = 13, height: n = 13 } = this.config;
		return {
			width: t * e,
			height: n * e
		};
	}
	resizeCanvas() {
		let { pixelRatio: e = 32 } = this.config, t = this.getDesignSize(), r = window.devicePixelRatio || 1, i = window.innerWidth < 575, a = i ? window.innerHeight : window.innerWidth, o = i ? window.innerWidth : window.innerHeight, s = Math.max(1, Math.round(a * r)), c = Math.max(1, Math.round(o * r));
		this.canvas.width = s, this.canvas.height = c;
		let l = Math.min(s / t.width, c / t.height);
		this.viewport = {
			scale: l,
			offsetX: (s - t.width * l) / 2,
			offsetY: (c - t.height * l) / 2
		}, this.$styleCache && this.$styleCache.clear(), this.mergeStyle(n), this.$nodeCache.clear(), this.$lightCache = null;
	}
	mergeStyle(e) {
		let t = this.$styleCache;
		t ||= this.$styleCache = /* @__PURE__ */ new Map();
		let n = this.context;
		for (let r in e) {
			let i = e[r];
			t.get(r) !== i && (t.set(r, i), n[r] = i);
		}
	}
	drawNode(e, t, n, r) {
		if (e.props && e.props.cacheKey && this.drawCachedNode(e, t, n)) return;
		let { context: i } = this;
		if (!(e.props && (e.props.style || e.props.lineGradient))) this.paintNode(e, t, n, r);
		else {
			i.save();
			try {
				this.paintNode(e, t, n, r);
			} finally {
				i.restore(), this.$styleCache && this.$styleCache.clear();
			}
		}
	}
	paintNode(e, t, n, r) {
		let { children: i, props: a } = e;
		if (a) {
			let { style: i, image: o, text: s, border: c, bgImage: l, bgColor: u, lineGradient: d } = a;
			i && this.mergeStyle(i), u && this.drawBackgroundColor(e, t, n), l && this.drawBackgroundImage(e, t, n), o && this.drawImage(e, t, n), s != null && !m(s) && this.drawText(e, t, n, r), c && this.drawBorder(e, t, n), d && this.drawLineGradient(e, t, n);
		}
		i.forEach((r) => this.renderAnything(r, t, n, e)), a && a.particleLayer && this.particles.draw(this.context, this.config.pixelRatio, t, n), a && a.lightLayer && this.drawLight(t, n);
	}
	drawCachedNode(e, t, r) {
		let { cacheKey: i, size: a, bgImage: o } = e.props, { width: s = 0, height: c = 0 } = a || {}, l = this.config.pixelRatio, u = `${i}|${s}x${c}|${!o || this.getImage(o) ? 1 : 0}`, d = this.$nodeCache.get(u);
		if (!d) {
			let t = document.createElement("canvas");
			t.width = Math.max(1, Math.ceil(s * l)), t.height = Math.max(1, Math.ceil(c * l));
			let r = t.getContext("2d");
			Object.assign(r, n);
			let i = this.context, a = this.$styleCache;
			this.context = r, this.$styleCache = /* @__PURE__ */ new Map();
			try {
				r.save(), this.paintNode(e, 0, 0, null), r.restore();
			} finally {
				this.context = i, this.$styleCache = a;
			}
			d = t, this.$nodeCache.set(u, d), this.$nodeCache.size > y && this.$nodeCache.delete(this.$nodeCache.keys().next().value);
		}
		return this.context.drawImage(d, t * l, r * l), !0;
	}
	renderAnything(e, t, n, r) {
		f(e) || m(e) || (_(e) ? this.renderElementNode(e, t, n, r) : v(e) ? this.drawTextPrimitiv(e, t, n, r) : d(e) ? e.forEach((e) => this.renderAnything(e, t, n, r)) : g(e) && this.renderAnything(e.$node, t, n, r));
	}
	renderElementNode(e, t, n, r) {
		let i = c(e.props, t, n);
		this.drawNode(e, i.x, i.y, r);
	}
	drawLight(e = 0, t = 0) {
		if (!this.light || this.light.enabled === !1) return;
		let n = this.config.pixelRatio, r = this.light, i = (e + r.x + .5) * n, a = (t + r.y + .5) * n, o = (r.radius || 4) * n, s = r.darkness == null ? .5 : r.darkness, c = this.$lightCache;
		if (!c || c.ox !== e || c.oy !== t || c.x !== r.x || c.y !== r.y || c.radius !== r.radius || c.darkness !== s) {
			let n = this.context.createRadialGradient(i, a, o * .15, i, a, o);
			n.addColorStop(0, "rgba(0,0,0,0)"), n.addColorStop(1, `rgba(0,0,0,${s})`), this.$lightCache = {
				ox: e,
				oy: t,
				x: r.x,
				y: r.y,
				radius: r.radius,
				darkness: s,
				gradient: n
			};
		}
		this.context.save();
		try {
			this.context.fillStyle = this.$lightCache.gradient;
			let e = this.getDesignSize();
			this.context.fillRect(0, 0, e.width, e.height);
		} finally {
			this.context.restore();
		}
	}
	render(e) {
		let t = performance.now(), n = t - this.$lastFrameTime;
		this.$lastFrameTime = t, this.particles.update(n), this.context.setTransform(1, 0, 0, 1, 0, 0), this.clearRect();
		let { scale: r, offsetX: i, offsetY: a } = this.viewport;
		this.context.setTransform(r, 0, 0, r, i, a), this.renderAnything(e, 0, 0, null);
	}
}, x = 1e4;
function S(e) {
	if (typeof AbortController > "u") return fetch(e);
	let t = new AbortController(), n = setTimeout(() => t.abort(), x), r = () => clearTimeout(n);
	return fetch(e, { signal: t.signal }).then((e) => (r(), e), (e) => {
		throw r(), e;
	});
}
var ee = (e, t = "") => {
	let n = Object.create(null), r = e.split(/\r?\n/), i = r.shift().split(","), a = !1;
	return r.forEach((e, r) => {
		if (!e.trim() || e.startsWith("//") || e.startsWith("#")) return;
		let o = e.split(","), [s] = o, c = { sy: r }, l = o.length > i.length && i[i.length - 1] === "special";
		o.length > i.length && !l && !a && (a = !0, console.warn(`[formatText] ${t} 第 ${r + 2} 行有 ${o.length} 列、表头只有 ${i.length} 列，多余列已忽略`)), i.forEach((e, t) => {
			let n = l && t === i.length - 1 ? o.slice(t).join(",") : o[t];
			n && ([
				"id",
				"name",
				"type"
			].includes(e) ? c[e] = n : c[e] = isNaN(n) ? n : Number(n));
		}), n[s] = c;
	}), n;
}, C = 100, w = (e, t) => {
	let n = (r) => new Promise((i, a) => {
		let o = new Image();
		o.addEventListener("load", () => {
			t && t(e, o), i(o);
		}), o.addEventListener("error", () => {
			r > 0 ? setTimeout(() => n(r - 1).then(i, a), C) : a(o);
		}), o.src = e;
	});
	return n(1);
}, T = (e, t) => {
	let n = new Audio();
	return n.addEventListener("canplay", () => {
		t && t(e, n);
	}), n.addEventListener("error", () => t && t(e, null)), n.src = e, n;
};
function E(e) {
	return S(e).then((e) => e.json());
}
function te(e) {
	return S(e).then((e) => e.text()).then((t) => ee(t, e));
}
// src/Engine/core/Loader.js
var D = 3e3, ne = {
	cell: 32,
	frames: 1
}, O = {
	maps: "Maps",
	shops: "Shops",
	data: "Data"
}, k = {
	image: "Image",
	sprite: "Sprite",
	font: "Fonts",
	data: "Data"
}, A = class {
	#e = Object.create(null);
	#t = Object.create(null);
	#n = Object.create(null);
	#r = Object.create(null);
	#i = null;
	constructor() {
		this.loaded = 0, this.total = 0, this.loading = !0, this.generation = 0, this.requestId = 0, this.latestRequest = Object.create(null), this.#e.maps = Object.create(null), this.#e.shops = Object.create(null), this.#e.image = Object.create(null), this.#e.sprites = Object.create(null), this.#e.mapping = Object.create(null);
	}
	init(e) {
		this.config = e;
		let t = this.beginLoad();
		this.loadMapping(t), this.loadImage(t), this.loadSprite(t), this.loadSound(t), this.loadFont(t), this.loadMaps(this.preloadMapIds(), t), this.loadShops(void 0, t);
	}
	loadFont(t) {
		let n = this.config && this.config.resource && this.config.resource.fonts;
		this.total++;
		let r = () => {
			this.isCurrent(t) && (this.loaded++, this.checkStatus());
		};
		!n || n.load === !1 || !n.url ? r() : typeof document > "u" || !document.fonts || typeof FontFace > "u" ? (console.error("[Loader] 环境不支持 FontFace，主字体使用兜底字体"), r()) : fetch(`${k.font}/${n.url}`).then((e) => {
			if (!e.ok) throw Error(`font http ${e.status}`);
			return e.arrayBuffer();
		}).then((t) => {
			let n = new FontFace(e, t);
			return n.load().then(() => document.fonts.add(n));
		}).catch((e) => {
			console.error("[Loader] 主字体加载失败，使用兜底字体", e);
		}).then(r);
	}
	preloadMapIds() {
		let e = this.config && this.config.save && this.config.save.floors || [], t = this.config && this.config.resource && this.config.resource.preloadMaps || [];
		return e.concat(t.filter((t) => e.indexOf(t) === -1));
	}
	attachSound(e) {
		this.#i = e;
	}
	beginLoad() {
		return this.generation++, this.loaded = 0, this.total = 0, this.loading = !0, this.generation;
	}
	isCurrent(e) {
		return e === this.generation;
	}
	startRequest(e, t) {
		let n = `${e}:${t}`, r = ++this.requestId;
		return this.latestRequest[n] = r, {
			key: n,
			token: r
		};
	}
	isLatest({ key: e, token: t }) {
		return this.latestRequest[e] === t;
	}
	getLoading() {
		return this.loading;
	}
	getResource(e) {
		return this.#e[e];
	}
	checkStatus() {
		this.loaded >= this.total && (this.loading = !1);
	}
	fail(e, t, n) {
		e !== void 0 && this.isCurrent(e) && (this.loaded++, this.checkStatus()), console.error(`[Loader] ${t} 加载失败`, n);
	}
	loadImageByName(e, t, n = k.image, r = e) {
		let i = `${n}/${r}`, a = this.#e.image[i];
		if (a) return Promise.resolve(a);
		let o = this.#n[i];
		if (o && Date.now() - o < D) return Promise.reject(/* @__PURE__ */ Error(`图片 ${n}/${e} 加载失败，冷却中`));
		if (!this.#t[i]) {
			let r = /\.svg$/i.test(e) ? e : `${e}.svg`;
			this.#t[i] = w(`${n}/${r}`).then((e) => (this.#e.image[i] = e, delete this.#t[i], delete this.#n[i], e)).catch((r) => {
				throw delete this.#t[i], this.#n[i] = Date.now(), (t === void 0 || this.isCurrent(t)) && console.error(`[Loader] 图片 ${n}/${e} 加载失败`, r), r;
			});
		}
		return this.#t[i];
	}
	loadMapping(e) {
		this.config.resource.mapping.forEach((t) => {
			this.total++, te(`${k.data}/${t}`).then((t) => {
				this.isCurrent(e) && (this.#e.mapping = t, this.loaded++, this.checkStatus());
			}).catch((n) => this.fail(e, `${k.data}/${t}`, n));
		});
	}
	loadImage(e) {
		let t = this.config.resource.vectorRasterScale || 2;
		this.config.resource.images.forEach((n) => {
			this.total++, w(`${k.image}/${/\.svg$/i.test(n) ? n : `${n}.svg`}`).then((r) => {
				if (t > 1) try {
					let e = document.createElement("canvas"), i = r.naturalWidth || r.width, a = r.naturalHeight || r.height;
					e.width = Math.max(1, Math.round(i * t)), e.height = Math.max(1, Math.round(a * t)), e.getContext("2d").drawImage(r, 0, 0, e.width, e.height), e.$rasterScale = t, this.#e.image[`Image/${n}`] = e;
				} catch (e) {
					console.warn(`[Loader] 矢量图片 ${n} 预栅格化失败，使用原始 SVG`, e), this.#e.image[`Image/${n}`] = r;
				}
				else this.#e.image[`Image/${n}`] = r;
				this.isCurrent(e) && (this.loaded++, this.checkStatus());
			}).catch((t) => {
				console.error(`[Loader] 矢量图片 ${n} 加载失败`, t), this.isCurrent(e) && (this.loaded++, this.checkStatus());
			});
		});
	}
	async loadIndividualAtlas(e, t, n) {
		let r = (this.config.resource.spriteLayout || {})[e] || ne;
		if (!this.#r[e]) throw Error(`no sprite table for ${e}`);
		let i = await this.#r[e], a = Object.keys(i).map((e, t) => ({
			id: e,
			row: t
		})), { cell: o, frames: s } = r, c = await Promise.all(a.map((n) => this.loadImageByName(`${e}/${n.id}.svg`, t, "Sprite", `${e}/${n.id}`))), l = document.createElement("canvas");
		l.width = Math.max(1, Math.round(s * o * n)), l.height = Math.max(1, Math.round(a.length * o * n));
		let u = l.getContext("2d");
		return c.forEach((e, t) => {
			u.drawImage(e, 0, Math.round(a[t].row * o * n), l.width, Math.round(o * n));
		}), l.$rasterScale = n, l.$composed = !0, this.#e.image[`Sprite/${e}`] = l, l;
	}
	loadSprite(e) {
		let t = this.config.resource.vectorRasterScale || 2;
		this.config.resource.sprites.forEach((n) => {
			this.total++, this.#r[n] = E(`${k.sprite}/${n}.json`).then((e) => (this.#e.sprites[n] = e, this.loaded++, this.checkStatus(), e)).catch((t) => {
				throw this.fail(e, `${k.sprite}/${n}.json`, t), t;
			}), this.total++;
			let r = () => {
				this.isCurrent(e) && (this.loaded++, this.checkStatus());
			};
			this.loadIndividualAtlas(n, e, t).then(() => {
				r();
			}).catch((e) => {
				console.error(`[Loader] ${n} 单体 SVG 合成失败`, e), r();
			});
		});
	}
	preloadJson(e, t, n, r) {
		let i = Array.isArray(t) && t.length ? t : r || [], a = this.#e[e] || (this.#e[e] = Object.create(null)), o = n !== void 0 && this.isCurrent(n), s = i.filter((e) => e && !a[e]).map((t) => {
			let r = `${O[e]}/${t}.json`;
			return o && this.total++, this.fetchInto(e, t, r).then((e) => (o && this.isCurrent(n) && (this.loaded++, this.checkStatus()), e)).catch((e) => {
				this.fail(o ? n : void 0, r, e);
			});
		});
		return Promise.all(s).then(() => a);
	}
	loadMaps(e, t) {
		return this.preloadJson("maps", e, t, this.preloadMapIds());
	}
	loadShops(e, t) {
		let n = this.config && this.config.save && this.config.save.allShops || [];
		return this.preloadJson("shops", e, t, n);
	}
	loadSound(e) {
		let t = this.config.resource.sounds || [];
		if (!this.#i || !t.length) return;
		this.total += t.length;
		let n = () => {
			this.isCurrent(e) && (this.loaded++, this.checkStatus());
		};
		this.#i.preload(t).then(() => t.forEach(n)).catch(() => t.forEach(n));
	}
	loadMap(e) {
		let t = this.#e.maps[e];
		if (t) return Promise.resolve(t);
		let n = this.beginLoad(), r = this.startRequest("maps", e);
		return this.total++, E(`${O.maps}/${e}.json`).then((t) => (this.isLatest(r) && (this.#e.maps[e] = t), this.isCurrent(n) && (this.loaded++, this.checkStatus()), t)).catch((t) => {
			throw this.fail(n, `${O.maps}/${e}.json`, t), t;
		});
	}
	fetchInto(e, t, n) {
		let r = this.startRequest(e, t);
		return E(n).then((n) => {
			if (this.isLatest(r)) {
				let r = this.#e[e] || (this.#e[e] = Object.create(null));
				r[t] = n;
			}
			return n;
		}).catch((e) => {
			throw this.fail(void 0, n, e), e;
		});
	}
	loadShop(e) {
		return this.fetchInto("shops", e, `${O.shops}/${e}.json`);
	}
	loadMapMeta(e) {
		return this.fetchInto("maps", e, `${O.maps}/${e}.json`);
	}
	loadJSON(e) {
		return this.fetchInto("data", e, `${O.data}/${e}.json`);
	}
	loadConfig() {
		return E("config.json");
	}
}, j = class {
	constructor(e) {
		this.config = e, this.sounds = Object.create(null), this.pendingControl = Object.create(null), this.$lastPlayAt = Object.create(null), this.enabled = {
			bgm: !0,
			se: !0
		};
	}
	setEnabled(e, t) {
		this.enabled[e] = !!t, this.enabled[e] || Object.keys(this.sounds).forEach((t) => {
			if (t.indexOf(`${e}/`) === 0) {
				let e = this.sounds[t];
				e && e.pause(), delete this.sounds[t], delete this.pendingControl[t];
			}
		});
	}
	control(e, t, n) {
		if (!t) return null;
		let r = `${e}/${t}`;
		this.pendingControl[r] = n;
		let i = this.sounds[r];
		if (i) {
			if (i.loop = e === "bgm", n === "play") {
				let e = Date.now();
				if (e - (this.$lastPlayAt[r] || 0) < 50) return i;
				if (this.$lastPlayAt[r] = e, !i.ended && i.currentTime > 0) try {
					i.currentTime = 0;
				} catch {}
			}
			let t = i[n]();
			return t && t.catch && t.catch(() => {}), i;
		}
		return i = T(`Sound/${e}/${t}`, (t, a) => {
			if (this.sounds[r] !== i) return;
			if (!a) {
				delete this.sounds[r], delete this.pendingControl[r];
				return;
			}
			a.loop = e === "bgm";
			let o = this.pendingControl[r] || n;
			o === "play" && (this.$lastPlayAt[r] = Date.now());
			let s = a[o]();
			s && s.catch && s.catch(() => {});
		}), this.sounds[r] = i, i;
	}
	play(e, t) {
		return this.enabled[e] === !1 ? null : this.control(e, t, "play");
	}
	ensureCached(e, t) {
		return new Promise((n) => {
			if (!e || !t) return n();
			let r = `${e}/${t}`;
			if (this.sounds[r]) return n(this.sounds[r]);
			let i = T(`Sound/${e}/${t}`, (t, a) => {
				if (this.sounds[r] !== i) return n();
				if (!a) return delete this.sounds[r], delete this.pendingControl[r], n();
				a.loop = e === "bgm", n(a);
			});
			this.sounds[r] = i;
		});
	}
	preload(e) {
		let t = (Array.isArray(e) ? e : []).map((e) => {
			let t = e.indexOf("/"), n = t > 0 ? e.slice(0, t) : "se", r = e.slice(t + 1);
			return this.ensureCached(n, r).catch(() => {});
		});
		return Promise.all(t);
	}
	pause(e, t) {
		return !t || !this.sounds[`${e}/${t}`] ? null : this.control(e, t, "pause");
	}
	stopAll() {
		Object.keys(this.sounds).forEach((e) => {
			let t = this.sounds[e];
			if (t) {
				t.pause();
				try {
					t.currentTime = 0;
				} catch {}
			}
			delete this.sounds[e], delete this.pendingControl[e];
		});
	}
}, M = ["Click", "ContextMenu"], re = [
	"TouchStart",
	"TouchEnd",
	"TouchMove",
	"TouchCancel"
], N = ["KeyDown", "KeyUp"], P = [...M, ...re], F = 12, I = 600, L = 800, R = 16, z = 8, B = 450, V = 900, H = Object.create(null);
[...P, ...N].forEach((e) => {
	H[e.toLocaleLowerCase()] = `on${e}`;
});
function U(e) {
	if (!e) return null;
	if (_(e)) return e;
	if (g(e)) return U(e.$node);
	if (d(e)) for (let t = 0; t < e.length; t++) {
		let n = U(e[t]);
		if (n) return n;
	}
	return null;
}
var W = class {
	constructor(e) {
		this.$render = e.$render, this.canvas = this.$render.canvas, this.$engine = e, this.pixelRatio = e.$config.screen && e.$config.screen.pixelRatio || 32, this.currentFramesList = [], this.touchStarts = /* @__PURE__ */ new Map(), this.longPressTimers = /* @__PURE__ */ new Map(), this.nativeContextGuardAt = 0, this.syntheticClicks = [], this.$bound = !1, this.bindings = [], this.recording = null, this.replay = null, this.replaying = !1, this.bindEvents();
	}
	toCanvasPoint(e, t) {
		let n = this.canvas, r = n.getBoundingClientRect(), i = n.width, a = n.height, o, s;
		r.width && r.height ? (o = (e - r.left) / r.width, s = (t - r.top) / r.height) : (o = (e - (n.offsetLeft || 0)) / (n.offsetWidth || i), s = (t - (n.offsetTop || 0)) / (n.offsetHeight || a));
		let c = r.height > r.width, l = c ? s * i : o * i, u = c ? (1 - o) * a : s * a, d = this.$render.viewport || {
			scale: 1,
			offsetX: 0,
			offsetY: 0
		}, f = (l - d.offsetX) / d.scale, p = (u - d.offsetY) / d.scale, m = this.pixelRatio;
		return {
			canvasX: f,
			canvasY: p,
			gameX: Math.floor(f / m),
			gameY: Math.floor(p / m)
		};
	}
	callback = (e) => {
		if (this.replaying) return;
		let t = e.type;
		if (t === "touchstart") {
			let t = e.changedTouches || [];
			for (let e = 0; e < t.length; e++) {
				let n = t[e];
				this.touchStarts.set(n.identifier, {
					x: n.clientX,
					y: n.clientY,
					at: Date.now(),
					longPressed: !1
				}), this.startLongPress(n.identifier, n.clientX, n.clientY);
			}
			e.preventDefault();
			return;
		}
		if (t === "touchmove") {
			let t = e.touches || [];
			for (let e = 0; e < t.length; e++) {
				let n = t[e], r = this.touchStarts.get(n.identifier);
				r && (Math.abs(n.clientX - r.x) > F || Math.abs(n.clientY - r.y) > F) && this.clearLongPress(n.identifier);
			}
			e.preventDefault();
			return;
		}
		if (t === "touchcancel") {
			let t = e.changedTouches || [];
			for (let e = 0; e < t.length; e++) this.clearLongPress(t[e].identifier), this.touchStarts.delete(t[e].identifier);
			e.preventDefault();
			return;
		}
		if (t === "touchend") {
			e.preventDefault();
			let t = e.changedTouches || [];
			for (let e = 0; e < t.length; e++) {
				let n = t[e], r = this.touchStarts.get(n.identifier);
				if (this.clearLongPress(n.identifier), this.touchStarts.delete(n.identifier), !r || r.longPressed) continue;
				let i = Math.abs(n.clientX - r.x) > F || Math.abs(n.clientY - r.y) > F, a = Date.now() - r.at > I;
				if (i || a) continue;
				let { canvasX: o, canvasY: s, gameX: c, gameY: l } = this.toCanvasPoint(n.clientX, n.clientY);
				this.syntheticClicks.push({
					x: n.clientX,
					y: n.clientY,
					at: Date.now()
				}), this.syntheticClicks.length > z && this.syntheticClicks.shift();
				let u = {
					type: "click",
					name: H.click,
					canvasX: o,
					canvasY: s,
					gameX: c,
					gameY: l,
					code: void 0,
					cancelBubble: !1
				};
				this.recordInput(u), this.collectEvent(u);
			}
			return;
		}
		if (t === "click" && this.syntheticClicks.length) {
			let t = Date.now(), n = this.syntheticClicks.findIndex((n) => t - n.at < L && Math.abs(e.clientX - n.x) <= R && Math.abs(e.clientY - n.y) <= R);
			if (n !== -1) {
				this.syntheticClicks.splice(n, 1);
				return;
			}
		}
		if (t === "keydown" || t === "keyup") {
			e.name = H[t], this.recordInput(e), this.collectEvent(e);
			return;
		}
		if (t === "contextmenu" && (e.preventDefault(), Date.now() < this.nativeContextGuardAt)) return;
		let { canvasX: n, canvasY: r, gameX: i, gameY: a } = this.toCanvasPoint(e.clientX, e.clientY);
		e.canvasX = n, e.canvasY = r, e.gameX = i, e.gameY = a, e.name = H[t], this.recordInput(e), this.collectEvent(e);
	};
	collectEvent(e) {
		this.currentFramesList.push(e);
	}
	recordInput(e) {
		this.recording && !this.replaying && this.recording.events.push({
			f: this.$engine.$frame || 0,
			t: e.type,
			x: e.canvasX,
			y: e.canvasY,
			gx: e.gameX,
			gy: e.gameY,
			c: e.code
		});
	}
	startRecording() {
		return this.replay = null, this.replaying = !1, this.recording = { events: [] }, !0;
	}
	stopRecording() {
		let e = this.recording ? this.recording.events : [];
		return this.recording = null, e;
	}
	isRecording() {
		return !!this.recording;
	}
	isReplaying() {
		return !!this.replay;
	}
	startReplay(e, t) {
		return !e || !e.length ? !1 : (this.recording = null, this.replay = {
			events: e.slice(),
			index: 0,
			base: this.$engine.$frame || 0,
			first: e[0].f || 0,
			onDone: t
		}, this.replaying = !0, !0);
	}
	tick() {
		let e = this.replay;
		if (!e) return;
		let t = (this.$engine.$frame || 0) - e.base;
		for (; e.index < e.events.length && e.events[e.index].f - e.first <= t;) {
			let t = e.events[e.index++], n = t.t === "keydown" || t.t === "keyup", r = {
				type: t.t,
				name: H[t.t] || "onClick",
				code: n ? t.c : void 0,
				cancelBubble: !1,
				preventDefault() {}
			};
			n || (r.canvasX = t.x, r.canvasY = t.y, r.gameX = t.gx, r.gameY = t.gy), this.collectEvent(r);
		}
		e.index >= e.events.length && (this.replay = null, this.replaying = !1, e.onDone && e.onDone());
	}
	runEvent(e, t, n) {
		if (!e) return;
		let { props: r, offsetParent: i } = e;
		n.props = r;
		try {
			r?.[t]?.(n, r);
		} catch (e) {
			console.error("[EventStream] 事件处理器异常", e);
		}
		!n.cancelBubble && this.runEvent(i, t, n);
	}
	runEvents() {
		let e = this.currentFramesList;
		this.currentFramesList = [], e.forEach((e) => {
			let { name: t, $node: n } = e;
			this.runEvent(n, t, e);
		});
	}
	clearLongPress(e) {
		let t = this.longPressTimers.get(e);
		t && (clearTimeout(t), this.longPressTimers.delete(e));
	}
	startLongPress(e, t, n) {
		this.clearLongPress(e);
		let r = setTimeout(() => {
			this.longPressTimers.delete(e);
			let r = this.touchStarts.get(e);
			if (!r || r.longPressed) return;
			r.longPressed = !0, this.syntheticClicks.push({
				x: t,
				y: n,
				at: Date.now()
			}), this.syntheticClicks.length > z && this.syntheticClicks.shift(), this.nativeContextGuardAt = Date.now() + V;
			try {
				navigator.vibrate && navigator.vibrate(12);
			} catch {}
			let { canvasX: i, canvasY: a, gameX: o, gameY: s } = this.toCanvasPoint(t, n), c = {
				type: "contextmenu",
				name: H.contextmenu,
				canvasX: i,
				canvasY: a,
				gameX: o,
				gameY: s,
				code: void 0,
				cancelBubble: !1,
				preventDefault() {}
			};
			this.recordInput(c), this.collectEvent(c);
		}, B);
		this.longPressTimers.set(e, r);
	}
	bind(e, t) {
		e.forEach((e) => {
			let n = e.toLowerCase();
			t.addEventListener(n, this.callback, { passive: !1 }), this.bindings.push({
				dom: t,
				type: n
			});
		});
	}
	bindEvents() {
		this.$bound ||= (this.bind(P, this.canvas), this.bind(N, window), !0);
	}
	destroy() {
		this.$bound && (this.bindings.forEach(({ dom: e, type: t }) => {
			e.removeEventListener(t, this.callback, { passive: !1 });
		}), this.bindings = [], this.$bound = !1, this.currentFramesList = [], this.longPressTimers.forEach((e) => clearTimeout(e)), this.longPressTimers.clear(), this.nativeContextGuardAt = 0, this.touchStarts.clear(), this.syntheticClicks = [], this.recording = null, this.replay = null, this.replaying = !1);
	}
	calcChildren(e, t, n, r) {
		let { children: i } = e;
		i.forEach((r) => this.calcAnything(r, t, n, e));
	}
	calcNode(e, t, n, r) {
		let i = c(e.props, t, n);
		e.offsetParent = r, this.calcEvent(e, i), this.calcChildren(e, i.x, i.y, r);
	}
	calcEvent(e, t) {
		let { props: n } = e;
		if (!n || n.pointerEvents === "none") return;
		let r = this.pixelRatio, i = t.x * r, a = t.y * r, o = i + t.width * r, s = a + t.height * r;
		this.currentFramesList.forEach((t) => {
			t.code ? t.$node ||= e : t.canvasX >= i && t.canvasX < o && t.canvasY >= a && t.canvasY < s && (t.$node = e);
		});
	}
	calcAnything(e, t, n, r) {
		_(e) ? this.calcNode(e, t, n, r) : v(e) || (d(e) ? e.forEach((e) => this.calcAnything(e, t, n, r)) : g(e) && this.calcAnything(e.$node, t, n, r));
	}
	calc(e) {
		if (this.currentFramesList.some((e) => !!e.code)) {
			let t = U(e);
			this.currentFramesList.forEach((e) => {
				e.code && !e.$node && t && (e.$node = t);
			});
		}
		this.calcAnything(e, 0, 0, null), this.runEvents();
	}
}, G = class {
	constructor(e) {
		this.event = Object.create(null), this.mixin = e;
	}
	on(e, t) {
		return (this.event[e] || (this.event[e] = [])).push(t), t;
	}
	once(e, t) {
		let n = (...r) => (this.off(e, n), t.apply(this, r));
		return n.$origin = t, this.on(e, n);
	}
	emit(e, t, n) {
		let r = this.event[e] || (this.event[e] = []), i, a = !1;
		return r.slice().forEach((r) => {
			let o;
			try {
				o = r.call(this, t, this.mixin, n);
			} catch (t) {
				console.error(`[EventEmitter] ${e} 监听异常`, t), a = !0;
				return;
			}
			o === !1 && (a = !0), o !== void 0 && (i = o);
		}), !a && i;
	}
	off(e, t) {
		let n = this.event[e];
		if (!n || !t) return;
		let r = n.findIndex((e) => e === t || e.$origin === t);
		r >= 0 && n.splice(r, 1);
	}
	registry(...e) {
		e.forEach((e) => {
			Object.entries(e).forEach(([e, t]) => {
				this.on(e, t);
			});
		});
	}
};
// src/Engine/core/Node.js
function K(e, t, ...n) {
	let r = this;
	return {
		creator: e,
		props: t,
		children: n,
		get $parent() {
			return r;
		}
	};
}
function q(e = 0, t = 1, n = 1, r = 1, i = !0) {
	let a = r < 1, o = a ? 0 : Math.max(1, 1e3 / 60 * r), s = e, c = 0, l = 0;
	return () => {
		let r = performance.now();
		l ||= r;
		let u = Math.min(r - l, 250);
		if (l = r, !a) {
			if ((c += u) < o) return s;
			c %= o;
		}
		return (s += n) > t && (s = i ? e : t), s;
	};
}
function J(e) {
	let t = Object.create(null), n = e.$parent;
	Object.entries(e.creator).forEach(([e, n]) => {
		n.bind && (t[e] = n.bind(t));
	}), t.$createElement = K, t.createLoop = q, t.$config = n.$config, t.$state = n.$state, t.$loader = n.$loader, t.$event = n.$event, t.$sound = n.$sound, t.$render = n.$render, t.props = e.props, t.children = e.children, t.onCreate?.(), e.$instance = t, e.$node = null, X(e);
}
function Y(e) {
	v(e) || (g(e) ? (Y(e.$node), e.$instance.onDestroy?.()) : d(e) ? e.forEach((e) => {
		Y(e);
	}) : _(e) && Y(e.children));
}
function ie(e, t) {
	let n = e.$instance;
	t.$instance = n, t.$node = e.$node;
	let r = n.props;
	n.props = t.props, n.children = t.children, n.onUpdate?.(t.props, r), X(t);
}
function X(e) {
	let t = e.$instance.render?.();
	e.$node = Z(e.$node, t);
}
function Z(e, t) {
	if (e === t && !d(t)) return t;
	if (v(t)) Y(e);
	else if (_(t)) _(e) ? Z(e?.children, t.children) : (Y(e), Z(null, t.children));
	else if (g(t)) e && e.creator === t.creator && e.props?.key === t.props?.key ? ie(e, t) : (Y(e), J(t));
	else if (d(t)) {
		t.nodeMap = /* @__PURE__ */ new Map();
		let n = d(e) ? e.nodeMap || new Map(e.map((e, t) => [e?.props?.key ?? t, e])) : null;
		n || Y(e);
		for (let e = 0; e < t.length; e++) {
			let r = t[e], i = r?.props?.key ?? e;
			t.nodeMap.set(i, r), Z(n && n.get(i), r);
		}
		n && n.forEach((e, n) => {
			t.nodeMap.has(n) || Y(e);
		});
	}
	return t;
}
// src/Engine/utils/object.js
function ae(e) {
	if (typeof structuredClone == "function") try {
		return structuredClone(e);
	} catch {}
	return JSON.parse(JSON.stringify(e));
}
// src/Engine/utils/string.js
function Q(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) e.charCodeAt(n) > 127 ? t += 2 : t += 1;
	return t;
}
// src/Engine/utils/storage.js
function oe(e, t) {
	return localStorage.setItem(e, JSON.stringify(t));
}
function se(e) {
	try {
		return JSON.parse(localStorage.getItem(e));
	} catch {
		return null;
	}
}
// src/Engine/utils/physics.js
var ce = (e, t, n, r, i) => {
	let a = /* @__PURE__ */ new Map(), o = [];
	if (e.x === t.x && e.y === t.y) return [];
	function s(s) {
		let { x: c, y: l } = s;
		if (c === t.x && l === t.y) {
			for (; s.start;) o.push(s), s = s.start;
			return !1;
		}
		return c < 0 || l < 0 || c >= r || l >= i || n[l][c] || a.has([c, l] + "") || c === e.x && l === e.y ? !1 : (a.set([c, l] + "", 1), !0);
	}
	function c(e) {
		let { x: t, y: n } = e;
		return [
			{
				x: t - 1,
				y: n,
				sy: 1,
				rad: Math.PI,
				dir: "left"
			},
			{
				x: t + 1,
				y: n,
				sy: 2,
				rad: 0,
				dir: "right"
			},
			{
				x: t,
				y: n + 1,
				sy: 0,
				rad: Math.PI * .5,
				dir: "bottom"
			},
			{
				x: t,
				y: n - 1,
				sy: 3,
				rad: Math.PI * 1.5,
				dir: "top"
			}
		].map((t) => (t.start = e, t)).filter(s);
	}
	let l = (e, t) => {
		if (t === 0 || e.length === 0) return;
		let n = [];
		for (let t of e) {
			let e = c(t);
			if (o.length) return;
			n.push(...e);
		}
		return l(n, t - 1), n;
	};
	return l([e], 1e400), o.map((e) => (delete e.start, e));
}, $ = 30, le = class {
	constructor(e) {
		this.$app = e, this.checkRunTime() ? (this.$loader = new A(), this.$loader.loadConfig().catch((e) => (alert("config.json不存在" + e), null)).then((e) => e && this.init(e))) : alert("不能直接运行index.html 或者 Chrome版本太老");
	}
	checkRunTime() {
		return location.protocol !== "file:" && typeof fetch == "function" && typeof Promise == "function" && typeof requestAnimationFrame == "function" && !!document.createElement("canvas").getContext("2d");
	}
	init(e) {
		document.title = e.title, this.$config = e, this.$state = { save: Object.create(null) }, this.$sound = new j(e), this.$loader.attachSound(this.$sound), this.$render = new b(e, this.$loader), this.$eventStream = new W(this), this.$event = new G({
			$config: this.$config,
			$state: this.$state,
			$loader: this.$loader,
			$sound: this.$sound,
			$render: this.$render
		}), this.$event.mixin.$event = this.$event, this.$root = null, this.$loader.init(e), this.gameStart();
	}
	gameStop() {
		this.$running = !1, this.$requestAnimationId &&= (cancelAnimationFrame(this.$requestAnimationId), null), this.$eventStream?.destroy?.();
	}
	gameStart() {
		if (this.$running) return;
		this.$eventStream?.bindEvents?.(), this.$running = !0;
		let e = () => {
			this.$running && (this.$requestAnimationId = requestAnimationFrame(() => {
				if (this.$running) try {
					typeof document < "u" && document.hidden || this.gameKeyFrame(), this.$frameErrors = 0, this.$lastFrameError = null;
				} catch (e) {
					this.reportFrameError?.(e);
				} finally {
					e();
				}
			}));
		};
		e();
	}
	reportFrameError(e) {
		this.$frameErrors = (this.$frameErrors || 0) + 1;
		let t = e && e.message || String(e);
		t !== this.$lastFrameError && (this.$lastFrameError = t, console.error("[Engine] 帧更新异常，循环已跳过该帧", e)), this.$frameErrors >= $ && (this.gameStop(), console.error(`[Engine] 连续 ${$} 帧异常，已停止游戏循环`, e), this.showFatalError(t));
	}
	showFatalError(e) {
		let t = document.getElementById("engine-fatal");
		if (!t) {
			t = document.createElement("div"), t.id = "engine-fatal", Object.assign(t.style, {
				position: "fixed",
				left: "50%",
				top: "50%",
				transform: "translate(-50%, -50%)",
				zIndex: "99999",
				maxWidth: "80vw",
				padding: "16px 20px",
				background: "#1b1b1b",
				color: "#fff",
				border: "1px solid #f66",
				borderRadius: "8px",
				font: "14px/1.6 sans-serif",
				textAlign: "center"
			});
			let e = document.createElement("div");
			t.appendChild(e);
			let n = document.createElement("button");
			n.textContent = "刷新重试", n.style.marginTop = "12px", n.addEventListener("click", () => location.reload()), t.appendChild(n), document.body.appendChild(t);
		}
		t.firstChild.textContent = `引擎已停止：连续 ${$} 帧异常。${e || ""}`;
	}
	gameKeyFrame() {
		this.$frame = (this.$frame || 0) + 1, this.$eventStream?.tick?.(), this.$eventStream.calc(this.$root);
		let e = K.call(this, this.$app, null);
		this.$root = Z(this.$root, e), this.$render.render(this.$root);
	}
};
export { t as FONT_FAMILY, Q as calcLength, ae as clone, le as default, ce as findPath, se as getStorage, oe as setStorage };
