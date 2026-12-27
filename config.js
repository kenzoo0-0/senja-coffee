/*
 * CAFE TEMPLATE CONFIGURATION
 * Edit this file for each client. Keep text inside quotes.
 * Image paths are relative to index.html. Place replacement files in assets/.
 * Empty contact values display a placeholder instead of a live link.
 */
window.CAFE_CONFIG = {
  name: "SENJA COFFEE",
  tagline: "Coffee, comfort & good company.",
  logo: "assets/senja-mark.svg",

  hero: {
    eyebrow: "SPECIALTY COFFEE · {cityUpper}",
    headline: "Seduh kopi,",
    accent: "nikmati {shortNameLower}.",
    description: "Ruang hangat di tengah {city} untuk secangkir kopi yang nikmat, percakapan panjang, dan jeda dari kesibukan.",
    caption: "01 / THE CAFE SPACE",
    image: {
      src: "assets/coffee-bar.jpg",
      alt: "Interior kafe dengan meja kayu dan bar kopi yang hangat",
      width: 1800, height: 1200
    }
  },

  about: {
    heading: "Tempat untuk",
    accent: "sejenak.",
    paragraphs: [
      "{name} adalah kedai kopi kecil dengan suasana yang akrab. Kami percaya secangkir kopi yang baik bisa membuat hari yang sibuk terasa lebih tenang.",
      "Datang untuk bekerja, bertemu teman, atau sekadar menikmati waktu sendiri. Selalu ada tempat untukmu di sini."
    ],
    image: {
      src: "assets/interior.jpg",
      alt: "Sudut interior kafe dengan tanaman dan kursi",
      width: 1800, height: 1234
    }
  },

  // Add or remove entries as needed. Prices are display text in the client's currency.
  menuDescription: "Pilihan favorit yang disiapkan dengan penuh perhatian.",
  menu: [
    {
      name: "Caffè Latte", price: "Rp 38.000",
      description: "Espresso dan susu lembut dengan rasa seimbang.",
      image: { src: "assets/latte.jpg", alt: "Caffè latte dengan latte art", width: 1800, height: 1007 }
    },
    {
      name: "Iced Milk Coffee", price: "Rp 40.000",
      description: "Kopi susu dingin yang ringan dan creamy.",
      image: { src: "assets/iced-coffee.jpg", alt: "Es kopi susu dalam gelas", width: 1800, height: 1202 }
    },
    {
      name: "Espresso", price: "Rp 28.000",
      description: "Shot kopi pekat dengan karakter yang kuat.",
      image: { src: "assets/espresso.jpg", alt: "Secangkir espresso", width: 1800, height: 1205 }
    },
    {
      name: "Butter Croissant", price: "Rp 32.000",
      description: "Pastry berlapis yang renyah dan buttery.",
      image: { src: "assets/pastry.jpg", alt: "Croissant keemasan", width: 1800, height: 1440 }
    }
  ],

  galleryTitle: "{shortName}.",
  galleryDescription: "Suasana dan detail kecil dari ruang kami.",
  gallery: [
    { src: "assets/interior.jpg", alt: "Sudut kafe dengan tanaman dan kursi", caption: "Sudut kafe", width: 1800, height: 1234 },
    { src: "assets/brew.jpg", alt: "Kopi di atas meja", caption: "Kopi yang baru diseduh", width: 1800, height: 1200 },
    { src: "assets/cafe-hero.jpg", alt: "Lampu hangat di atas coffee bar", caption: "Suasana coffee bar", width: 1800, height: 1190 }
  ],

  // Demo location and hours only. Replace with verified client details before publishing.
  location: {
    city: "Jakarta",
    country: "Indonesia",
    address: ["Alamat cafe belum diisi", "{city}, {country}"],
    mapsUrl: ""
  },
  hoursSummary: "Contoh jam buka",
  hours: [
    { days: "Senin–Jumat", time: "08.00–22.00" },
    { days: "Sabtu–Minggu", time: "09.00–23.00" }
  ],
  visit: {
    heading: "Find us",
    accent: "in {city}.",
    description: "Mampir dan nikmati waktu di {name}."
  },

  // WhatsApp: international digits only, including country code, without + or spaces.
  // Instagram and Maps: full https URLs. Leave blank until the client supplies them.
  contact: {
    email: "",
    whatsapp: "",
    instagramUrl: ""
  },
  footer: {
    notice: "· Website demo"
  }
};
