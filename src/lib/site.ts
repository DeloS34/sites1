export const siteConfig = {
  name: "IRON LEGENDS",
  author: {
    name: "Senks0",
    role: "Founder & editor",
    telegram: {
      label: "Telegram",
      handle: "@Senks0",
      url: "https://t.me/Senks0",
    },
    tiktok: {
      label: "TikTok",
      handle: "@senkks1",
      url: "https://www.tiktok.com/@senkks1",
    },
    sameAs: ["https://t.me/Senks0", "https://www.tiktok.com/@senkks1"],
  },
} as const;

export const authorLinks = [siteConfig.author.telegram, siteConfig.author.tiktok] as const;
