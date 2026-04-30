export type GameTheme = {
  id: string;
  name: string;
  route: string;
  description?: string;
};

export const THEMES: GameTheme[] = [
  { id: "saints", name: "Saints Edition", route: "/mode/saints", description: "Guerreiros místicos do cosmos" },
  { id: "football", name: "Football Legends", route: "/mode/football", description: "As lendas do Futebol" },
  { id: "kings", name: "Kings League Brazil", route: "/mode/kings", description: "Os reis da grama preta" },
  { id: "racing", name: "Street Racing", route: "/mode/racing", description: "Campeões das corridas underground" },
  { id: "naruto", name: "Naruto", route: "/mode/naruto", description: "Ninjas guerreiros da Vila da Folha" },
  { id: "jujutsu", name: "Jujutsu Kaisen", route: "/mode/jujutsu", description: "Feiticeiros e espíritos amaldiçoados" },
];
