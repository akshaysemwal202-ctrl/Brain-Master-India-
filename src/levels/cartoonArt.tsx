import React from 'react';

export type CartoonPropId =
  | 'mango'
  | 'coconut'
  | 'banana'
  | 'apple'
  | 'teacup'
  | 'teapot'
  | 'samosa'
  | 'sweetBox'
  | 'elephant'
  | 'peacock'
  | 'tiger'
  | 'monkey'
  | 'owl'
  | 'cow'
  | 'frog'
  | 'mouse'
  | 'camel'
  | 'lamp'
  | 'lantern'
  | 'kite'
  | 'lotus'
  | 'drum'
  | 'flute'
  | 'bell'
  | 'crown'
  | 'diamond'
  | 'coin'
  | 'star'
  | 'key'
  | 'lock'
  | 'rickshaw'
  | 'train'
  | 'boat'
  | 'umbrella'
  | 'brassPot'
  | 'bucket'
  | 'feather'
  | 'magnifier'
  | 'clock'
  | 'book'
  | 'cloud'
  | 'sun'
  | 'moon'
  | 'flame'
  | 'iceCube'
  | 'bush'
  | 'carpet'
  | 'crate'
  | 'hat'
  | 'mirror'
  | 'trophy'
  | 'magnet';

export interface CartoonPropMeta {
  id: CartoonPropId;
  name: string;
  plural: string;
  primaryColor: string;
}

export const PROP_META: Record<CartoonPropId, CartoonPropMeta> = {
  mango: { id: 'mango', name: 'mango', plural: 'mangoes', primaryColor: '#FFB703' },
  coconut: { id: 'coconut', name: 'coconut', plural: 'coconuts', primaryColor: '#8D5524' },
  banana: { id: 'banana', name: 'banana', plural: 'bananas', primaryColor: '#FFD166' },
  apple: { id: 'apple', name: 'apple', plural: 'apples', primaryColor: '#EF476F' },
  teacup: { id: 'teacup', name: 'tea cup', plural: 'tea cups', primaryColor: '#D97742' },
  teapot: { id: 'teapot', name: 'brass teapot', plural: 'brass teapots', primaryColor: '#FFB703' },
  samosa: { id: 'samosa', name: 'golden pastry', plural: 'golden pastries', primaryColor: '#F4A261' },
  sweetBox: { id: 'sweetBox', name: 'sweet box', plural: 'sweet boxes', primaryColor: '#EF476F' },
  elephant: { id: 'elephant', name: 'baby elephant', plural: 'elephants', primaryColor: '#94A3B8' },
  peacock: { id: 'peacock', name: 'peacock', plural: 'peacocks', primaryColor: '#2EC4B6' },
  tiger: { id: 'tiger', name: 'tiger cub', plural: 'tiger cubs', primaryColor: '#FF8C24' },
  monkey: { id: 'monkey', name: 'monkey', plural: 'monkeys', primaryColor: '#A47148' },
  owl: { id: 'owl', name: 'wise owl', plural: 'owls', primaryColor: '#E09F3E' },
  cow: { id: 'cow', name: 'happy cow', plural: 'cows', primaryColor: '#FFFFFF' },
  frog: { id: 'frog', name: 'pond frog', plural: 'pond frogs', primaryColor: '#4ADE80' },
  mouse: { id: 'mouse', name: 'kitchen mouse', plural: 'mice', primaryColor: '#94A3B8' },
  camel: { id: 'camel', name: 'desert camel', plural: 'camels', primaryColor: '#E9C46A' },
  lamp: { id: 'lamp', name: 'clay lamp', plural: 'clay lamps', primaryColor: '#C85A32' },
  lantern: { id: 'lantern', name: 'festival lantern', plural: 'festival lanterns', primaryColor: '#FF8C24' },
  kite: { id: 'kite', name: 'paper kite', plural: 'paper kites', primaryColor: '#EF476F' },
  lotus: { id: 'lotus', name: 'pink lotus', plural: 'lotus flowers', primaryColor: '#F472B6' },
  drum: { id: 'drum', name: 'festival drum', plural: 'festival drums', primaryColor: '#D97706' },
  flute: { id: 'flute', name: 'bamboo flute', plural: 'bamboo flutes', primaryColor: '#E9C46A' },
  bell: { id: 'bell', name: 'golden bell', plural: 'golden bells', primaryColor: '#FFD166' },
  crown: { id: 'crown', name: 'royal crown', plural: 'royal crowns', primaryColor: '#FFD166' },
  diamond: { id: 'diamond', name: 'sparkling diamond', plural: 'diamonds', primaryColor: '#38BDF8' },
  coin: { id: 'coin', name: 'gold coin', plural: 'gold coins', primaryColor: '#FFD166' },
  star: { id: 'star', name: 'golden star', plural: 'golden stars', primaryColor: '#FFD166' },
  key: { id: 'key', name: 'golden key', plural: 'golden keys', primaryColor: '#FFB703' },
  lock: { id: 'lock', name: 'brass padlock', plural: 'padlocks', primaryColor: '#F59E0B' },
  rickshaw: { id: 'rickshaw', name: 'auto-rickshaw', plural: 'auto-rickshaws', primaryColor: '#FFD166' },
  train: { id: 'train', name: 'express train', plural: 'express trains', primaryColor: '#3A86FF' },
  boat: { id: 'boat', name: 'river boat', plural: 'river boats', primaryColor: '#B5651D' },
  umbrella: { id: 'umbrella', name: 'monsoon umbrella', plural: 'umbrellas', primaryColor: '#EF476F' },
  brassPot: { id: 'brassPot', name: 'brass pot', plural: 'brass pots', primaryColor: '#D4A373' },
  bucket: { id: 'bucket', name: 'water bucket', plural: 'water buckets', primaryColor: '#3A86FF' },
  feather: { id: 'feather', name: 'peacock feather', plural: 'feathers', primaryColor: '#2EC4B6' },
  magnifier: { id: 'magnifier', name: 'magnifying glass', plural: 'magnifying glasses', primaryColor: '#38BDF8' },
  clock: { id: 'clock', name: 'pocket clock', plural: 'clocks', primaryColor: '#EF476F' },
  book: { id: 'book', name: 'riddle book', plural: 'riddle books', primaryColor: '#8B5CF6' },
  cloud: { id: 'cloud', name: 'fluffy cloud', plural: 'clouds', primaryColor: '#FFFFFF' },
  sun: { id: 'sun', name: 'bright sun', plural: 'suns', primaryColor: '#FFD166' },
  moon: { id: 'moon', name: 'crescent moon', plural: 'moons', primaryColor: '#FEF08A' },
  flame: { id: 'flame', name: 'warm flame', plural: 'flames', primaryColor: '#FF8C24' },
  iceCube: { id: 'iceCube', name: 'cold ice cube', plural: 'ice cubes', primaryColor: '#7DD3FC' },
  bush: { id: 'bush', name: 'leafy bush', plural: 'bushes', primaryColor: '#40916C' },
  carpet: { id: 'carpet', name: 'woven rug', plural: 'woven rugs', primaryColor: '#E76F51' },
  crate: { id: 'crate', name: 'wooden crate', plural: 'wooden crates', primaryColor: '#B5651D' },
  hat: { id: 'hat', name: 'festive turban', plural: 'turbans', primaryColor: '#EF476F' },
  mirror: { id: 'mirror', name: 'magic mirror', plural: 'mirrors', primaryColor: '#BAE6FD' },
  trophy: { id: 'trophy', name: 'golden trophy', plural: 'trophies', primaryColor: '#FFD166' },
  magnet: { id: 'magnet', name: 'horseshoe magnet', plural: 'magnets', primaryColor: '#EF476F' },
};

interface CartoonPropSvgProps {
  id: CartoonPropId;
  tint?: string;
  flipX?: boolean;
  rotateDeg?: number;
  className?: string;
}

export const CartoonPropSvg: React.FC<CartoonPropSvgProps> = ({
  id,
  tint,
  flipX = false,
  rotateDeg = 0,
  className = 'w-full h-full',
}) => {
  const c = tint || PROP_META[id].primaryColor;
  const transform = `${flipX ? 'scaleX(-1) ' : ''}${rotateDeg ? `rotate(${rotateDeg}deg)` : ''}`.trim();

  const renderShape = () => {
    switch (id) {
      case 'mango':
        return (
          <>
            <path d="M52 12 Q66 4 74 16 Q62 24 52 18 Z" fill="#52B788" stroke="#231B2E" strokeWidth="4" />
            <path d="M50 18 C76 18 86 44 78 72 C72 90 56 96 42 92 C24 88 18 70 22 46 C26 26 36 18 50 18 Z" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <ellipse cx="38" cy="40" rx="6" ry="11" fill="#FFF" opacity="0.5" transform="rotate(-16 38 40)" />
          </>
        );
      case 'coconut':
        return (
          <>
            <circle cx="50" cy="54" r="34" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <circle cx="42" cy="44" r="5" fill="#231B2E" />
            <circle cx="58" cy="44" r="5" fill="#231B2E" />
            <circle cx="50" cy="58" r="5" fill="#231B2E" />
            <path d="M36 22 Q50 10 64 22" fill="none" stroke="#52B788" strokeWidth="6" strokeLinecap="round" />
          </>
        );
      case 'banana':
        return (
          <>
            <path d="M22 72 Q44 86 78 52 Q88 38 78 20 Q68 38 50 52 Q34 62 18 56 Z" fill={c} stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="74" y="14" width="10" height="10" rx="3" fill="#6B4423" stroke="#231B2E" strokeWidth="3" />
          </>
        );
      case 'apple':
        return (
          <>
            <path d="M52 20 Q66 8 76 18 Q64 28 52 22 Z" fill="#52B788" stroke="#231B2E" strokeWidth="3.5" />
            <line x1="50" y1="24" x2="50" y2="10" stroke="#6B4423" strokeWidth="5" strokeLinecap="round" />
            <path d="M50 28 C72 20 88 38 82 64 C78 84 62 92 50 86 C38 92 22 84 18 64 C12 38 28 20 50 28 Z" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <ellipse cx="34" cy="48" rx="5" ry="10" fill="#FFF" opacity="0.45" />
          </>
        );
      case 'teacup':
        return (
          <>
            <path d="M34 18 Q30 10 38 6 M56 18 Q52 10 60 6" fill="none" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
            <path d="M20 26 L80 26 L70 86 L30 86 Z" fill={c} stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
            <ellipse cx="50" cy="26" rx="30" ry="8" fill="#8C4A27" stroke="#231B2E" strokeWidth="4" />
          </>
        );
      case 'teapot':
        return (
          <>
            <path d="M22 56 Q8 46 16 30" fill="none" stroke={c} strokeWidth="9" strokeLinecap="round" />
            <path d="M76 40 Q94 40 92 58 Q90 74 74 72" fill="none" stroke="#231B2E" strokeWidth="7" />
            <ellipse cx="50" cy="60" rx="30" ry="26" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <circle cx="50" cy="26" r="8" fill="#FFD166" stroke="#231B2E" strokeWidth="3.5" />
          </>
        );
      case 'samosa':
        return (
          <>
            <polygon points="50,14 88,82 12,82" fill={c} stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M26 70 Q50 56 74 70" fill="none" stroke="#B5651D" strokeWidth="4" strokeLinecap="round" />
            <circle cx="42" cy="52" r="3" fill="#B5651D" />
            <circle cx="58" cy="48" r="3" fill="#B5651D" />
          </>
        );
      case 'sweetBox':
        return (
          <>
            <rect x="14" y="30" width="72" height="54" rx="10" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <rect x="44" y="30" width="12" height="54" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
            <rect x="14" y="50" width="72" height="12" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
            <circle cx="42" cy="22" r="10" fill="#FFD166" stroke="#231B2E" strokeWidth="3.5" />
            <circle cx="58" cy="22" r="10" fill="#FFD166" stroke="#231B2E" strokeWidth="3.5" />
          </>
        );
      case 'elephant':
        return (
          <>
            <ellipse cx="22" cy="52" rx="16" ry="24" fill={c} stroke="#231B2E" strokeWidth="4" />
            <ellipse cx="78" cy="52" rx="16" ry="24" fill={c} stroke="#231B2E" strokeWidth="4" />
            <circle cx="50" cy="50" r="28" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <circle cx="40" cy="44" r="4" fill="#231B2E" />
            <circle cx="60" cy="44" r="4" fill="#231B2E" />
            <path d="M50 54 Q52 78 66 76" fill="none" stroke="#64748B" strokeWidth="10" strokeLinecap="round" />
            <path d="M50 54 Q52 78 66 76" fill="none" stroke="#231B2E" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );
      case 'peacock':
        return (
          <>
            <circle cx="50" cy="46" r="36" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <circle cx="30" cy="30" r="6" fill="#FFD166" stroke="#231B2E" strokeWidth="2.5" />
            <circle cx="50" cy="22" r="6" fill="#FFD166" stroke="#231B2E" strokeWidth="2.5" />
            <circle cx="70" cy="30" r="6" fill="#FFD166" stroke="#231B2E" strokeWidth="2.5" />
            <ellipse cx="50" cy="68" rx="18" ry="20" fill="#1D4ED8" stroke="#231B2E" strokeWidth="4" />
            <circle cx="50" cy="46" r="11" fill="#1D4ED8" stroke="#231B2E" strokeWidth="3.5" />
            <polygon points="46,50 54,50 50,57" fill="#FFD166" stroke="#231B2E" strokeWidth="2" />
          </>
        );
      case 'tiger':
        return (
          <>
            <circle cx="24" cy="26" r="12" fill={c} stroke="#231B2E" strokeWidth="4" />
            <circle cx="76" cy="26" r="12" fill={c} stroke="#231B2E" strokeWidth="4" />
            <circle cx="50" cy="54" r="32" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <path d="M44 24 L50 36 L56 24" fill="#231B2E" />
            <ellipse cx="50" cy="64" rx="16" ry="12" fill="#FFF3E0" />
            <circle cx="38" cy="48" r="4" fill="#231B2E" />
            <circle cx="62" cy="48" r="4" fill="#231B2E" />
            <polygon points="45,58 55,58 50,65" fill="#EF476F" stroke="#231B2E" strokeWidth="2.5" />
          </>
        );
      case 'monkey':
        return (
          <>
            <circle cx="18" cy="48" r="12" fill={c} stroke="#231B2E" strokeWidth="4" />
            <circle cx="82" cy="48" r="12" fill={c} stroke="#231B2E" strokeWidth="4" />
            <circle cx="50" cy="52" r="30" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <ellipse cx="50" cy="60" rx="22" ry="18" fill="#F4A261" />
            <circle cx="40" cy="46" r="4" fill="#231B2E" />
            <circle cx="60" cy="46" r="4" fill="#231B2E" />
            <path d="M40 66 Q50 74 60 66" fill="none" stroke="#231B2E" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );
      case 'owl':
        return (
          <>
            <ellipse cx="50" cy="56" rx="32" ry="34" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <circle cx="37" cy="46" r="13" fill="#FFF" stroke="#231B2E" strokeWidth="3.5" />
            <circle cx="63" cy="46" r="13" fill="#FFF" stroke="#231B2E" strokeWidth="3.5" />
            <circle cx="37" cy="46" r="5" fill="#231B2E" />
            <circle cx="63" cy="46" r="5" fill="#231B2E" />
            <polygon points="44,54 56,54 50,65" fill="#FF8C24" stroke="#231B2E" strokeWidth="3" />
          </>
        );
      case 'cow':
        return (
          <>
            <path d="M28 24 L20 12 M72 24 L80 12" stroke="#FFD166" strokeWidth="7" strokeLinecap="round" />
            <ellipse cx="50" cy="54" rx="30" ry="28" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <circle cx="34" cy="38" r="8" fill="#231B2E" />
            <ellipse cx="50" cy="66" rx="22" ry="14" fill="#F9BEC7" stroke="#231B2E" strokeWidth="3.5" />
            <circle cx="38" cy="46" r="4" fill="#231B2E" />
            <circle cx="62" cy="46" r="4" fill="#231B2E" />
          </>
        );
      case 'frog':
        return (
          <>
            <circle cx="32" cy="30" r="13" fill={c} stroke="#231B2E" strokeWidth="4" />
            <circle cx="68" cy="30" r="13" fill={c} stroke="#231B2E" strokeWidth="4" />
            <ellipse cx="50" cy="58" rx="34" ry="24" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <circle cx="32" cy="30" r="5" fill="#231B2E" />
            <circle cx="68" cy="30" r="5" fill="#231B2E" />
            <path d="M32 62 Q50 74 68 62" fill="none" stroke="#231B2E" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'mouse':
        return (
          <>
            <circle cx="28" cy="30" r="15" fill={c} stroke="#231B2E" strokeWidth="4" />
            <circle cx="72" cy="30" r="15" fill={c} stroke="#231B2E" strokeWidth="4" />
            <circle cx="28" cy="30" r="8" fill="#F9BEC7" />
            <circle cx="72" cy="30" r="8" fill="#F9BEC7" />
            <ellipse cx="50" cy="58" rx="28" ry="24" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <circle cx="40" cy="52" r="4" fill="#231B2E" />
            <circle cx="60" cy="52" r="4" fill="#231B2E" />
            <circle cx="50" cy="64" r="5" fill="#EF476F" stroke="#231B2E" strokeWidth="2.5" />
          </>
        );
      case 'camel':
        return (
          <>
            <path d="M22 68 Q34 26 54 44 Q72 22 82 54 L82 82 L22 82 Z" fill={c} stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="76" cy="34" r="12" fill={c} stroke="#231B2E" strokeWidth="4" />
            <circle cx="80" cy="32" r="3" fill="#231B2E" />
          </>
        );
      case 'lamp':
        return (
          <>
            <path d="M50 10 C62 26 62 38 50 46 C38 38 38 26 50 10 Z" fill="#FF8C24" stroke="#231B2E" strokeWidth="3.5" />
            <path d="M14 52 Q50 44 86 52 C80 78 66 86 50 86 C34 86 20 78 14 52 Z" fill={c} stroke="#231B2E" strokeWidth="4.5" />
          </>
        );
      case 'lantern':
        return (
          <>
            <line x1="50" y1="6" x2="50" y2="20" stroke="#231B2E" strokeWidth="4" />
            <rect x="26" y="20" width="48" height="58" rx="14" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <rect x="36" y="30" width="28" height="38" rx="8" fill="#FEF08A" stroke="#231B2E" strokeWidth="3" />
            <rect x="34" y="78" width="32" height="10" rx="4" fill="#6B4423" stroke="#231B2E" strokeWidth="3.5" />
          </>
        );
      case 'kite':
        return (
          <>
            <polygon points="50,8 86,44 50,80 14,44" fill={c} stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
            <line x1="50" y1="8" x2="50" y2="80" stroke="#FFD166" strokeWidth="4" />
            <line x1="14" y1="44" x2="86" y2="44" stroke="#FFD166" strokeWidth="4" />
            <path d="M50 80 Q40 90 56 96" fill="none" stroke="#231B2E" strokeWidth="3.5" />
          </>
        );
      case 'lotus':
        return (
          <>
            <ellipse cx="26" cy="56" rx="18" ry="12" transform="rotate(-24 26 56)" fill={c} stroke="#231B2E" strokeWidth="4" />
            <ellipse cx="74" cy="56" rx="18" ry="12" transform="rotate(24 74 56)" fill={c} stroke="#231B2E" strokeWidth="4" />
            <path d="M50 18 Q72 48 62 76 L38 76 Q28 48 50 18 Z" fill="#F9A8D4" stroke="#231B2E" strokeWidth="4.5" />
          </>
        );
      case 'drum':
        return (
          <>
            <rect x="16" y="26" width="68" height="48" rx="14" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <ellipse cx="22" cy="50" rx="10" ry="24" fill="#FFF8E6" stroke="#231B2E" strokeWidth="4" />
            <ellipse cx="78" cy="50" rx="10" ry="24" fill="#FFF8E6" stroke="#231B2E" strokeWidth="4" />
            <path d="M32 28 L46 72 L60 28 L70 72" fill="none" stroke="#FFD166" strokeWidth="3.5" />
          </>
        );
      case 'flute':
        return (
          <>
            <rect x="10" y="40" width="80" height="18" rx="8" transform="rotate(-18 50 50)" fill={c} stroke="#231B2E" strokeWidth="4" />
            <circle cx="36" cy="54" r="3.5" fill="#231B2E" />
            <circle cx="50" cy="49" r="3.5" fill="#231B2E" />
            <circle cx="64" cy="44" r="3.5" fill="#231B2E" />
          </>
        );
      case 'bell':
        return (
          <>
            <circle cx="50" cy="18" r="8" fill={c} stroke="#231B2E" strokeWidth="4" />
            <path d="M24 72 Q26 24 50 24 Q74 24 76 72 L84 78 L16 78 Z" fill={c} stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="50" cy="84" r="8" fill="#B5651D" stroke="#231B2E" strokeWidth="3.5" />
          </>
        );
      case 'crown':
        return (
          <>
            <polygon points="12,72 8,28 32,48 50,18 68,48 92,28 88,72" fill={c} stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
            <rect x="12" y="68" width="76" height="14" rx="4" fill="#F59E0B" stroke="#231B2E" strokeWidth="4" />
            <circle cx="50" cy="52" r="6" fill="#EF476F" stroke="#231B2E" strokeWidth="2.5" />
          </>
        );
      case 'diamond':
        return (
          <>
            <polygon points="24,18 76,18 92,40 50,86 8,40" fill={c} stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
            <polygon points="24,18 76,18 50,40" fill="#E0F2FE" />
            <polygon points="50,40 92,40 50,86" fill="#0284C7" opacity="0.45" />
          </>
        );
      case 'coin':
        return (
          <>
            <circle cx="50" cy="50" r="36" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <circle cx="50" cy="50" r="26" fill="#F59E0B" stroke="#231B2E" strokeWidth="3" />
            <polygon points="50,32 55,44 68,45 58,54 61,66 50,59 39,66 42,54 32,45 45,44" fill="#FFF3B0" />
          </>
        );
      case 'star':
        return (
          <polygon
            points="50,8 62,34 90,38 70,58 75,86 50,72 25,86 30,58 10,38 38,34"
            fill={c}
            stroke="#231B2E"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
        );
      case 'key':
        return (
          <>
            <circle cx="30" cy="50" r="18" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <circle cx="30" cy="50" r="7" fill="#FFF" stroke="#231B2E" strokeWidth="3" />
            <rect x="46" y="44" width="42" height="12" rx="4" fill={c} stroke="#231B2E" strokeWidth="4" />
            <rect x="66" y="56" width="8" height="14" rx="2" fill={c} stroke="#231B2E" strokeWidth="3.5" />
            <rect x="78" y="56" width="8" height="10" rx="2" fill={c} stroke="#231B2E" strokeWidth="3.5" />
          </>
        );
      case 'lock':
        return (
          <>
            <path d="M32 46 L32 30 Q50 10 68 30 L68 46" fill="none" stroke="#94A3B8" strokeWidth="9" strokeLinecap="round" />
            <rect x="20" y="42" width="60" height="44" rx="10" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <circle cx="50" cy="60" r="6" fill="#231B2E" />
            <rect x="47" y="62" width="6" height="12" rx="2" fill="#231B2E" />
          </>
        );
      case 'rickshaw':
        return (
          <>
            <path d="M18 36 Q22 18 50 18 L72 18 Q86 18 90 44 L90 68 L12 68 L12 48 Z" fill="#1B4332" stroke="#231B2E" strokeWidth="4.5" />
            <rect x="12" y="46" width="78" height="24" rx="6" fill={c} stroke="#231B2E" strokeWidth="4" />
            <circle cx="28" cy="74" r="10" fill="#1E293B" stroke="#231B2E" strokeWidth="3.5" />
            <circle cx="74" cy="74" r="10" fill="#1E293B" stroke="#231B2E" strokeWidth="3.5" />
          </>
        );
      case 'train':
        return (
          <>
            <rect x="12" y="26" width="76" height="44" rx="10" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <rect x="58" y="34" width="22" height="16" rx="4" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
            <circle cx="30" cy="74" r="10" fill="#1E293B" stroke="#231B2E" strokeWidth="3.5" />
            <circle cx="72" cy="74" r="10" fill="#1E293B" stroke="#231B2E" strokeWidth="3.5" />
          </>
        );
      case 'boat':
        return (
          <>
            <polygon points="50,14 78,52 50,52" fill="#FFF" stroke="#231B2E" strokeWidth="4" />
            <line x1="50" y1="12" x2="50" y2="58" stroke="#231B2E" strokeWidth="4" />
            <path d="M12 58 L88 58 L74 82 L26 82 Z" fill={c} stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
          </>
        );
      case 'umbrella':
        return (
          <>
            <path d="M12 52 Q50 8 88 52 Z" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <path d="M50 52 L50 80 Q50 88 40 88" fill="none" stroke="#231B2E" strokeWidth="5" strokeLinecap="round" />
          </>
        );
      case 'brassPot':
        return (
          <>
            <ellipse cx="50" cy="60" rx="30" ry="26" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <rect x="32" y="20" width="36" height="16" rx="6" fill="#B5835A" stroke="#231B2E" strokeWidth="4" />
          </>
        );
      case 'bucket':
        return (
          <>
            <path d="M26 30 Q50 8 74 30" fill="none" stroke="#231B2E" strokeWidth="4.5" />
            <path d="M22 30 L78 30 L70 84 L30 84 Z" fill={c} stroke="#231B2E" strokeWidth="4.5" strokeLinejoin="round" />
            <ellipse cx="50" cy="30" rx="28" ry="7" fill="#BAE6FD" stroke="#231B2E" strokeWidth="3.5" />
          </>
        );
      case 'feather':
        return (
          <>
            <line x1="20" y1="88" x2="64" y2="28" stroke="#6B4423" strokeWidth="5" strokeLinecap="round" />
            <ellipse cx="58" cy="36" rx="22" ry="30" transform="rotate(28 58 36)" fill={c} stroke="#231B2E" strokeWidth="4" />
            <circle cx="62" cy="32" r="9" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
          </>
        );
      case 'magnifier':
        return (
          <>
            <line x1="60" y1="60" x2="86" y2="86" stroke="#6B4423" strokeWidth="10" strokeLinecap="round" />
            <circle cx="42" cy="42" r="28" fill={c} fillOpacity="0.65" stroke="#231B2E" strokeWidth="5" />
            <path d="M28 32 Q36 22 48 26" fill="none" stroke="#FFF" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'clock':
        return (
          <>
            <circle cx="50" cy="52" r="34" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <circle cx="50" cy="52" r="25" fill="#FFF" stroke="#231B2E" strokeWidth="3" />
            <line x1="50" y1="52" x2="50" y2="34" stroke="#231B2E" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="50" y1="52" x2="64" y2="56" stroke="#231B2E" strokeWidth="4.5" strokeLinecap="round" />
          </>
        );
      case 'book':
        return (
          <>
            <rect x="20" y="16" width="60" height="68" rx="8" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <rect x="20" y="16" width="14" height="68" rx="4" fill="#6D28D9" stroke="#231B2E" strokeWidth="4" />
            <rect x="42" y="30" width="28" height="14" rx="4" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
          </>
        );
      case 'cloud':
        return (
          <path
            d="M24 72 C12 72 8 60 14 50 C18 40 28 38 36 40 C42 24 60 20 74 28 C86 26 94 36 94 48 C96 62 86 72 74 72 Z"
            fill={c}
            stroke="#231B2E"
            strokeWidth="4.5"
          />
        );
      case 'sun':
        return (
          <>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
              <line key={d} x1="50" y1="8" x2="50" y2="18" stroke="#FF8C24" strokeWidth="5.5" strokeLinecap="round" transform={`rotate(${d} 50 50)`} />
            ))}
            <circle cx="50" cy="50" r="26" fill={c} stroke="#231B2E" strokeWidth="4.5" />
          </>
        );
      case 'moon':
        return (
          <path
            d="M64 18 C40 20 24 38 26 60 C28 80 48 92 70 84 C52 80 42 66 44 48 C46 32 54 22 64 18 Z"
            fill={c}
            stroke="#231B2E"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
        );
      case 'flame':
        return (
          <>
            <path d="M50 10 C74 34 80 62 66 80 C56 90 44 90 34 80 C20 62 26 34 50 10 Z" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <path d="M50 38 C60 52 62 68 50 76 C38 68 40 52 50 38 Z" fill="#FFF3B0" />
          </>
        );
      case 'iceCube':
        return (
          <>
            <rect x="18" y="18" width="64" height="64" rx="14" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <path d="M30 34 L46 34 M30 46 L54 46" stroke="#FFF" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
          </>
        );
      case 'bush':
        return (
          <>
            <circle cx="32" cy="58" r="24" fill="#2D6A4F" stroke="#231B2E" strokeWidth="4" />
            <circle cx="68" cy="58" r="24" fill="#2D6A4F" stroke="#231B2E" strokeWidth="4" />
            <circle cx="50" cy="40" r="26" fill={c} stroke="#231B2E" strokeWidth="4" />
          </>
        );
      case 'carpet':
        return (
          <>
            <rect x="12" y="20" width="76" height="60" rx="8" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <rect x="22" y="30" width="56" height="40" rx="4" fill="#FFD166" stroke="#231B2E" strokeWidth="3" />
            <polygon points="50,36 64,50 50,64 36,50" fill="#2EC4B6" stroke="#231B2E" strokeWidth="2.5" />
          </>
        );
      case 'crate':
        return (
          <>
            <rect x="14" y="14" width="72" height="72" rx="10" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <line x1="18" y1="18" x2="82" y2="82" stroke="#6B4423" strokeWidth="6" />
            <line x1="82" y1="18" x2="18" y2="82" stroke="#6B4423" strokeWidth="6" />
          </>
        );
      case 'hat':
        return (
          <>
            <ellipse cx="50" cy="60" rx="36" ry="24" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <path d="M22 52 Q50 32 78 52" fill="none" stroke="#FFD166" strokeWidth="6" />
            <circle cx="50" cy="36" r="9" fill="#FFD166" stroke="#231B2E" strokeWidth="3.5" />
          </>
        );
      case 'mirror':
        return (
          <>
            <rect x="22" y="10" width="56" height="80" rx="28" fill="#FFD166" stroke="#231B2E" strokeWidth="4.5" />
            <rect x="30" y="18" width="40" height="64" rx="20" fill={c} stroke="#231B2E" strokeWidth="3" />
          </>
        );
      case 'trophy':
        return (
          <>
            <path d="M24 20 L76 20 L68 56 Q50 68 32 56 Z" fill={c} stroke="#231B2E" strokeWidth="4.5" />
            <rect x="44" y="58" width="12" height="18" fill="#F59E0B" stroke="#231B2E" strokeWidth="3.5" />
            <rect x="28" y="74" width="44" height="12" rx="4" fill="#8D5524" stroke="#231B2E" strokeWidth="3.5" />
          </>
        );
      case 'magnet':
        return (
          <>
            <path d="M26 24 L26 56 Q26 84 50 84 Q74 84 74 56 L74 24" fill="none" stroke={c} strokeWidth="18" strokeLinecap="butt" />
            <path d="M26 24 L26 56 Q26 84 50 84 Q74 84 74 56 L74 24" fill="none" stroke="#231B2E" strokeWidth="4" />
            <rect x="17" y="16" width="18" height="14" fill="#CBD5E1" stroke="#231B2E" strokeWidth="3" />
            <rect x="65" y="16" width="18" height="14" fill="#CBD5E1" stroke="#231B2E" strokeWidth="3" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={transform ? { transform } : undefined}
      aria-hidden="true"
    >
      {renderShape()}
    </svg>
  );
};
