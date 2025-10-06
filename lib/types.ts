export type Quest = {
  id: string;
  title: string;
  description: string;
  lat: number;
  lng: number;
  radius: number; // meters for check-in
  clue: string;   // AR overlay hint
  badge?: string; // badge id if applicable
};

export type Progress = {
  completedQuestIds: string[];
  badges: string[];
  lastDailyQuestId?: string;
  lastDailyDate?: string; // ISO yyyy-mm-dd
};
