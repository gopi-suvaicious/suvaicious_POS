export type DishVisualKey =
  | 'idli'
  | 'dosa'
  | 'pongal'
  | 'poori'
  | 'uthappam'
  | 'naan'
  | 'roti'
  | 'paneer_curry'
  | 'dal'
  | 'chole'
  | 'biryani_chicken'
  | 'biryani_mutton'
  | 'biryani_veg'
  | 'biryani_egg'
  | 'fried_rice'
  | 'noodles'
  | 'manchurian'
  | 'gobi65'
  | 'chicken65'
  | 'tikka'
  | 'lollipop'
  | 'meals_veg'
  | 'meals_nonveg'
  | 'thali'
  | 'samosa'
  | 'puff'
  | 'sandwich'
  | 'fries'
  | 'pizza'
  | 'tea'
  | 'coffee'
  | 'lime_juice'
  | 'mango_juice'
  | 'badam_milk'
  | 'coconut'
  | 'gulab_jamun'
  | 'ice_cream'
  | 'brownie'
  | 'combo_idli'
  | 'combo_dosa'
  | 'combo_biryani'
  | 'bakery_bun'
  | 'bakery_cake';

interface PaletteConfig {
  bg1: string;
  bg2: string;
  plate: string;
  accent: string;
}

const PALETTES: Record<string, PaletteConfig> = {
  south: { bg1: '#FFF5EB', bg2: '#FFE5CC', plate: '#FFFFFF', accent: '#E07A22' },
  north: { bg1: '#FFF1E6', bg2: '#FDE0C8', plate: '#FFFDF9', accent: '#C2410C' },
  biryani: { bg1: '#FEF3C7', bg2: '#FDE68A', plate: '#FFFBEB', accent: '#B45309' },
  chinese: { bg1: '#FEF2F2', bg2: '#FECACA', plate: '#FFF8F6', accent: '#DC2626' },
  starter: { bg1: '#FFF0EB', bg2: '#FED7AA', plate: '#FFFDFB', accent: '#EA580C' },
  meals: { bg1: '#ECFDF5', bg2: '#D1FAE5', plate: '#15803D', accent: '#F97316' },
  snack: { bg1: '#FFFBEB', bg2: '#FEF08A', plate: '#FFFFFF', accent: '#D97706' },
  beverage: { bg1: '#EFF6FF', bg2: '#DBEAFE', plate: '#FFFFFF', accent: '#0284C7' },
  dessert: { bg1: '#FDF2F8', bg2: '#FCE7F3', plate: '#FFFFFF', accent: '#DB2777' },
  combo: { bg1: '#FFF7ED', bg2: '#FFEDD5', plate: '#FFFFFF', accent: '#EA580C' },
  bakery: { bg1: '#FEF7EE', bg2: '#FDE8CD', plate: '#FFFFFF', accent: '#B45309' },
};

function renderDishSvgBody(key: DishVisualKey): { palette: PaletteConfig; art: string } {
  switch (key) {
    case 'idli':
      return {
        palette: PALETTES.south,
        art: `
          <ellipse cx="160" cy="112" rx="88" ry="54" fill="#16A34A" opacity="0.9"/>
          <ellipse cx="160" cy="112" rx="78" ry="44" fill="#22C55E"/>
          <circle cx="122" cy="108" r="24" fill="#FFFDF7" stroke="#E5E7EB" stroke-width="2"/>
          <circle cx="168" cy="92" r="24" fill="#FFFDF7" stroke="#E5E7EB" stroke-width="2"/>
          <circle cx="176" cy="126" r="22" fill="#FFFDF7" stroke="#E5E7EB" stroke-width="2"/>
          <circle cx="212" cy="96" r="14" fill="#F97316"/>
          <circle cx="212" cy="124" r="13" fill="#FDE047"/>
        `,
      };
    case 'dosa':
      return {
        palette: PALETTES.south,
        art: `
          <ellipse cx="160" cy="126" rx="102" ry="38" fill="#F3F4F6" stroke="#E5E7EB" stroke-width="2"/>
          <path d="M55 128 L168 62 C186 58 205 70 210 92 L120 138 C86 144 58 138 55 128 Z" fill="#D97706"/>
          <path d="M62 126 L166 67 C181 64 196 74 200 91 L118 133 C88 138 66 134 62 126 Z" fill="#F59E0B"/>
          <ellipse cx="172" cy="116" rx="14" ry="10" fill="#EA580C"/>
          <ellipse cx="204" cy="116" rx="13" ry="9" fill="#F8FAFC" stroke="#CBD5E1"/>
          <ellipse cx="232" cy="112" rx="12" ry="9" fill="#22C55E"/>
        `,
      };
    case 'pongal':
      return {
        palette: PALETTES.south,
        art: `
          <ellipse cx="160" cy="126" rx="76" ry="32" fill="#E5E7EB"/>
          <path d="M96 106 C96 146 224 146 224 106 Z" fill="#F59E0B"/>
          <ellipse cx="160" cy="104" rx="62" ry="30" fill="#FCD34D"/>
          <circle cx="145" cy="100" r="5" fill="#92400E"/>
          <circle cx="175" cy="106" r="4" fill="#15803D"/>
          <ellipse cx="162" cy="94" rx="11" ry="6" fill="#FEF3C7"/>
          <circle cx="222" cy="126" r="16" fill="#EA580C"/>
        `,
      };
    case 'poori':
      return {
        palette: PALETTES.south,
        art: `
          <ellipse cx="160" cy="126" rx="94" ry="42" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
          <ellipse cx="124" cy="110" rx="38" ry="26" fill="#D97706"/>
          <ellipse cx="122" cy="106" rx="32" ry="21" fill="#F59E0B"/>
          <ellipse cx="174" cy="122" rx="34" ry="23" fill="#B45309"/>
          <ellipse cx="172" cy="118" rx="29" ry="19" fill="#FBBF24"/>
          <circle cx="218" cy="100" r="20" fill="#EAB308"/>
          <circle cx="215" cy="98" r="5" fill="#16A34A"/>
        `,
      };
    case 'uthappam':
      return {
        palette: PALETTES.south,
        art: `
          <ellipse cx="160" cy="116" rx="92" ry="52" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
          <ellipse cx="152" cy="116" rx="64" ry="40" fill="#F59E0B"/>
          <ellipse cx="152" cy="114" rx="58" ry="35" fill="#FDE68A"/>
          <circle cx="132" cy="108" r="5" fill="#EF4444"/>
          <circle cx="162" cy="102" r="5" fill="#A855F7" opacity="0.75"/>
          <circle cx="148" cy="124" r="5" fill="#22C55E"/>
          <circle cx="176" cy="120" r="4" fill="#EF4444"/>
          <circle cx="224" cy="96" r="14" fill="#EA580C"/>
        `,
      };
    case 'naan':
    case 'roti': {
      const isNaan = key === 'naan';
      return {
        palette: PALETTES.north,
        art: `
          <ellipse cx="160" cy="122" rx="96" ry="48" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
          <path d="${
            isNaan
              ? 'M88 128 C78 96 130 68 184 78 C218 84 234 114 214 134 C190 152 102 150 88 128 Z'
              : 'M100 116 A58 38 0 1 0 220 116 A58 38 0 1 0 100 116 Z'
          }" fill="#F3D19C" stroke="#D97706" stroke-width="2"/>
          <circle cx="138" cy="108" r="7" fill="#92400E" opacity="0.55"/>
          <circle cx="176" cy="120" r="6" fill="#92400E" opacity="0.5"/>
          <circle cx="158" cy="98" r="5" fill="#16A34A"/>
          <rect x="148" y="110" width="18" height="12" rx="3" fill="${isNaan ? '#FACC15' : '#FDE68A'}"/>
        `,
      };
    }
    case 'paneer_curry':
    case 'dal':
    case 'chole': {
      const curryColor = key === 'paneer_curry' ? '#EA580C' : key === 'dal' ? '#EAB308' : '#92400E';
      const innerColor = key === 'paneer_curry' ? '#FB923C' : key === 'dal' ? '#FACC15' : '#B45309';
      return {
        palette: PALETTES.north,
        art: `
          <ellipse cx="160" cy="134" rx="86" ry="30" fill="#CBD5E1"/>
          <path d="M84 100 C84 152 236 152 236 100 Z" fill="#475569"/>
          <ellipse cx="160" cy="100" rx="76" ry="32" fill="#334155"/>
          <ellipse cx="160" cy="102" rx="68" ry="26" fill="${curryColor}"/>
          <ellipse cx="160" cy="102" rx="54" ry="20" fill="${innerColor}"/>
          ${
            key === 'paneer_curry'
              ? '<rect x="130" y="92" width="16" height="12" rx="3" fill="#FFFBEB"/><rect x="156" y="88" width="16" height="12" rx="3" fill="#FFFBEB"/><rect x="174" y="102" width="15" height="11" rx="3" fill="#FFFBEB"/>'
              : '<circle cx="145" cy="98" r="6" fill="#DC2626"/><circle cx="172" cy="104" r="5" fill="#16A34A"/>'
          }
        `,
      };
    }
    case 'biryani_chicken':
    case 'biryani_mutton':
    case 'biryani_veg':
    case 'biryani_egg': {
      const accent =
        key === 'biryani_mutton'
          ? '#991B1B'
          : key === 'biryani_chicken'
            ? '#DC2626'
            : key === 'biryani_egg'
              ? '#FFFFFF'
              : '#16A34A';
      return {
        palette: PALETTES.biryani,
        art: `
          <ellipse cx="160" cy="136" rx="88" ry="28" fill="#D97706" opacity="0.25"/>
          <path d="M84 102 C84 154 236 154 236 102 Z" fill="#9A3412"/>
          <ellipse cx="160" cy="102" rx="76" ry="30" fill="#7C2D12"/>
          <ellipse cx="160" cy="96" rx="68" ry="28" fill="#FEF3C7"/>
          <ellipse cx="142" cy="92" rx="32" ry="16" fill="#F59E0B" opacity="0.75"/>
          <ellipse cx="180" cy="100" rx="28" ry="14" fill="#FBBF24" opacity="0.8"/>
          <circle cx="136" cy="94" r="11" fill="${accent}"/>
          <circle cx="178" cy="92" r="10" fill="${accent}"/>
          ${key === 'biryani_egg' ? '<circle cx="136" cy="94" r="5" fill="#FACC15"/><circle cx="178" cy="92" r="5" fill="#FACC15"/>' : ''}
          <circle cx="158" cy="106" r="5" fill="#16A34A"/>
          <circle cx="160" cy="82" r="4" fill="#15803D"/>
        `,
      };
    }
    case 'fried_rice':
    case 'noodles':
    case 'manchurian':
      return {
        palette: PALETTES.chinese,
        art: `
          <ellipse cx="160" cy="136" rx="84" ry="26" fill="#E2E8F0"/>
          <path d="M88 96 C88 148 232 148 232 96 Z" fill="#1E293B"/>
          <ellipse cx="160" cy="96" rx="72" ry="28" fill="#0F172A"/>
          ${
            key === 'manchurian'
              ? '<circle cx="134" cy="94" r="14" fill="#9A3412"/><circle cx="162" cy="86" r="14" fill="#B45309"/><circle cx="186" cy="96" r="14" fill="#9A3412"/><circle cx="158" cy="104" r="13" fill="#C2410C"/>'
              : key === 'noodles'
                ? '<path d="M108 98 Q134 76 160 96 T212 94" stroke="#FBBF24" stroke-width="6" fill="none"/><path d="M114 106 Q142 86 168 106 T208 104" stroke="#F59E0B" stroke-width="5" fill="none"/><circle cx="144" cy="90" r="4" fill="#16A34A"/><circle cx="176" cy="98" r="4" fill="#EF4444"/>'
                : '<ellipse cx="160" cy="96" rx="60" ry="22" fill="#FEF3C7"/><circle cx="135" cy="94" r="5" fill="#22C55E"/><circle cx="155" cy="88" r="5" fill="#EF4444"/><circle cx="178" cy="96" r="5" fill="#F97316"/><circle cx="164" cy="104" r="5" fill="#22C55E"/>'
          }
        `,
      };
    case 'gobi65':
    case 'chicken65':
    case 'tikka':
    case 'lollipop': {
      const pieceColor = key === 'gobi65' ? '#EA580C' : key === 'tikka' ? '#F59E0B' : '#DC2626';
      return {
        palette: PALETTES.starter,
        art: `
          <ellipse cx="160" cy="122" rx="94" ry="44" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
          <circle cx="122" cy="112" r="18" fill="${pieceColor}"/>
          <circle cx="156" cy="98" r="19" fill="#B91C1C" opacity="0.9"/>
          <circle cx="192" cy="114" r="18" fill="${pieceColor}"/>
          <circle cx="158" cy="126" r="17" fill="${pieceColor}"/>
          <circle cx="212" cy="130" r="11" fill="#84CC16"/>
          <circle cx="104" cy="128" r="9" fill="#22C55E"/>
        `,
      };
    }
    case 'meals_veg':
    case 'meals_nonveg':
    case 'thali': {
      const isLeaf = key === 'meals_veg';
      return {
        palette: PALETTES.meals,
        art: `
          <rect x="64" y="64" width="192" height="106" rx="${isLeaf ? '28' : '50'}" fill="${isLeaf ? '#16A34A' : '#CBD5E1'}" stroke="${isLeaf ? '#15803D' : '#94A3B8'}" stroke-width="3"/>
          <circle cx="108" cy="94" r="18" fill="#F97316"/>
          <circle cx="154" cy="90" r="17" fill="#EAB308"/>
          <circle cx="200" cy="94" r="18" fill="${key === 'meals_nonveg' ? '#DC2626' : '#22C55E'}"/>
          <ellipse cx="154" cy="134" rx="46" ry="22" fill="#FFFFFF"/>
          <circle cx="214" cy="134" r="15" fill="#F8FAFC" stroke="#CBD5E1"/>
          <circle cx="98" cy="134" r="14" fill="#FDE047"/>
        `,
      };
    }
    case 'samosa':
    case 'puff':
      return {
        palette: PALETTES.snack,
        art: `
          <ellipse cx="160" cy="130" rx="88" ry="34" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
          <polygon points="105,132 145,74 185,132" fill="#D97706"/>
          <polygon points="114,128 145,82 176,128" fill="#F59E0B"/>
          <polygon points="150,136 188,82 222,136" fill="#B45309"/>
          <polygon points="158,132 188,90 214,132" fill="#FBBF24"/>
          <circle cx="88" cy="126" r="12" fill="#22C55E"/>
        `,
      };
    case 'sandwich':
    case 'fries':
    case 'pizza':
      return {
        palette: PALETTES.snack,
        art:
          key === 'pizza'
            ? `
            <circle cx="160" cy="112" r="58" fill="#D97706"/>
            <circle cx="160" cy="112" r="49" fill="#FDE047"/>
            <circle cx="140" cy="96" r="9" fill="#EF4444"/>
            <circle cx="176" cy="98" r="9" fill="#16A34A"/>
            <circle cx="156" cy="126" r="10" fill="#FFFBEB"/>
            <circle cx="182" cy="124" r="7" fill="#1F2937"/>
          `
            : key === 'fries'
              ? `
            <polygon points="122,102 198,102 186,154 134,154" fill="#EF4444"/>
            <rect x="132" y="64" width="10" height="44" rx="3" fill="#FACC15"/>
            <rect x="146" y="56" width="10" height="52" rx="3" fill="#FBBF24"/>
            <rect x="160" y="60" width="10" height="48" rx="3" fill="#FACC15"/>
            <rect x="174" y="68" width="10" height="40" rx="3" fill="#F59E0B"/>
          `
              : `
            <polygon points="94,132 162,74 226,132" fill="#F59E0B"/>
            <polygon points="104,126 162,80 216,126" fill="#FEF3C7"/>
            <rect x="108" y="122" width="104" height="7" rx="3" fill="#22C55E"/>
            <rect x="114" y="116" width="92" height="6" rx="3" fill="#EF4444"/>
          `,
      };
    case 'tea':
    case 'coffee':
    case 'lime_juice':
    case 'mango_juice':
    case 'badam_milk':
    case 'coconut': {
      const drinkFill =
        key === 'tea'
          ? '#B45309'
          : key === 'coffee'
            ? '#78350F'
            : key === 'lime_juice'
              ? '#A3E635'
              : key === 'mango_juice'
                ? '#F59E0B'
                : key === 'badam_milk'
                  ? '#FDE68A'
                  : '#22C55E';
      return {
        palette: PALETTES.beverage,
        art: `
          <ellipse cx="160" cy="148" rx="54" ry="14" fill="#CBD5E1"/>
          <path d="M124 76 L196 76 L186 144 C184 150 136 150 134 144 Z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
          <path d="M128 88 L192 88 L184 140 L136 140 Z" fill="${drinkFill}"/>
          <ellipse cx="160" cy="88" rx="32" ry="8" fill="#FEF3C7" opacity="0.7"/>
          <path d="M194 92 C214 92 214 122 190 124" stroke="#94A3B8" stroke-width="5" fill="none"/>
        `,
      };
    }
    case 'gulab_jamun':
    case 'ice_cream':
    case 'brownie':
      return {
        palette: PALETTES.dessert,
        art:
          key === 'gulab_jamun'
            ? `
            <ellipse cx="160" cy="126" rx="76" ry="34" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
            <ellipse cx="160" cy="122" rx="64" ry="26" fill="#FEF3C7"/>
            <circle cx="136" cy="116" r="19" fill="#7C2D12"/>
            <circle cx="168" cy="108" r="19" fill="#9A3412"/>
            <circle cx="182" cy="126" r="17" fill="#7C2D12"/>
          `
            : key === 'ice_cream'
              ? `
            <path d="M122 114 L198 114 L176 148 L144 148 Z" fill="#E2E8F0"/>
            <circle cx="142" cy="96" r="24" fill="#FBCFE8"/>
            <circle cx="176" cy="96" r="24" fill="#FEF3C7"/>
            <circle cx="160" cy="76" r="22" fill="#78350F"/>
            <circle cx="160" cy="54" r="6" fill="#EF4444"/>
          `
              : `
            <ellipse cx="160" cy="128" rx="82" ry="30" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
            <rect x="112" y="88" width="96" height="44" rx="8" fill="#451A03"/>
            <rect x="118" y="82" width="84" height="16" rx="6" fill="#78350F"/>
            <circle cx="160" cy="78" r="14" fill="#FFFBEB"/>
          `,
      };
    case 'combo_idli':
    case 'combo_dosa':
    case 'combo_biryani':
      return {
        palette: PALETTES.combo,
        art: `
          <ellipse cx="132" cy="118" rx="64" ry="40" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
          ${
            key === 'combo_biryani'
              ? '<circle cx="132" cy="114" r="34" fill="#F59E0B"/><circle cx="122" cy="108" r="10" fill="#DC2626"/>'
              : key === 'combo_dosa'
                ? '<path d="M84 126 L152 84 L176 112 L106 138 Z" fill="#F59E0B"/>'
                : '<circle cx="116" cy="112" r="18" fill="#FFFDF7" stroke="#E2E8F0"/><circle cx="148" cy="120" r="16" fill="#D97706"/>'
          }
          <path d="M204 82 L244 82 L236 140 L212 140 Z" fill="#F97316"/>
          <ellipse cx="224" cy="82" rx="20" ry="6" fill="#FED7AA"/>
        `,
      };
    case 'bakery_bun':
    case 'bakery_cake':
    default:
      return {
        palette: PALETTES.bakery,
        art:
          key === 'bakery_cake'
            ? `
            <ellipse cx="160" cy="134" rx="76" ry="24" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
            <polygon points="108,128 212,128 202,78 118,98" fill="#78350F"/>
            <polygon points="118,98 202,78 208,92 122,110" fill="#451A03"/>
            <circle cx="166" cy="76" r="7" fill="#EF4444"/>
          `
            : `
            <ellipse cx="160" cy="128" rx="82" ry="30" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
            <ellipse cx="160" cy="106" rx="54" ry="34" fill="#D97706"/>
            <ellipse cx="160" cy="100" rx="46" ry="26" fill="#F59E0B"/>
            <circle cx="144" cy="94" r="3" fill="#FFFBEB"/>
            <circle cx="166" cy="90" r="3" fill="#FFFBEB"/>
            <circle cx="178" cy="100" r="3" fill="#FFFBEB"/>
          `,
      };
  }
}

export function createDishImage(key: DishVisualKey, _label: string): string {
  const { art } = renderDishSvgBody(key);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 55 200 105" width="200" height="105">
    ${art}
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
