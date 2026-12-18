// 퀴즈 공용: 파이어베이스 연결 + 등급 계산
// xmasquiz/{low|high}           : 퀴즈 상태 {game, phase:'lobby'|'run', order, startAt} (선생님만 바꿈)
// xmasquiz/{room}/players/{pid} : 학생 {name, game, joined, ping, s(점수), c(맞힌 수), t(걸린 시간 합)} (학생이 직접 씀)
(function () {
  const app = firebase.initializeApp({
    apiKey: 'AIzaSyAhg3BDuDCz-AfRtS87De1hv8gfZgzmCv8',
    authDomain: 'turtle-coding.firebaseapp.com',
    projectId: 'turtle-coding',
    storageBucket: 'turtle-coding.firebasestorage.app',
    messagingSenderId: '198857698614',
    appId: '1:198857698614:web:d9efa609440752a848d797'
  }, 'xmas-quiz');
  const db = app.firestore();
  const ts = () => firebase.firestore.FieldValue.serverTimestamp();
  const room = id => db.collection('xmasquiz').doc(id);
  const ms = t => (t && t.toMillis) ? t.toMillis() : 0;

  function newId() {
    const ch = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789', a = new Uint32Array(16);
    crypto.getRandomValues(a); return Array.from(a, n => ch[n % ch.length]).join('');
  }

  // 점수순으로 줄 세우고 등급 붙이기 (비율로 나누되 점수가 같으면 같은 등급)
  function rank(players) {
    const Q = window.QUIZ;
    const list = players.map(p => ({ ...p, s: p.s || 0, t: p.t || 0, c: p.c || 0 }))
      .sort((a, b) => b.s - a.s || a.t - b.t || String(a.name).localeCompare(b.name));
    const N = list.length, cut = []; let acc = 0;
    Q.tiers.forEach(t => { acc += t.ratio; cut.push(Math.ceil(N * Math.min(1, acc))); });
    list.forEach((p, i) => {
      let k = cut.findIndex(c => i < c); if (k < 0) k = Q.tiers.length - 1;
      if (i > 0 && list[i - 1].s === p.s) k = list[i - 1].k;
      p.k = k; p.rank = i + 1;
    });
    return list;
  }

  // 시작 시각으로 지금이 어느 단계인지 계산 (모든 컴퓨터가 같은 결과)
  function stage(R, now) {
    const Q = window.QUIZ, n = R.order.length;
    const t0 = ms(R.startAt) + Q.ready * 1000, per = (Q.seconds + Q.reveal) * 1000;
    if (now < t0) return { kind: 'ready', left: (t0 - now) / 1000 };
    const i = Math.floor((now - t0) / per);
    if (i >= n) return { kind: 'end' };
    const w = now - t0 - i * per;
    if (w < Q.seconds * 1000) return { kind: 'q', i, el: w / 1000, left: Q.seconds - w / 1000 };
    return { kind: 'reveal', i, left: (per - w) / 1000 };
  }

  window.XQ = { db, ts, room, newId, ms, rank, stage, app };
})();
