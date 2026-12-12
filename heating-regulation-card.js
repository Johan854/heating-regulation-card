/*
 * Heating Regulation Card — régulation gainable + poêle
 * Johan854 — style verre, thème clair/sombre auto, éditeur visuel, FR
 * Fonctionne avec le package chauffage_gainable_poele.yaml
 */

{ // bloc isolé : aucune variable ne fuit vers les autres cartes
const HRC_VERSION = "1.11.0";

/* === NUANCE COMMUNE v2 (cartes Johan854) ===
 * Bloc identique dans toutes les cartes. Options : nuance, nuance_perso, intensite.
 * nuance "theme" (par défaut) : suit la variable carte-nuance du thème Home Assistant ;
 * si elle n'existe pas, la carte garde ses couleurs d'origine. Intensité : 0 = neutre, 1 = normal, 2 = très coloré. */
const GV_NUANCES = [["braise", "Braise (rouge)", "#e0524f"], ["ocean", "Océan (bleu)", "#2f8fd8"], ["lagon", "Lagon (turquoise)", "#1fb5a8"], ["foret", "Forêt (vert)", "#3fae5a"], ["lavande", "Lavande (violet)", "#8a63d8"], ["framboise", "Framboise (rose)", "#e05597"], ["ambre", "Ambre (orange)", "#e8902c"], ["ardoise", "Ardoise (neutre)", "#7d8595"]];
const GV_DEFAULTS = { nuance: "theme", intensite: 1 };
const gvAccent = (c) => {
  const p = c && c.nuance_perso;
  if (c && c.nuance === "perso") {
    if (Array.isArray(p) && p.length === 3) return "#" + p.map((v) => Math.max(0, Math.min(255, Math.round(+v || 0))).toString(16).padStart(2, "0")).join("");
    if (typeof p === "string" && /^#?[0-9a-f]{6}$/i.test(p.trim())) return "#" + p.trim().replace("#", "");
  }
  const n = GV_NUANCES.find((x) => x[0] === (c && c.nuance));
  return n ? n[2] : "var(--carte-nuance)";
};
/* Variables posées sur <ha-card> : --g-bg-x (fond dégradé teinté) et --acc-ui-x (couleur d'accent).
 * Sans nuance (thème sans carte-nuance), elles sont invalides : chaque carte retombe alors sur ses couleurs d'origine. */
const gvStyle = (c, dark) => {
  const i = Number(c && c.intensite), ai = Number.isFinite(i) ? Math.max(0, Math.min(2, i)) : 1;
  const m = (pct, base) => `color-mix(in srgb,var(--acc-ui) ${+(pct * ai).toFixed(1)}%,${base})`;
  const bg = dark ? `linear-gradient(160deg,${m(5, "#1b1e32")} 0%,${m(11, "#1f1b2c")} 55%,${m(22, "#1c1620")} 100%)`
    : `linear-gradient(160deg,${m(2, "#f8f9fd")} 0%,${m(5, "#eef1f8")} 55%,${m(11, "#f8f8fa")} 100%)`;
  return `--acc-ui:${gvAccent(c)};--g-bg-x:${bg};--acc-ui-x:color-mix(in srgb,var(--acc-ui) ${dark ? "80%,#fff" : "82%,#000"})`;
};
const GV_FIELDS = [
  { name: "nuance", selector: { select: { mode: "dropdown", options: [{ value: "theme", label: "Selon le thème (couleurs d'origine)" }, ...GV_NUANCES.map((n) => ({ value: n[0], label: n[1] })), { value: "perso", label: "Personnalisée" }] } } },
  { name: "nuance_perso", selector: { color_rgb: {} } },
  { name: "intensite", selector: { number: { min: 0, max: 2, step: 0.1, mode: "slider" } } }];
const GV_LABELS = { nuance: "Nuance de couleur", nuance_perso: "Couleur personnalisée (nuance « Personnalisée »)", intensite: "Intensité de la nuance" };
/* === FIN NUANCE COMMUNE === */

const HRC_DEFAULT_ENTITIES = {
  ext: "sensor.station_meteo_probe_temperature",
  soufflage: "sensor.esp_volet_combles_temperature_soufflage_gainable",
  reprise: "sensor.esp_volet_combles_temperature_caisson_reprise_gainable",
  puissance: "sensor.esp_tableau_gainable_puissance",
  gainable: "climate.clim",
  poele: "climate.maison_2",
  poele_status: "sensor.maison_status",
  degivrages: "counter.gainable_degivrages_nuit",
  nuit_reduite: "input_boolean.gainable_nuit_reduite",
  hiver: "input_boolean.ete_hiver",
  consigne_calculee: "sensor.gainable_consigne_poele_calculee",
  puissance_moy: "sensor.gainable_puissance_moyenne_10_min",
  degivrage_recent: "binary_sensor.gainable_degivrage_recent",
  ecart_caisson: "input_number.gainable_ecart_caisson",
  puissance_basse: "input_number.gainable_puissance_basse",
  puissance_haute: "input_number.gainable_puissance_haute",
  consigne_jour: "input_number.gainable_consigne_jour",
  consigne_nuit: "input_number.gainable_consigne_nuit",
  consigne_max: "input_number.gainable_consigne_max_poele",
  seuil_ext: "input_number.gainable_seuil_ext_bascule",
  seuil_degivrages: "input_number.gainable_seuil_degivrages",
  seuil_soufflage: "input_number.gainable_seuil_soufflage",
  seuil_ext_poele: "input_number.poele_seuil_ext_marche",
  heure_arret: "input_datetime.poele_heure_arret",
  heure_semaine: "input_datetime.poele_heure_matin_semaine",
  heure_weekend: "input_datetime.poele_heure_matin_weekend",
  comptage: "input_boolean.gainable_comptage_degivrages",
  debut_semaine: "input_datetime.gainable_debut_comptage_semaine",
  debut_repos: "input_datetime.gainable_debut_comptage_repos",
  ventil_jour: "input_select.gainable_ventilation_jour",
  ventil_nuit: "input_select.gainable_ventilation_nuit",
  energie: "sensor.clim",
  absence: "input_boolean.chauffage_absence",
  seuil_relance: "input_number.poele_seuil_temp_relance",
  maison: "sensor.maison_air_temperature",
  sommeil: "input_boolean.chauffage_sommeil_jour",
  seuil_force: "input_number.poele_seuil_force_nuit",
  heure_avancee: "input_datetime.poele_heure_matin_avancee",
  puissance_45: "sensor.gainable_puissance_moyenne_45_min",
};

/* Températures affichées dans l'onglet Bilan (remplaçables par bilan_temperatures) */
const HRC_BILAN_TEMPS = [
  { entity: "sensor.station_meteo_probe_temperature", name: "Extérieur", min: true },
  { entity: "sensor.esp_suite_temperature_salle_de_bain_suite", name: "SdB suite" },
  { entity: "sensor.echo_dot_logan_temperature_2", name: "Chambre Logan" },
  { entity: "sensor.echo_dot_shaun_temperature_2", name: "Chambre Shaun" },
  { entity: "sensor.esp_volet_combles_temperature_caisson_reprise_gainable", name: "Caisson reprise" },
  { entity: "sensor.esp_volet_combles_temperature_soufflage_gainable", name: "Soufflage", max: true },
];

const HRC_TABS = [
  { id: "consignes", label: "Consignes", icon: "mdi:thermostat" },
  { id: "nuit", label: "Nuit", icon: "mdi:weather-night" },
  { id: "poele", label: "Poêle", icon: "mdi:fireplace" },
  { id: "pac", label: "Maintien PAC", icon: "mdi:flash-auto" },
  { id: "bilan", label: "Bilan", icon: "mdi:chart-box-outline" },
  { id: "repart", label: "Répartition", icon: "mdi:chart-histogram" },
];

const HRC_POELE_FR = {
  OFF: "Éteint",
  "STAND-BY": "Veille",
  ALLUMAGE: "Allumage",
  "CHARGE PELLET": "Chargement",
  "FLAMME LUMIERE": "Flamme",
  TRAVAIL: "En chauffe",
  "NETTOYAGE CREUSET": "Nettoyage creuset",
  "NETTOYAGE FINAL": "Nettoyage final",
  ALARME: "Alarme",
  "MEM. D'ALARME": "Mém. alarme",
};

class HeatingRegulationCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._tab = null;
    this._history = null;
    this._historyTs = 0;
    this._bilan = null;
    this._bilanTs = 0;
    this._rpSel = "nuit_cur";
    this._dragging = new Set();
  }

  static getStubConfig() {
    return { title: "Régulation chauffage", theme: "auto", nuance: "theme", intensite: 1 };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        {
          name: "theme",
          selector: { select: { mode: "dropdown", options: [
            { value: "auto", label: "Automatique (thème de Home Assistant)" },
            { value: "light", label: "Clair" }, { value: "dark", label: "Sombre" } ] } },
        },
        ...GV_FIELDS,
        {
          name: "default_tab",
          selector: {
            select: {
              mode: "dropdown",
              options: HRC_TABS.map((t) => ({ value: t.id, label: t.label })),
            },
          },
        },
        { name: "show_history", selector: { boolean: {} } },
        { name: "embedded", selector: { boolean: {} } },
        {
          name: "history_hours",
          selector: { number: { min: 3, max: 24, step: 1, mode: "slider" } },
        },
        {
          type: "expandable",
          name: "entities",
          title: "Entités (laisser vide = valeurs du package)",
          schema: [
            { name: "ext", selector: { entity: { domain: "sensor" } } },
            { name: "soufflage", selector: { entity: { domain: "sensor" } } },
            { name: "reprise", selector: { entity: { domain: "sensor" } } },
            { name: "puissance", selector: { entity: { domain: "sensor" } } },
            { name: "gainable", selector: { entity: { domain: "climate" } } },
            { name: "poele", selector: { entity: { domain: "climate" } } },
            { name: "poele_status", selector: { entity: { domain: "sensor" } } },
            { name: "hiver", selector: { entity: { domain: "input_boolean" } } },
            { name: "energie", selector: { entity: { domain: "sensor", device_class: "energy" } } },
          ],
        },
      ],
      computeLabel: (s) =>
        ({
          ...GV_LABELS,
          title: "Titre",
          theme: "Thème",
          default_tab: "Onglet par défaut",
          show_history: "Afficher la courbe de la nuit",
          embedded: "Sans cadre (intégrée dans une autre carte)",
          history_hours: "Durée de la courbe (heures)",
          ext: "Température extérieure",
          soufflage: "Température soufflage",
          reprise: "Température reprise (caisson)",
          puissance: "Puissance gainable",
          gainable: "Gainable (climate)",
          poele: "Poêle (climate)",
          poele_status: "Statut du poêle",
          hiver: "Interrupteur été / hiver",
          energie: "Énergie gainable (kWh, onglet Bilan)",
        })[s.name] || s.name,
    };
  }

  setConfig(config) {
    this._config = {
      title: "Régulation chauffage",
      ...GV_DEFAULTS,
      theme: "auto",
      default_tab: "consignes",
      show_history: true,
      history_hours: 12,
      ...config,
    };
    if (this._config.default_tab === "loi") this._config.default_tab = "pac"; // ancien onglet Loi d'eau
    this._ent = { ...HRC_DEFAULT_ENTITIES, ...(config.entities || {}) };
    if (!this._tab) this._tab = this._config.default_tab;
    this._built = false;
    if (this._hass) this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) this._render();
    else this._update();
    this._maybeFetchHistory();
    if (this._tab === "bilan" || this._tab === "repart") this._maybeFetchBilan();
  }

  getCardSize() {
    return 8;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  /* ---------- helpers état ---------- */
  _st(key) {
    return this._hass?.states[this._ent[key]];
  }
  _num(key, def = NaN) {
    const s = this._st(key);
    const v = s ? parseFloat(s.state) : NaN;
    return isNaN(v) ? def : v;
  }
  _fmt(v, d = 1) {
    return isNaN(v) ? "–" : v.toLocaleString("fr-FR", { maximumFractionDigits: d, minimumFractionDigits: d });
  }
  _on(key) {
    return this._st(key)?.state === "on";
  }
  _time(key) {
    const s = this._st(key);
    if (!s) return "";
    return (s.state || "").slice(0, 5);
  }

  _isDark() {
    const t = this._config && this._config.theme;
    if (t === "dark") return true;
    if (t === "light") return false;
    const dm = this._hass && this._hass.themes && this._hass.themes.darkMode;
    if (typeof dm === "boolean") return dm;
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  _mode() {
    const status = this._st("poele_status")?.state;
    if (this._on("absence")) return { label: "Absent", icon: "mdi:home-export-outline", cls: "away" };
    if (this._on("nuit_reduite")) {
      const h = new Date().getHours() + new Date().getMinutes() / 60, wd = new Date().getDay();
      const jour = this._on("sommeil") && wd >= 1 && wd <= 5 && h >= 9 && h < 15.5;
      return jour ? { label: "Réduit (sommeil)", icon: "mdi:sleep", cls: "night" } : { label: "Nuit réduite", icon: "mdi:weather-night", cls: "night" };
    }
    if (status === "TRAVAIL") return { label: "Poêle en chauffe", icon: "mdi:fire", cls: "fire" };
    if (!this._on("hiver")) return { label: "Mode été", icon: "mdi:white-balance-sunny", cls: "summer" };
    return { label: "Gainable seul", icon: "mdi:hvac", cls: "normal" };
  }

  /* ---------- services ---------- */
  _setNumber(key, value) {
    this._hass.callService("input_number", "set_value", { entity_id: this._ent[key], value: Number(value) });
  }
  _setTime(key, value) {
    if (!value) return;
    this._hass.callService("input_datetime", "set_datetime", { entity_id: this._ent[key], time: value + ":00" });
  }
  _toggle(key) {
    if (key === "absence" && !window.confirm(this._on("absence") ? "Retour à la maison : rallumer le chauffage normal ?" : "Départ : éteindre le poêle et passer le gainable en réduit ?")) return;
    this._hass.callService("input_boolean", "toggle", { entity_id: this._ent[key] });
  }
  _moreInfo(key) {
    const ev = new Event("hass-more-info", { bubbles: true, composed: true });
    ev.detail = { entityId: this._ent[key] };
    this.dispatchEvent(ev);
  }

  /* ---------- historique (courbe de la nuit) ---------- */
  async _maybeFetchHistory() {
    if (!this._config?.show_history || !this._hass) return;
    const now = Date.now();
    if (now - this._historyTs < 5 * 60 * 1000) return;
    this._historyTs = now;
    try {
      const start = new Date(now - this._config.history_hours * 3600 * 1000).toISOString();
      const res = await this._hass.callWS({
        type: "history/history_during_period",
        start_time: start,
        entity_ids: [this._ent.puissance, this._ent.soufflage, this._ent.ext],
        minimal_response: true,
        no_attributes: true,
      });
      const conv = (arr) =>
        (arr || [])
          .map((p) => ({ t: (p.lu || p.lc) * 1000, v: parseFloat(p.s) }))
          .filter((p) => !isNaN(p.v));
      this._history = {
        start: now - this._config.history_hours * 3600 * 1000,
        end: now,
        p: conv(res[this._ent.puissance]),
        s: conv(res[this._ent.soufflage]),
        e: conv(res[this._ent.ext]),
      };
      this._renderHistory();
    } catch (e) {
      this._history = null;
    }
  }

  /* ---------- bilan nuit / jour ---------- */
  _bilanTemps() {
    const t = this._config.bilan_temperatures;
    return Array.isArray(t) && t.length ? t.map((x) => (typeof x === "string" ? { entity: x } : x)) : HRC_BILAN_TEMPS;
  }

  async _maybeFetchBilan(force = false) {
    if (!this._hass || this._bilanBusy) return;
    const now = Date.now();
    if (!force && now - this._bilanTs < 5 * 60 * 1000) return;
    if (force && this._bilan && now - this._bilanTs < 60 * 1000) return;
    this._bilanTs = now;
    this._bilanBusy = true;
    try {
      const start = now - 96 * 3600 * 1000; // 4 jours : de quoi avoir 2 nuits et 2 jours complets
      // 1. périodes : historique de l'interrupteur "comptage actif"
      const hist = await this._hass.callWS({
        type: "history/history_during_period",
        start_time: new Date(start).toISOString(),
        entity_ids: [this._ent.comptage, this._ent.degivrages],
        minimal_response: true,
        no_attributes: true,
      });
      const pts = (hist[this._ent.comptage] || [])
        .map((p) => ({ t: (p.lu || p.lc) * 1000, on: p.s === "on", ok: p.s === "on" || p.s === "off" }))
        .filter((p) => p.ok);
      const periods = [];
      for (const p of pts) {
        const type = p.on ? "nuit" : "jour";
        const last = periods[periods.length - 1];
        if (last && last.type === type) continue; // redémarrage HA : même état, on prolonge
        if (last) last.end = p.t;
        periods.push({ type, start: p.t, end: now });
      }
      if (periods.length) periods[0].partial = true; // début coupé par la fenêtre de 96 h
      const pick = (type) => {
        const l = periods.filter((x) => x.type === type);
        const cur = periods.length && periods[periods.length - 1].type === type ? l.pop() : null;
        let prev = l.pop() || null;
        if (prev && prev.partial) prev = null;
        let prev2 = prev ? l.pop() || null : null;
        if (prev2 && prev2.partial) prev2 = null;
        return { cur, prev, prev2 };
      };
      const nuit = pick("nuit"), jour = pick("jour");
      // 2. statistiques 5 min : énergie (variation) et températures (moyenne / min)
      const temps = this._bilanTemps();
      const ids = [this._ent.energie, this._ent.puissance, ...temps.map((x) => x.entity)];
      const stats = await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: new Date(start).toISOString(),
        end_time: new Date(now).toISOString(),
        statistic_ids: ids,
        period: "5minute",
        types: ["change", "mean", "min", "max"],
      });
      const ts = (v) => (typeof v === "number" ? (v < 1e12 ? v * 1000 : v) : Date.parse(v));
      const deg = (hist[this._ent.degivrages] || []).map((p) => ({ t: (p.lu || p.lc) * 1000, v: parseFloat(p.s) }));
      const calc = (per) => {
        if (!per) return null;
        const inP = (r) => { const t = ts(r.start); return t >= per.start - 150000 && t < per.end - 150000; };
        const rowsE = (stats[this._ent.energie] || []).filter(inP);
        const kwh = rowsE.reduce((a, r) => a + (Number(r.change) || 0), 0);
        const h = (per.end - per.start) / 3600000;
        const t = temps.map((x) => {
          const rows = (stats[x.entity] || []).filter(inP).filter((r) => r.mean != null);
          const mean = rows.length ? rows.reduce((a, r) => a + r.mean, 0) / rows.length : NaN;
          const vmin = rows.length ? Math.min(...rows.map((r) => (r.min != null ? r.min : r.mean))) : NaN;
          const vmax = rows.length ? Math.max(...rows.map((r) => (r.max != null ? r.max : r.mean))) : NaN;
          return { mean, vmin, vmax };
        });
        let d = NaN;
        if (per.type === "nuit") {
          const v = deg.filter((p) => p.t >= per.start && p.t <= per.end && !isNaN(p.v)).map((p) => p.v);
          d = v.length ? Math.max(...v) : NaN;
        }
        return { ...per, kwh: rowsE.length ? kwh : NaN, h, kw: rowsE.length && h > 0 ? kwh / h : NaN, temps: t, deg: d };
      };
      this._bilan = {
        nuit: { prev: calc(nuit.prev), prev2: calc(nuit.prev2), cur: calc(nuit.cur) },
        jour: { prev: calc(jour.prev), prev2: calc(jour.prev2), cur: calc(jour.cur) },
        raw: { stats, ts, per: { nuit_prev: nuit.prev, nuit_cur: nuit.cur, jour_prev: jour.prev, jour_cur: jour.cur } },
      };
    } catch (e) {
      this._bilan = { error: String(e && e.message ? e.message : e) };
    }
    this._bilanBusy = false;
    if (this._tab === "bilan") this._renderBilan();
    if (this._tab === "repart") this._renderRepart();
  }

  _renderBilan() {
    const box = this.shadowRoot.getElementById("bilan");
    if (!box || !this._bilan) return;
    if (this._bilan.error) {
      box.innerHTML = `<div class="row missing">Bilan indisponible : ${this._bilan.error}</div>`;
      return;
    }
    const hm = (t) => new Date(t).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    const day = (t) => new Date(t).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric" });
    const dur = (h) => { const m = Math.round(h * 60); return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`; };
    const block = (title, icon, b) => {
      // Les deux dernières périodes TERMINÉES, pour pouvoir les comparer
      const cols = [["Avant-dernière", b.prev2], ["Dernière", b.prev]];
      const cell = (p, f) => `<td>${p ? f(p) : "–"}</td>`;
      const row = (label, f, cls = "") => `<tr class="${cls}"><th>${label}</th>${cols.map(([, p]) => cell(p, f)).join("")}</tr>`;
      const temps = this._bilanTemps();
      return `
        <div class="bilan">
          <div class="bilan-h"><ha-icon icon="${icon}"></ha-icon>${title}</div>
          <table>
            <tr><th></th>${cols.map(([l]) => `<td class="colh">${l}</td>`).join("")}</tr>
            ${row("Période", (p) => `${day(p.start)} ${hm(p.start)}<br>→ ${p === b.cur ? "maintenant" : `${day(p.end) !== day(p.start) ? day(p.end) + " " : ""}${hm(p.end)}`}`, "small")}
            ${row("Durée", (p) => dur(p.h))}
            ${row("Consommation", (p) => {
              const ref = p === b.prev && b.prev2 && !isNaN(b.prev2.kwh) && !isNaN(p.kwh) ? p.kwh - b.prev2.kwh : NaN;
              const d = isNaN(ref) || Math.abs(ref) < 0.05 ? "" :
                ` <span class="${ref < 0 ? "dn" : "up"}">${ref < 0 ? "▼" : "▲"} ${this._fmt(Math.abs(ref), 1)}</span>`;
              return `<b>${this._fmt(p.kwh, 2)} kWh</b>${d}`;
            }, "hl")}
            ${row("Puissance moyenne", (p) => `${isNaN(p.kw) ? "–" : Math.round(p.kw * 1000) + " W"}`)}
            ${title === "Nuit" ? row("Dégivrages", (p) => (isNaN(p.deg) ? "–" : `${p.deg}`)) : ""}
            ${temps.map((x, i) => row(`${x.name || x.entity}${x.min ? " <span class=\"muted\">(min)</span>" : x.max ? " <span class=\"muted\">(max)</span>" : ""}`,
                (p) => { const v = p.temps[i]; return isNaN(v.mean) ? "–" : `${this._fmt(v.mean)}°${x.min ? ` <span class="muted">(${this._fmt(v.vmin)}°)</span>` : x.max ? ` <span class="muted">(${this._fmt(v.vmax)}°)</span>` : ""}`; },
                i === 0 ? "sep" : "")).join("")}
          </table>
        </div>`;
    };
    box.innerHTML = block("Nuit", "mdi:weather-night", this._bilan.nuit) + block("Jour", "mdi:white-balance-sunny", this._bilan.jour);
  }

  _renderRepart() {
    const box = this.shadowRoot.getElementById("repart");
    if (!box || !this._bilan) return;
    if (this._bilan.error) {
      box.innerHTML = `<div class="row missing">Répartition indisponible : ${this._bilan.error}</div>`;
      return;
    }
    const { stats, ts, per } = this._bilan.raw;
    if (!per[this._rpSel]) {
      const first = ["nuit_cur", "jour_cur", "nuit_prev", "jour_prev"].find((k) => per[k]);
      if (first) {
        this._rpSel = first;
        this.shadowRoot.querySelectorAll("[data-rp]").forEach((x) => x.classList.toggle("on", x.dataset.rp === first));
      }
    }
    const p = per[this._rpSel];
    if (!p) {
      box.innerHTML = `<div class="muted small">Pas encore de données pour cette période.</div>`;
      return;
    }
    const inP = (r) => { const t = ts(r.start); return t >= p.start - 150000 && t < p.end - 150000; };
    const dur = (min) => (min >= 60 ? `${Math.floor(min / 60)} h${min % 60 ? String(min % 60).padStart(2, "0") : ""}` : `${min} min`);
    const series = [
      ...this._bilanTemps().map((x) => ({ id: x.entity, name: x.name || x.entity, unit: "°", steps: [0.5, 1, 2, 5, 10] })),
      { id: this._ent.puissance, name: "Puissance gainable", unit: " W", steps: [100, 200, 250, 500, 1000], power: true },
    ];
    const W = 320, H = 92, L = 4, B = 16, T = 12;
    const hist = (sr) => {
      const vals = (stats[sr.id] || []).filter(inP).map((r) => r.mean).filter((v) => v != null && !isNaN(v));
      if (!vals.length) return `<div class="hgram"><div class="hg-h">${sr.name}</div><div class="muted small">Pas de relevés.</div></div>`;
      const lo = Math.min(...vals), hi = Math.max(...vals);
      const step = sr.steps.find((st) => (Math.floor(hi / st) - Math.floor(lo / st) + 1) <= 12) || sr.steps[sr.steps.length - 1];
      const b0 = Math.floor(lo / step), n = Math.floor(hi / step) - b0 + 1;
      const cnt = Array(n).fill(0);
      vals.forEach((v) => cnt[Math.min(n - 1, Math.floor(v / step) - b0)]++);
      const maxC = Math.max(...cnt), bw = (W - 2 * L) / n;
      const mean = vals.reduce((a, v) => a + v, 0) / vals.length;
      const dg = step < 1 ? 1 : 0;
      const lbl = (i) => sr.power ? `${(b0 + i) * step}` : this._fmt((b0 + i) * step, dg);
      const bars = cnt.map((c, i) => {
        const h = maxC ? (c / maxC) * (H - B - T) : 0, x = L + i * bw, y = H - B - h;
        return `<rect x="${(x + 1).toFixed(1)}" y="${y.toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${h.toFixed(1)}" rx="2" class="hg-bar"><title>${lbl(i)} à ${sr.power ? (b0 + i + 1) * step : this._fmt((b0 + i + 1) * step, dg)}${sr.unit} : ${dur(c * 5)}</title></rect>
          ${c ? `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 3).toFixed(1)}" class="hg-v">${dur(c * 5)}</text>` : ""}
          ${n <= 8 || i % 2 === 0 ? `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 4}" class="hg-x">${lbl(i)}</text>` : ""}`;
      }).join("");
      return `<div class="hgram">
        <div class="hg-h">${sr.name}<span class="muted">moy. ${sr.power ? Math.round(mean) : this._fmt(mean)}${sr.unit} · pas ${sr.power ? step : this._fmt(step, dg)}${sr.unit}</span></div>
        <svg viewBox="0 0 ${W} ${H}" class="hg">${bars}</svg></div>`;
    };
    box.innerHTML = series.map(hist).join("");
  }

  _renderHistory() {
    const box = this.shadowRoot.getElementById("hist");
    if (!box) return;
    const h = this._history;
    if (!h || !h.p.length) {
      box.innerHTML = `<div class="muted small">Pas encore d'historique.</div>`;
      return;
    }
    const W = 320, H = 90, pad = 4;
    const x = (t) => pad + ((t - h.start) / (h.end - h.start)) * (W - 2 * pad);
    const maxP = Math.max(2000, ...h.p.map((p) => p.v));
    const yP = (v) => H - pad - (v / maxP) * (H - 2 * pad);
    const yS = (v) => H - pad - ((v - 10) / 45) * (H - 2 * pad);
    const path = (pts, y) => {
      let d = "", last = null;
      for (const p of pts) {
        if (p.t < h.start) continue;
        const X = x(p.t).toFixed(1);
        if (last !== null) d += `L${X},${y(last).toFixed(1)}`;
        d += `${d ? "L" : "M"}${X},${y(p.v).toFixed(1)}`;
        last = p.v;
      }
      if (last !== null) d += `L${x(h.end).toFixed(1)},${y(last).toFixed(1)}`;
      return d;
    };
    // repérage des dégivrages : passage de > 300 W à < 20 W
    const marks = [];
    let prev = null;
    for (const p of h.p) {
      if (prev !== null && prev > 300 && p.v < 20 && p.t >= h.start) marks.push(p.t);
      prev = p.v;
    }
    const hours = [];
    const first = new Date(h.start); first.setMinutes(0, 0, 0);
    for (let t = first.getTime() + 3600e3; t < h.end; t += 3 * 3600e3) hours.push(t);
    box.innerHTML = `
      <svg viewBox="0 0 ${W} ${H + 14}" preserveAspectRatio="none" class="hist">
        ${hours.map((t) => `<line x1="${x(t)}" x2="${x(t)}" y1="0" y2="${H}" class="grid"/>
          <text x="${x(t)}" y="${H + 11}" class="axis">${new Date(t).getHours()}h</text>`).join("")}
        ${marks.map((t) => `<line x1="${x(t)}" x2="${x(t)}" y1="0" y2="${H}" class="frost"/>`).join("")}
        <path d="${path(h.p, yP)}" class="line-p"/>
        <path d="${path(h.s, yS)}" class="line-s"/>
      </svg>
      <div class="legend">
        <span><i class="dot p"></i>Puissance</span>
        <span><i class="dot s"></i>Soufflage</span>
        <span><i class="dot f"></i>${marks.length} dégivrage${marks.length > 1 ? "s" : ""}</span>
      </div>`;
  }

  /* ---------- rendu ---------- */
  _slider(key, label, unit = "°C", digits = 1) {
    const s = this._st(key);
    if (!s) return `<div class="row missing">${label} : <code>${this._ent[key]}</code> introuvable</div>`;
    const a = s.attributes;
    return `
      <div class="slider-row" data-key="${key}">
        <div class="slider-head">
          <span>${label}</span>
          <b class="val" data-val="${key}">${this._fmt(parseFloat(s.state), digits)} ${unit}</b>
        </div>
        <input type="range" min="${a.min}" max="${a.max}" step="${a.step}" value="${s.state}"
               data-slider="${key}" data-digits="${digits}" data-unit="${unit}">
      </div>`;
  }

  _selectRow(key, label, icon) {
    const s = this._st(key);
    if (!s) return `<div class="row missing">${label} : <code>${this._ent[key]}</code> introuvable</div>`;
    return `
      <div class="time-row">
        <span><ha-icon icon="${icon}"></ha-icon> ${label}</span>
        <select data-select="${key}">
          ${(s.attributes.options || []).map((o) => `<option value="${o}" ${o === s.state ? "selected" : ""}>${o}</option>`).join("")}
        </select>
      </div>`;
  }

  _timeRow(key, label) {
    const s = this._st(key);
    if (!s) return `<div class="row missing">${label} : <code>${this._ent[key]}</code> introuvable</div>`;
    return `
      <div class="time-row">
        <span>${label}</span>
        <input type="time" value="${this._time(key)}" data-time="${key}">
      </div>`;
  }

  _tabContent() {
    switch (this._tab) {
      case "consignes":
        return `
          ${this._slider("consigne_jour", "Consigne jour")}
          ${this._slider("consigne_nuit", "Consigne nuit réduite")}
          ${this._slider("consigne_max", "Consigne max avec le poêle")}
          ${this._selectRow("ventil_jour", "Ventilation jour", "mdi:fan")}
          <div class="hint">Consigne actuelle du gainable :
            <b data-live="gainable_target"></b>, ventilation <b data-live="gainable_fan"></b></div>`;
      case "nuit":
        return `
          <div class="rule">
            <div class="cond" data-cond="ext"><ha-icon icon="mdi:thermometer-chevron-down"></ha-icon>
              <span>Extérieur <b data-live="ext"></b> sous <b data-live="seuil_ext"></b></span></div>
            <div class="or">ou</div>
            <div class="cond" data-cond="deg"><ha-icon icon="mdi:snowflake-melt"></ha-icon>
              <span><b data-live="degivrages"></b> dégivrages sur <b data-live="seuil_degivrages"></b>
              et soufflage <b data-live="soufflage"></b> &gt; <b data-live="seuil_soufflage"></b></span></div>
          </div>
          <div class="sub">Fenêtre de comptage et de bascule</div>
          ${this._timeRow("debut_semaine", "Début, lendemain travaillé")}
          ${this._timeRow("debut_repos", "Début, lendemain repos / vacances")}
          ${this._st("comptage") ? `<div class="toggle-row" data-toggle="comptage">
            <span><ha-icon icon="mdi:counter"></ha-icon> Comptage actif</span>
            <div class="switch ${this._on("comptage") ? "on" : ""}" data-switch="comptage"><i></i></div>
          </div>` : `<div class="row missing">Comptage : <code>${this._ent.comptage}</code> introuvable</div>`}
          <div class="hint">Actif de l'heure de début jusqu'à la marche du poêle le matin (09:30 au plus tard).</div>
          ${this._slider("seuil_ext", "Bascule si extérieur sous")}
          ${this._slider("seuil_degivrages", "Après N dégivrages", "", 0)}
          ${this._slider("seuil_soufflage", "… et soufflage au-dessus de", "°C", 0)}
          ${this._selectRow("ventil_nuit", "Ventilation en nuit réduite", "mdi:fan-chevron-up")}
          ${this._config.show_history ? `<div class="sub">Courbe des ${this._config.history_hours} dernières heures</div><div id="hist"></div>` : ""}`;
      case "poele":
        return `
          <div class="toggle-row" data-toggle="hiver">
            <span><ha-icon icon="mdi:snowflake"></ha-icon> Mode hiver</span>
            <div class="switch ${this._on("hiver") ? "on" : ""}" data-switch="hiver"><i></i></div>
          </div>
          ${this._timeRow("heure_arret", "Arrêt le soir")}
          ${this._timeRow("heure_semaine", "Marche lun-ven")}
          ${this._timeRow("heure_weekend", "Marche sam-dim")}
          ${this._slider("seuil_ext_poele", "Marche le matin si extérieur sous")}
          ${this._slider("seuil_relance", "Relance à tout moment si la maison passe sous")}
          <div class="hint">Maison : <b data-live="maison"></b>. Relance après 10 min sous le seuil
            (ou poêle éteint 10 min avec la maison sous le seuil), en mode hiver et hors absence.</div>
          ${this._st("sommeil") ? `<div class="toggle-row" data-toggle="sommeil">
            <span><ha-icon icon="mdi:sleep"></ha-icon> Sommeil de jour (lun-ven 9h–15h30)</span>
            <div class="switch ${this._on("sommeil") ? "on" : ""}" data-switch="sommeil"><i></i></div>
          </div>
          <div class="hint">Activé : pas de relance du poêle de 9h à 15h30, gainable en réduit s'il force
            (moyenne 45 min <b data-live="p45"></b>), poêle à 15h30 si réduit, sèche-serviettes de la suite
            à 19 °C de 15h à 16h30 si réduit.</div>` : ""}
          ${this._st("heure_avancee") ? this._timeRow("heure_avancee", "Marche avancée si le gainable force (lun-ven)") : ""}
          ${this._st("seuil_force") ? this._slider("seuil_force", "Le gainable force au-dessus de", "W", 0) : ""}
          ${this._st("absence") ? `<div class="toggle-row" data-toggle="absence">
            <span><ha-icon icon="mdi:home-export-outline"></ha-icon> Absence (poêle éteint, gainable en réduit)</span>
            <div class="switch ${this._on("absence") ? "on" : ""}" data-switch="absence"><i></i></div>
          </div>` : ""}`;
      case "bilan":
        return `<div id="bilan"><div class="muted small">Calcul du bilan…</div></div>
          <div class="hint">Nuit = comptage des dégivrages actif (début réglé le soir → marche du poêle
            le matin), jour = le reste. Moyennes sur les relevés de 5 min.</div>`;
      case "repart":
        return `<div class="chips" id="rp-sel">
            ${[["nuit_cur", "Nuit en cours"], ["nuit_prev", "Nuit préc."], ["jour_cur", "Jour en cours"], ["jour_prev", "Jour préc."]]
              .map(([k, l]) => `<button class="pchip ${k === this._rpSel ? "on" : ""}" data-rp="${k}">${l}</button>`).join("")}
          </div>
          <div id="repart"><div class="muted small">Calcul…</div></div>
          <div class="hint">Temps passé dans chaque plage de valeur, d'après les relevés de 5 min.</div>`;
      case "pac":
        return `
          <div id="pac"></div>
          ${this._slider("puissance_basse", "Monter la consigne sous", "W", 0)}
          ${this._slider("puissance_haute", "Baisser la consigne au-dessus de", "W", 0)}
          <div class="hint">Avec le poêle en chauffe depuis 5 min : la consigne ne bouge pas au départ.
            Puis toutes les 3 min, selon la puissance moyenne du gainable sur 3 min :
            +0,5 °C sous le seuil bas, −0,5 °C au-dessus du seuil haut, rien entre les deux,
            entre la consigne jour et la consigne max. Rien ne bouge si la puissance instantanée
            est déjà dans la plage. Pause de 15 min après un dégivrage.<br>
            Maintenant : <b data-live="pac_etat"></b></div>`;
    }
    return "";
  }

  _renderPac() {
    const box = this.shadowRoot.getElementById("pac");
    if (!box) return;
    const lo = this._num("puissance_basse", 100);
    const hi = this._num("puissance_haute", 220);
    const moy = this._num("puissance_moy", NaN);
    const inst = this._num("puissance", NaN);
    const vmax = Math.max(400, Math.ceil((Math.max(hi * 1.6, isNaN(inst) ? 0 : inst, isNaN(moy) ? 0 : moy) + 1) / 100) * 100);
    const W = 320, H = 92, L = 10, R = 10, Y0 = 40, BH = 16;
    const X = (v) => L + (Math.min(Math.max(v, 0), vmax) / vmax) * (W - L - R);
    const step = vmax > 800 ? 200 : 100;
    const ticks = Array.from({ length: Math.floor(vmax / step) + 1 }, (_, i) => i * step);
    const mark = (v, cls, lbl, up) => isNaN(v) ? "" : `
      <line x1="${X(v)}" x2="${X(v)}" y1="${Y0 - 6}" y2="${Y0 + BH + 6}" class="${cls}-l"/>
      <text x="${Math.min(Math.max(X(v), 52), W - 52)}" y="${up ? Y0 - 11 : Y0 + BH + 18}" class="${cls}-t">${lbl}</text>`;
    box.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" class="ldo">
        <rect x="${L}" y="${Y0}" width="${W - L - R}" height="${BH}" rx="8" class="pw-bg"/>
        <rect x="${X(lo)}" y="${Y0}" width="${Math.max(0, X(hi) - X(lo))}" height="${BH}" class="pw-band"/>
        ${ticks.map((v) => `<text x="${X(v)}" y="${H - 4}" class="axis">${v}</text>`).join("")}
        ${mark(inst, "pw-inst", `${Math.round(inst)} W`, false)}
        ${mark(moy, "cur", `moy. 3 min ${Math.round(moy)} W`, true)}
      </svg>`;
  }

  _pacEtat() {
    const status = this._st("poele_status")?.state;
    const moy = this._num("puissance_moy", NaN);
    const g = this._st("gainable");
    const c = g ? parseFloat(g.attributes.temperature) : NaN;
    const base = `${isNaN(moy) ? "–" : Math.round(moy) + " W"} de moyenne, consigne ${this._fmt(c)} °C`;
    if (status !== "TRAVAIL") return `${base} · inactif (poêle pas en chauffe)`;
    if (this._on("nuit_reduite")) return `${base} · inactif (nuit réduite)`;
    if (this._on("degivrage_recent")) return `${base} · pause après dégivrage`;
    const jour = this._num("consigne_jour", 18), max = this._num("consigne_max", 22.5);
    const inst = this._num("puissance", NaN);
    const lo = this._num("puissance_basse", 100), hi = this._num("puissance_haute", 220);
    if (moy < lo)
      return inst >= lo ? `${base} · moyenne basse mais instantanée OK (${Math.round(inst)} W), on attend`
        : c >= max ? `${base} · au maximum` : `${base} · +0,5 °C dans 3 min max`;
    if (moy > hi)
      return inst <= hi ? `${base} · moyenne haute mais instantanée OK (${Math.round(inst)} W), on attend`
        : c <= jour ? `${base} · au minimum` : `${base} · −0,5 °C dans 3 min max`;
    return `${base} · dans la plage`;
  }

  _render() {
    if (!this._hass || !this._config) return;
    const dark = this._isDark();
    this._dark = dark;
    this.shadowRoot.innerHTML = `
      <style>${this._css()}</style>
      <ha-card class="${dark ? "dark" : "light"}${this._config.embedded ? " emb" : ""}" style="${gvStyle(this._config, dark)}">
        <div class="head">
          <div class="title">
            <ha-icon icon="mdi:home-thermometer"></ha-icon>
            <span>${this._config.title}</span>
          </div>
          <div class="chip" id="mode"></div>
        </div>
        <div class="tiles">
          ${this._tile("ext", "mdi:thermometer", "Extérieur")}
          ${this._tile("soufflage", "mdi:weather-windy", "Soufflage")}
          ${this._tile("reprise", "mdi:home-thermometer-outline", "Reprise")}
          ${this._tile("puissance", "mdi:flash", "Gainable")}
          ${this._tile("poele_status", "mdi:fireplace", "Poêle")}
          ${this._tile("degivrages", "mdi:snowflake-melt", "Dégivrages")}
        </div>
        <div class="tabs">
          ${HRC_TABS.map((t) => `<button class="tab ${t.id === this._tab ? "active" : ""}" data-tab="${t.id}">
              <ha-icon icon="${t.icon}"></ha-icon><span>${t.label}</span></button>`).join("")}
        </div>
        <div class="body">${this._tabContent()}</div>
        <div class="foot muted">v${HRC_VERSION}</div>
      </ha-card>`;
    this._bind();
    this._built = true;
    this._update();
    if (this._tab === "nuit") this._renderHistory();
    if (this._tab === "bilan") { this._bilan ? this._renderBilan() : null; this._maybeFetchBilan(true); }
    if (this._tab === "repart") { this._bilan ? this._renderRepart() : null; this._maybeFetchBilan(true); }
  }

  _tile(key, icon, label) {
    return `<div class="tile" data-more="${key}">
      <ha-icon icon="${icon}"></ha-icon>
      <div class="tv" data-tile="${key}">–</div>
      <div class="tl">${label}</div>
    </div>`;
  }

  _bind() {
    const r = this.shadowRoot;
    r.querySelectorAll("[data-tab]").forEach((b) =>
      b.addEventListener("click", () => {
        this._tab = b.dataset.tab;
        this._render();
      })
    );
    r.querySelectorAll("[data-more]").forEach((t) =>
      t.addEventListener("click", () => this._moreInfo(t.dataset.more))
    );
    r.querySelectorAll("[data-slider]").forEach((sl) => {
      const key = sl.dataset.slider;
      const out = r.querySelector(`[data-val="${key}"]`);
      const show = () => {
        out.textContent = `${this._fmt(parseFloat(sl.value), Number(sl.dataset.digits))} ${sl.dataset.unit}`;
        if (this._tab === "pac") this._previewPac(key, parseFloat(sl.value));
      };
      sl.addEventListener("pointerdown", () => this._dragging.add(key));
      sl.addEventListener("input", show);
      sl.addEventListener("change", () => {
        this._dragging.delete(key);
        this._setNumber(key, sl.value);
      });
    });
    r.querySelectorAll("[data-time]").forEach((inp) =>
      inp.addEventListener("change", () => this._setTime(inp.dataset.time, inp.value))
    );
    r.querySelectorAll("[data-select]").forEach((sel) =>
      sel.addEventListener("change", () =>
        this._hass.callService("input_select", "select_option", { entity_id: this._ent[sel.dataset.select], option: sel.value })
      )
    );
    r.querySelectorAll("[data-rp]").forEach((b) =>
      b.addEventListener("click", () => {
        this._rpSel = b.dataset.rp;
        r.querySelectorAll("[data-rp]").forEach((x) => x.classList.toggle("on", x === b));
        this._renderRepart();
      })
    );
    r.querySelectorAll("[data-toggle]").forEach((row) =>
      row.addEventListener("click", () => this._toggle(row.dataset.toggle))
    );
  }

  _previewPac(key, value) {
    // aperçu de la plage pendant le glissement
    const saved = this._hass.states[this._ent[key]];
    if (!saved) return;
    const fake = { ...this._hass.states, [this._ent[key]]: { ...saved, state: String(value) } };
    const real = this._hass;
    this._hass = { ...real, states: fake };
    this._renderPac();
    this._hass = real;
  }

  _update() {
    const r = this.shadowRoot;
    if (!r || !this._hass) return;
    if (this._isDark() !== this._dark) return this._render();

    // chip de mode
    const m = this._mode();
    const chip = r.getElementById("mode");
    if (chip) {
      chip.className = `chip ${m.cls}`;
      chip.innerHTML = `<ha-icon icon="${m.icon}"></ha-icon><span>${m.label}</span>`;
    }

    // tuiles
    const tv = (k, txt) => {
      const el = r.querySelector(`[data-tile="${k}"]`);
      if (el) el.textContent = txt;
    };
    tv("ext", `${this._fmt(this._num("ext"))}°`);
    tv("soufflage", `${this._fmt(this._num("soufflage"))}°`);
    tv("reprise", `${this._fmt(this._num("reprise"))}°`);
    const p = this._num("puissance");
    tv("puissance", isNaN(p) ? "–" : p >= 1000 ? `${this._fmt(p / 1000, 2)} kW` : `${Math.round(p)} W`);
    const ps = this._st("poele_status")?.state;
    tv("poele_status", ps ? HRC_POELE_FR[ps] || ps : "–");
    tv("degivrages", this._st("degivrages") ? `${this._num("degivrages", 0)}` : "–");
    r.querySelector('[data-more="poele_status"]')?.classList.toggle("hot", ps === "TRAVAIL");
    r.querySelector('[data-more="puissance"]')?.classList.toggle("frost", !isNaN(p) && p < 20 && this._num("soufflage") > 30);

    // sliders (sauf celui qu'on fait glisser)
    r.querySelectorAll("[data-slider]").forEach((sl) => {
      const key = sl.dataset.slider;
      if (this._dragging.has(key)) return;
      const s = this._st(key);
      if (!s) return;
      if (sl.value !== s.state) sl.value = s.state;
      const out = r.querySelector(`[data-val="${key}"]`);
      if (out) out.textContent = `${this._fmt(parseFloat(s.state), Number(sl.dataset.digits))} ${sl.dataset.unit}`;
    });
    r.querySelectorAll("[data-time]").forEach((inp) => {
      if (this.shadowRoot.activeElement === inp) return;
      const v = this._time(inp.dataset.time);
      if (v && inp.value !== v) inp.value = v;
    });
    r.querySelectorAll("[data-select]").forEach((sel) => {
      if (this.shadowRoot.activeElement === sel) return;
      const v = this._st(sel.dataset.select)?.state;
      if (v && sel.value !== v) sel.value = v;
    });
    r.querySelectorAll("[data-switch]").forEach((sw) => sw.classList.toggle("on", this._on(sw.dataset.switch)));

    // valeurs en direct
    const live = (k, txt) => r.querySelectorAll(`[data-live="${k}"]`).forEach((el) => (el.textContent = txt));
    const g = this._st("gainable");
    live("gainable_target", g ? `${this._fmt(parseFloat(g.attributes.temperature))} °C (${this._fmt(parseFloat(g.attributes.current_temperature))} °C mesurés)` : "–");
    live("gainable_fan", ({ auto: "auto", low: "basse", medium: "moyenne", high: "haute", diffuse: "diffuse" })[g?.attributes.fan_mode] || g?.attributes.fan_mode || "–");
    live("ext", `${this._fmt(this._num("ext"))} °C`);
    live("seuil_ext", `${this._fmt(this._num("seuil_ext"))} °C`);
    live("degivrages", `${this._num("degivrages", 0)}`);
    live("seuil_degivrages", `${this._num("seuil_degivrages", 3)}`);
    live("soufflage", `${this._fmt(this._num("soufflage"))} °C`);
    live("seuil_soufflage", `${this._fmt(this._num("seuil_soufflage"), 0)} °C`);
    live("consigne_calc", `${this._fmt(this._num("consigne_calculee"))} °C`);
    live("pac_etat", this._pacEtat());
    const p45 = this._num("puissance_45");
    live("p45", isNaN(p45) ? "–" : `${Math.round(p45)} W`);
    const mt = this._num("maison"), sr = this._num("seuil_relance");
    live("maison", isNaN(mt) ? "–" : `${this._fmt(mt)} °C${!isNaN(sr) && mt < sr ? " (sous le seuil)" : ""}`);

    const condExt = this._num("ext") < this._num("seuil_ext");
    const condDeg = this._num("degivrages", 0) >= this._num("seuil_degivrages", 3) && this._num("soufflage") > this._num("seuil_soufflage");
    r.querySelector('[data-cond="ext"]')?.classList.toggle("ok", condExt);
    r.querySelector('[data-cond="deg"]')?.classList.toggle("ok", condDeg);

    if (this._tab === "pac" && !this._dragging.size) this._renderPac();
  }

  _css() {
    return `
      :host { display:block; }
      ha-card.light {
        --acc: var(--acc-ui-x, #0f8fc4);
        --txt:#1c2030; --muted:#5d6477;
        --glass:rgba(255,255,255,.7); --glass2:rgba(20,24,40,.06);
        --brd:rgba(20,24,40,.1); --card-brd:rgba(20,24,40,.12); --shadow:0 .4em 1.4em rgba(20,24,40,.12);
        --bg: var(--g-bg-x, linear-gradient(160deg,#f8f9fd 0%,#eef1f8 55%,#f8eff0 100%));
      }
      ha-card.dark {
        --acc: var(--acc-ui-x, #4fc3f7);
        --txt:#f4f6fb; --muted:#a9afc0;
        --glass:rgba(255,255,255,.07); --glass2:rgba(255,255,255,.09);
        --brd:rgba(255,255,255,.13); --card-brd:rgba(255,255,255,.14); --shadow:0 .6em 2em rgba(0,0,0,.35);
        --bg: var(--g-bg-x, linear-gradient(160deg,#1b1e32 0%,#241a2a 55%,#2d1519 100%));
      }
      ha-card {
        display:block; box-sizing:border-box;
        --acc-soft: color-mix(in srgb, var(--acc) 18%, transparent);
        background: var(--bg); border:1px solid var(--card-brd); border-radius:24px; box-shadow: var(--shadow);
        color: var(--txt); padding:16px; overflow:hidden; container-type:inline-size; font-family: var(--primary-font-family, system-ui);
      }
      .tile, .tabs, .slider-row, .time-row, .toggle-row, .rule, #hist, #ldo, #pac, .chip {
        -webkit-backdrop-filter: blur(18px) saturate(140%); backdrop-filter: blur(18px) saturate(140%);
      }
      select { background: var(--glass2); color: var(--txt); border:1px solid var(--brd); border-radius:10px;
        padding:6px 10px; font: inherit; font-weight:700; color-scheme: light dark; }
      .time-row ha-icon { --mdc-icon-size:18px; color: var(--acc); margin-right:4px; }
      .head { display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px; }
      .title { display:flex; align-items:center; gap:8px; font-size:1.15em; font-weight:600; }
      .title ha-icon { color: var(--acc); }
      .chip { display:flex; align-items:center; gap:6px; padding:5px 12px; border-radius:999px;
        background: var(--glass); border:1px solid var(--brd); font-size:.85em; font-weight:600; white-space:nowrap; }
      .chip ha-icon { --mdc-icon-size:18px; }
      .chip.night { color:#7c8cff; } .chip.fire { color:#ff7a2f; } .chip.summer { color:#f5b301; } .chip.normal { color: var(--acc); } .chip.away { color:#8f9cff; }
      ha-card.emb { background:transparent; border:0; box-shadow:none; border-radius:0; padding:4px; }
      .tiles { display:grid; grid-template-columns: repeat(3, 1fr); gap:8px; margin-bottom:12px; }
      @container (min-width: 520px) { .tiles { grid-template-columns: repeat(6, 1fr); } }
      .tile { background: var(--glass); border:1px solid var(--brd); border-radius:16px; padding:10px 6px;
        text-align:center; cursor:pointer; transition: transform .15s, background .3s; }
      .tile:hover { transform: translateY(-2px); }
      .tile ha-icon { color: var(--acc); --mdc-icon-size:22px; }
      .tile.hot ha-icon { color:#ff7a2f; animation: flick 1.2s infinite alternate; }
      .tile.frost ha-icon { color:#6ec6ff; animation: pulse 1.4s infinite; }
      @keyframes flick { from { transform: scale(1); } to { transform: scale(1.15) rotate(-4deg); } }
      @keyframes pulse { 50% { opacity:.4; } }
      .tv { font-size:1.15em; font-weight:700; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
      .tl { font-size:.75em; color: var(--muted); }
      .tabs { display:flex; gap:6px; background: var(--glass2); border:1px solid var(--brd); border-radius:14px; padding:4px; margin-bottom:12px; }
      .tab { flex:1; display:flex; align-items:center; justify-content:center; gap:6px; border:none; background:none;
        color: var(--muted); padding:8px 4px; border-radius:10px; cursor:pointer; font: inherit; font-size:.85em; font-weight:600; }
      .tab ha-icon { --mdc-icon-size:18px; }
      .tab.active { background: var(--acc-soft); color: var(--txt); box-shadow: inset 0 0 0 1px var(--acc); }
      @media (max-width: 420px) { .tab span { display:none; } }
      @container (max-width: 560px) { .tab:not(.active) span { display:none; } .tab:not(.active) { flex:0 0 auto; padding-left:10px; padding-right:10px; } .tab.active span { display:inline; } }
      .body { display:flex; flex-direction:column; gap:10px; }
      .slider-row, .time-row, .toggle-row, .rule { background: var(--glass); border:1px solid var(--brd); border-radius:14px; padding:10px 12px; }
      .slider-head { display:flex; justify-content:space-between; font-size:.9em; margin-bottom:6px; }
      .val { color: var(--acc); }
      input[type=range] { -webkit-appearance:none; appearance:none; width:100%; height:6px; border-radius:6px;
        background: linear-gradient(90deg, var(--acc-soft), var(--acc)); outline:none; }
      input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:22px; height:22px; border-radius:50%;
        background:#fff; border:3px solid var(--acc); box-shadow:0 2px 8px rgba(0,0,0,.25); cursor:pointer; }
      input[type=range]::-moz-range-thumb { width:18px; height:18px; border-radius:50%; background:#fff; border:3px solid var(--acc); cursor:pointer; }
      .time-row, .toggle-row { display:flex; justify-content:space-between; align-items:center; font-size:.9em; }
      .toggle-row { cursor:pointer; } .toggle-row ha-icon { --mdc-icon-size:18px; color: var(--acc); margin-right:4px; }
      input[type=time] { background: var(--glass2); color: var(--txt); border:1px solid var(--brd); border-radius:10px;
        padding:6px 10px; font: inherit; font-weight:700; color-scheme: ${"light dark"}; }
      .switch { width:44px; height:24px; border-radius:12px; background: var(--glass2); border:1px solid var(--brd); position:relative; transition: background .25s; }
      .switch i { position:absolute; top:2px; left:2px; width:18px; height:18px; border-radius:50%; background:#fff; box-shadow:0 1px 4px rgba(0,0,0,.3); transition:left .25s; }
      .switch.on { background: var(--acc); } .switch.on i { left:22px; }
      .rule { display:flex; flex-direction:column; gap:6px; font-size:.88em; }
      .cond { display:flex; align-items:center; gap:8px; padding:6px 8px; border-radius:10px; opacity:.75; }
      .cond ha-icon { --mdc-icon-size:20px; color: var(--muted); }
      .cond.ok { opacity:1; background: hsla(140,70%,45%,.15); }
      .cond.ok ha-icon { color: hsl(140,65%,45%); }
      .or { text-align:center; font-size:.75em; color: var(--muted); text-transform:uppercase; letter-spacing:.1em; }
      .hint { font-size:.85em; color: var(--muted); padding: 2px 4px; line-height:1.4; }
      .hint b { color: var(--txt); }
      .sub { font-size:.8em; color: var(--muted); margin-top:4px; }
      .chips { display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px; }
      .pchip { font:inherit; font-size:.8em; padding:5px 10px; border-radius:14px; border:1px solid var(--brd); background: var(--glass2); color: var(--muted); cursor:pointer; }
      .pchip.on { background: var(--acc); color:#fff; border-color: transparent; }
      .hgram { background: var(--glass); border:1px solid var(--brd); border-radius:14px; padding:8px 10px 4px; margin-bottom:8px; }
      .hg-h { display:flex; justify-content:space-between; align-items:baseline; font-weight:600; font-size:.9em; }
      .hg-h .muted { font-weight:400; font-size:.85em; }
      .hg { width:100%; height:auto; display:block; }
      .hg-bar { fill: var(--acc); opacity:.85; }
      .hg-v { font-size:7px; fill: var(--txt); text-anchor:middle; }
      .hg-x { font-size:7.5px; fill: var(--muted); text-anchor:middle; }
      .bilan { background: var(--glass); border:1px solid var(--brd); border-radius:14px; padding:10px 12px; margin-bottom:10px; }
      .bilan-h { display:flex; align-items:center; gap:6px; font-weight:600; margin-bottom:4px; }
      .bilan-h ha-icon { --mdc-icon-size:18px; color: var(--acc); }
      .bilan table { width:100%; border-collapse:collapse; font-size:.88em; }
      .bilan th { text-align:left; font-weight:400; color: var(--muted); padding:4px 6px 4px 0; }
      .bilan td { text-align:right; padding:4px 0 4px 6px; white-space:nowrap; }
      .bilan td.colh { font-weight:600; color: var(--txt); font-size:.92em; }
      .bilan tr.small td { font-size:.85em; color: var(--muted); }
      .bilan tr.hl td b { color: var(--acc); }
      .bilan tr.sep th, .bilan tr.sep td { border-top:1px solid var(--brd); padding-top:7px; }
      #hist, #ldo, #pac { background: var(--glass); border:1px solid var(--brd); border-radius:14px; padding:8px; }
      svg { width:100%; height:auto; display:block; overflow:visible; }
      .grid { stroke: var(--muted); stroke-opacity:.18; stroke-width:1; }
      .axis { fill: var(--muted); font-size:9px; text-anchor:middle; }
      .axis.end { text-anchor:end; }
      .line-p { fill:none; stroke: var(--acc); stroke-width:1.6; stroke-linejoin:round; }
      .line-s { fill:none; stroke:#ff7a2f; stroke-width:1.4; stroke-opacity:.85; }
      .frost { stroke:#6ec6ff; stroke-width:1; stroke-dasharray:2 2; }
      .legend { display:flex; gap:12px; justify-content:center; font-size:.75em; color: var(--muted); margin-top:4px; }
      .dot { display:inline-block; width:8px; height:8px; border-radius:50%; margin-right:4px; vertical-align:middle; }
      .dot.p { background: var(--acc); } .dot.s { background:#ff7a2f; } .dot.f { background:#6ec6ff; }
      .ldo-area { fill: var(--acc-soft); }
      .ldo-line { fill:none; stroke: var(--acc); stroke-width:2.5; stroke-linejoin:round; }
      .knot { fill:#fff; stroke: var(--acc); stroke-width:2; }
      .cur { fill:#ff7a2f; stroke:#fff; stroke-width:2; }
      .cur-l { stroke:#ff7a2f; stroke-dasharray:3 3; }
      .cur-t { fill: var(--txt); font-size:10px; font-weight:700; text-anchor:middle; }
      .pw-bg { fill: var(--glass2); }
      .pw-band { fill: var(--acc-soft); stroke: var(--acc); stroke-width:1; }
      .pw-inst-l { stroke: var(--muted); stroke-width:2; }
      .pw-inst-t { fill: var(--muted); font-size:9px; text-anchor:middle; }
      .dn { color:#2e9d4a; font-size:.85em; font-weight:700; } .up { color:#e0524f; font-size:.85em; font-weight:700; }
      .muted { color: var(--muted); } .small { font-size:.8em; text-align:center; padding:12px; }
      .missing { font-size:.8em; color:#e05050; padding:6px; }
      .foot { text-align:right; font-size:.65em; margin-top:8px; opacity:.6; }
    `;
  }
}

customElements.define("heating-regulation-card", HeatingRegulationCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "heating-regulation-card",
  name: "Régulation chauffage (gainable + poêle)",
  description: "Pilotage des consignes, de la nuit réduite, du poêle et du maintien de la PAC du gainable.",
  preview: true,
  documentationURL: "https://github.com/Johan854/heating-regulation-card",
});


/* =====================================================================
 * Chauffage maison (vue unique) : gainable + poêle + régulation dans une
 * seule carte. Les trois cartes restent installées (HACS) et sont affichées
 * sans cadre, côte à côte, dans un même panneau verre.
 * ===================================================================== */
const CMC_PARTS = [
  { key: "gainable", type: "ducted-hvac-card", label: "Gainable", icon: "mdi:hvac" },
  { key: "poele", type: "pellet-stove-card", label: "Poêle", icon: "mdi:fireplace" },
  { key: "regulation", type: "heating-regulation-card", label: "Régulation", icon: "mdi:tune-variant" },
];

class ChauffageMaisonCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._cards = {};
  }

  static getStubConfig() {
    return {
      title: "Chauffage", theme: "auto",
      gainable: { entity: "climate.clim" },
      poele: { entity: "climate.maison_2" },
      regulation: {},
    };
  }

  setConfig(config) {
    this._config = {
      title: "Chauffage", theme: "auto", ...GV_DEFAULTS,
      ext: "sensor.station_meteo_probe_temperature",
      maison: "sensor.maison_air_temperature",
      absence: "input_boolean.chauffage_absence",
      ...config,
    };
    this._built = false;
    this._cards = {};
    if (this._hass) this._build();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) this._build();
    Object.values(this._cards).forEach((c) => { c.hass = hass; });
    this._head();
  }

  getCardSize() { return 14; }
  getGridOptions() { return { columns: "full", min_columns: 12 }; }

  _isDark() {
    const t = this._config.theme;
    if (t === "dark") return true;
    if (t === "light") return false;
    const dm = this._hass && this._hass.themes && this._hass.themes.darkMode;
    if (typeof dm === "boolean") return dm;
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  _build() {
    const c = this._config, dark = this._isDark();
    this._dark = dark;
    const parts = CMC_PARTS.filter((p) => c[p.key] !== false && c[p.key] !== undefined);
    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; }
        ha-card.light { --acc: var(--acc-ui-x, #0f8fc4); --txt:#1c2030; --muted:#5d6477; --glass:rgba(255,255,255,.55); --brd:rgba(20,24,40,.1);
          --card-brd:rgba(20,24,40,.12); --shadow:0 .4em 1.4em rgba(20,24,40,.12); --bg: var(--g-bg-x, linear-gradient(160deg,#f8f9fd 0%,#eef1f8 55%,#f8eff0 100%)); }
        ha-card.dark { --acc: var(--acc-ui-x, #4fc3f7); --txt:#f4f6fb; --muted:#a9afc0; --glass:rgba(255,255,255,.05); --brd:rgba(255,255,255,.12);
          --card-brd:rgba(255,255,255,.14); --shadow:0 .6em 2em rgba(0,0,0,.35); --bg: var(--g-bg-x, linear-gradient(160deg,#1b1e32 0%,#241a2a 55%,#2d1519 100%)); }
        ha-card { display:block; box-sizing:border-box; background:var(--bg); border:1px solid var(--card-brd); border-radius:24px; box-shadow:var(--shadow);
          color:var(--txt); padding:16px 18px 18px; font-family:var(--primary-font-family, system-ui); }
        .head { display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:14px; }
        .title { display:flex; align-items:center; gap:8px; font-size:1.25em; font-weight:650; margin-right:auto; }
        .title ha-icon { color:var(--acc); }
        .pill { display:flex; align-items:center; gap:6px; padding:6px 12px; border-radius:999px; background:var(--glass); border:1px solid var(--brd);
          font-size:.9em; font-weight:600; white-space:nowrap; cursor:pointer; font-family:inherit; color:inherit;
          -webkit-backdrop-filter:blur(18px) saturate(140%); backdrop-filter:blur(18px) saturate(140%); }
        .pill ha-icon { --mdc-icon-size:18px; color:var(--acc); }
        .pill b { font-variant-numeric:tabular-nums; }
        .pill.away { color:#fff; background:#6d7bd6; border-color:#6d7bd6; } .pill.away ha-icon { color:#fff; }
        .pill.ask { border-color:#e0a23a; }
        .grid { display:grid; gap:14px; grid-template-columns: repeat(var(--n), minmax(0,1fr)); align-items:start; }
        .grid.n3 { grid-template-columns: minmax(0,1fr) minmax(0,1fr) minmax(0,1.35fr); }
        @media (max-width: 1100px) { .grid, .grid.n3 { grid-template-columns: 1fr; } }
        .col { border-radius:18px; background:var(--glass); border:1px solid var(--brd); padding:10px 8px 8px; min-width:0;
          -webkit-backdrop-filter:blur(18px) saturate(140%); backdrop-filter:blur(18px) saturate(140%); }
        .ct { display:flex; align-items:center; gap:6px; font-size:.72em; text-transform:uppercase; letter-spacing:.08em; color:var(--muted); padding:0 8px 6px; }
        .ct ha-icon { --mdc-icon-size:16px; color:var(--acc); }
        .miss { font-size:.85em; color:#e05050; padding:10px; }
      </style>
      <ha-card class="${dark ? "dark" : "light"}" style="${gvStyle(c, dark)}">
        <div class="head">
          <div class="title"><ha-icon icon="mdi:home-thermometer"></ha-icon><span>${c.title}</span></div>
          <div class="pill" data-more="${c.ext}"><ha-icon icon="mdi:thermometer"></ha-icon>Extérieur <b data-h="ext">–</b></div>
          <div class="pill" data-more="${c.maison}"><ha-icon icon="mdi:home-thermometer-outline"></ha-icon>Maison <b data-h="maison">–</b></div>
          ${c.absence ? `<button class="pill" id="pres"></button>` : ""}
        </div>
        <div class="grid ${parts.length === 3 ? "n3" : ""}" style="--n:${parts.length || 1}">
          ${parts.map((p) => `<div class="col">${c.show_labels ? `<div class="ct"><ha-icon icon="${p.icon}"></ha-icon>${p.label}</div>` : ""}<div data-slot="${p.key}"></div></div>`).join("")}
        </div>
      </ha-card>`;
    this._built = true;
    const shared = { theme: c.theme, nuance: c.nuance, nuance_perso: c.nuance_perso, intensite: c.intensite, embedded: true };
    parts.forEach((p) => {
      const slot = this.shadowRoot.querySelector(`[data-slot="${p.key}"]`);
      const make = () => {
        const el = document.createElement(p.type);
        try { el.setConfig({ ...shared, ...(typeof c[p.key] === "object" ? c[p.key] : {}) }); }
        catch (e) { slot.innerHTML = `<div class="miss">${p.label} : ${e.message}</div>`; return; }
        if (this._hass) el.hass = this._hass;
        this._cards[p.key] = el;
        slot.appendChild(el);
      };
      if (customElements.get(p.type)) make();
      else {
        slot.innerHTML = `<div class="miss">Carte <code>${p.type}</code> non chargée (installer la carte via HACS).</div>`;
        customElements.whenDefined(p.type).then(() => { slot.innerHTML = ""; make(); });
      }
    });
    this.shadowRoot.querySelectorAll("[data-more]").forEach((el) => el.addEventListener("click", () => {
      const ev = new Event("hass-more-info", { bubbles: true, composed: true });
      ev.detail = { entityId: el.dataset.more };
      this.dispatchEvent(ev);
    }));
    const pres = this.shadowRoot.getElementById("pres");
    if (pres) pres.addEventListener("click", () => this._presence());
    this._head();
  }

  _presence() {
    const st = this._hass.states[this._config.absence];
    if (!st) return;
    if (!this._ask) {
      this._ask = true;
      clearTimeout(this._askT);
      this._askT = setTimeout(() => { this._ask = false; this._head(); }, 6000);
    } else {
      this._ask = false;
      this._hass.callService("input_boolean", st.state === "on" ? "turn_off" : "turn_on", { entity_id: this._config.absence });
    }
    this._head();
  }

  _head() {
    const r = this.shadowRoot, h = this._hass;
    if (!r || !h || !this._built) return;
    if (this._isDark() !== this._dark) { this._built = false; this._cards = {}; return this._build(); }
    const f = (eid) => {
      const v = parseFloat(h.states[eid]?.state);
      return isNaN(v) ? "–" : v.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " °C";
    };
    const set = (k, t) => { const el = r.querySelector(`[data-h="${k}"]`); if (el) el.textContent = t; };
    set("ext", f(this._config.ext));
    set("maison", f(this._config.maison));
    const pres = r.getElementById("pres");
    if (pres) {
      const away = h.states[this._config.absence]?.state === "on";
      pres.className = `pill ${away ? "away" : ""} ${this._ask ? "ask" : ""}`;
      pres.innerHTML = this._ask
        ? `<ha-icon icon="mdi:help-circle-outline"></ha-icon>${away ? "Confirmer le retour ?" : "Confirmer le départ ?"}`
        : `<ha-icon icon="${away ? "mdi:home-export-outline" : "mdi:home-account"}"></ha-icon>${away ? "Absent" : "À domicile"}`;
    }
  }
}

customElements.define("chauffage-maison-card", ChauffageMaisonCard);
window.customCards.push({
  type: "chauffage-maison-card",
  name: "Chauffage maison (vue unique)",
  description: "Gainable, poêle et régulation réunis dans une seule carte (PC).",
  preview: false,
  documentationURL: "https://github.com/Johan854/heating-regulation-card",
});

console.info(
  `%c HEATING-REGULATION-CARD %c v${HRC_VERSION} `,
  "background:#1e88e5;color:#fff;font-weight:700;border-radius:4px 0 0 4px;padding:2px 6px",
  "background:#263238;color:#fff;border-radius:0 4px 4px 0;padding:2px 6px"
);
}
