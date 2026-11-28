const MODULE_ID = "gmj-gem-dice";
const CATEGORY = "GM Jeremy's Gem Dice";

/**
 * Gem color sets. background = gem color, foreground = ink, edge = a deeper
 * shade so the facets read, outline = a soft halo behind the numbers.
 * Edit or add entries here; each becomes a choice in Dice So Nice!.
 */
export const GEMS = [
  { id: "ruby",       name: "Ruby",            background: "#c8102e", edge: "#7d0a1d", foreground: "#ffffff", outline: "#5a0614" },
  { id: "garnet",     name: "Garnet",          background: "#7a0f1a", edge: "#4a0810", foreground: "#ffffff", outline: "#2e0409" },
  { id: "rose",       name: "Rose Quartz",     background: "#ff7a95", edge: "#d94f6e", foreground: "#ffffff", outline: "#a8304d" },
  { id: "pink",       name: "Pink Tourmaline", background: "#e0218a", edge: "#9e1260", foreground: "#ffffff", outline: "#6b0b41" },
  { id: "topaz",      name: "Topaz",           background: "#ff7a00", edge: "#c45800", foreground: "#ffffff", outline: "#8a3d00" },
  { id: "citrine",    name: "Citrine",         background: "#f2c200", edge: "#c29300", foreground: "#000000", outline: "#fff2b0" },
  { id: "peridot",    name: "Peridot",         background: "#a6e22e", edge: "#76a81a", foreground: "#000000", outline: "#e4ffb8" },
  { id: "emerald",    name: "Emerald",         background: "#0f9d58", edge: "#08693a", foreground: "#ffffff", outline: "#044425" },
  { id: "aquamarine", name: "Aquamarine",      background: "#7fdccf", edge: "#4fb0a3", foreground: "#000000", outline: "#d9fff9" },
  { id: "sapphire",   name: "Sapphire",        background: "#1f4fd1", edge: "#133390", foreground: "#ffffff", outline: "#0b1f5c" },
  { id: "amethyst",   name: "Amethyst",        background: "#9b4dca", edge: "#6a2c96", foreground: "#ffffff", outline: "#451a63" },
  { id: "tanzanite",  name: "Tanzanite",       background: "#4b1fa8", edge: "#2f1270", foreground: "#ffffff", outline: "#1c0a45" },
  { id: "smoky",      name: "Smoky Quartz",    background: "#8a8a8a", edge: "#5c5c5c", foreground: "#ffffff", outline: "#333333" },
  { id: "diamond",    name: "Diamond",         background: "#eef6ff", edge: "#c9d6e6", foreground: "#000000", outline: "#ffffff" }
];

Hooks.once("diceSoNiceReady", (dice3d) => {
  for (const gem of GEMS) {
    dice3d.addColorset({
      name: `${MODULE_ID}-${gem.id}`,
      description: gem.name,
      category: CATEGORY,
      background: gem.background,
      foreground: gem.foreground,
      outline: gem.outline,
      edge: gem.edge,
      texture: "none",
      material: "glass"
    }, "default");
  }
});
