// Рахунок гравців. Зберігається лише в цьому браузері, спільний для квізу й сторінки рахунку.
const Score = (() => {
  const KEY = "ui-ux-beginning-quiz:score";
  let memory = []; // якщо браузер забороняє localStorage
  const norm = s => s.trim().replace(/\s+/g, " ").slice(0, 40);
  const same = (a, b) => a.toLocaleLowerCase("uk") === b.toLocaleLowerCase("uk");

  function list() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY)) || [];
      return Array.isArray(data) ? data : [];
    } catch { return memory; }
  }
  function save(players) {
    memory = players;
    try { localStorage.setItem(KEY, JSON.stringify(players)); } catch {}
  }
  // Змінює бал гравця і повертає його ім'я в тому написанні, яке вже є в рахунку.
  function add(rawName, delta) {
    const name = norm(rawName);
    if (!name) return null;
    const players = list();
    let p = players.find(x => same(x.name, name));
    if (!p) players.push(p = { name, score: 0 });
    p.score += delta;
    save(players.filter(x => x.score > 0));
    return p.name;
  }
  return {
    add,
    clear: () => save([]),
    ranked: () => list().sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "uk")),
    onChange: fn => addEventListener("storage", e => { if (e.key === KEY || e.key === null) fn(); })
  };
})();
