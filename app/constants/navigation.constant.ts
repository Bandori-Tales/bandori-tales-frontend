import {
  BookAudio,
  BookHeadphones,
  DiscAlbum,
  Info,
  Joystick,
  type LucideIcon,
  MessageCircle,
  Milestone,
  Music4,
  Wrench,
} from 'lucide-react';

export interface SiteFeature {
  title: string;
  description: string;
  href: string;
  author?: string;
  isDisabled?: boolean;
  icon?: LucideIcon;
  profilePicture?: string;
  openGraphImage?: string;
}

export interface NavbarItem {
  icon?: LucideIcon;
  title: string;
  href: string;
  isDisabled?: boolean;
  subNav?: {
    subTitle: string;
    items: NavbarItem[];
  };
}

export const MainFeatures = [
  {
    title: 'Story Tracker',
    description: 'Keep track your progress on reading / watching BanG Dream! stories',
    href: '/story-tracker',
    icon: Milestone,
  },
  {
    title: 'Story Arc',
    description: 'A fan-defined arc for BanG Dream! stories',
    href: '/story-arc',
    icon: BookHeadphones,
    isDisabled: true,
  },
  {
    title: 'Story Playlist',
    description: 'A recommended-to-watch playlist of BanG Dream! stories',
    href: '/playlist',
    icon: BookAudio,
    isDisabled: true,
  },
  {
    title: 'Songs',
    description: 'BanG Dream! songs database',
    href: '/songs',
    icon: DiscAlbum,
    isDisabled: true,
  },
  {
    title: 'Interaction',
    description: 'BanG Dream! character interaction matrix',
    href: '/interaction',
    icon: MessageCircle,
    isDisabled: true,
  },
] satisfies SiteFeature[];

export const ToolFeatures = {
  internal: [
    {
      title: 'Yuno GPT',
      description:
        "Will AI take over the world? Well, Yuno GPT can't answer that question, but she's great at composing music!",
      href: '/tools/yunogpt',
      profilePicture: '/images/tools/yunogpt/yunogpt_icon.webp',
      openGraphImage: '/images/opengraph/yunogpt_og.png',
    },
    {
      title: 'Stamp Generator',
      description: 'A tool to create your own custom bandori stamp',
      href: '/tools/stamp-generator',
      profilePicture: '/images/tools/stamp-generator/stamp_generator_icon.webp',
      openGraphImage: '/images/opengraph/stamp_generator_og.png',
      isDisabled: false,
    },
  ] satisfies SiteFeature[],
  other: [
    {
      title: 'BanG Dream! Wiki',
      description: 'The main bandori global wiki page managed and contributed by fans',
      author: 'Bandori Wiki',
      href: 'https://bandori.miraheze.org',
      profilePicture: '/images/tools/other/bandoriwiki.webp',
    },
    {
      title: 'Bestdori',
      description: 'The ultimate BanG Dream! Girls Band Party Resource Site',
      author: 'bestdori.com',
      href: 'https://bestdori.com',
      profilePicture: '/images/tools/other/bestdori.webp',
    },
    {
      title: 'Project Yume',
      description: 'A fan-made website/database for BanG Dream! Our Notes players.',
      author: 'anonsbelle',
      href: 'https://bdon.yatta.moe',
      profilePicture: '/images/tools/other/bdonyatta.webp',
    },
    {
      title: 'Bandori Party',
      description: 'The BanG Dream! Girls Band Party Database & Community',
      author: 'bandori.party',
      href: 'https://bandori.party',
      profilePicture: '/images/tools/other/bandoriparty.webp',
    },
    {
      title: 'Yumemita Directory',
      description:
        "A comprehensive fan-built guide to BanG Dream!'s Mugendai Mewtype for the EN speaking fandom.",
      author: 'YD Team',
      href: 'https://yumemitadirectory.crd.co/',
      profilePicture: '/images/tools/other/ymmt_directory.webp',
    },
  ] satisfies SiteFeature[],
};

export const GameFeatures = {
  internal: [] satisfies SiteFeature[],
  other: [
    {
      title: 'Bandori Doujin 10th Game',
      description: 'Various minigames created in celebration of BanG Dream! 10th anniversary',
      author: 'BDD10 Team',
      href: 'https://www.bangdreamdoujin10thgame.com/',
      profilePicture: '/images/games/other/bandoridoujin10thgame.webp',
    },
    {
      title: 'BDON Heardle',
      description: 'Fan-made browser games for BanG Dream! Our Notes',
      author: 'thesuperRL',
      href: 'https://thesuperrl.github.io/bangdream-ournotes-heardle',
      profilePicture: '/images/games/other/bdon_heardle.webp',
    },
    {
      title: 'Strawberry Chocolate',
      description:
        'A "BanG Dream!" Doujin Game where players will operate Anon and Taki in different game worlds to carry out crazy adventures',
      author: '河豚生态救助小组',
      href: 'https://store.steampowered.com/app/3579050/Strawberry_Chocolate',
      profilePicture: '/images/games/other/strawberry_chocolatte.webp',
    },
    {
      title: "Shiina Taki's Decameron",
      description: "An interactive doujin fiction based on anime「BanG Dream! It's MyGO!!!!!」.",
      author: '面影桥花见同好会',
      href: 'https://store.steampowered.com/app/3269960/Shiina_Takis_Decameron',
      profilePicture: '/images/games/other/taki_decameron.webp',
    },
    {
      title: 'Garupa Tower Battle',
      description:
        'A remake of the Garupa Tower Battle Minigame from BanG Dream! April Fools 2020 on the JP Server.',
      author: 'thebuddyadrian',
      href: 'https://thebuddyadrian.itch.io/garupa-tower-battle-remake',
      profilePicture: '/images/games/other/garupatower.webp',
    },
    {
      title: 'Puzzle Pico',
      description:
        'A BanG Dream! puzzle game inspired by Garupa Pico OHMORI. Feat. RAISE A SUILEN & Morfonica.',
      author: 'thebuddyadrian',
      href: 'https://thebuddyadrian.itch.io/bang-dream-puzzle-pico',
      profilePicture: '/images/games/other/puzzlepico.webp',
    },
    {
      title: 'BanG Dream! ARENA',
      description:
        'A fan made platform fighting game featuring characters and stages from the BanG Dream! franchise.',
      author: 'thebuddyadrian',
      href: 'https://thebuddyadrian.itch.io/bang-dream-arena-godot-ver',
      profilePicture: '/images/games/other/bandoriarena.webp',
    },
    {
      title: 'Find Me!',
      description: 'Find all cards of a Garupa character from a list of 9 cards!',
      author: 'Bestdori',
      href: 'https://bestdori.com/game/findme',
      profilePicture: '/images/games/other/findme.webp',
    },
    {
      title: 'Guess Who?',
      description: 'Guess the Garupa character from a card of hers!',
      author: 'Bestdori',
      href: 'https://bestdori.com/game/guesswho',
      profilePicture: '/images/games/other/guesswho.webp',
    },
    {
      title: 'Chart Master',
      description: 'Identify Garupa song and time from its chart!',
      author: 'Bestdori',
      href: 'https://bestdori.com/game/chartmaster',
      profilePicture: '/images/games/other/chartmaster.webp',
    },
  ] satisfies SiteFeature[],
};

export const NavbarItems = [
  {
    icon: Music4,
    title: 'Bandori',
    href: '#',
    isDisabled: false,
    subNav: {
      subTitle: 'BanG Dream!',
      items: MainFeatures.map((feature) => ({
        title: feature.title,
        href: feature.href,
        icon: feature.icon,
        isDisabled: feature.isDisabled,
      })),
    },
  },
  {
    icon: Wrench,
    title: 'Tools',
    href: '/tools',
    isDisabled: false,
  },
  {
    icon: Joystick,
    title: 'Games',
    href: '/games',
    isDisabled: false,
  },
  {
    icon: Info,
    title: 'About',
    href: '/about',
    isDisabled: false,
  },
] satisfies NavbarItem[];
