
import { Objective } from './types';

export const GRID_SIZE = { rows: 8, cols: 6 };

export const ITEM_DATA = [
  { tier: 1, name: 'Палатка', icon: '⛺', cap: 1, inc: 0.02, desc: 'Начало вашего города. Здесь живут первые поселенцы.' },
  { tier: 2, name: 'Хижина', icon: '🛖', cap: 3, inc: 0.03, desc: 'Простая постройка из дерева. Дает больше комфорта.' },
  { tier: 3, name: 'Дом', icon: '🏠', cap: 7, inc: 0.05, desc: 'Классическое городское жилье для семей.' },
  { tier: 4, name: 'Коттедж', icon: '🏡', cap: 15, inc: 0.08, desc: 'Уютный загородный домик с садом.' },
  { tier: 5, name: 'Вилла', icon: '🏘️', cap: 31, inc: 0.13, desc: 'Роскошное здание для успешных горожан.' },
  { tier: 6, name: 'Особняк', icon: '🏰', cap: 63, inc: 0.22, desc: 'Величественный дом. Символ высокого статуса.' },
  { tier: 7, name: 'Таунхаус', icon: '🏢', cap: 127, inc: 0.38, desc: 'Стильное здание, эффективно использующее пространство.' },
  { tier: 8, name: 'Апартаменты', icon: '🏨', cap: 255, inc: 0.67, desc: 'Современный комплекс, вмещающий множество жителей.' },
  { tier: 9, name: 'Небоскрёб', icon: '🏙️', cap: 511, inc: 1.08, desc: 'Чудо архитектуры, уходящее в облака.' },
  { tier: 10, name: 'Замок', icon: '🏛️', cap: 1023, inc: 1.81, desc: 'Древняя крепость. Гордость нашего города.' },
  { tier: 11, name: 'Цитадель', icon: '🏯', cap: 2047, inc: 2.9, desc: 'Мощное сооружение, защищающее жителей.' },
  { tier: 12, name: 'Мегаполис', icon: '🌆', cap: 4095, inc: 4.4, desc: 'Вершина развития! Город будущего.' },
];

export const BUTTON_UPGRADES = [
  { level: 0, cost: 0, req: 0, name: 'Купить здание', weights: [1], border: 'border-gray-300' },
  { level: 1, cost: 10, req: 5, name: 'Купить (Ур.1)', weights: [0.7, 0.3], border: 'border-amber-600 shadow-amber-500/30' },
  { level: 2, cost: 25, req: 15, name: 'Купить (Ур.2)', weights: [0.5, 0.3, 0.2], border: 'border-slate-400 shadow-slate-400/40' },
  { level: 3, cost: 50, req: 30, name: 'Купить (Ур.3)', weights: [0.4, 0.25, 0.2, 0.15], border: 'border-yellow-400 shadow-yellow-400/50' },
  { level: 4, cost: 100, req: 50, name: 'Купить (Ур.4)', weights: [0.3, 0.2, 0.2, 0.15, 0.15], border: 'border-indigo-300 shadow-indigo-300/60' },
  { level: 5, cost: 200, req: 80, name: 'Купить (Ур.5)', weights: [0.2, 0.15, 0.15, 0.15, 0.15, 0.2], border: 'border-cyan-400 shadow-cyan-400/70' },
  { level: 6, cost: 400, req: 120, name: 'Купить (Ур.6)', weights: [0.15, 0.12, 0.13, 0.12, 0.13, 0.15, 0.2], border: 'border-purple-400 shadow-purple-400/80' },
  { level: 7, cost: 800, req: 180, name: 'Купить (Ур.7)', weights: [0.1, 0.1, 0.1, 0.1, 0.12, 0.13, 0.15, 0.2], border: 'border-blue-600 shadow-blue-600/90' },
  { level: 8, cost: 1500, req: 250, name: 'Купить (Ур.8)', weights: [0.08, 0.08, 0.08, 0.08, 0.1, 0.1, 0.12, 0.16, 0.2], border: 'border-orange-500 shadow-orange-500' },
  { level: 9, cost: 3000, req: 350, name: 'Купить (Ур.9)', weights: [0.05, 0.05, 0.05, 0.05, 0.08, 0.08, 0.1, 0.12, 0.17, 0.25], border: 'border-fuchsia-600 shadow-fuchsia-600' },
];

export const ALL_OBJECTIVES: Omit<Objective, 'current' | 'completed' | 'claimed'>[] = [
  { id: 'obj1', title: 'Посели 10 жителей', type: 'CITIZENS', targetValue: 10, rewardCoins: 50, rewardGems: 5 },
  { id: 'obj2', title: 'Построй первый дом', type: 'TIER', targetValue: 3, rewardCoins: 100, rewardGems: 10 },
  { id: 'obj3', title: 'Доход 1 монета/сек', type: 'INCOME', targetValue: 1, rewardCoins: 75, rewardGems: 8 },
  { id: 'obj4', title: 'Открой 3 здания', type: 'COLLECTION', targetValue: 3, rewardCoins: 0, rewardGems: 15 },
  { id: 'obj5', title: 'Посели 50 жителей', type: 'CITIZENS', targetValue: 50, rewardCoins: 200, rewardGems: 15 },
  { id: 'obj6', title: 'Доход 5 монет/сек', type: 'INCOME', targetValue: 5, rewardCoins: 150, rewardGems: 20 },
  { id: 'obj7', title: 'Улучши кнопку до Ур.2', type: 'UPGRADE', targetValue: 2, rewardCoins: 300, rewardGems: 25 },
  { id: 'obj8', title: 'Открой 6 разных зданий', type: 'COLLECTION', targetValue: 6, rewardCoins: 0, rewardGems: 30 },
  { id: 'obj9', title: 'Посели 200 жителей', type: 'CITIZENS', targetValue: 200, rewardCoins: 500, rewardGems: 50 },
  { id: 'obj10', title: 'Доход 50 монет/сек', type: 'INCOME', targetValue: 50, rewardCoins: 1000, rewardGems: 100 },
  { id: 'obj11', title: 'Построй замок', type: 'TIER', targetValue: 10, rewardCoins: 1500, rewardGems: 200 },
  { id: 'obj12', title: 'Открой все 12 зданий', type: 'COLLECTION', targetValue: 12, rewardCoins: 2000, rewardGems: 300 },
];

export const UI_STRINGS = {
  title: 'City Builder: Merge & Grow',
  start: 'Играть',
  settings: 'Настройки',
  collection: 'Коллекция',
  coins: 'Монеты',
  gems: 'Алмазы',
  undo: 'Отмена',
  objectives: 'Цели',
  income: 'Доход',
  citizens: 'Жители',
  newUnlock: 'НОВОЕ ЗДАНИЕ!',
  objectiveComplete: 'ЦЕЛЬ ВЫПОЛНЕНА!',
  ok: 'ОТЛИЧНО',
  upgrade: 'Улучшить',
  buy: 'Купить здание',
  back: 'Назад',
  rotate: 'Поверните устройство',
  exit: 'Выход',
  offlineIncome: 'Вы заработали {coins} монет!',
  perSecond: 'монет/сек',
  reward: 'Награда',
  mute: 'Звук',
  claimed: 'Получено',
  save: 'Сохранить',
  saveSuccess: 'Прогресс сохранен!',
  reset: 'Сброс',
  resetConfirm: 'Вы уверены? Весь прогресс будет потерян.',
  tutorialMerge: 'Перетащите 2 одинаковых здания друг на друга для слияния!',
  tutorialCitizens: 'Здания привлекают жителей. Больше жителей = больше монет!',
  tutorialGems: 'Слияния приносят алмазы. Тратьте их на мощные улучшения!',
  tutorialUpgrades: 'Улучшайте кнопку покупки, чтобы сразу получать здания высокого уровня!',
  close: 'Закрыть'
};
