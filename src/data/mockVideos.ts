import type { VideoItem } from "@/types/app";

export const INITIAL_VIDEOS: VideoItem[] = [
  {
    id: "vid-1",
    title: "Architecture Décentralisée & Liberté",
    description: "Aucune censure algorithmique. Publiez, débattez et recevez des dons en direct P2P.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    creator: { handle: "@souverain_tech", name: "Alex Libre", avatarColor: "from-rose-500 to-orange-500", lightningAddress: "alexlibre@getalby.com", directPayUrl: "https://paypal.me/" },
    stats: { likes: 1420, comments: 2, shares: 310, tipsTotalEur: 85, watchCompletionRate: 94 },
    createdAtTimestamp: Date.now() - 45 * 60 * 1000,
    tags: ["Tech", "Liberté", "PWA"],
    commentsList: [
      { id: "c1", author: "@marc_dev", text: "Enfin une PWA fluide sans passer par les stores !", createdAt: "il y a 12m" },
      { id: "c2", author: "@claire_89", text: "Le système de don direct en 1 clic est top.", createdAt: "il y a 5m" },
    ],
  },
  {
    id: "vid-2",
    title: "Flux Chronologique Brut vs Pour Vous",
    description: "Comparez les modes brut et personnalisé avec un score transparent.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    creator: { handle: "@studio_indep", name: "Camille Studio", avatarColor: "from-cyan-500 to-blue-600", lightningAddress: "camille@walletofsatoshi.com", directPayUrl: "https://ko-fi.com/" },
    stats: { likes: 890, comments: 1, shares: 120, tipsTotalEur: 42, watchCompletionRate: 88 },
    createdAtTimestamp: Date.now() - 15 * 60 * 1000,
    tags: ["Création", "Indépendant"],
    commentsList: [{ id: "c3", author: "@leo_x", text: "Zéro shadowban, ça fait plaisir.", createdAt: "il y a 8m" }],
  },
  {
    id: "vid-3",
    title: "Sécurité Biométrique Locale",
    description: "Votre clé biométrique reste attachée à votre appareil.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4",
    creator: { handle: "@crypto_node", name: "Node Runner", avatarColor: "from-emerald-400 to-teal-600", lightningAddress: "node@blink.sv", directPayUrl: "https://buy.stripe.com/" },
    stats: { likes: 2310, comments: 1, shares: 540, tipsTotalEur: 190, watchCompletionRate: 97 },
    createdAtTimestamp: Date.now() - 180 * 60 * 1000,
    tags: ["Sécurité", "WebAuthn"],
    commentsList: [{ id: "c4", author: "@sarah_sec", text: "Testé avec TouchID sur Safari iOS, instantané.", createdAt: "il y a 1h" }],
  },
];
