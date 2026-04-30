import { CardData } from "./themeTypes";

// IMPORTS DAS IMAGENS
import sukunaImg from "@/assets/jujutsu/sukuna.png";
import gojoImg from "@/assets/jujutsu/gojo.png";
import yutaImg from "@/assets/jujutsu/yuta.png";
import getoImg from "@/assets/jujutsu/geto.png";

import nanamiImg from "@/assets/jujutsu/nanami.png";
import meiMeiImg from "@/assets/jujutsu/mei_mei.png";
import todoImg from "@/assets/jujutsu/todo.png";
import megumiImg from "@/assets/jujutsu/megumi.png";

import itadoriImg from "@/assets/jujutsu/itadori.png";
import nobaraImg from "@/assets/jujutsu/nobara.png";
import makiImg from "@/assets/jujutsu/maki.png";
import inumakiImg from "@/assets/jujutsu/inumaki.png";
import higurumaImg from "@/assets/jujutsu/higuruma.png";

import kusakabeImg from "@/assets/jujutsu/kusakabe.png";
import pandaImg from "@/assets/jujutsu/panda.png";
import hakariImg from "@/assets/jujutsu/hakari.png";
import mechamaruImg from "@/assets/jujutsu/mechamaru.png";
import noritoshiImg from "@/assets/jujutsu/noritoshi_kamo.png";

import yukiImg from "@/assets/jujutsu/yuki.png";
import naobitoImg from "@/assets/jujutsu/naobito.png";
import naoyaImg from "@/assets/jujutsu/naoya.png";
import kashimoImg from "@/assets/jujutsu/kashimo.png";
import ryuImg from "@/assets/jujutsu/ryu.png";

import mahitoImg from "@/assets/jujutsu/mahito.png";
import jogoImg from "@/assets/jujutsu/jogo.png";
import hanamiImg from "@/assets/jujutsu/hanami.png";
import dagonImg from "@/assets/jujutsu/dagon.png";

import rikaImg from "@/assets/jujutsu/rika.png";
import mahoragaImg from "@/assets/jujutsu/mahoraga.png";
import chosoImg from "@/assets/jujutsu/choso.png";
import kenjakuImg from "@/assets/jujutsu/kenjaku.png";
import tojiImg from "@/assets/jujutsu/toji.png";

export const JUJUTSU_CARDS: CardData[] = [
  {
    id: "sukuna",
    name: "Ryomen Sukuna",
    title: "Rei das Maldições",
    tier: "classe-especial",
    image: sukunaImg,
    stats: {
      energia_amaldicoada: 99,
      forca_fisica: 98,
      expansao_dominio: 99,
      velocidade: 96,
      inteligencia: 96,
    },
  },
  {
    id: "gojo",
    name: "Satoru Gojo",
    title: "O Mais Forte",
    tier: "classe-especial",
    image: gojoImg,
    stats: {
      energia_amaldicoada: 99,
      forca_fisica: 93,
      expansao_dominio: 99,
      velocidade: 98,
      inteligencia: 97,
    },
  },
  {
    id: "yuta",
    name: "Yuta Okkotsu",
    title: "Portador de Rika",
    tier: "classe-especial",
    image: yutaImg,
    stats: {
      energia_amaldicoada: 97,
      forca_fisica: 89,
      expansao_dominio: 96,
      velocidade: 91,
      inteligencia: 93,
    },
  },
  {
    id: "geto",
    name: "Suguru Geto",
    title: "Manipulador de Maldições",
    tier: "classe-especial",
    image: getoImg,
    stats: {
      energia_amaldicoada: 94,
      forca_fisica: 85,
      expansao_dominio: 78,
      velocidade: 87,
      inteligencia: 95,
    },
  },

  {
    id: "nanami",
    name: "Kento Nanami",
    title: "Feiticeiro do 7:3",
    tier: "classe-1",
    image: nanamiImg,
    stats: {
      energia_amaldicoada: 86,
      forca_fisica: 88,
      expansao_dominio: 40,
      velocidade: 80,
      inteligencia: 92,
    },
  },
  {
    id: "mei_mei",
    name: "Mei Mei",
    title: "Corvo Mortal",
    tier: "classe-1",
    image: meiMeiImg,
    stats: {
      energia_amaldicoada: 85,
      forca_fisica: 82,
      expansao_dominio: 35,
      velocidade: 84,
      inteligencia: 91,
    },
  },
  {
    id: "todo",
    name: "Aoi Todo",
    title: "Boogie Woogie",
    tier: "classe-1",
    image: todoImg,
    stats: {
      energia_amaldicoada: 86,
      forca_fisica: 95,
      expansao_dominio: 35,
      velocidade: 83,
      inteligencia: 90,
    },
  },
  {
    id: "megumi",
    name: "Megumi Fushiguro",
    title: "Dez Sombras",
    tier: "classe-1",
    image: megumiImg,
    stats: {
      energia_amaldicoada: 88,
      forca_fisica: 78,
      expansao_dominio: 88,
      velocidade: 82,
      inteligencia: 91,
    },
  },

  {
    id: "itadori",
    name: "Yuji Itadori",
    title: "Hospedeiro de Sukuna",
    tier: "classe-1",
    image: itadoriImg,
    stats: {
      energia_amaldicoada: 87,
      forca_fisica: 96,
      expansao_dominio: 82,
      velocidade: 90,
      inteligencia: 80,
    },
  },
  {
    id: "nobara",
    name: "Nobara Kugisaki",
    title: "Boneca de Palha",
    tier: "classe-2",
    image: nobaraImg,
    stats: {
      energia_amaldicoada: 83,
      forca_fisica: 76,
      expansao_dominio: 30,
      velocidade: 80,
      inteligencia: 86,
    },
  },
  {
    id: "maki",
    name: "Maki Zenin",
    title: "Restrição Celestial",
    tier: "classe-1",
    image: makiImg,
    stats: {
      energia_amaldicoada: 10,
      forca_fisica: 98,
      expansao_dominio: 10,
      velocidade: 94,
      inteligencia: 84,
    },
  },
  {
    id: "inumaki",
    name: "Toge Inumaki",
    title: "Fala Amaldiçoada",
    tier: "classe-2",
    image: inumakiImg,
    stats: {
      energia_amaldicoada: 86,
      forca_fisica: 60,
      expansao_dominio: 25,
      velocidade: 80,
      inteligencia: 83,
    },
  },
  {
  id: "higuruma",
  name: "Hiromi Higuruma",
  title: "Juiz da Execução",
  tier: "classe-1",
  image: higurumaImg,
  stats: {
    energia_amaldicoada: 88,
    forca_fisica: 82,
    expansao_dominio: 95,
    velocidade: 78,
    inteligencia: 92,
  },
},

  {
    id: "kusakabe",
    name: "Atsuya Kusakabe",
    title: "Mestre do Domínio Simples",
    tier: "classe-1",
    image: kusakabeImg,
    stats: {
      energia_amaldicoada: 78,
      forca_fisica: 82,
      expansao_dominio: 55,
      velocidade: 80,
      inteligencia: 91,
    },
  },
  {
    id: "panda",
    name: "Panda",
    title: "Núcleo Mutante",
    tier: "classe-2",
    image: pandaImg,
    stats: {
      energia_amaldicoada: 72,
      forca_fisica: 84,
      expansao_dominio: 15,
      velocidade: 72,
      inteligencia: 74,
    },
  },
  {
    id: "hakari",
    name: "Kinji Hakari",
    title: "O Apostador Incansável",
    tier: "classe-1",
    image: hakariImg,
    stats: {
      energia_amaldicoada: 93,
      forca_fisica: 91,
      expansao_dominio: 98,
      velocidade: 89,
      inteligencia: 84,
    },
  },
  {
    id: "mechamaru",
    name: "Mechamaru",
    title: "Kokichi Muta",
    tier: "classe-1",
    image: mechamaruImg,
    stats: {
      energia_amaldicoada: 88,
      forca_fisica: 55,
      expansao_dominio: 50,
      velocidade: 62,
      inteligencia: 90,
    },
  },
  {
    id: "noritoshi_kamo",
    name: "Noritoshi Kamo",
    title: "Manipulação de Sangue",
    tier: "classe-2",
    image: noritoshiImg,
    stats: {
      energia_amaldicoada: 78,
      forca_fisica: 72,
      expansao_dominio: 20,
      velocidade: 74,
      inteligencia: 86,
    },
  },

  {
    id: "yuki",
    name: "Yuki Tsukumo",
    title: "Massa Virtual",
    tier: "classe-especial",
    image: yukiImg,
    stats: {
      energia_amaldicoada: 95,
      forca_fisica: 96,
      expansao_dominio: 90,
      velocidade: 88,
      inteligencia: 91,
    },
  },
  {
    id: "naobito",
    name: "Naobito Zenin",
    title: "Projeção Suprema",
    tier: "classe-1",
    image: naobitoImg,
    stats: {
      energia_amaldicoada: 85,
      forca_fisica: 86,
      expansao_dominio: 30,
      velocidade: 96,
      inteligencia: 87,
    },
  },
  {
    id: "naoya",
    name: "Naoya Zenin",
    title: "Herdeiro Arrogante",
    tier: "classe-1",
    image: naoyaImg,
    stats: {
      energia_amaldicoada: 86,
      forca_fisica: 88,
      expansao_dominio: 78,
      velocidade: 97,
      inteligencia: 82,
    },
  },
  {
    id: "kashimo",
    name: "Hajime Kashimo",
    title: "Deus do Relâmpago",
    tier: "classe-1",
    image: kashimoImg,
    stats: {
      energia_amaldicoada: 94,
      forca_fisica: 92,
      expansao_dominio: 55,
      velocidade: 96,
      inteligencia: 86,
    },
  },
  {
    id: "ryu",
    name: "Ryu Ishigori",
    title: "Maior Saída de Energia",
    tier: "classe-1",
    image: ryuImg,
    stats: {
      energia_amaldicoada: 95,
      forca_fisica: 90,
      expansao_dominio: 88,
      velocidade: 84,
      inteligencia: 80,
    },
  },

  {
    id: "mahito",
    name: "Mahito",
    title: "Transfiguração Inerte",
    tier: "classe-especial",
    image: mahitoImg,
    stats: {
      energia_amaldicoada: 93,
      forca_fisica: 82,
      expansao_dominio: 94,
      velocidade: 88,
      inteligencia: 90,
    },
  },
  {
    id: "jogo",
    name: "Jogo",
    title: "Chamas Vulcânicas",
    tier: "classe-especial",
    image: jogoImg,
    stats: {
      energia_amaldicoada: 94,
      forca_fisica: 80,
      expansao_dominio: 95,
      velocidade: 91,
      inteligencia: 82,
    },
  },
  {
    id: "hanami",
    name: "Hanami",
    title: "Espírito da Floresta",
    tier: "classe-especial",
    image: hanamiImg,
    stats: {
      energia_amaldicoada: 91,
      forca_fisica: 90,
      expansao_dominio: 82,
      velocidade: 75,
      inteligencia: 78,
    },
  },
  {
    id: "dagon",
    name: "Dagon",
    title: "Horizonte Cativante",
    tier: "classe-especial",
    image: dagonImg,
    stats: {
      energia_amaldicoada: 90,
      forca_fisica: 84,
      expansao_dominio: 94,
      velocidade: 76,
      inteligencia: 75,
    },
  },

  {
    id: "rika",
    name: "Rika",
    title: "Rainha das Maldições",
    tier: "classe-especial",
    image: rikaImg,
    stats: {
      energia_amaldicoada: 98,
      forca_fisica: 96,
      expansao_dominio: 60,
      velocidade: 88,
      inteligencia: 70,
    },
  },
  {
    id: "mahoraga",
    name: "Mahoraga",
    title: "General Divino",
    tier: "classe-especial",
    image: mahoragaImg,
    stats: {
      energia_amaldicoada: 92,
      forca_fisica: 99,
      expansao_dominio: 50,
      velocidade: 90,
      inteligencia: 75,
    },
  },
  {
    id: "choso",
    name: "Choso",
    title: "Pintura da Morte",
    tier: "classe-1",
    image: chosoImg,
    stats: {
      energia_amaldicoada: 88,
      forca_fisica: 84,
      expansao_dominio: 30,
      velocidade: 82,
      inteligencia: 88,
    },
  },
  {
    id: "kenjaku",
    name: "Kenjaku",
    title: "Cérebro Milenar",
    tier: "classe-especial",
    image: kenjakuImg,
    stats: {
      energia_amaldicoada: 97,
      forca_fisica: 88,
      expansao_dominio: 97,
      velocidade: 89,
      inteligencia: 99,
    },
  },
  {
    id: "toji",
    name: "Toji Fushiguro",
    title: "Assassino de Feiticeiros",
    tier: "classe-especial",
    image: tojiImg,
    stats: {
      energia_amaldicoada: 5,
      forca_fisica: 99,
      expansao_dominio: 10,
      velocidade: 97,
      inteligencia: 92,
    },
  },
];