
/* ==========================================
   PLAYNOVA - MAIN JAVASCRIPT
   12 GAMES | SEARCH | FILTERS | NAVIGATION
========================================== */

/* 1. GAME COLLECTION */

const games = [
    // PUZZLE GAMES
    {
        id: "crystal-cascade",
        name: "Crystal Cascade",
        category: "puzzle",
        categoryName: "Puzzle",
        icon: "💎",
        image: "assets/images/crystal-cascade.jpg",
        description: "Match magical crystals and clear the board!",
        path: "games/puzzle/crystal-cascade.html"
    },
    {
        id: "prism-pop",
        name: "Prism Pop",
        category: "puzzle",
        categoryName: "Puzzle",
        icon: "🌈",
        image: "assets/images/prism-pop.jpg",
        description: "Pop colourful bubbles and create combos!",
        path: "games/puzzle/prism-pop.html"
    },
    {
        id: "portal-pieces",
        name: "Portal Pieces",
        category: "puzzle",
        categoryName: "Puzzle",
        icon: "🌀",
        image: "assets/images/portal-pieces.jpg",
        description: "Solve magical tile puzzles and unlock portals!",
        path: "games/puzzle/portal-pieces.html"
    },

    // HIDDEN OBJECT GAMES
    {
        id: "treasure-trails",
        name: "Treasure Trails",
        category: "hidden",
        categoryName: "Hidden Objects",
        icon: "🏴‍☠️",
        image: "assets/images/treasure-trails.jpg",
        description: "Find hidden treasures in mysterious lands!",
        path: "games/adventure/treasure-trails.html"
    },
    {
        id: "lost-in-space",
        name: "Lost in Space",
        category: "hidden",
        categoryName: "Hidden Objects",
        icon: "🛸",
        image: "assets/images/lost-in-space.jpg",
        description: "Explore the galaxy and discover hidden objects!",
        path: "games/adventure/lost-in-space.html"
    },
    {
        id: "enchanted-garden",
        name: "Enchanted Garden",
        category: "hidden",
        categoryName: "Hidden Objects",
        icon: "🧚",
        image: "assets/images/enchanted-garden.jpg",
        description: "Discover secret objects in a magical garden!",
        path: "games/adventure/enchanted-garden.html"
    },

    // ARCADE GAMES
    {
        id: "neon-dash",
        name: "Neon Dash",
        category: "arcade",
        categoryName: "Arcade",
        icon: "⚡",
        image: "assets/images/neon-dash.jpg",
        description: "Dodge obstacles and race through neon worlds!",
        path: "games/arcade/neon-dash.html"
    },
    {
        id: "bubble-bounce",
        name: "Bubble Bounce",
        category: "arcade",
        categoryName: "Arcade",
        icon: "🫧",
        image: "assets/images/bubble-bounce.jpg",
        description: "Bounce through a colourful bubble adventure!",
        path: "games/arcade/bubble-bounce.html"
    },
    {
        id: "rocket-flip",
        name: "Rocket Flip",
        category: "arcade",
        categoryName: "Arcade",
        icon: "🚀",
        image: "assets/images/rocket-flip.jpg",
        description: "Launch, flip and master the rocket challenge!",
        path: "games/arcade/rocket-flip.html"
    },

    // BRAIN GAMES
    {
        id: "pattern-detective",
        name: "Pattern Detective",
        category: "brain",
        categoryName: "Brain Games",
        icon: "🔍",
        image: "assets/images/pattern-detective.jpg",
        description: "Find patterns and solve clever mysteries!",
        path: "games/brain/pattern-detective.html"
    },
    {
        id: "logic-lab",
        name: "Logic Lab",
        category: "brain",
        categoryName: "Brain Games",
        icon: "🧠",
        image: "assets/images/logic-lab.jpg",
        description: "Challenge your mind with exciting logic puzzles!",
        path: "games/brain/logic-lab.html"
    },
    {
        id: "sequence-master",
        name: "Sequence Master",
        category: "brain",
        categoryName: "Brain Games",
        icon: "🔢",
        image: "assets/images/sequence-master.jpg",
        description: "Remember sequences and test your memory!",
        path: "games/brain/sequence-master.html"
    }
];


/* 2. ELEMENT REFERENCES */

const gameGrid = document.getElementById("gameGrid");

const noResults = document.getElementById("noResults");
const gameFilters = document.getElementById("gameFilters");
const categoryList = document.getElementById("categories");
const navLinks = document.getElementById("navLinks");
const menuBtn = document.getElementById("menuBtn");


/* 3. FALLBACK GAME ART */

const categoryThemes = {
    puzzle: "linear-gradient(135deg,#173f68,#563b91,#172a50)",
    hidden: "linear-gradient(135deg,#174d50,#226b55,#193d54)",
    arcade: "linear-gradient(135deg,#4c205e,#174d71,#101d43)",
    brain: "linear-gradient(135deg,#30316b,#493c8c,#142d55)"
};

function createFallbackArt(game) {
    const art = document.createElement("div");
    art.className = "game-art-fallback";
    art.style.background = categoryThemes[game.category] || categoryThemes.puzzle;

    art.innerHTML = `
        <span class="fallback-sparkle sparkle-one">✦</span>
        <span class="fallback-sparkle sparkle-two">✧</span>
        <span class="fallback-sparkle sparkle-three">✦</span>
        <span class="fallback-icon">${game.icon}</span>
        <span class="fallback-name">${game.name}</span>
        <span class="fallback-caption">PLAYNOVA GAME</span>
    `;

    return art;
}


/* 4. DISPLAY GAME CARDS */

function displayGames(gameList) {
    if (!gameGrid) return;

    gameGrid.innerHTML = "";

    if (gameList.length === 0) {
        if (noResults) noResults.hidden = false;
        return;
    }

    if (noResults) noResults.hidden = true;

    gameList.forEach((game, index) => {
        const card = document.createElement("article");
        card.className = "game-card";
        card.style.animationDelay = `${index * 0.06}s`;

        card.innerHTML = `
            <div class="game-image-wrap">

                <img
                    class="game-thumbnail"
                    src="${game.image}"
                    alt="${game.name}"
                    loading="lazy"
                >

                <span class="game-badge">
                    ${game.icon} ${game.categoryName}
                </span>

            </div>

            <div class="game-info">

                <h3>${game.name}</h3>

                <p>${game.description}</p>

                <div class="game-card-bottom">

                    <span class="game-category">
                        ${game.categoryName}
                    </span>

                    <button
                        class="play-game-btn"
                        data-game="${game.id}"
                        type="button"
                    >
                        Play Now →
                    </button>

                </div>

            </div>
        `;

        const image = card.querySelector(".game-thumbnail");

        image.addEventListener("error", () => {
            if (!image.isConnected) return;
            image.replaceWith(createFallbackArt(game));
        }, { once: true });

        gameGrid.appendChild(card);
    });
}


/* 5. CATEGORY FILTERING */

let activeCategory = "all";

function filterGames(category) {
    activeCategory = category;

    const filteredGames = category === "all"
        ? games
        : games.filter(game => game.category === category);

    displayGames(filteredGames);

    document.querySelectorAll(".filter-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === category
        );
    });
}


/* 7. FILTER BUTTON EVENTS */

if (gameFilters) {
    gameFilters.addEventListener("click", event => {
        const button = event.target.closest(".filter-btn");

        if (!button) return;


        filterGames(button.dataset.category);
    });
}


/* 8. CATEGORY EXPLORE BUTTONS */

if (categoryList) {
    categoryList.addEventListener("click", event => {
        const button = event.target.closest(".category-open");

        if (!button) return;

        const category = button.dataset.category;


        filterGames(category);

        const gamesSection = document.getElementById("games");

        if (gamesSection) {
            gamesSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}


/* 9. GAME LAUNCHING */

if (gameGrid) {
    gameGrid.addEventListener("click", event => {
        const button = event.target.closest(".play-game-btn");

        if (!button) return;

        const gameId = button.dataset.game;

        const selectedGame = games.find(game => {
            return game.id === gameId;
        });

        if (!selectedGame) return;

        window.location.href = selectedGame.path;
    });
}


/* 10. MOBILE NAVIGATION */

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("open");

        const isOpen = navLinks.classList.contains("open");

        menuBtn.textContent = isOpen ? "✕" : "☰";
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}


/* 11. NAVIGATION ACTIVE EFFECT */

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});


/* 12. FALLBACK ART STYLES */

function addFallbackStyles() {
    if (document.getElementById("playnova-fallback-styles")) return;

    const style = document.createElement("style");
    style.id = "playnova-fallback-styles";

    style.textContent = `
        .game-art-fallback {
            width: 100%;
            height: 100%;
            min-height: 180px;
            position: relative;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            border-radius: inherit;
            text-align: center;
            isolation: isolate;
        }

        .game-art-fallback::before {
            content: "";
            position: absolute;
            width: 190px;
            height: 190px;
            border-radius: 50%;
            background: #ffffff12;
            filter: blur(2px);
            z-index: -1;
        }

        .fallback-icon {
            font-size: clamp(55px, 9vw, 85px);
            line-height: 1.2;
            filter: drop-shadow(0 0 15px #ffffff80);
            animation: playnovaFloat 3s ease-in-out infinite;
        }

        .fallback-name {
            font-size: 17px;
            font-weight: 800;
            color: #ffffff;
            margin-top: 10px;
            text-shadow: 0 2px 8px #0008;
        }

        .fallback-caption {
            font-size: 9px;
            letter-spacing: 3px;
            color: #b7fff6;
            margin-top: 8px;
        }

        .fallback-sparkle {
            position: absolute;
            color: #ffffff;
            opacity: .75;
            animation: playnovaSparkle 2s ease-in-out infinite;
        }

        .sparkle-one {
            top: 15%;
            left: 20%;
            font-size: 25px;
        }

        .sparkle-two {
            top: 25%;
            right: 20%;
            font-size: 19px;
            animation-delay: .5s;
        }

        .sparkle-three {
            bottom: 17%;
            right: 27%;
            font-size: 22px;
            animation-delay: 1s;
        }

        @keyframes playnovaFloat {
            0%,100% { transform: translateY(0); }
            50% { transform: translateY(-9px); }
        }

        @keyframes playnovaSparkle {
            0%,100% { opacity: .3; transform: scale(.8); }
            50% { opacity: 1; transform: scale(1.2); }
        }
    `;

    document.head.appendChild(style);
}



/* 13. PLAYER PROFILE DASHBOARD */
const PLAYER_STORAGE_KEY = "playnovaPlayerData";
const profileBtn = document.getElementById("profileBtn");
const profileModal = document.getElementById("profileModal");
const closeProfile = document.getElementById("closeProfile");

function readPlayerData() {
    try {
        return JSON.parse(localStorage.getItem(PLAYER_STORAGE_KEY)) || { games: {} };
    } catch (error) {
        return { games: {} };
    }
}

function openProfile() {
    if (!profileModal) return;
    renderProfile();
    profileModal.classList.add("open");
    profileModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function hideProfile() {
    if (!profileModal) return;
    profileModal.classList.remove("open");
    profileModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

function renderProfile() {
    const data = readPlayerData();
    const entries = Object.entries(data.games || {})
        .map(([id, item]) => ({ id, ...item }))
        .filter(item => games.some(game => game.id === item.id))
        .sort((a, b) => (b.lastPlayed || 0) - (a.lastPlayed || 0));

    const played = entries.length;
    const totalBest = entries.reduce((sum, item) => sum + (Number(item.bestScore) || 0), 0);
    const levels = entries.reduce((sum, item) => sum + (Number(item.levelsCompleted) || 0), 0);
    const completed = entries.filter(item => item.completed).length;

    document.getElementById("profileTitle").textContent = played ? "Welcome back, Player!" : "Welcome, Player!";
    document.getElementById("profileSubtitle").textContent = played
        ? "Your adventures are waiting for you."
        : "Your adventure starts here.";
    document.getElementById("profileGamesPlayed").textContent = played;
    document.getElementById("profileTotalScore").textContent = totalBest.toLocaleString();
    document.getElementById("profileLevels").textContent = levels;
    document.getElementById("profileAchievements").textContent = completed;

    const recent = entries.slice(0, 5);
    const recentBox = document.getElementById("recentGames");
    const bestBox = document.getElementById("bestScores");
    const continueBox = document.getElementById("continuePlaying");

    if (!recent.length) {
        recentBox.className = "profile-empty";
        recentBox.textContent = "No games played yet. Your game history will appear here!";
        bestBox.className = "profile-empty";
        bestBox.textContent = "Your best scores will appear here after you play.";
        continueBox.className = "profile-empty";
        continueBox.textContent = "Play a game and it will appear here.";
        return;
    }

    const gameById = id => games.find(game => game.id === id);
    recentBox.className = "profile-game-list";
    recentBox.innerHTML = recent.map(item => {
        const game = gameById(item.id);
        return `<div class="profile-game-row">
            <div class="profile-game-main"><strong>${game.icon} ${game.name}</strong>
            <small>Level ${Number(item.level) || 1} · ${item.completed ? "Completed" : "In progress"}</small></div>
            <span class="profile-game-score">${Number(item.latestScore) || 0} pts</span>
        </div>`;
    }).join("");

    const ranked = [...entries].sort((a,b) => (b.bestScore || 0) - (a.bestScore || 0)).slice(0,5);
    bestBox.className = "profile-game-list";
    bestBox.innerHTML = ranked.map(item => {
        const game = gameById(item.id);
        return `<div class="profile-game-row">
            <div class="profile-game-main"><strong>${game.icon} ${game.name}</strong><small>Personal best</small></div>
            <span class="profile-game-score">${Number(item.bestScore) || 0} pts</span>
        </div>`;
    }).join("");

    const latest = recent[0];
    const latestGame = gameById(latest.id);
    continueBox.className = "profile-continue";
    continueBox.innerHTML = `<div><strong>${latestGame.icon} ${latestGame.name}</strong>
        <small>Last played · Level ${Number(latest.level) || 1}</small></div>
        <button type="button" id="continueGameBtn">Play again →</button>`;
    document.getElementById("continueGameBtn").addEventListener("click", () => {
        window.location.href = latestGame.path;
    });
}

if (profileBtn) profileBtn.addEventListener("click", openProfile);
if (closeProfile) closeProfile.addEventListener("click", hideProfile);
if (profileModal) {
    profileModal.addEventListener("click", event => {
        if (event.target.hasAttribute("data-close-profile")) hideProfile();
    });
}
document.addEventListener("keydown", event => {
    if (event.key === "Escape") hideProfile();
});

/* 14. INITIALIZE WEBSITE */

function initializePlaynova() {
    addFallbackStyles();
    displayGames(games);

    console.log("🎮 PLAYNOVA successfully initialized!");
    console.log("Total games:", games.length);
    console.log("Puzzle games:", games.filter(g => g.category === "puzzle").length);
    console.log("Hidden object games:", games.filter(g => g.category === "hidden").length);
    console.log("Arcade games:", games.filter(g => g.category === "arcade").length);
    console.log("Brain games:", games.filter(g => g.category === "brain").length);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePlaynova);
} else {
    initializePlaynova();
}
