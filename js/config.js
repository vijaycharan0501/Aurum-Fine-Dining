/**
 * AURUM FINE DINING - Centralized Restaurant Configuration & Data Store
 * All restaurant content, branding, menus, contacts, and media can be customized here.
 */

export const restaurantConfig = {
  brand: {
    name: "AURUM",
    fullName: "AURUM FINE DINING",
    shortName: "AURUM",
    tagline: "WHERE FLAVOR BECOMES ART",
    subheading: "A culinary journey of passion, tradition and unforgettable moments.",
    storyHeadline: "A PASSION FOR PERFECTION",
    storyParagraph1: "Aurum was born from a simple belief — that great food has the power to bring people together. Every dish tells a story of heritage, creativity, and heart. Founded in 2018 by Master Chef Alexandre Laurent, our dining sanctuary merges timeless culinary craft with avant-garde gastronomic artistry.",
    storyParagraph2: "We source our seasonal produce from regenerative family farms and artisanal purveyors, ensuring every herb, truffle, and cut of meat carries unmistakable freshness and depth of character.",
    philosophyQuote: "We believe great food starts with great ingredients.",
    philosophySubtext: "Handpicked daily from organic micro-farms and sustainable coastal fisheries to craft unforgettable dining moments.",
    foundedYear: 2018,
    currency: "₹",
    currencyCode: "INR",
    priceRange: "₹₹₹₹"
  },

  contact: {
    address: {
      line1: "42 Imperial Promenade, Financial District",
      line2: "Near Royal Heritage Plaza",
      city: "Hyderabad",
      state: "Telangana",
      postalCode: "500032",
      country: "India",
      mapsUrl: "https://maps.google.com/?q=Aurum+Fine+Dining+Hyderabad",
      embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.347348937812!2d78.3728!3d17.4399!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI2JzIzLjYiTiA3OMKwMjInMjIuMSJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
    },
    phone: "+91 98765 43210",
    phoneDisplay: "+91 (040) 2988-AURUM",
    email: "concierge@aurumfinedining.com",
    reservationEmail: "reservations@aurumfinedining.com",
    whatsappNumber: "919876543210",
    whatsappDisplay: "+91 98765 43210"
  },

  socialLinks: [
    { name: "Instagram", url: "https://instagram.com/aurum.finedining", icon: "instagram", handle: "@aurum.finedining" },
    { name: "Facebook", url: "https://facebook.com/aurumfinedining", icon: "facebook", handle: "/aurumfinedining" },
    { name: "WhatsApp", url: "https://wa.me/919876543210", icon: "whatsapp", handle: "+91 98765 43210" },
    { name: "TripAdvisor", url: "https://tripadvisor.com", icon: "tripadvisor", handle: "Aurum Fine Dining" }
  ],

  openingHours: {
    weekdays: {
      days: "Monday – Thursday",
      lunch: "12:00 PM – 03:30 PM",
      dinner: "06:30 PM – 10:30 PM",
      fullRange: "11:30 AM – 10:30 PM",
      startHour: 11.5,
      endHour: 22.5
    },
    weekends: {
      days: "Friday – Sunday",
      lunch: "12:00 PM – 04:00 PM",
      dinner: "06:30 PM – 11:30 PM",
      fullRange: "11:30 AM – 11:30 PM",
      startHour: 11.5,
      endHour: 23.5
    },
    note: "Kitchen closes 45 minutes prior to closing time. Valet parking available."
  },

  images: {
    hero: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=85",
    heroFallback: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80",
    chef: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=85",
    chefAction: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=900&q=80",
    restaurantInterior: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=85",
    wineCellar: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80",
    ambiance: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=85",
    experienceDiscover: "https://images.unsplash.com/photo-1615719413546-198b25453f85?auto=format&fit=crop&w=800&q=80",
    experienceCreate: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    experienceRemember: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    philosophyBg: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80",
    reservationBg: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1400&q=80"
  },

  experiencePillars: [
    {
      num: "01",
      title: "DISCOVER",
      subtitle: "Pristine Terroir",
      description: "Fresh ingredients, handpicked with love, precision, and seasonal intention from artisan micro-growers.",
      image: "https://images.unsplash.com/photo-1615719413546-198b25453f85?auto=format&fit=crop&w=800&q=80"
    },
    {
      num: "02",
      title: "CREATE",
      subtitle: "Culinary Alchemy",
      description: "Artistry in every dish crafted by our passionate chefs using time-honored techniques and modern flair.",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
    },
    {
      num: "03",
      title: "REMEMBER",
      subtitle: "Unforgettable Elegance",
      description: "Atmospheric sophistication and thoughtful hospitality that stay with you long after the final toast.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
    }
  ],

  signatureCreations: [
    {
      id: "sig-1",
      number: "01",
      name: "Truffle Tagliolini",
      category: "PASTA",
      shortDescription: "Handmade ribbons tossed in 36-month aged Parmigiano Reggiano, emulsion of cultured butter, and shaved Norcia black winter truffle.",
      price: 499,
      priceFormatted: "₹499",
      isVeg: true,
      tags: ["Chef Special", "Signature", "Vegetarian"],
      image: "https://images.unsplash.com/photo-1621996346565-e3d5d628169b?auto=format&fit=crop&w=800&q=85",
      accent: "Shaved Norcia Black Truffle"
    },
    {
      id: "sig-2",
      number: "02",
      name: "Glazed Lamb Ribs",
      category: "MAIN COURSE",
      shortDescription: "Slow-roasted Australian lamb ribs glazed in pomegranate molasses & rosemary smoke, served with smoked parsnip velouté.",
      price: 699,
      priceFormatted: "₹699",
      isVeg: false,
      tags: ["Chef Special", "Gluten-Free"],
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=85",
      accent: "18-Hour Slow Braised"
    },
    {
      id: "sig-3",
      number: "03",
      name: "Pan-Seared Salmon",
      category: "MAIN COURSE",
      shortDescription: "Crispy skin Norwegian salmon fillet, saffron champagne beurre blanc, charred broccolini, and salmon roe pearls.",
      price: 599,
      priceFormatted: "₹599",
      isVeg: false,
      tags: ["Signature", "Seafood"],
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=85",
      accent: "Wild Norwegian Catch"
    },
    {
      id: "sig-4",
      number: "04",
      name: "Gold Leaf Chocolate Sphere",
      category: "DESSERTS",
      shortDescription: "70% Valrhona dark chocolate dome with molten salted caramel, hazelnut praline crisp, melted tableside with hot espresso ganache.",
      price: 349,
      priceFormatted: "₹349",
      isVeg: true,
      tags: ["Chef Special", "Signature"],
      image: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&w=800&q=85",
      accent: "24K Edible Gold Leaf"
    }
  ],

  chef: {
    name: "Chef Alexandre Laurent",
    title: "Executive Chef & Co-Founder",
    accolades: "3 Michelin Star Mentored • World Gastronomy Award 2023",
    quote: "Cooking is not merely chemistry; it is the art of translating emotional memories into sensorial poetry on the plate.",
    biography: "Trained in the iconic culinary temples of Paris and Milan before spending five years exploring royal spice traditions in India, Chef Alexandre brings a singular vision to Aurum. His cuisine celebrates uncompromising ingredient integrity, architectural plating, and modern balance.",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=85"
  },

  ingredientsPhilosophy: [
    { name: "Norcia Black Truffle", origin: "Umbria, Italy", note: "Foraged sustainably" },
    { name: "24K Edible Gold", origin: "Florence, Italy", note: "Certified artisanal purity" },
    { name: "Kashmiri Organic Saffron", origin: "Pampore, Kashmir", note: "GI Tagged AAA grade" },
    { name: "First-Press Olive Oil", origin: "Crete, Greece", note: "Cold extracted under 22°C" },
    { name: "Wild Norwegian Salmon", origin: "Lofoten, Norway", note: "Line-caught sustainable" },
    { name: "Aged Parmigiano", origin: "Reggio Emilia, Italy", note: "36-Month Reserve" }
  ],

  menuCategories: [
    { id: "all", name: "ALL" },
    { id: "starters", name: "STARTERS" },
    { id: "soups", name: "SOUPS" },
    { id: "salads", name: "SALADS" },
    { id: "main-course", name: "MAIN COURSE" },
    { id: "biryani", name: "BIRYANI" },
    { id: "pasta", name: "PASTA" },
    { id: "pizza", name: "PIZZA" },
    { id: "desserts", name: "DESSERTS" },
    { id: "beverages", name: "BEVERAGES" },
    { id: "chef-specials", name: "CHEF SPECIALS" }
  ],

  menuItems: [
    // ==========================================
    // STARTERS
    // ==========================================
    {
      id: "st-1",
      name: "Truffle Arancini",
      category: "starters",
      categoryName: "STARTERS",
      description: "Crispy saffron risotto spheres infused with wild forest mushrooms, smoked scamorza, and black truffle aioli.",
      price: 380,
      priceFormatted: "₹380",
      isVeg: true,
      tags: ["Vegetarian", "Popular"],
      image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "st-2",
      name: "Torched Scallop Carpaccio",
      category: "starters",
      categoryName: "STARTERS",
      description: "Thinly sliced Hokkaido scallops, yuzu ponzu gel, finger lime pearls, chili threads, and golden shallot crisps.",
      price: 520,
      priceFormatted: "₹520",
      isVeg: false,
      tags: ["Seafood", "Chef Special"],
      image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "st-3",
      name: "Burrata & Heirloom Peach",
      category: "starters",
      categoryName: "STARTERS",
      description: "Artisanal Puglia burrata, caramelized spiced peaches, 25-year aged balsamic reduction, toasted pine nuts, and micro basil.",
      price: 440,
      priceFormatted: "₹440",
      isVeg: true,
      tags: ["Vegetarian", "Gluten-Free"],
      image: "https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "st-4",
      name: "Smoked Wagyu Tartare",
      category: "starters",
      categoryName: "STARTERS",
      description: "Hand-cut A5 Wagyu beef, cured quail egg yolk, caper emulsion, toasted brioche points, presented under applewood smoke.",
      price: 650,
      priceFormatted: "₹650",
      isVeg: false,
      tags: ["Chef Special", "Signature"],
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=85"
    },

    // ==========================================
    // SOUPS
    // ==========================================
    {
      id: "sp-1",
      name: "Wild Morel Velouté",
      category: "soups",
      categoryName: "SOUPS",
      description: "Silky Himalayan morel mushroom soup enriched with cultured hazelnut butter, thyme foam, and garlic brioche croutons.",
      price: 320,
      priceFormatted: "₹320",
      isVeg: true,
      tags: ["Vegetarian", "Signature"],
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "sp-2",
      name: "Lobster & Saffron Bisque",
      category: "soups",
      categoryName: "SOUPS",
      description: "Slow-simmered Atlantic lobster reduction, Kashmiri saffron cream, cognac flambé, and butter-poached claw medallion.",
      price: 460,
      priceFormatted: "₹460",
      isVeg: false,
      tags: ["Seafood", "Signature"],
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "sp-3",
      name: "Roasted Heirloom Tomato & Basil Consommé",
      category: "soups",
      categoryName: "SOUPS",
      description: "Clarified San Marzano broth, smoked cherry tomato confit, goat cheese tortellini, and sweet basil oil droplets.",
      price: 290,
      priceFormatted: "₹290",
      isVeg: true,
      tags: ["Vegetarian", "Gluten-Free"],
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=85"
    },

    // ==========================================
    // SALADS
    // ==========================================
    {
      id: "sd-1",
      name: "Charred Fig & Goat Cheese",
      category: "salads",
      categoryName: "SALADS",
      description: "Organic baby arugula, caramelized mission figs, goat cheese quenelle, candied walnuts, and lavender honey vinaigrette.",
      price: 390,
      priceFormatted: "₹390",
      isVeg: true,
      tags: ["Vegetarian", "Gluten-Free"],
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "sd-2",
      name: "Aurum Caesar Noir",
      category: "salads",
      categoryName: "SALADS",
      description: "Charred baby gem lettuce, smoked duck prosciutto, squid-ink sourdough crisps, cured egg yolk, and white anchovy emulsion.",
      price: 430,
      priceFormatted: "₹430",
      isVeg: false,
      tags: ["Chef Special"],
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "sd-3",
      name: "Citrus Burrata & Avocado",
      category: "salads",
      categoryName: "SALADS",
      description: "Blood orange wheels, Hass avocado ribbons, artisan burrata, pomegranate pearls, and toasted pistachio crumb.",
      price: 410,
      priceFormatted: "₹410",
      isVeg: true,
      tags: ["Vegetarian", "Gluten-Free"],
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=85"
    },

    // ==========================================
    // MAIN COURSE
    // ==========================================
    {
      id: "mc-1",
      name: "Herb-Crusted Rack of Lamb",
      category: "main-course",
      categoryName: "MAIN COURSE",
      description: "Parsley and Sicilian pistachio crust, dauphinoise potato gratin, charred green asparagus, and 24-hour lamb jus reduction.",
      price: 699,
      priceFormatted: "₹699",
      isVeg: false,
      tags: ["Signature", "Chef Special"],
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "mc-2",
      name: "Pan-Seared Norwegian Salmon",
      category: "main-course",
      categoryName: "MAIN COURSE",
      description: "Crispy skin salmon, saffron champagne beurre blanc, glazed baby heirloom carrots, and Kaluga hybrid caviar pearls.",
      price: 599,
      priceFormatted: "₹599",
      isVeg: false,
      tags: ["Signature", "Seafood"],
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "mc-3",
      name: "Smoked Aubergine & Truffle Polenta",
      category: "main-course",
      categoryName: "MAIN COURSE",
      description: "Wood-fired Japanese eggplant steak, creamy black truffle polenta, confit cherry tomatoes, and crispy fried sage.",
      price: 480,
      priceFormatted: "₹480",
      isVeg: true,
      tags: ["Vegetarian", "Gluten-Free"],
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "mc-4",
      name: "Duck Breast à l'Orange",
      category: "main-course",
      categoryName: "MAIN COURSE",
      description: "Sous-vide French duck breast, blood orange & Grand Marnier reduction, celeriac silk puree, and braised chicory.",
      price: 620,
      priceFormatted: "₹620",
      isVeg: false,
      tags: ["Chef Special"],
      image: "https://images.unsplash.com/photo-1514944298352-f6745163158f?auto=format&fit=crop&w=800&q=85"
    },

    // ==========================================
    // BIRYANI
    // ==========================================
    {
      id: "by-1",
      name: "Chicken Biryani",
      category: "biryani",
      categoryName: "BIRYANI",
      description: "Aged long-grain Basmati rice, farm-raised chicken steeped in whole spices, caramelized onions, fresh mint, and royal saffron broth.",
      price: 399,
      priceFormatted: "₹399",
      isVeg: false,
      tags: ["Popular", "Traditional"],
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "by-2",
      name: "Mutton Biryani",
      category: "biryani",
      categoryName: "BIRYANI",
      description: "Succulent tender lamb chops layered with aged Daawat basmati, clarified butter, Kashmiri saffron, and baked under clay crust.",
      price: 499,
      priceFormatted: "₹499",
      isVeg: false,
      tags: ["Chef Special", "Signature"],
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "by-3",
      name: "Special Dum Biryani",
      category: "biryani",
      categoryName: "BIRYANI",
      description: "Our grand royal presentation: lamb shank, smoked quail egg, golden edible leaf, dried plum infusion, and artisanal cucumber mint raita.",
      price: 549,
      priceFormatted: "₹549",
      isVeg: false,
      tags: ["Signature", "Royal Special"],
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "by-4",
      name: "Vegetable Biryani",
      category: "biryani",
      categoryName: "BIRYANI",
      description: "Organic baby florets, Himalayan morels, smoked paneer tikka, and aromatic saffron basmati rice sealed in a rustic clay pot.",
      price: 299,
      priceFormatted: "₹299",
      isVeg: true,
      tags: ["Vegetarian", "Popular"],
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=85"
    },

    // ==========================================
    // PASTA
    // ==========================================
    {
      id: "ps-1",
      name: "Truffle Pasta",
      category: "pasta",
      categoryName: "PASTA",
      description: "Handmade egg tagliolini tossed in 36-month aged Parmigiano Reggiano, emulsion of cultured butter, and shaved Norcia black winter truffle.",
      price: 499,
      priceFormatted: "₹499",
      isVeg: true,
      tags: ["Signature", "Vegetarian", "Chef Special"],
      image: "https://images.unsplash.com/photo-1621996346565-e3d5d628169b?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "ps-2",
      name: "Lobster Ravioli Al Limone",
      category: "pasta",
      categoryName: "PASTA",
      description: "Handcrafted squid-ink ravioli stuffed with sweet Maine lobster meat in a Meyer lemon and tarragon butter reduction.",
      price: 590,
      priceFormatted: "₹590",
      isVeg: false,
      tags: ["Seafood", "Chef Special"],
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "ps-3",
      name: "Smoked Duck Pappardelle",
      category: "pasta",
      categoryName: "PASTA",
      description: "Wide flat pasta ribbons, slow-braised duck confit ragù, wild porcini mushrooms, pecorino toscano, and fresh rosemary oil.",
      price: 540,
      priceFormatted: "₹540",
      isVeg: false,
      tags: ["Artisanal"],
      image: "https://images.unsplash.com/photo-1621996346565-e3d5d628169b?auto=format&fit=crop&w=800&q=85"
    },

    // ==========================================
    // PIZZA
    // ==========================================
    {
      id: "pz-1",
      name: "Tartufo & Fior di Latte Pizza",
      category: "pizza",
      categoryName: "PIZZA",
      description: "72-hour cold fermented sourdough crust, Italian fior di latte mozzarella, black truffle cream, foraged mushrooms, and fresh thyme.",
      price: 520,
      priceFormatted: "₹520",
      isVeg: true,
      tags: ["Vegetarian", "Artisanal"],
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "pz-2",
      name: "Prosciutto Di Parma & Burrata",
      category: "pizza",
      categoryName: "PIZZA",
      description: "San Marzano D.O.P tomato sauce, 24-month aged Prosciutto di Parma, fresh creamy burrata, wild arugula, and balsamic glaze.",
      price: 590,
      priceFormatted: "₹590",
      isVeg: false,
      tags: ["Chef Special"],
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "pz-3",
      name: "Margherita Classica D.O.P.",
      category: "pizza",
      categoryName: "PIZZA",
      description: "Wood-fired San Marzano tomatoes, buffalo mozzarella from Campania, fresh Genovese basil, and organic extra virgin olive oil.",
      price: 440,
      priceFormatted: "₹440",
      isVeg: true,
      tags: ["Vegetarian", "Classic"],
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=85"
    },

    // ==========================================
    // DESSERTS
    // ==========================================
    {
      id: "ds-1",
      name: "Chocolate Sphere",
      category: "desserts",
      categoryName: "DESSERTS",
      description: "70% Valrhona dark chocolate dome filled with salted caramel gelato and hazelnut praline, melted tableside with hot espresso ganache.",
      price: 349,
      priceFormatted: "₹349",
      isVeg: true,
      tags: ["Signature", "Chef Special"],
      image: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "ds-2",
      name: "Gulab Jamun Flambé",
      category: "desserts",
      categoryName: "DESSERTS",
      description: "Artisanal reduced-milk dumplings infused with green cardamom, flamed tableside with aged rum, served with Iranian pistachio ice cream.",
      price: 199,
      priceFormatted: "₹199",
      isVeg: true,
      tags: ["Vegetarian", "Traditional"],
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "ds-3",
      name: "Classic Cheesecake",
      category: "desserts",
      categoryName: "DESSERTS",
      description: "Baked Philadelphia cream cheese, buttery almond speculoos crust, wild berry compote, and edible violas.",
      price: 299,
      priceFormatted: "₹299",
      isVeg: true,
      tags: ["Vegetarian", "Popular"],
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "ds-4",
      name: "Mango Panna Cotta",
      category: "desserts",
      categoryName: "DESSERTS",
      description: "Tahitian vanilla bean panna cotta, Alphonso mango jelly, passionfruit coulis, and coconut tuile shard.",
      price: 279,
      priceFormatted: "₹279",
      isVeg: true,
      tags: ["Vegetarian", "Gluten-Free"],
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=85"
    },

    // ==========================================
    // BEVERAGES
    // ==========================================
    {
      id: "bv-1",
      name: "Smoked Rosemary Negroni (Zero-Proof)",
      category: "beverages",
      categoryName: "BEVERAGES",
      description: "Artisanal botanicals, bitter orange infusion, juniper essence, and table-smoked fresh rosemary sprig.",
      price: 290,
      priceFormatted: "₹290",
      isVeg: true,
      tags: ["Signature Mocktail"],
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "bv-2",
      name: "Aurum Golden Elixir",
      category: "beverages",
      categoryName: "BEVERAGES",
      description: "Cold-pressed ginger, Japanese yuzu, sparkling artisanal tonic, edible gold dust, and lemongrass tincture.",
      price: 310,
      priceFormatted: "₹310",
      isVeg: true,
      tags: ["Signature", "Zero Proof"],
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "bv-3",
      name: "Iced Hibiscus & Lychee Spritz",
      category: "beverages",
      categoryName: "BEVERAGES",
      description: "Brewed Egyptian hibiscus petals, fragrant sweet lychee juice, sparkling mountain mineral water, and fresh mint.",
      price: 260,
      priceFormatted: "₹260",
      isVeg: true,
      tags: ["Refreshing"],
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=85"
    },

    // ==========================================
    // CHEF SPECIALS
    // ==========================================
    {
      id: "cs-1",
      name: "Chef Laurent's 7-Course Omakase",
      category: "chef-specials",
      categoryName: "CHEF SPECIALS",
      description: "An intimate bespoke culinary tasting menu curated daily based on the morning's freshest arrivals, paired with cellar reserves or zero-proof elixirs.",
      price: 1899,
      priceFormatted: "₹1899",
      isVeg: false,
      tags: ["Tasting Menu", "Chef Special", "Pre-Order Only"],
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: "cs-2",
      name: "Gold Leaf Chocolate Sphere",
      category: "chef-specials",
      categoryName: "CHEF SPECIALS",
      description: "Valrhona dark chocolate sphere adorned with 24K edible Florence gold leaf, espresso ganache melted tableside.",
      price: 349,
      priceFormatted: "₹349",
      isVeg: true,
      tags: ["Chef Special", "Signature"],
      image: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&w=800&q=85"
    }
  ],

  galleryImages: [
    {
      id: "gal-1",
      title: "The Main Dining Sanctuary",
      category: "Ambiance",
      size: "large",
      aspectRatio: "16/9",
      url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=85",
      caption: "Intimate amber lighting and bespoke velvet seating in our main hall."
    },
    {
      id: "gal-2",
      title: "Artisanal Pasta Plating",
      category: "Culinary",
      size: "portrait",
      aspectRatio: "3/4",
      url: "https://images.unsplash.com/photo-1621996346565-e3d5d628169b?auto=format&fit=crop&w=800&q=85",
      caption: "Shaving fresh Norcia truffles over hand-rolled tagliolini."
    },
    {
      id: "gal-3",
      title: "The Reserve Wine Cellar",
      category: "Cellar",
      size: "portrait",
      aspectRatio: "3/4",
      url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=85",
      caption: "Over 800 curated vintage labels from Bordeaux, Tuscany, and Napa."
    },
    {
      id: "gal-4",
      title: "Chef Alexandre at Work",
      category: "Behind the Scenes",
      size: "standard",
      aspectRatio: "4/3",
      url: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=85",
      caption: "Executive Chef Laurent adding finishing touches with micro-botanicals."
    },
    {
      id: "gal-5",
      title: "Private Dining Salon",
      category: "Ambiance",
      size: "standard",
      aspectRatio: "4/3",
      url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=85",
      caption: "Our exclusive mezzanine salon accommodating up to 16 esteemed guests."
    },
    {
      id: "gal-6",
      title: "Golden Elixir Mocktail Craft",
      category: "Mixology",
      size: "wide",
      aspectRatio: "16/9",
      url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=85",
      caption: "Zero-proof alchemy layered with edible 24K gold and cold-pressed citrus."
    }
  ],

  testimonials: [
    {
      id: "test-1",
      number: "01 / 04",
      quote: "Aurum redefines the very essence of fine dining. Every dish arrived as a visual masterpiece and delivered flavors of extraordinary depth and nuance. Truly unforgettable.",
      author: "Vikramaditya Rao",
      role: "Senior Food Critic, Epicurean Guide",
      rating: 5,
      date: "February 2026"
    },
    {
      id: "test-2",
      number: "02 / 04",
      quote: "The truffle pasta and gold leaf sphere were pure transcendence. The ambient acoustics, candlelit luxury, and discreet hospitality make Aurum our premier celebration destination.",
      author: "Dr. Elena Rostova",
      role: "Luxury Lifestyle Columnist",
      rating: 5,
      date: "January 2026"
    },
    {
      id: "test-3",
      number: "03 / 04",
      quote: "Chef Alexandre Laurent has achieved something rare: absolute technical mastery without losing warmth and emotional resonance. The wine cellar selection is unmatched.",
      author: "Kavita Singhania",
      role: "Sommelier & Hospitality Consultant",
      rating: 5,
      date: "December 2025"
    },
    {
      id: "test-4",
      number: "04 / 04",
      quote: "From the seamless WhatsApp concierge confirmation to the bespoke birthday dessert presentation, the level of attention to detail at Aurum is world-class.",
      author: "Marcus & Priya Vance",
      role: "Private Club Members",
      rating: 5,
      date: "January 2026"
    }
  ],

  reservationSettings: {
    minGuests: 1,
    maxGuests: 20,
    defaultGuests: 2,
    leadTimeHours: 2,
    timeSlots: [
      "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
      "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM", "08:30 PM", "09:00 PM", "09:30 PM", "10:00 PM"
    ],
    seatingOptions: [
      { id: "main", label: "Main Dining Hall (Candlelight)", badge: "Popular" },
      { id: "terrace", label: "Private Terrace Garden", badge: "Scenic" },
      { id: "chef", label: "Chef's Counter (Live View)", badge: "Exclusive" },
      { id: "cellar", label: "Wine Cellar Salon (Up to 12 Guests)", badge: "Intimate" }
    ],
    occasions: [
      "Casual Fine Dining", "Romantic Dinner / Anniversary", "Birthday Celebration", "Business Dinner", "Family Gathering", "Other"
    ]
  }
};
