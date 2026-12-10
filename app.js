const MODS_CATALOG = [
  {
    id: "voxelfast",
    name: "VoxelFast",
    author: "Adil",
    version: "1.2.0",
    category: "Optimization",
    downloads: 18420,
    featured: true,
    iconColor: "#1BD96A",
    summary: "A lightweight performance tune-up for smoother exploration and more consistent frames. Toggle performance mode with the /fast command.",
    script: "let fastMode = true; VoxelAPI.on('chatCommand', (cmd) => { if (cmd === '/fast') { fastMode = !fastMode; VoxelAPI.notify('VoxelFast: ' + (fastMode ? 'ON' : 'OFF')); } });"
  },
  {
    id: "voxelshaders",
    name: "VoxelShaders",
    author: "Adil",
    version: "1.0.3",
    category: "Shaders & Visuals",
    downloads: 13982,
    featured: true,
    iconColor: "#F59E0B",
    summary: "Bring a warmer glow to your world with sunlight, soft bloom, and reflective water shader presets.",
    script: "VoxelAPI.setLightLevel(1.2); VoxelAPI.notify('VoxelShaders active!');"
  },
  {
    id: "just_enough_recipes",
    name: "Just Enough Recipes (JER)",
    author: "Adil",
    version: "1.1.0",
    category: "Utility",
    downloads: 11250,
    featured: true,
    iconColor: "#3B82F6",
    summary: "Press R while hovering over any block or item to view its exact 2x2 or 3x3 crafting recipe.",
    script: "VoxelAPI.on('chatCommand', (cmd) => { if (cmd === '/recipes') VoxelAPI.notify('JER Recipe Viewer ready.'); });"
  },
  {
    id: "voxelmap",
    name: "VoxelMap & Waypoints",
    author: "Adil",
    version: "1.4.0",
    category: "Utility",
    downloads: 15600,
    featured: false,
    iconColor: "#10B981",
    summary: "Adds a live top-right minimap and /waypoint command to save and teleport to your favorite builds.",
    script: "VoxelAPI.on('chatCommand', (cmd) => { if (cmd.startsWith('/waypoint')) VoxelAPI.notify('Waypoint saved!'); });"
  },
  {
    id: "vein_miner",
    name: "VeinMiner & TreeCapitator",
    author: "Adil",
    version: "1.0.5",
    category: "Utility",
    downloads: 14310,
    featured: false,
    iconColor: "#8B5CF6",
    summary: "Break connected ore veins and full trees in a single swing.",
    script: "VoxelAPI.on('blockBreak', (e) => { VoxelAPI.notify('VeinMiner checked ' + e.x + ',' + e.y + ',' + e.z); });"
  },
  {
    id: "dynamic_hand_lights",
    name: "Dynamic Hand Lights",
    author: "Adil",
    version: "1.0.1",
    category: "Shaders & Visuals",
    downloads: 9840,
    featured: false,
    iconColor: "#FBBF24",
    summary: "Holding a torch, lantern, or glowstone lights up dark caves around you automatically.",
    script: "VoxelAPI.on('tick', () => { /* Dynamic light check */ });"
  },
  {
    id: "spyglass_zoom",
    name: "Spyglass C-Key Zoom",
    author: "Adil",
    version: "1.0.0",
    category: "Utility",
    downloads: 12100,
    featured: false,
    iconColor: "#06B6D4",
    summary: "Hold C at any time to smoothly zoom your camera in on distant mountains and structures.",
    script: "VoxelAPI.on('chatCommand', (cmd) => { if (cmd === '/zoom') VoxelAPI.setZoom(0.35); });"
  },
  {
    id: "waystones",
    name: "Waystones Teleportation",
    author: "Adil",
    version: "1.1.2",
    category: "World Gen & Structures",
    downloads: 8740,
    featured: false,
    iconColor: "#6366F1",
    summary: "Craft ancient stone Waystones to fast-travel across your world.",
    script: "VoxelAPI.notify('Waystones loaded.');"
  },
  {
    id: "emerald_ruby_arsenal",
    name: "Emerald & Ruby Arsenal",
    author: "Adil",
    version: "1.3.0",
    category: "Equipment & Combat",
    downloads: 10520,
    featured: false,
    iconColor: "#EC4899",
    summary: "Adds craftable Emerald and Ruby swords, pickaxes, and armor sets.",
    script: "VoxelAPI.notify('Emerald & Ruby Arsenal loaded.');"
  },
  {
    id: "mechanical_gears",
    name: "Mechanical Gears & Harvesters",
    author: "Adil",
    version: "1.0.4",
    category: "Utility",
    downloads: 6430,
    featured: false,
    iconColor: "#D97706",
    summary: "Automate crop farms and cobblestone generators with rotational gears.",
    script: "VoxelAPI.notify('Mechanical Gears loaded.');"
  },
  {
    id: "expanded_biomes",
    name: "Expanded Biomes & Dungeons",
    author: "Adil",
    version: "1.2.1",
    category: "World Gen & Structures",
    downloads: 11890,
    featured: false,
    iconColor: "#14B8A6",
    summary: "Adds cherry groves, volcanic peaks, and underground treasure dungeons.",
    script: "VoxelAPI.notify('Expanded Biomes loaded.');"
  },
  {
    id: "gravity_physics",
    name: "Gravity & Debris Physics Plus",
    author: "Adil",
    version: "1.0.2",
    category: "Physics",
    downloads: 7910,
    featured: false,
    iconColor: "#EF4444",
    summary: "Unsupported overhangs crumble realistically and broken blocks burst into tiny 3D debris.",
    script: "VoxelAPI.on('blockBreak', (e) => { /* Debris burst */ });"
  }
];

function buildModPayload(mod) {
  return {
    formatVersion: 1,
    meta: {
      id: mod.id,
      name: mod.name,
      version: mod.version,
      author: mod.author,
      category: mod.category,
      description: mod.summary
    },
    blocks: [],
    items: [],
    tools: [],
    recipes: [],
    script: mod.script || "VoxelAPI.notify('Loaded " + mod.name + "');"
  };
}

function downloadJSON(filename, obj) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("is-visible");
  toast.hidden = false;
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
    toast.hidden = true;
  }, 2600);
}

document.addEventListener("DOMContentLoaded", () => {
  let activeCategory = "All";
  let searchQuery = "";
  let sortBy = "downloads";

  const modsList = document.getElementById("mods-list") || document.querySelector(".mods-list, .mod-grid, [id*='mod']");
  const searchInput = document.getElementById("search-input") || document.querySelector("input[type='search'], input[placeholder*='Search']");
  const sortSelect = document.getElementById("sort-select") || document.querySelector("select");

  function getFilteredMods() {
    return MODS_CATALOG.filter((m) => {
      const matchCat = activeCategory === "All" || activeCategory === "All mods" || m.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchSearch = !q || m.name.toLowerCase().includes(q) || m.summary.toLowerCase().includes(q) || m.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    }).sort((a, b) => {
      if (sortBy === "alphabetical") return a.name.localeCompare(b.name);
      return b.downloads - a.downloads;
    });
  }

  function renderMods() {
    if (!modsList) return;
    const list = getFilteredMods();
    modsList.innerHTML = list.map((mod) => `
      <article class="mod-card" data-mod-id="${mod.id}" style="background:#20232A;border:1px solid #2C313A;border-radius:12px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
        <div>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            <div style="width:44px;height:44px;border-radius:10px;background:${mod.iconColor};display:grid;place-items:center;font-weight:800;color:#111;font-size:18px;">${mod.name[0]}</div>
            <div>
              <h3 style="margin:0;font-size:16px;color:#fff;">${mod.name}</h3>
              <span style="font-size:12px;color:#9CA3AF;">by ${mod.author} · v${mod.version}</span>
            </div>
          </div>
          <p style="margin:0;font-size:13px;color:#D1D5DB;line-height:1.5;">${mod.summary}</p>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px;">
          <span style="font-size:12px;background:#16181C;color:#9CA3AF;padding:4px 10px;border-radius:6px;border:1px solid #2C313A;">${mod.category} · ↓ ${mod.downloads.toLocaleString()}</span>
          <button type="button" data-download-id="${mod.id}" style="background:#1BD96A;color:#0B140E;font-weight:700;border:none;border-radius:8px;padding:8px 14px;cursor:pointer;font-size:13px;">Download ↓</button>
        </div>
      </article>
    `).join("");
  }

  // Global click handler for Downloads, Tabs, and Categories
  document.addEventListener("click", (e) => {
    // 1. Download button click
    const dlBtn = e.target.closest("[data-download-id]");
    if (dlBtn) {
      e.preventDefault();
      e.stopPropagation();
      const mod = MODS_CATALOG.find((m) => m.id === dlBtn.getAttribute("data-download-id"));
      if (mod) {
        downloadJSON(`${mod.id}.voxelmod.json`, buildModPayload(mod));
        dlBtn.textContent = "Downloaded ✓";
        showToast(`Downloaded ${mod.id}.voxelmod.json`);
        setTimeout(() => { dlBtn.textContent = "Download ↓"; }, 1800);
      }
      return;
    }

    // 2. Navigation tabs (Discover / Create a Mod)
    const tabBtn = e.target.closest("[data-tab], .nav-link, button, a");
    if (tabBtn) {
      const label = (tabBtn.getAttribute("data-tab") || tabBtn.textContent || "").trim().toLowerCase();
      const discoverView = document.getElementById("discover-view");
      const createView = document.getElementById("create-view");

      if (label.includes("create") && createView && discoverView) {
        e.preventDefault();
        discoverView.hidden = true;
        createView.hidden = false;
        return;
      }
      if (label.includes("discover") && createView && discoverView) {
        e.preventDefault();
        createView.hidden = true;
        discoverView.hidden = false;
        return;
      }

      // 3. Category filter pills
      const cats = ["All mods", "All", "Optimization", "Shaders & Visuals", "Utility", "World Gen & Structures", "Equipment & Combat", "Physics"];
      const matchedCat = cats.find((c) => c.toLowerCase() === label);
      if (matchedCat) {
        e.preventDefault();
        activeCategory = matchedCat;
        renderMods();
      }
    }
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderMods();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      sortBy = e.target.value;
      renderMods();
    });
  }

  // Handle "Create a Mod" form export if present
  const builderForm = document.getElementById("builder-form");
  if (builderForm) {
    builderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = (document.getElementById("builder-id")?.value || "custom_mod").trim().replace(/\s+/g, "_").toLowerCase();
      const name = document.getElementById("builder-name")?.value || "Custom Voxel Mod";
      const author = document.getElementById("builder-author")?.value || "Adil";
      const version = document.getElementById("builder-version")?.value || "1.0.0";
      const category = document.getElementById("builder-category")?.value || "Utility";
      const description = document.getElementById("builder-description")?.value || "Custom mod for VOXEL.";
      const script = document.getElementById("builder-script")?.value || "";

      const payload = {
        formatVersion: 1,
        meta: { id, name, version, author, category, description },
        blocks: [],
        items: [],
        tools: [],
        recipes: [],
        script
      };
      downloadJSON(`${id}.voxelmod.json`, payload);
      showToast(`Exported ${id}.voxelmod.json`);
    });
  }

  renderMods();
});