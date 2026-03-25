// 2026 NCAA Men's Tournament - 64 Teams across 4 Regions
// Matchup order per region: 1v16, 8v9, 5v12, 4v13, 6v11, 3v14, 7v10, 2v15

const SOUTH = [
  { name: "Duke", abbr: "DUK", seed: 1, bg: "#003087", fg: "#fff" },
  { name: "Norfolk State", abbr: "NSU", seed: 16, bg: "#007A53", fg: "#fff" },
  { name: "Utah State", abbr: "USU", seed: 8, bg: "#0F2439", fg: "#fff" },
  { name: "Memphis", abbr: "MEM", seed: 9, bg: "#003087", fg: "#999" },
  { name: "Marquette", abbr: "MAR", seed: 5, bg: "#003366", fg: "#FFCC00" },
  { name: "UC San Diego", abbr: "UCS", seed: 12, bg: "#182B49", fg: "#C69214" },
  { name: "Tennessee", abbr: "TEN", seed: 4, bg: "#FF8200", fg: "#fff" },
  { name: "Vermont", abbr: "VER", seed: 13, bg: "#154734", fg: "#fff" },
  { name: "Clemson", abbr: "CLE", seed: 6, bg: "#F56600", fg: "#fff" },
  { name: "Drake", abbr: "DRA", seed: 11, bg: "#004477", fg: "#fff" },
  { name: "Purdue", abbr: "PUR", seed: 3, bg: "#CEB888", fg: "#000" },
  { name: "Montana State", abbr: "MSU", seed: 14, bg: "#003875", fg: "#C4A551" },
  { name: "Missouri", abbr: "MIZ", seed: 7, bg: "#F1B82D", fg: "#000" },
  { name: "Colorado State", abbr: "CSU", seed: 10, bg: "#1E4D2B", fg: "#fff" },
  { name: "Alabama", abbr: "ALA", seed: 2, bg: "#9E1B32", fg: "#fff" },
  { name: "UNC Asheville", abbr: "ASH", seed: 15, bg: "#003DA5", fg: "#fff" },
];

const EAST = [
  { name: "Houston", abbr: "HOU", seed: 1, bg: "#C8102E", fg: "#fff" },
  { name: "Long Island", abbr: "LIU", seed: 16, bg: "#00529B", fg: "#fff" },
  { name: "Gonzaga", abbr: "GON", seed: 8, bg: "#002967", fg: "#fff" },
  { name: "TCU", abbr: "TCU", seed: 9, bg: "#4D1979", fg: "#fff" },
  { name: "Michigan State", abbr: "MSU", seed: 5, bg: "#18453B", fg: "#fff" },
  { name: "Grand Canyon", abbr: "GCU", seed: 12, bg: "#522D80", fg: "#fff" },
  { name: "Arizona", abbr: "ARI", seed: 4, bg: "#CC0033", fg: "#003366" },
  { name: "Iona", abbr: "ION", seed: 13, bg: "#6A0032", fg: "#FFD100" },
  { name: "BYU", abbr: "BYU", seed: 6, bg: "#002E5D", fg: "#fff" },
  { name: "New Mexico", abbr: "UNM", seed: 11, bg: "#BA0C2F", fg: "#fff" },
  { name: "Iowa State", abbr: "ISU", seed: 3, bg: "#C8102E", fg: "#F1BE48" },
  { name: "Morehead State", abbr: "MOR", seed: 14, bg: "#0033A0", fg: "#FFB81C" },
  { name: "Creighton", abbr: "CRE", seed: 7, bg: "#005CA9", fg: "#fff" },
  { name: "Arkansas", abbr: "ARK", seed: 10, bg: "#9D2235", fg: "#fff" },
  { name: "Auburn", abbr: "AUB", seed: 2, bg: "#0C2340", fg: "#E87722" },
  { name: "Robert Morris", abbr: "RMU", seed: 15, bg: "#14234B", fg: "#C8102E" },
];

const MIDWEST = [
  { name: "Kansas", abbr: "KAN", seed: 1, bg: "#0051BA", fg: "#E8000D" },
  { name: "Howard", abbr: "HOW", seed: 16, bg: "#003A63", fg: "#E51937" },
  { name: "San Diego State", abbr: "SDS", seed: 8, bg: "#A6192E", fg: "#000" },
  { name: "Nebraska", abbr: "NEB", seed: 9, bg: "#E41C38", fg: "#fff" },
  { name: "St. John's", abbr: "SJU", seed: 5, bg: "#D0202E", fg: "#fff" },
  { name: "VCU", abbr: "VCU", seed: 12, bg: "#FFB300", fg: "#000" },
  { name: "Baylor", abbr: "BAY", seed: 4, bg: "#154734", fg: "#FFB81C" },
  { name: "Yale", abbr: "YAL", seed: 13, bg: "#00356B", fg: "#fff" },
  { name: "Texas Tech", abbr: "TTU", seed: 6, bg: "#CC0000", fg: "#000" },
  { name: "Xavier", abbr: "XAV", seed: 11, bg: "#0C2340", fg: "#9EA2A2" },
  { name: "Wisconsin", abbr: "WIS", seed: 3, bg: "#C5050C", fg: "#fff" },
  { name: "Colgate", abbr: "COL", seed: 14, bg: "#821019", fg: "#fff" },
  { name: "UCLA", abbr: "UCL", seed: 7, bg: "#2774AE", fg: "#FFD100" },
  { name: "Oregon", abbr: "ORE", seed: 10, bg: "#154733", fg: "#FEE123" },
  { name: "Florida", abbr: "FLA", seed: 2, bg: "#0021A5", fg: "#FA4616" },
  { name: "Troy", abbr: "TRO", seed: 15, bg: "#8B2332", fg: "#fff" },
];

const WEST = [
  { name: "UConn", abbr: "UCO", seed: 1, bg: "#000E2F", fg: "#fff" },
  { name: "Stetson", abbr: "STE", seed: 16, bg: "#006747", fg: "#fff" },
  { name: "Maryland", abbr: "UMD", seed: 8, bg: "#E03A3E", fg: "#FFD520" },
  { name: "Dayton", abbr: "DAY", seed: 9, bg: "#CE1141", fg: "#004B8D" },
  { name: "Illinois", abbr: "ILL", seed: 5, bg: "#E84A27", fg: "#13294B" },
  { name: "McNeese", abbr: "MCN", seed: 12, bg: "#005DAA", fg: "#FFC72C" },
  { name: "Texas A&M", abbr: "TAM", seed: 4, bg: "#500000", fg: "#fff" },
  { name: "High Point", abbr: "HPU", seed: 13, bg: "#330072", fg: "#fff" },
  { name: "Pittsburgh", abbr: "PIT", seed: 6, bg: "#003594", fg: "#FFB81C" },
  { name: "USC", abbr: "USC", seed: 11, bg: "#990000", fg: "#FFC72C" },
  { name: "Kentucky", abbr: "KEN", seed: 3, bg: "#0033A0", fg: "#fff" },
  { name: "Lipscomb", abbr: "LIP", seed: 14, bg: "#461D7C", fg: "#FDD023" },
  { name: "Ole Miss", abbr: "OLE", seed: 7, bg: "#CE1126", fg: "#14213D" },
  { name: "Nevada", abbr: "NEV", seed: 10, bg: "#003366", fg: "#C0C0C0" },
  { name: "North Carolina", abbr: "UNC", seed: 2, bg: "#7BAFD4", fg: "#13294B" },
  { name: "Stonehill", abbr: "STN", seed: 15, bg: "#582C83", fg: "#fff" },
];

// Each region has 16 teams arranged in matchup order:
// [0]v[1], [2]v[3], [4]v[5], [6]v[7], [8]v[9], [10]v[11], [12]v[13], [14]v[15]
// That maps to seed matchups: 1v16, 8v9, 5v12, 4v13, 6v11, 3v14, 7v10, 2v15
export const REGIONS = [
  { name: "South", teams: SOUTH },
  { name: "East", teams: EAST },
  { name: "Midwest", teams: MIDWEST },
  { name: "West", teams: WEST },
];

// Total games: 63 (32 R64 + 16 R32 + 8 S16 + 4 E8 + 2 F4 + 1 Championship)
// Total possible brackets: 2^63 = 9,223,372,036,854,775,808
export const TOTAL_BRACKETS = 2n ** 63n;

// Given a 63-bit number, resolve the full bracket
// Bit layout per region (15 bits each):
//   Bits 0-7: R64 (8 games per region)
//   Bits 8-11: R32 (4 games per region)
//   Bits 12-13: S16 (2 games per region)
//   Bit 14: E8 (1 game per region)
// Region offsets: South=0, East=15, Midwest=30, West=45
// Final 3 bits (60-62): F4 game 1, F4 game 2, Championship

function resolveRegion(regionBits, regionTeams) {
  // R64: 8 games, bits 0-7
  const r64Winners = [];
  for (let g = 0; g < 8; g++) {
    const bit = Number((regionBits >> BigInt(g)) & 1n);
    const topTeam = regionTeams[g * 2];
    const bottomTeam = regionTeams[g * 2 + 1];
    r64Winners.push(bit === 0 ? topTeam : bottomTeam);
  }

  // R32: 4 games, bits 8-11
  const r32Winners = [];
  for (let g = 0; g < 4; g++) {
    const bit = Number((regionBits >> BigInt(8 + g)) & 1n);
    const topTeam = r64Winners[g * 2];
    const bottomTeam = r64Winners[g * 2 + 1];
    r32Winners.push(bit === 0 ? topTeam : bottomTeam);
  }

  // S16: 2 games, bits 12-13
  const s16Winners = [];
  for (let g = 0; g < 2; g++) {
    const bit = Number((regionBits >> BigInt(12 + g)) & 1n);
    const topTeam = r32Winners[g * 2];
    const bottomTeam = r32Winners[g * 2 + 1];
    s16Winners.push(bit === 0 ? topTeam : bottomTeam);
  }

  // E8: 1 game, bit 14
  const e8Bit = Number((regionBits >> 14n) & 1n);
  const e8Winner = e8Bit === 0 ? s16Winners[0] : s16Winners[1];

  return { r64Winners, r32Winners, s16Winners, e8Winner };
}

export function resolveBracket(bits63) {
  const regionResults = [];

  for (let r = 0; r < 4; r++) {
    const regionBits = (bits63 >> BigInt(r * 15)) & ((1n << 15n) - 1n);
    regionResults.push(resolveRegion(regionBits, REGIONS[r].teams));
  }

  // F4: South winner vs East winner (bit 60)
  const f4Bit1 = Number((bits63 >> 60n) & 1n);
  const f4Winner1 =
    f4Bit1 === 0
      ? regionResults[0].e8Winner
      : regionResults[1].e8Winner;

  // F4: Midwest winner vs West winner (bit 61)
  const f4Bit2 = Number((bits63 >> 61n) & 1n);
  const f4Winner2 =
    f4Bit2 === 0
      ? regionResults[2].e8Winner
      : regionResults[3].e8Winner;

  // Championship (bit 62)
  const champBit = Number((bits63 >> 62n) & 1n);
  const champion = champBit === 0 ? f4Winner1 : f4Winner2;

  return {
    regions: regionResults,
    f4: [f4Winner1, f4Winner2],
    champion,
  };
}

// Count upsets in a bracket (for visual styling)
export function countUpsets(bits63) {
  let upsets = 0;
  for (let r = 0; r < 4; r++) {
    const regionBits = (bits63 >> BigInt(r * 15)) & ((1n << 15n) - 1n);
    const teams = REGIONS[r].teams;
    // R64 upsets (lower seed beating higher seed)
    for (let g = 0; g < 8; g++) {
      const bit = Number((regionBits >> BigInt(g)) & 1n);
      if (bit === 1) upsets++; // lower seed won
    }
  }
  return upsets;
}
