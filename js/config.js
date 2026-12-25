/*
  TIOSAM13 WEBSITE SETTINGS
  Edit this file to update contact details, social links and commission prices.
  Every art style has its own price fields, so you can set different rates if needed.
  Leave a price as null when you want the website to show "Quote on request".
*/
window.SITE_CONFIG = {
  artistName: "TioSam13",
  email: "samuel130519@gmail.com",
  discord: "tiosam13",
  links: {
    patreon: "https://www.patreon.com/cw/tiosam",
    store: "https://tiosam13.itch.io/",
    deviantArt: "https://www.deviantart.com/tiosam13",
    artStation: "https://www.artstation.com/tiosam13",
    pixiv: "https://www.pixiv.net/en/users/60523683",
    x: "https://x.com/tio_sam13"
  },
  prices: {
    usd: {
      "semi-realistic": { bustUp: 80, thighUp: 90 },
      anime: { bustUp: 60, thighUp: 70 },
      furry: { bustUp: 60, thighUp: 70 },
      detailedBackground: 20,
      commercialRights: 40
    },
    brl: {
      // Add your BRL prices here. Example: "semi-realistic": { bustUp: 250, thighUp: 300 }
      "semi-realistic": { bustUp: null, thighUp: null },
      anime: { bustUp: null, thighUp: null },
      furry: { bustUp: null, thighUp: null },
      detailedBackground: null,
      commercialRights: null
    }
  }
};
