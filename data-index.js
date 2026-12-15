// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  invention: { n: "Inventions and technologies", count: 371, min: 20, person: 0, f: ["Invented by", "Used for"] },
  machine: { n: "Machines and engines", count: 335, min: 10, person: 0, f: ["Type of", "Invented by"] },
  device: { n: "Everyday devices", count: 408, min: 15, person: 0, f: ["Type of", "Invented by"] },
  tool: { n: "Tools", count: 367, min: 12, person: 0, f: ["Type of", "Invented by", "Made of"] },
  appliance: { n: "Home appliances and kitchen tools", count: 316, min: 10, person: 0, f: ["Type of", "Invented by"] },
  instrument: { n: "Measuring and scientific instruments", count: 295, min: 10, person: 0, f: ["Measures", "Invented by"] },
  inventor: { n: "Inventors", count: 591, min: 25, person: 1, f: ["Known for", "Awards"] }
};
