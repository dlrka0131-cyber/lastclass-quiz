// 화면 꾸밈 공용: 눈 내리기, 등급 배지
window.UI = {
  snow(el, n = 50) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i'), z = 3 + Math.random() * 6;
      s.style.cssText = `left:${Math.random() * 100}%;width:${z}px;height:${z}px;opacity:${.3 + Math.random() * .6};` +
        `animation-duration:${8 + Math.random() * 10}s;animation-delay:${-Math.random() * 18}s;--dx:${(Math.random() * 80 - 40)}px`;
      el.appendChild(s);
    }
  },
  star: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z"/></svg>',
  tier(k, small) {
    const t = window.QUIZ.tiers[k] || window.QUIZ.tiers[window.QUIZ.tiers.length - 1];
    const stars = window.QUIZ.tiers.length - k;
    return `<span class="tier" style="background:${t.color};${small ? 'font-size:24px;padding:6px 18px' : ''}">` +
      UI.star.repeat(Math.max(1, stars)) + t.name + '</span>';
  }
};
