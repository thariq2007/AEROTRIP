/* ==========================================================================
   AEROTRIP — Template configuration
   --------------------------------------------------------------------------
   Edit this file to rebrand the campaign. Every piece of campaign content
   (text, images, links, colours) is read from here by js/script.js.
   Image paths are relative to index.html. Replace the .svg artwork with your
   own .jpg / .webp photos and update the paths + alt text below.
   ========================================================================== */
window.AEROTRIP_CONFIG = {
  brand: {
    name: "AEROTRIP",
    logoText: "AEROTRIP",
    tagline: "Modern, adventurous, experience-focused travel.",
    footerDescription:
      "AEROTRIP is a modern travel brand built for people who collect moments, not things. Explore inspiring places, exciting experiences and journeys worth remembering.",
    copyright: "© 2026 AEROTRIP. ALL RIGHTS RESERVED."
  },

  seo: {
    title: "AEROTRIP | Travel & Tourism Campaign — The World Is Yours to Explore",
    description:
      "Discover handpicked destinations, adventure trails and tropical getaways with AEROTRIP. Modern, accessible, experience-focused travel inspiration."
  },

  colors: {
    oceanBlue: "#073B4C",
    turquoise: "#06B6B4",
    skyBlue: "#DFF4F3",
    sunshineYellow: "#FFD166",
    warmWhite: "#FAFCFC",
    darkNavy: "#102A43"
  },

  announcement: "YOUR NEXT ADVENTURE STARTS HERE — EXPLORE THE WORLD",

  hero: {
    label: "DISCOVER THE WORLD WITH AEROTRIP",
    heading: "THE WORLD IS YOURS TO EXPLORE.",
    description:
      "From breathtaking mountain escapes to peaceful tropical destinations, discover journeys that become unforgettable memories.",
    primaryCta: "EXPLORE DESTINATIONS",
    secondaryCta: "DISCOVER EXPERIENCES",
    image: "assets/images/hero.svg",
    imageAlt: "Tropical bay at sunset with layered turquoise mountains, a sailboat and palm trees"
  },

  intro: {
    heading: "NOT JUST A TRIP. AN EXPERIENCE.",
    description:
      "Every destination has a story waiting to be discovered. At AEROTRIP, we bring together inspiring places, exciting experiences and memorable journeys to help you explore the world differently.",
    brandNote:
      "We are a travel brand for young travellers, couples, families and anyone who gets restless looking at a map. Pick a place, pick a pace, and we'll help you make it a story worth telling.",
    pillars: [
      { icon: "map-pin", title: "Inspiring places" },
      { icon: "sparkles", title: "Exciting experiences" },
      { icon: "compass", title: "Memorable journeys" }
    ],
    image: "assets/images/intro-main.svg",
    imageAlt: "A hiker on a ridge looking over layered snow-capped mountains at sunrise",
    image2: "assets/images/intro-small.svg",
    image2Alt: "Palm-fringed beach with a sailboat on turquoise water"
  },

  sections: {
    destinations: { heading: "PLACES THAT TAKE YOUR BREATH AWAY." },
    experiences: { heading: "FIND YOUR KIND OF ADVENTURE." },
    why: { heading: "WHY TRAVEL WITH AEROTRIP?" },
    stories: {
      heading: "MEMORIES THAT LAST FOREVER.",
      disclaimer: "Traveller stories shown here are fictional, illustrative sample content."
    },
    gallery: { heading: "THE WORLD THROUGH A TRAVELLER'S EYE." }
  },

  /* Filter tags used by the footer "Destinations" links and experience cards */
  filters: {
    asia: "Asia",
    europe: "Europe",
    islands: "Islands",
    adventure: "Adventure",
    mountain: "Mountain escapes",
    tropical: "Tropical getaways"
  },

  destinations: [
    {
      id: "bali",
      name: "Bali",
      country: "Indonesia",
      tags: ["asia", "islands", "tropical"],
      summary: "Rice terraces, temple sunsets and surf-kissed beaches on the Island of the Gods.",
      details:
        "From the emerald terraces of Ubud to clifftop temples that glow at dusk, Bali blends culture, wellness and coastline in one unforgettable island escape.",
      bestTime: "April – October",
      idealFor: "Couples, friends, wellness seekers",
      highlights: ["Sunrise over the rice terraces", "Temple-hopping at golden hour", "Surf and beach clubs on the south coast"],
      image: "assets/images/dest-bali.svg",
      alt: "Green Balinese rice terraces beneath a volcano with a stepped temple gate and palm trees"
    },
    {
      id: "swiss-alps",
      name: "Swiss Alps",
      country: "Switzerland",
      tags: ["europe", "mountain", "adventure"],
      summary: "Snow-capped peaks, alpine lakes and storybook villages made for slow mornings and big views.",
      details:
        "Ride scenic mountain railways, walk beside glacial lakes and finish the day in a cosy chalet with the peaks glowing outside your window.",
      bestTime: "June – September and December – March",
      idealFor: "Families, hikers, nature lovers",
      highlights: ["Scenic mountain railways", "Lakeside walks beneath glaciers", "Cosy chalet stays"],
      image: "assets/images/dest-swiss.svg",
      alt: "Snow-capped Alpine peaks above pine forest and a wooden chalet in a green meadow"
    },
    {
      id: "kyoto",
      name: "Kyoto",
      country: "Japan",
      tags: ["asia"],
      summary: "Lantern-lit lanes, vermilion gates and cherry blossoms in Japan's timeless cultural capital.",
      details:
        "Walk beneath rows of red torii gates, sip tea in quiet temple gardens and watch spring blossoms drift over centuries-old streets.",
      bestTime: "March – May and October – November",
      idealFor: "Culture lovers, couples, photographers",
      highlights: ["Torii gate pathways", "Tea ceremonies and quiet temples", "Spring blossom walks"],
      image: "assets/images/dest-kyoto.svg",
      alt: "Red torii gates leading toward a pagoda under cherry blossom branches in soft pink mist"
    },
    {
      id: "maldives",
      name: "Maldives",
      country: "Indian Ocean",
      tags: ["islands", "tropical"],
      summary: "Overwater villas, glass-clear lagoons and barefoot days on powder-white sand.",
      details:
        "Wake above the lagoon, snorkel over living coral and end each day on a sandbank with nothing but the horizon in front of you.",
      bestTime: "November – April",
      idealFor: "Honeymooners, divers, relaxation seekers",
      highlights: ["Snorkelling over coral gardens", "Sandbank picnics", "Sunset dolphin cruises"],
      image: "assets/images/dest-maldives.svg",
      alt: "Overwater villas on a pier above a turquoise lagoon with a small palm island"
    },
    {
      id: "cappadocia",
      name: "Cappadocia",
      country: "Turkey",
      tags: ["asia", "adventure"],
      summary: "Fairy-chimney valleys and sunrise skies filled with drifting hot-air balloons.",
      details:
        "Float over a landscape of sculpted rock at dawn, then explore hidden valleys on foot and sleep in a hotel carved into the hillside.",
      bestTime: "April – June and September – October",
      idealFor: "Adventurers, couples, photographers",
      highlights: ["Sunrise balloon flights", "Hiking the Rose and Red valleys", "Cave hotel stays"],
      image: "assets/images/dest-cappadocia.svg",
      alt: "Colourful hot-air balloons over fairy-chimney rock formations at sunrise"
    },
    {
      id: "munnar",
      name: "Munnar",
      country: "India",
      tags: ["asia", "mountain", "adventure"],
      summary: "Misty tea-covered hills, winding trails and cool mountain air in the heart of Kerala.",
      details:
        "Wander through rolling tea plantations, trek to high viewpoints and cool off beside waterfalls in the Western Ghats.",
      bestTime: "September – March",
      idealFor: "Nature lovers, families, trekkers",
      highlights: ["Rolling tea plantations", "Mountain trails above the clouds", "Waterfalls and spice-scented air"],
      image: "assets/images/dest-munnar.svg",
      alt: "Terraced green tea hills with a winding path and two walkers in morning mist"
    }
  ],

  experiences: [
    {
      id: "mountain",
      title: "Mountain Escapes",
      description: "Discover beautiful mountain landscapes and peaceful nature retreats.",
      chips: ["Alpine lakes", "Cosy retreats", "Scenic trails"],
      filter: "mountain",
      cta: "See mountain destinations",
      image: "assets/images/exp-mountain.svg",
      alt: "Snow-capped mountains reflected in a dusk lake with a lit cabin among pines"
    },
    {
      id: "tropical",
      title: "Tropical Getaways",
      description: "Enjoy crystal-clear waters, island life and relaxing beach experiences.",
      chips: ["Island hopping", "Snorkelling", "Beach days"],
      filter: "tropical",
      cta: "See tropical destinations",
      image: "assets/images/exp-tropical.svg",
      alt: "Palm-fringed white sand beach with a striped umbrella and sailboats on turquoise water"
    },
    {
      id: "adventure",
      title: "Adventure Trails",
      description: "Experience trekking, outdoor adventures and unforgettable journeys.",
      chips: ["Trekking", "Camping", "Sunrise flights"],
      filter: "adventure",
      cta: "See adventure destinations",
      image: "assets/images/exp-adventure.svg",
      alt: "Glowing orange tent and campfire under a starry sky with a hiker on a distant ridge"
    }
  ],

  campaign: {
    label: "SEASONAL TRAVEL COLLECTION",
    heading: "CHASE SUNSETS. COLLECT MEMORIES.",
    description: "Explore handpicked destinations and discover your next unforgettable escape.",
    cta: "EXPLORE THE COLLECTION",
    href: "#destinations",
    image: "assets/images/campaign.svg",
    imageAlt: "Vivid sunset over the sea with a sailboat and palm silhouettes"
  },

  benefits: [
    { icon: "map-pin", title: "Curated Destinations", text: "Discover carefully selected places worth exploring." },
    { icon: "sparkles", title: "Memorable Experiences", text: "Make every journey meaningful." },
    { icon: "shuffle", title: "Flexible Travel Options", text: "Explore travel experiences for different preferences." },
    { icon: "headset", title: "Dedicated Support", text: "Get assistance throughout your travel planning journey." }
  ],

  testimonials: [
    {
      name: "Priya Raman",
      initials: "PR",
      destination: "Bali, Indonesia",
      quote:
        "Our week in Bali felt effortless. Every sunrise, every temple and every beach turned out better than the photos we'd been pinning for months."
    },
    {
      name: "Daniel Okafor",
      initials: "DO",
      destination: "Cappadocia, Turkey",
      quote: "Floating over the valleys at dawn was the highlight of my year. The ideas were inspiring from the first page to the last sunset."
    },
    {
      name: "Sofia & Luca M.",
      initials: "SL",
      destination: "Maldives",
      quote: "Planning was simple, the support was friendly, and the memories are the kind we'll be talking about forever."
    }
  ],

  gallery: [
    { key: "mountain", label: "Mountains", image: "assets/images/gal-mountain.svg", alt: "Golden-hour mountain range with layered purple peaks" },
    { key: "beach", label: "Beaches", image: "assets/images/gal-beach.svg", alt: "Aerial view of a sandy beach with colourful umbrellas and turquoise surf" },
    { key: "landscape", label: "Landscapes", image: "assets/images/gal-landscape.svg", alt: "Green rolling valley with a winding river and scattered trees" },
    { key: "city", label: "City experiences", image: "assets/images/gal-city.svg", alt: "City skyline at dusk with a lit tower and glowing windows" },
    { key: "adventure", label: "Adventure activities", image: "assets/images/gal-adventure.svg", alt: "Two paragliders floating above a snowy mountain valley" },
    { key: "culture", label: "Cultural destinations", image: "assets/images/gal-culture.svg", alt: "Pagoda and torii gate beneath strings of glowing lanterns at dusk" },
    { key: "desert", label: "Desert dunes", image: "assets/images/gal-desert.svg", alt: "Two walkers on warm orange desert dunes at sunset" },
    { key: "aurora", label: "Northern lights", image: "assets/images/gal-aurora.svg", alt: "Green aurora over a dark lake and pine forest with a small cabin" }
  ],

  contact: {
    email: "hello@aerotrip.example",
    phone: "+00 000 000 0000",
    address: "123 Sample Street, Your City, Country",
    hours: "Mon – Fri, 9:00 – 18:00"
  },

  social: [
    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/" },
    { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/" },
    { name: "YouTube", icon: "youtube", url: "https://www.youtube.com/" }
  ],

  legal: {
    privacy: {
      title: "Privacy Policy",
      body: [
        "This is sample privacy policy text for the AEROTRIP campaign template. Replace it with your own policy before launching.",
        "This demo website is fully static: it has no accounts, no database and no backend, and it does not collect any data.",
        "If you connect an email service or analytics tool, describe what you collect, why, how long you keep it and how people can contact you."
      ]
    },
    terms: {
      title: "Terms and Conditions",
      body: [
        "These are sample terms for the AEROTRIP campaign template. Replace them with terms written for your own business.",
        "Destinations, descriptions and seasonal information on this page are for inspiration only and are not an offer to sell travel.",
        "Add your booking, cancellation, liability and governing-law terms here once you have them reviewed by a qualified professional."
      ]
    }
  }
};
