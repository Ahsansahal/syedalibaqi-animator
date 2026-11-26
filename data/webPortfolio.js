/**
 * Portfolio Categories, Technology Capabilities & Project Data.
 *
 * Portfolio Categories:
 * 1. WordPress
 * 2. Shopify
 */

const imageSlide = (src, w, h, title, description) => ({
  type: "image",
  src,
  w,
  h,
  ...(title ? { title } : {}),
  ...(description ? { description } : {}),
});

export const webPortfolioCategories = [
  { id: "all", label: "All" },
  {
    id: "wordpress",
    label: "WordPress",
    href: "/website-design-development/wordpress",
  },
  {
    id: "shopify",
    label: "Shopify",
    href: "/website-design-development/shopify",
  },
];

/**
 * Dedicated search-intent-mapped category & technology pages under
 * /website-design-development/[category].
 */
export const webCategoryPages = {
  wordpress: {
    slug: "wordpress",
    label: "WordPress",
    eyebrow: "Website Development Technology · CMS",
    heading: "WordPress Website Development",
    seoTitle: "WordPress Website Development | Custom Themes & Business Websites",
    seoDescription:
      "Custom WordPress website development by Syed Ali Abdul Baqi — bespoke WordPress business websites, custom PHP themes, ACF & block architectures, website redesigns, and WooCommerce builds.",
    keywords: [
      "WordPress Website Development",
      "Custom WordPress Website Design and Development",
      "Custom Business Website Development",
      "WordPress Theme Development London",
      "WooCommerce Website Development",
    ],
    intro:
      "Custom-designed and developed WordPress websites engineered for businesses that want bespoke visual identity paired with flexible, intuitive content management.",
    body: [
      "Each WordPress build combines custom website design with clean PHP theme architecture, structured Advanced Custom Fields (ACF), Gutenberg or Elementor Pro editorial blocks, and fast front-end performance.",
      "Whether launching a new corporate website, modernizing an outdated business site, or adding WooCommerce product catalogues, every WordPress project is tailored around search visibility, security, and effortless publishing.",
    ],
    capabilities: [
      "Custom WordPress Theme Design & Development",
      "Business & Corporate WordPress Websites",
      "Structured ACF, Gutenberg & Elementor Pro Architectures",
      "WooCommerce Storefront Integration",
      "WordPress Website Redesign & Speed Optimization",
      "Technical SEO & Responsive Mobile Performance",
    ],
    ogImage: "/images/2520e1_aafe43cb93724db68fce8f354f1e96e2_mv2.png",
  },
  shopify: {
    slug: "shopify",
    label: "Shopify",
    eyebrow: "Website Development Technology · E-Commerce",
    heading: "Shopify Website Development",
    seoTitle: "Shopify Website Development | Custom E-Commerce Storefronts",
    seoDescription:
      "Custom Shopify website development by Syed Ali Abdul Baqi — bespoke Online Store 2.0 storefronts, Liquid templates, D2C product merchandising, and responsive e-commerce experiences.",
    keywords: [
      "Shopify Website Development",
      "Custom Shopify Storefront Design",
      "Shopify Online Store 2.0 Development",
      "E-Commerce Website Designer and Developer",
      "Responsive Shopify Theme Development",
    ],
    intro:
      "Conversion-focused Shopify websites combining brand-led storefront design with custom Online Store 2.0 and Liquid development for retail and D2C brands.",
    body: [
      "Great e-commerce websites require visual merchandising and technical storefront execution to work as one system. I design and build custom Shopify storefronts featuring clear collection structures, persuasive product pages, bundle promotions, and fast mobile shopping flows.",
      "From bespoke Liquid sections and seasonal campaign landing pages to mobile-first retail layouts, each storefront is built to showcase products memorably and convert visitors cleanly.",
    ],
    capabilities: [
      "Custom Shopify Online Store 2.0 Theme Development",
      "Bespoke Liquid Sections & Product Page Templates",
      "D2C Brand Storefront Design & Merchandising",
      "Interactive Product Carousels & Bundle Promotions",
      "Mobile-First E-Commerce Checkout & Navigation Flows",
      "Campaign Landing Pages & Seasonal Storefront Rollouts",
    ],
    ogImage: "/images/wetransfer/g-natural/17-carousel-1.png",
  },
};

export const webPortfolioProjects = [
  // =========================================================================
  // 1. WORDPRESS WEBSITE DEVELOPMENT
  // =========================================================================
  {
    id: "wordpress-custom-business-websites",
    category: "wordpress",
    categoryLabel: "WordPress",
    categoryHref: "/website-design-development/wordpress",
    platform: "WordPress Website Development · Custom Themes, ACF & WooCommerce",
    name: "Custom WordPress Business Websites & Theme Development",
    seoTitle: "Custom WordPress Business Website Design & Theme Development",
    seoDescription:
      "Bespoke WordPress website development combining custom landing and corporate layouts with PHP themes, ACF/Gutenberg blocks, and WooCommerce.",
    description:
      "Custom-designed and developed WordPress business websites built with bespoke PHP themes, structured ACF/Gutenberg & Elementor Pro architectures, and WooCommerce. Client URLs shared on request.",
    overview: [
      "I design and develop custom WordPress websites from the ground up so businesses get a distinctive, conversion-ready visual presence paired with clean, maintainable CMS management.",
      "Builds cover custom PHP theme development, flexible Advanced Custom Fields (ACF) and block templates, technical on-page SEO, Core Web Vitals optimization, and WooCommerce integration.",
    ],
    capabilities: [
      "WordPress Website Development",
      "Custom PHP Theme & Block Development",
      "Custom Business Website Design & Redesign",
      "WooCommerce & Lead-Generation Builds",
    ],
    preview: "/images/2520e1_aafe43cb93724db68fce8f354f1e96e2_mv2.png",
    slides: [
      imageSlide("/images/2520e1_aafe43cb93724db68fce8f354f1e96e2_mv2.png", 1366, 768, "Modular WordPress CMS Section Architecture"),
      imageSlide("/images/2520e1_df45268cd7af4af0ba0f16b493d144b1_mv2.png", 1920, 2501, "Custom Conversion Landing Page Layout"),
      imageSlide("/images/2520e1_30df2a95e70341c1b5e3d032577e6a7a_mv2.png", 1366, 768, "Corporate Website Design & Brand System"),
    ],
  },

  // =========================================================================
  // 2. SHOPIFY WEBSITE DEVELOPMENT
  // =========================================================================
  {
    id: "gulahmed-ecommerce-storefront-design",
    category: "shopify",
    categoryLabel: "Shopify",
    categoryHref: "/website-design-development/shopify",
    platform: "Shopify & E-Commerce · Online Storefront & Mobile Retail",
    name: "GulAhmed — Online Storefront Campaigns & Mobile Retail Web",
    seoTitle: "GulAhmed E-Commerce Storefront & Mobile Retail Web Design",
    seoDescription:
      "Online e-commerce storefront banners, launch countdown headers, Ideas Home merchandising cards, and 9:16 mobile shopping screens for GulAhmed.",
    description:
      "Online storefront seasonal clearance banners, launch countdown headers, Ideas Home product merchandising cards, and mobile shopping layouts created for GulAhmed.",
    overview: [
      "Produced for major textile and home retail brand GulAhmed (gulahmedshop.com), this e-commerce storefront suite spans seasonal clearance hero headers, launch countdown banners, Ideas Home collection cards, and 9:16 vertical mobile shopping screens.",
      "Clear pricing hierarchy, promotional urgency, and mobile-first framing support high-volume online retail traffic across desktop and smartphone shoppers.",
    ],
    capabilities: [
      "E-Commerce Storefront Design & Merchandising",
      "Responsive Desktop & Mobile Retail Layouts",
      "High-Volume Seasonal Sale Campaign Visuals",
    ],
    liveUrl: "https://www.gulahmedshop.com",
    liveLabel: "gulahmedshop.com",
    preview: "/images/wetransfer/gulahmed/05-94ad8dbd-a00b-4e3e-9502-412c8b6c5d87.jpg",
    slides: [
      imageSlide("/images/wetransfer/gulahmed/05-94ad8dbd-a00b-4e3e-9502-412c8b6c5d87.jpg", 1280, 1280, "GulAhmed — Online Storefront Sale Hero"),
      imageSlide("/images/wetransfer/gulahmed/04-80984262-135960921193773-3164357274617511936.jpg", 960, 960, "GulAhmed — Year-End Clearance Banner"),
      imageSlide("/images/wetransfer/gulahmed/02-0df19760-32c8-40c7-9663-9b7e1f331a5b.jpg", 1000, 1000, "GulAhmed — Product Pricing Merchandising Card"),
      imageSlide("/images/wetransfer/gulahmed/01-09690142-e80b-4acb-a6bd-a7d128495759.jpg", 1280, 1280, "GulAhmed — Storefront Launch Countdown"),
      imageSlide("/images/wetransfer/gulahmed/06-9a93948b-a794-4c44-8c55-84f08c4b1a84.jpg", 1000, 1000, "GulAhmed Ideas Home — Luxury Collection"),
      imageSlide("/images/wetransfer/gulahmed/07-ad5b4834-8db6-427b-b3e4-f16e28ccb81c.jpg", 720, 1280, "GulAhmed — Mobile Bedding Pricing Layout"),
      imageSlide("/images/wetransfer/gulahmed/03-7eb71849-551b-4795-9350-dc1aa4127cc2.jpg", 720, 1280, "GulAhmed — Mobile Retail Sale Screen"),
    ],
  },
  {
    id: "shopify-gnatural-d2c-storefront",
    category: "shopify",
    categoryLabel: "Shopify",
    categoryHref: "/website-design-development/shopify",
    platform: "Shopify Website Development · OS 2.0, Liquid & D2C Merchandising",
    name: "Shopify Custom Storefront Sections & G'Natural D2C Merchandising",
    seoTitle: "Shopify Storefront Development & G'Natural D2C Merchandising",
    seoDescription:
      "Custom Shopify Online Store 2.0 sections, Liquid product templates, D2C skincare benefit cards, and 4-slide bundle promo carousels.",
    description:
      "Custom Shopify Online Store 2.0 sections, Liquid product templates, skincare product benefit cards, and a 4-slide D2C bundle promo carousel showcased with G'Natural.",
    overview: [
      "Designed and structured for modern Shopify Online Store 2.0 e-commerce builds, this showcase pairs custom Liquid section architecture with conversion-focused D2C skincare product cards and multi-slide bundle carousels created for G'Natural.",
      "Ingredient storytelling, scannable product benefits, and cohesive bundle merchandising help shoppers compare routines quickly and increase average order value.",
    ],
    capabilities: [
      "Shopify Website Development (OS 2.0 & Liquid)",
      "D2C Product Merchandising & Bundle Carousels",
      "Responsive Mobile-First Storefront Design",
    ],
    preview: "/images/wetransfer/g-natural/17-carousel-1.png",
    slides: [
      imageSlide("/images/wetransfer/g-natural/17-carousel-1.png", 600, 600, "G'Natural — D2C Bundle Carousel Slide 01"),
      imageSlide("/images/wetransfer/g-natural/18-carousel-2.png", 600, 600, "G'Natural — D2C Bundle Carousel Slide 02"),
      imageSlide("/images/wetransfer/g-natural/19-carousel-3.png", 600, 600, "G'Natural — D2C Bundle Carousel Slide 03"),
      imageSlide("/images/wetransfer/g-natural/20-carousel-4.png", 600, 600, "G'Natural — D2C Bundle Carousel Slide 04"),
      imageSlide("/images/wetransfer/g-natural/10-april-gn-cc10.png", 900, 900, "G'Natural — Energy Booster Storefront Card"),
      imageSlide("/images/wetransfer/g-natural/13-april-gn-cc4.png", 900, 900, "G'Natural — Deep Pore Detox Scrub Card"),
      imageSlide("/images/wetransfer/g-natural/11-april-gn-cc11.png", 900, 900, "G'Natural — Essential Oil Trio Card"),
    ],
  },
];
