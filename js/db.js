/* Fawn data layer */

const DB_KEY = 'fawn_db_v1';

const DEFAULT_DATA = {
  couples: [],
  checkins: [],
  cycles: [],
};

const DB = {
  _cache: null,

  _load() {
    if (this._cache) return this._cache;
    const raw = localStorage.getItem(DB_KEY);
    this._cache = raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(DEFAULT_DATA));
    return this._cache;
  },

  _save() { localStorage.setItem(DB_KEY, JSON.stringify(this._cache)); },

  reset() { localStorage.removeItem(DB_KEY); this._cache = null; },

  seedDemoData() {
    const data = JSON.parse(JSON.stringify(DEFAULT_DATA));

    const couple = {
      id: 'c1',
      primaryName: 'Jessica',
      partnerName: 'Michael',
      primaryEmail: 'jessica@example.com',
      partnerEmail: 'michael@example.com',
      primaryPhone: '(555) 555-1001',
      partnerEnabled: true,
      age: 34,
      partnerAge: 36,
      stage: 'stimulation',
      cycleNumber: 2,
      diagnosis: 'Unexplained infertility',
      joinedAt: new Date(Date.now() - 28 * 86400000).toISOString(),
      plan: 'couple',
    };
    data.couples.push(couple);

    const activeCycle = {
      id: 'cycle1',
      coupleId: 'c1',
      number: 2,
      startedAt: new Date(Date.now() - 12 * 86400000).toISOString(),
      status: 'stimulation',
      protocol: 'Antagonist',
    };
    data.cycles.push(activeCycle);

    // 28 days of check-ins during stim/retrieval/wait
    const now = Date.now();
    for (let i = 28; i > 0; i--) {
      const date = new Date(now - i * 86400000);
      const cycleDay = 28 - i + 1;
      data.checkins.push({
        id: 'ci_' + i,
        coupleId: 'c1',
        date: date.toISOString(),
        cycleDay,
        meds: cycleDay > 4 && cycleDay < 18 ? ['Gonal-F', 'Menopur'] : [],
        injectionSite: cycleDay > 4 && cycleDay < 18 ? (cycleDay % 2 === 0 ? 'Left abdomen' : 'Right abdomen') : '',
        bloating: cycleDay > 8 ? Math.min(10, Math.round(cycleDay / 3 + (Math.random() - 0.5) * 2)) : Math.round(Math.random() * 3),
        mood: Math.max(1, Math.min(10, Math.round(6 - Math.abs(14 - cycleDay) / 4 + (Math.random() - 0.5) * 2))),
        partnerMood: Math.max(1, Math.min(10, Math.round(7 + (Math.random() - 0.5) * 2))),
        partnerSupport: Math.random() > 0.25,
        symptoms: cycleDay === 12 ? 'Significant bloating, hard to button pants' : '',
        ohssFlags: cycleDay > 13 && Math.random() < 0.3 ? ['Severe bloating'] : [],
      });
    }

    this._cache = data;
    this._save();
  },

  getCouples() { return this._load().couples; },
  getCouple(id) { return this._load().couples.find(c => c.id === id); },
  getCurrentCouple() { return this.getCouples()[0] || null; },

  addCouple(couple) {
    const data = this._load();
    couple.id = 'c' + (data.couples.length + 1);
    couple.joinedAt = new Date().toISOString();
    couple.stage = couple.stage || 'planning';
    couple.cycleNumber = 1;
    data.couples.push(couple);
    this._save();
    return couple;
  },

  updateCouple(id, updates) {
    const data = this._load();
    const c = data.couples.find(x => x.id === id);
    if (c) Object.assign(c, updates);
    this._save();
    return c;
  },

  getCheckins(coupleId) {
    return this._load().checkins
      .filter(c => c.coupleId === coupleId)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  },

  addCheckin(c) {
    const data = this._load();
    c.id = 'ci_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    c.date = new Date().toISOString();
    data.checkins.push(c);
    this._save();
    return c;
  },

  getLatestCheckin(coupleId) {
    const cs = this.getCheckins(coupleId);
    return cs.length ? cs[cs.length - 1] : null;
  },

  todayCheckin(coupleId) {
    const today = new Date().toDateString();
    return this.getCheckins(coupleId).find(c => new Date(c.date).toDateString() === today);
  },

  getActiveCycle(coupleId) {
    return this._load().cycles.find(c => c.coupleId === coupleId && c.status !== 'completed') || null;
  },

  streak(coupleId) {
    const cs = this.getCheckins(coupleId).slice().reverse();
    let count = 0;
    for (let i = 0; i < cs.length; i++) {
      const expected = new Date(Date.now() - i * 86400000).toDateString();
      const actual = new Date(cs[i].date).toDateString();
      if (expected === actual) count++;
      else break;
    }
    return count;
  },
};

if (typeof window !== 'undefined') window.DB = DB;
