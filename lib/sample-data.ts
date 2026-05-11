import type { PublicSiteView } from "@/lib/site-types";

export const sampleSite: PublicSiteView = {
  id: "site_demo",
  slug: "cafe-bereza",
  title: "Кафе Берёза",
  type: "cafe",
  status: "published",
  templateId: "coffee-cozy-01",
  hero: {
    title: "Кафе Берёза",
    subtitle: "Завтраки, кофе и домашняя выпечка рядом с домом",
    ctaLabel: "Забронировать стол"
  },
  about: {
    title: "Уютное место для завтраков и встреч",
    text: "Собираем меню из сезонных продуктов, варим specialty coffee и держим спокойный светлый интерьер для будней и выходных."
  },
  menu: [
    {
      id: "breakfasts",
      title: "Завтраки",
      items: [
        {
          id: "syrniki",
          title: "Сырники со сметаной",
          description: "С ягодным вареньем и ванильной сметаной",
          price: "390",
          imageUrl: null,
          tags: ["veg", "new"]
        },
        {
          id: "omelette",
          title: "Омлет с томатами",
          description: "С зеленью, сыром и хлебом на закваске",
          price: "450",
          imageUrl: null,
          tags: []
        }
      ]
    },
    {
      id: "coffee",
      title: "Кофе",
      items: [
        {
          id: "flat-white",
          title: "Flat white",
          description: "Двойной эспрессо и молоко",
          price: "260",
          imageUrl: null,
          tags: []
        }
      ]
    }
  ],
  contacts: {
    phone: "+7 999 000-00-00",
    address: "Москва, ул. Лесная, 10",
    instagram: "https://instagram.com",
    telegram: "https://t.me",
    whatsapp: "https://wa.me/79990000000"
  },
  hoursMap: {
    lines: ["Пн–Пт 08:00–22:00", "Сб–Вс 09:00–23:00"],
    mapEmbedUrl: ""
  },
  seo: {
    title: "Кафе Берёза — официальный сайт",
    description: "Завтраки, кофе и домашняя выпечка рядом с домом",
    ogImageUrl: ""
  },
  booking: {
    enabled: true,
    successMessage: "Спасибо! Мы свяжемся с вами в ближайшее время."
  }
};

export const dashboardSites = [
  {
    id: sampleSite.id,
    title: sampleSite.title,
    slug: sampleSite.slug,
    status: sampleSite.status,
    type: sampleSite.type
  }
];
