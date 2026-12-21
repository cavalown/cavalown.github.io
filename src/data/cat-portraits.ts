// Keep portraits independent of the generated health-note snapshot.
export const catPortraits: Record<string, {
  src: string;
  alt: string;
  width: number;
  height: number;
  position: string;
} | undefined> = {
  huahua: {
    src: "/images/cats/huahua.jpg",
    alt: "花花戴著項圈，坐在木桌上看向鏡頭",
    width: 2880,
    height: 3840,
    position: "30% 35%",
  },
  juzi: {
    src: "/images/cats/juzi.jpg",
    alt: "橘子戴著項圈，坐在木櫃旁看向鏡頭",
    width: 2880,
    height: 3840,
    position: "50% 60%",
  },
  liuding: {
    src: "/images/cats/liuding.jpg",
    alt: "柳丁戴著項圈，趴在木珠墊上看向鏡頭",
    width: 960,
    height: 1280,
    position: "50% 35%",
  },
};
