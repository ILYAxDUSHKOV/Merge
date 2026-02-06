
export interface GameItem {
  id: string;
  tier: number;
  name: string;
  icon: string;
  description: string;
  capacity: number;
  incomePerCitizen: number;
}

export interface GridCell {
  id: number;
  item: GameItem | null;
}

export interface Objective {
  id: string;
  title: string;
  targetValue: number;
  type: 'CITIZENS' | 'INCOME' | 'TIER' | 'COLLECTION' | 'UPGRADE';
  current: number;
  rewardCoins: number;
  rewardGems: number;
  completed: boolean;
  claimed: boolean;
}

export interface GameState {
  coins: number;
  gems: number;
  grid: GridCell[];
  unlockedTiers: number[];
  isMuted: boolean;
  activeObjectives: Objective[];
  completedObjectiveIds: string[];
  lastIncomeTimestamp: number;
  buttonLevel: number;
  totalBuildingsBought: number;
  history: GridCell[] | null;
  mergeStats: {
    totalMerges: number;
    gemsEarnedFromMerges: number;
  };
  tutorialStep: number; // 0 = not started, 1 = merge basics, 2 = income, 3 = gems, 4 = finished
  lastPlayTimestamp: number;
}

export enum GameView {
  Menu = 'MENU',
  Play = 'PLAY',
  Settings = 'SETTINGS',
  Collection = 'COLLECTION'
}
