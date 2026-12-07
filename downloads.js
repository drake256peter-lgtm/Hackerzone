
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>HACKERZONE GAME STORE</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#090b12;color:white;font-family:Arial,sans-serif}
header{padding:22px 5%;background:#111522;border-bottom:1px solid #252c40}
.logo{font-size:25px;font-weight:900;color:#9b70ff}
.logo span{color:white}
nav{margin-top:15px;display:flex;gap:18px;flex-wrap:wrap}
nav a{color:#bbb;text-decoration:none;font-size:14px}
.hero{padding:55px 6%;background:linear-gradient(120deg,#281052,#101729,#080a12)}
.hero h1{font-size:38px;margin:0 0 12px}
.hero p{color:#d0c9df;line-height:1.6}
.search{display:flex;gap:8px;margin-top:25px;max-width:650px}
input,select{padding:15px;border:1px solid #333b50;background:#171d2b;color:white;border-radius:9px;min-width:0}
input{flex:1}
button{background:#8c5cf6;color:white;border:0;padding:13px 18px;border-radius:9px;font-weight:bold;cursor:pointer}
main{padding:25px 5%}
.filters{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0}
.filters button{background:#1b2130}
.filters button.active{background:#8c5cf6}
h2{font-size:23px}
.games{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:16px}
.game{background:#151a27;border:1px solid #252c3c;border-radius:12px;overflow:hidden}
.cover{height:125px;background:linear-gradient(135deg,#32205c,#182b45);display:grid;place-items:center;font-size:43px}
.details{padding:12px}
.details h3{font-size:16px;margin:4px 0 8px}
.details p{font-size:12px;color:#aaa}
.details button{width:100%;margin-top:8px;font-size:12px}
.tag{color:#a88aff;font-size:11px}
footer{text-align:center;padding:35px;color:#888;border-top:1px solid #252c40;margin-top:40px}
@media(max-width:480px){.hero h1{font-size:30px}.search{flex-direction:column}}
</style>
</head>
<body>
<header>
<div class="logo">HACKERZONE <span>GAME STORE</span></div>
<nav>
<a href="#">Home</a>
<a href="#games">All Games</a>
<a href="#games">Android</a>
<a href="#games">PC</a>
<a href="#games">PlayStation</a>
<a href="#games">Xbox</a>
</nav>
</header>

<section class="hero">
<h1>YOUR WORLD OF GAMING</h1>
<p>Discover games for Android, PC, PlayStation and Xbox. Search, explore and find your next adventure.</p>
<div class="search">
<input id="search" placeholder="Search for your favourite game...">
<button onclick="renderGames()">SEARCH</button>
</div>
</section>

<main id="games">
<h2>Explore Games</h2>
<div class="filters">
<button class="active" onclick="setPlatform('All',this)">All</button>
<button onclick="setPlatform('Android',this)">Android</button>
<button onclick="setPlatform('PC',this)">PC</button>
<button onclick="setPlatform('PlayStation',this)">PlayStation</button>
<button onclick="setPlatform('Xbox',this)">Xbox</button>
</div>
<div class="games" id="gameList"></div>
</main>

<footer>
<h3>HACKERZONE GAME STORE</h3>
<p>Discover your next gaming adventure.</p>
<p>Only use official and authorized game download sources.</p>
</footer>

<script>
const games=[
{name:"Minecraft",platform:"Android",icon:"🧱",desc:"Build and explore worlds.",url:"https://play.google.com/store/search?q=minecraft&c=apps"},
{name:"Roblox",platform:"Android",icon:"🎮",desc:"Explore millions of experiences.",url:"https://play.google.com/store/apps/details?id=com.roblox.client"},
{name:"Call of Duty Mobile",platform:"Android",icon:"🎯",desc:"Mobile action and multiplayer.",url:"https://play.google.com/store/search?q=call%20of%20duty%20mobile&c=apps"},
{name:"Fortnite",platform:"PC",icon:"🪂",desc:"Explore the Fortnite universe.",url:"https://store.epicgames.com/en-US/p/fortnite"},
{name:"Grand Theft Auto V",platform:"PC",icon:"🚗",desc:"Explore the open-world game.",url:"https://store.steampowered.com/search/?term=Grand+Theft+Auto+V"},
{name:"EA SPORTS FC",platform:"PC",icon:"⚽",desc:"Football gaming action.",url:"https://store.steampowered.com/search/?term=EA+SPORTS+FC"},
{name:"God of War",platform:"PlayStation",icon:"⚔️",desc:"An epic adventure.",url:"https://store.playstation.com/"},
{name:"Marvel's Spider-Man 2",platform:"PlayStation",icon:"🕸️",desc:"A superhero adventure.",url:"https://store.playstation.com/"},
{name:"Forza Horizon 5",platform:"Xbox",icon:"🏎️",desc:"Open-world racing.",url:"https://www.xbox.com/games"}
];
let platform="All";
function setPlatform(p,b){
platform=p;
document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("active"));
b.classList.add("active");
renderGames();
}
function renderGames(){
const q=document.getElementById("search").value.toLowerCase();
const filtered=games.filter(g=>(platform==="All"||g.platform===platform)&&(g.name.toLowerCase().includes(q)||g.platform.toLowerCase().includes(q)));
document.getElementById("gameList").innerHTML=filtered.length?filtered.map(g=>`
<div class="game">
<div class="cover">${g.icon}</div>
<div class="details">
<span class="tag">${g.platform}</span>
<h3>${g.name}</h3>
<p>${g.desc}</p>
<button onclick="window.open('${g.url}','_blank')">VIEW GAME</button>
</div></div>`).join(""):"<p>No games found. Try another search.</p>";
}
document.getElementById("search").addEventListener("input",renderGames);
renderGames();
</script>
</body>
</html>
{
  "store_name": "HACKERZONE GAME STORE",
  "version": 1,
  "games": [
    {
      "id": 1,
      "name": "Example Game",
      "platform": "Android",
      "category": "Action",
      "description": "Replace this with a real game description.",
      "image": "",
      "file_size": "0 MB",
      "download_url": "",
      "download_type": "authorized_direct",
      "redistribution_allowed": false
    }
  ]
}

async function loadHackerzoneGames() {
  const container = document.createElement("section");
  container.id = "hackerzone-games";
  container.style.cssText =
    "padding:20px;color:white;background:#100b19;font-family:Arial";

  container.innerHTML = `
    <h2>🎮 HACKERZONE GAME STORE</h2>
    <input id="gameSearch" placeholder="Search games..."
      style="padding:12px;width:90%;max-width:400px;border-radius:8px">
    <div id="gameList">Loading games...</div>
  `;

  document.body.appendChild(container);

  const list = container.querySelector("#gameList");
  const search = container.querySelector("#gameSearch");

  let games = [];

  function displayGames(query = "") {
    list.innerHTML = "";

    const filtered = games.filter(game =>
      game.name.toLowerCase().includes(query.toLowerCase())
    );

    if (!filtered.length) {
      list.textContent = "No games found.";
      return;
    }

    filtered.forEach(game => {
      const card = document.createElement("article");
      card.style.cssText =
        "background:#24152f;padding:16px;margin:14px 0;border-radius:12px";

      const title = document.createElement("h3");
      title.textContent = game.name;

      const details = document.createElement("p");
      details.textContent =
        `${game.platform} • ${game.category} • ${game.file_size}`;

      const description = document.createElement("p");
      description.textContent = game.description;

      card.append(title, details, description);

      if (
        game.redistribution_allowed === true &&
        game.download_type === "authorized_direct" &&
        typeof game.download_url === "string" &&
        game.download_url.startsWith("https://")
      ) {
        const link = document.createElement("a");
        link.href = game.download_url;
        link.textContent = "⬇ Download Game";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.style.cssText =
          "display:inline-block;background:#8b35ff;color:white;padding:12px;border-radius:8px;text-decoration:none";
        card.appendChild(link);
      } else {
        const note = document.createElement("p");
        note.textContent = "Direct download not available.";
        card.appendChild(note);
      }

      list.appendChild(card);
    });
  }

  search.addEventListener("input", () => displayGames(search.value));

  try {
    const response = await fetch("./games.json");

    if (!response.ok) throw new Error("Database unavailable");

    const data = await response.json();
    games = data.games || [];
    displayGames();
  } catch (error) {
    list.textContent = "Could not load games. Please try again later.";
  }
}

loadHackerzoneGames();
<img
  src="hackerzone-logo.jpg"
  alt="HACKERZONE Logo"
  style="width:100%; max-width:320px; height:auto; display:block; margin:15px auto; border-radius:15px;"
>
