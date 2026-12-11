/* PLAYNOVA CROSS-GAME PLAYER HISTORY */
(() => {
    const gameId = location.pathname.split("/").pop().replace(/\.html?$/i, "");
    const STORAGE_KEY = "playnovaPlayerData";
    const gameNames = {
        "crystal-cascade":"Crystal Cascade","prism-pop":"Prism Pop","portal-pieces":"Portal Pieces",
        "treasure-trails":"Treasure Trails","lost-in-space":"Lost in Space","enchanted-garden":"Enchanted Garden",
        "neon-dash":"Neon Dash","bubble-bounce":"Bubble Bounce","rocket-flip":"Rocket Flip",
        "pattern-detective":"Pattern Detective","logic-lab":"Logic Lab","sequence-master":"Sequence Master"
    };
    if (!gameNames[gameId]) return;

    function read() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {games:{}}; }
        catch (_) { return {games:{}}; }
    }
    function save(score, level, completed) {
        const data = read();
        const old = data.games[gameId] || {};
        const safeScore = Number.isFinite(score) ? Math.max(0, score) : (old.latestScore || 0);
        const safeLevel = Number.isFinite(level) ? Math.max(1, level) : (old.level || 1);
        data.games[gameId] = {
            name: gameNames[gameId],
            latestScore: safeScore,
            bestScore: Math.max(Number(old.bestScore)||0, safeScore),
            level: safeLevel,
            levelsCompleted: Math.max(Number(old.levelsCompleted)||0, completed ? safeLevel : safeLevel - 1, 0),
            completed: Boolean(old.completed || completed),
            lastPlayed: Date.now(),
            plays: (Number(old.plays)||0) + (old._visitToken === sessionToken ? 0 : 1),
            _visitToken: sessionToken
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    const sessionToken = Date.now().toString(36) + Math.random().toString(36).slice(2);
    const scoreNode = document.querySelector("#score, #scoreStat, #scoreText");
    const levelNode = document.querySelector("#level, #levelStat, #levelText, #levelLabel");
    const messageNode = document.querySelector("#message, #endText");
    function numeric(text, fallback) {
        const match = String(text || "").match(/\d+/);
        return match ? Number(match[0]) : fallback;
    }
    function snapshot() {
        const currentScore = numeric(scoreNode && scoreNode.textContent, 0);
        const currentLevel = numeric(levelNode && levelNode.textContent, 1);
        const message = (messageNode && messageNode.textContent || "").toLowerCase();
        const completed = /completed all|completed all 9|all 9 .*completed|conquered all|you completed|you restored all|fantastic! you completed|incredible! you completed/.test(message);
        save(currentScore, currentLevel, completed);
    }

    // Record the visit immediately, then keep scores and level progress synced.
    snapshot();
    const observer = new MutationObserver(snapshot);
    observer.observe(document.body, {subtree:true, childList:true, characterData:true});
    window.addEventListener("pagehide", snapshot);
})();
