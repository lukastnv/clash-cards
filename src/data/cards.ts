// Bronze Saints
import pegasus from "@/assets/pegasus.jpg";
import dragon from "@/assets/dragon.jpg";
import cygnus from "@/assets/cygnus.jpg";
import phoenix from "@/assets/phoenix.jpg";
import andromeda from "@/assets/andromeda.jpg";

// Gold Saints
import gemini from "@/assets/gemini.jpg";
import aquarius from "@/assets/aquarius.jpg";
import sagittarius from "@/assets/sagittarius.jpg";
import scorpio from "@/assets/scorpio.jpg";
import pisces from "@/assets/pisces.jpg";
import aries from "@/assets/aries.jpg";
import taurus from "@/assets/taurus.jpg";
import cancer from "@/assets/cancer.jpg";
import leo from "@/assets/leo.jpg";
import virgo from "@/assets/virgo.jpg";
import libra from "@/assets/libra.jpg";
import capricorn from "@/assets/capricorn.jpg";

// Divine Beings
import athena from "@/assets/athena.jpg";
import hades from "@/assets/hades.jpg";
import thanatos from "@/assets/thanatos.jpg";
import hypnos from "@/assets/hypnos.jpg";

// Judges
import radamanthys from "@/assets/radamanthys.jpg";
import minos from "@/assets/minos.jpg";
import aiacos from "@/assets/aiacos.jpg";

// Other Characters
import marin from "@/assets/marin.jpg";
import shina from "@/assets/shina.jpg";
import orfeu from "@/assets/orfeu.jpg";
import misty from "@/assets/misty.jpg";
import myu from "@/assets/myu.jpg";
import valentine from "@/assets/valentine.jpg";
import jabu from "@/assets/jabu.jpg";
import lune from "@/assets/lune.jpg";


export type Tier = "bronze" | "silver" | "gold" | "divine" | "judge" | "specter";
export type Attribute = "forca" | "cosmo" | "velocidade" | "resistencia" | "tecnica";

export const ATTRIBUTE_LABELS: Record<Attribute, string> = {
  forca: "Força",
  cosmo: "Cosmo",
  velocidade: "Velocidade",
  resistencia: "Resistência",
  tecnica: "Técnica",
};

export const TIER_LABELS: Record<Tier, string> = {
  bronze: "Bronze",
  silver: "Prata",
  gold: "Ouro",
  divine: "Divino",
  judge: "Juiz",
  specter: "Espectro",
};

export interface CardData {
  id: string;
  name: string;
  title: string;
  tier: Tier;
  image: string;
  stats: Record<Attribute, number>;
}

export const ALL_CARDS: CardData[] = [
  // Bronze Saints
  {
    id: "seiya",
    name: "Seiya",
    title: "Cavaleiro de Pégaso",
    tier: "bronze",
    image: pegasus,
    stats: { forca: 78, cosmo: 84, velocidade: 82, resistencia: 79, tecnica: 74 },
  },
  {
    id: "shiryu",
    name: "Shiryu",
    title: "Cavaleiro de Dragão",
    tier: "bronze",
    image: dragon,
    stats: { forca: 84, cosmo: 80, velocidade: 70, resistencia: 88, tecnica: 76 },
  },
  {
    id: "hyoga",
    name: "Hyoga",
    title: "Cavaleiro de Cisne",
    tier: "bronze",
    image: cygnus,
    stats: { forca: 76, cosmo: 82, velocidade: 79, resistencia: 75, tecnica: 81 },
  },
  {
    id: "shun",
    name: "Shun",
    title: "Cavaleiro de Andrômeda",
    tier: "bronze",
    image: andromeda,
    stats: { forca: 70, cosmo: 86, velocidade: 74, resistencia: 77, tecnica: 85 },
  },
  {
    id: "ikki",
    name: "Ikki",
    title: "Cavaleiro de Fênix",
    tier: "bronze",
    image: phoenix,
    stats: { forca: 88, cosmo: 90, velocidade: 81, resistencia: 87, tecnica: 78 },
  },
  
  // Gold Saints
  {
    id: "mu",
    name: "Mu",
    title: "Cavaleiro de Áries",
    tier: "gold",
    image: aries,
    stats: { forca: 87, cosmo: 94, velocidade: 86, resistencia: 85, tecnica: 95 },
  },
  {
    id: "aldebaran",
    name: "Aldebaran",
    title: "Cavaleiro de Touro",
    tier: "gold",
    image: taurus,
    stats: { forca: 95, cosmo: 84, velocidade: 68, resistencia: 93, tecnica: 72 },
  },
  {
    id: "saga",
    name: "Saga",
    title: "Cavaleiro de Gêmeos",
    tier: "gold",
    image: gemini,
    stats: { forca: 94, cosmo: 97, velocidade: 89, resistencia: 90, tecnica: 96 },
  },
  {
    id: "mascara-da-morte",
    name: "Máscara da Morte",
    title: "Cavaleiro de Câncer",
    tier: "gold",
    image: cancer,
    stats: { forca: 84, cosmo: 89, velocidade: 78, resistencia: 83, tecnica: 82 },
  },
  {
    id: "aiolia",
    name: "Aiolia",
    title: "Cavaleiro de Leão",
    tier: "gold",
    image: leo,
    stats: { forca: 93, cosmo: 91, velocidade: 94, resistencia: 88, tecnica: 85 },
  },
  {
    id: "shaka",
    name: "Shaka",
    title: "Cavaleiro de Virgem",
    tier: "gold",
    image: virgo,
    stats: { forca: 89, cosmo: 98, velocidade: 87, resistencia: 89, tecnica: 97 },
  },
  {
    id: "dohko",
    name: "Dohko",
    title: "Cavaleiro de Libra",
    tier: "gold",
    image: libra,
    stats: { forca: 92, cosmo: 93, velocidade: 84, resistencia: 91, tecnica: 90 },
  },
  {
    id: "milo",
    name: "Milo",
    title: "Cavaleiro de Escorpião",
    tier: "gold",
    image: scorpio,
    stats: { forca: 86, cosmo: 90, velocidade: 91, resistencia: 84, tecnica: 92 },
  },
  {
    id: "aiolos",
    name: "Aiolos",
    title: "Cavaleiro de Sagitário",
    tier: "gold",
    image: sagittarius,
    stats: { forca: 91, cosmo: 94, velocidade: 90, resistencia: 88, tecnica: 91 },
  },
  {
    id: "shura",
    name: "Shura",
    title: "Cavaleiro de Capricórnio",
    tier: "gold",
    image: capricorn,
    stats: { forca: 90, cosmo: 88, velocidade: 86, resistencia: 87, tecnica: 93 },
  },
  {
    id: "camus",
    name: "Camus",
    title: "Cavaleiro de Aquário",
    tier: "gold",
    image: aquarius,
    stats: { forca: 85, cosmo: 92, velocidade: 84, resistencia: 86, tecnica: 94 },
  },
  {
    id: "afrodite",
    name: "Afrodite",
    title: "Cavaleiro de Peixes",
    tier: "gold",
    image: pisces,
    stats: { forca: 80, cosmo: 88, velocidade: 83, resistencia: 79, tecnica: 90 },
  },
  
  // Divine Beings
  {
    id: "saori",
    name: "Saori",
    title: "Deusa Atena",
    tier: "divine",
    image: athena,
    stats: { forca: 90, cosmo: 100, velocidade: 82, resistencia: 95, tecnica: 94 },
  },
  {
    id: "hades",
    name: "Hades",
    title: "Deus do Submundo",
    tier: "divine",
    image: hades,
    stats: { forca: 99, cosmo: 100, velocidade: 92, resistencia: 98, tecnica: 96 },
  },
  {
    id: "thanatos",
    name: "Thanatos",
    title: "Deus da Morte",
    tier: "divine",
    image: thanatos,
    stats: { forca: 97, cosmo: 99, velocidade: 95, resistencia: 94, tecnica: 93 },
  },
  {
    id: "hypnos",
    name: "Hypnos",
    title: "Deus do Sono",
    tier: "divine",
    image: hypnos,
    stats: { forca: 93, cosmo: 98, velocidade: 91, resistencia: 92, tecnica: 97 },
  },
  
  // Judges (Specters)
  {
    id: "radamanthys",
    name: "Radamanthys",
    title: "Juiz do Submundo",
    tier: "judge",
    image: radamanthys,
    stats: { forca: 94, cosmo: 91, velocidade: 86, resistencia: 93, tecnica: 84 },
  },
  {
    id: "minos",
    name: "Minos",
    title: "Juiz do Submundo",
    tier: "judge",
    image: minos,
    stats: { forca: 87, cosmo: 92, velocidade: 85, resistencia: 86, tecnica: 94 },
  },
  {
    id: "aiacos",
    name: "Aiacos",
    title: "Juiz do Submundo",
    tier: "judge",
    image: aiacos,
    stats: { forca: 90, cosmo: 89, velocidade: 93, resistencia: 84, tecnica: 83 },
  },
  
  // Other Characters
  {
    id: "marin",
    name: "Marin",
    title: "Cavaleira de Águia",
    tier: "silver",
    image: marin,
    stats: { forca: 74, cosmo: 79, velocidade: 81, resistencia: 73, tecnica: 84 },
  },
  {
    id: "shina",
    name: "Shina",
    title: "Cavaleira de Cobra",
    tier: "silver",
    image: shina,
    stats: { forca: 77, cosmo: 78, velocidade: 80, resistencia: 75, tecnica: 82 },
  },
  {
    id: "orfeu",
    name: "Orfeu",
    title: "Cavaleiro de Lira",
    tier: "silver",
    image: orfeu,
    stats: { forca: 82, cosmo: 90, velocidade: 78, resistencia: 80, tecnica: 93 },
  },
  {
    id: "misty",
    name: "Misty",
    title: "Cavaleira de Lagarto",
    tier: "silver",
    image: misty,
    stats: { forca: 73, cosmo: 76, velocidade: 77, resistencia: 72, tecnica: 79 },
  },
  {
    id: "myu",
    name: "Myu",
    title: "Espectro de Papillon",
    tier: "specter",
    image: myu,
    stats: { forca: 86, cosmo: 88, velocidade: 84, resistencia: 81, tecnica: 89 },
  },
  {
    id: "valentine",
    name: "Valentine",
    title: "Espectro de Harpy",
    tier: "specter",
    image: valentine,
    stats: { forca: 84, cosmo: 83, velocidade: 82, resistencia: 80, tecnica: 78 },
  },
  {
    id: "jabu",
    name: "Jabu",
    title: "Cavaleiro de Unicórnio",
    tier: "bronze",
    image: jabu,
    stats: { forca: 79, cosmo: 81, velocidade: 82, resistencia: 77, tecnica: 84 },
  },
  {
    id: "lune",
    name: "Lune",
    title: "Espectro de Balrog",
    tier: "specter",
    image: lune,
    stats: { forca: 81, cosmo: 85, velocidade: 80, resistencia: 78, tecnica: 87 },
  },
];
