export const getServerUri = () => {
  return process.env.EXPO_PUBLIC_SERVER_URL;
};

export const isYourProfile = ({
  userId,
  guideUserId,
}: {
  userId?: string | null | undefined;
  guideUserId?: string | null | undefined;
}) => {
  if (!userId || !guideUserId) return false;
  return userId === guideUserId;
};

export const timeToDateParse = (time: string): Date => {
  const match = time.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?/);

  const date = new Date(2000, 0, 1, 0, 0, 0, 0);

  if (!match) return date;

  date.setHours(Number(match[1]), Number(match[2]), Number(match[3] ?? 0), 0);

  return date;
};

export const CAMBODIA_PROVINCES = [
  { label: "Phnom Penh", value: "Phnom Penh", sortNumber: 1 },
  { label: "Siem Reap", value: "Siem Reap", sortNumber: 2 },
  { label: "Battambang", value: "Battambang", sortNumber: 3 },
  { label: "Preah Sihanouk", value: "Preah Sihanouk", sortNumber: 4 },
  { label: "Koh Kong", value: "Koh Kong", sortNumber: 5 },
  { label: "Kampong Thom", value: "Kampong Thom", sortNumber: 6 },
  { label: "Banteay Meanchey", value: "Banteay Meanchey", sortNumber: 7 },
  { label: "Kampong Cham", value: "Kampong Cham", sortNumber: 8 },
  { label: "Kampong Chhnang", value: "Kampong Chhnang", sortNumber: 9 },
  { label: "Kampong Speu", value: "Kampong Speu", sortNumber: 10 },
  { label: "Kampot", value: "Kampot", sortNumber: 11 },
  { label: "Kandal", value: "Kandal", sortNumber: 12 },
  { label: "Kep", value: "Kep", sortNumber: 13 },
  { label: "Kratie", value: "Kratie", sortNumber: 14 },
  { label: "Mondulkiri", value: "Mondulkiri", sortNumber: 15 },
  { label: "Oddar Meanchey", value: "Oddar Meanchey", sortNumber: 16 },
  { label: "Pailin", value: "Pailin", sortNumber: 17 },
  { label: "Preah Vihear", value: "Preah Vihear", sortNumber: 18 },
  { label: "Prey Veng", value: "Prey Veng", sortNumber: 19 },
  { label: "Pursat", value: "Pursat", sortNumber: 20 },
  { label: "Ratanakiri", value: "Ratanakiri", sortNumber: 21 },
  { label: "Stung Treng", value: "Stung Treng", sortNumber: 22 },
  { label: "Svay Rieng", value: "Svay Rieng", sortNumber: 23 },
  { label: "Takeo", value: "Takeo", sortNumber: 24 },
  { label: "Tboung Khmum", value: "Tboung Khmum", sortNumber: 25 },
];
