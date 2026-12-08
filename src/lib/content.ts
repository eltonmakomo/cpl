import cplLogo from "@/assets/cpl-logo.png.asset.json";
// Site content, taken verbatim from the original cpl.co.zw website.
import pouchMachinePhoto from "@/assets/pouch-machine.jpg.asset.json";

const U = "https://cpl.co.zw/wp-content/uploads";
// Self-hosted copies of the original cpl.co.zw uploads, keyed by "YYYY/MM/file".
const stored = import.meta.glob<{ url: string }>("../assets/cpl/*.asset.json", { eager: true, import: "default" });
const asset = (p: string) => stored[`../assets/cpl/${p.replace(/\//g, "_")}.asset.json`]?.url ?? `${U}/${p}`;

export type Category = {
  slug: string;
  name: string;
  short: string;
  body: string[];
  images: string[];
};

const img = (paths: string[]) => paths.map(asset);

export const categories: Category[] = [
  {
    slug: "snack-food",
    name: "Snack Food",
    short:
      "Snack foods are now ubiquitous all over the world, hence a lot of universal corporations compete to capture the large shares of snack food market.",
    body: [
      "Snack foods are now ubiquitous all over the world, hence a lot of universal corporations compete to capture the large shares of snack food market. To survive in this cut throat competition as well as improve the safety and appeal of these products, most appropriate snack food packaging is of great importance.",
      "CPL is well versed with this market situation and offer our clients snack food packaging material of uncompromising quality, which strictly adheres as per the requirements and needs of our valued clients. Our hygienically prepared airtight & moisture-free packets not only preserve the flavour, freshness and quality of preservatives used in these snacks but also lend the products a visual appeal with snazzy print details. Our snack food packaging material is immensely used to pack all type of snacks like spicy snacks, cocktail snacks, pulse snacks, fried snacks, baked snacks, extruded snacks and many more.",
    ],
    images: img([
      "2021/12/gggles-chicken.jpg", "2021/12/chkn-fling.jpg", "2021/12/cheez.jpg", "2021/12/chompkins_cheese.jpg",
      "2021/11/spuds-tomato-1.png", "2021/12/thingz.jpg", "2021/12/nibble-hearts.jpg", "2021/12/Lakkernax-FINAL-2021.png", "2021/12/jupiter.jpg",
    ]),
  },
  {
    slug: "soaps-and-detergents",
    name: "Soaps and Detergents",
    short:
      "Innovation is the way to reach millions of consumers. CPL unfurls a fascinating gallery of soaps and detergents packaging materials, which display innovation, be it in terms of raw materials, colours, designs, finishing or the look.",
    body: [
      "Innovation is the way to reach millions of consumers. CPL unfurls a fascinating gallery of soaps and detergents packaging materials, which display innovation, be it in terms of raw materials, colours, designs, finishing or the look. This is the reason, that our packaging materials are leading the market, be it national or international. All our products are stringently checked to ensure that they are in accordance with quality standards. We produce soap packaging, detergent powder packaging, surf packaging etc in plastic sachets or rolls for your form fill and seal auto pack machines.",
      "Detergent packaging is of great consequence to deliver the detergent powder a long shelf life by keeping its cleansing power unspoiled through moisture and dirt. Packaging of gorgeous colours and designs also delivers the products mesmerizing sales appeal.",
      "Detergents packaging materials, which CPL offers are developed keeping into consideration the current fashionable patterns of a plethora of charming colours, which showcase the artistic sense of our designers. These packaging materials protect the detergent powder from moisture, dust and dirt and maintain their detergency attributes for more time. Our detergents packaging materials are known amidst our clients for their long lasting features and tempting look.",
    ],
    images: img([
      "2022/01/SURF-1kg-FINAL-2021.jpg", "2022/01/VIM-Extra-Srong.jpg", "2022/01/sunlight-pnk.jpg", "2022/01/OMO-500g-FINAL-2021.jpg",
      "2022/01/jade-green.jpg", "2022/01/Impala-Zimbrite.png", "2022/01/image-green.jpg", "2021/11/geisha-aloe.jpg",
    ]),
  },
  {
    slug: "dairy-products",
    name: "Dairy Products",
    short:
      "Dairy Products Processors know that the design, shape and color of its product’s packaging can affect the decision-making of a busy shopper.",
    body: [
      "Dairy Products Processors know that the design, shape and color of its product’s packaging can affect the decision-making of a busy shopper. Packaging needs to grab attention and convey the company’s message, and now, in some cases, be more space-saving as well. CPL is proud to offer some of the best dairy packaging concepts which are regarded as more competitive, innovative and some might even say, bold.",
    ],
    images: img([
      "2022/01/Cerevita-FINAL-2021.jpg", "2022/01/Cerelac-FINAL-2021.jpg", "2021/11/cremora-image.png", "2022/01/mega.jpg",
      "2022/01/Everyday-400g-FINAL-2021.jpg", "2022/01/Cremora-30g.jpg",
    ]),
  },
  {
    slug: "frozen-foods",
    name: "Frozen Foods",
    short:
      "Packaging is the most important aspect for frozen food industry, as this type of food is prone to perish rapidly without proper packaging.",
    body: [
      "Packaging is the most important aspect for frozen food industry, as this type of food is prone to perish rapidly without proper packaging. Frozen food packaging is also helpful in preserving the taste, aroma, texture, freshness & nutrition values of these food products, until they are opened.",
      "CPL offers frozen food packaging which is developed from ace quality food grade packing materials and are well suitable for packing raw, semi-cooked as well as cooked food. Our quality management system manages the cold chain to provide these packaging material tolerance of minus degree temperature for avoiding the degradation of food products even in extreme conditions. These packaging increase the shelf life of various sea foods and frozen foods like seawater animals, edible seaweeds, ice cream, butter, frozen parathas, vegetables etc.",
    ],
    images: img([
      "2022/01/baba-john.jpg", "2022/01/Baba-JOHN-2kg-222.jpg", "2022/01/Baba-John-1kg.png", "2021/11/froze-odfos.png",
      "2022/01/lake-harvest.jpg", "2022/01/Food-World-2kg.jpg", "2022/01/Food-World-1kg.jpg",
    ]),
  },
  {
    slug: "sauce-soups-and-condiments",
    name: "Sauce Soups and Condiments",
    short:
      "Flexible barrier packaging extends product shelf-life and offers a cost-effective alternative to tin cans and rigid plastic containers.",
    body: [
      "Flexible barrier packaging extends product shelf-life and offers a cost-effective alternative to tin cans and rigid plastic containers. The low gauge, flexible packaging protects the product while offering ease of handling and storage, overall cost-savings and convenience. We answer your food service needs with pouches for retail, institutional applications for sauce and condiments and our condiment film for ketchup packets, single-serve dressings and liquid food enhancements like sauce and vinegar. Whether in roll stock or pouch format, our high-tech products give your brand the perfect solution with consistent performance and package integrity.",
    ],
    images: img([
      "2022/01/royco-beef.jpg", "2022/01/Karinga-Chicken-FINAL-2021_0.jpg", "2021/11/Karinga-Chicken-FINAL-2021_0-1.png",
      "2022/01/Toamto-Paste.png", "2022/01/Toamto-Paste-22.png",
    ]),
  },
  {
    slug: "confectionary",
    name: "Confectionary",
    short:
      "Confectionery packaging plays a big roll on whether or not the consumer will tear into the sugary goodness of whatever sweet product stands before them.",
    body: [
      "Confectionery packaging plays a big roll on whether or not the consumer will tear into the sugary goodness of whatever sweet product stands before them. Whether on a shelf, counter or end of an aisle, grabbing consumer attention is key to sales success. We understand the need for your brand to attract consumer attention at the point of purchase. Working together with brand managers, we aim to maximise your sales potential by creating eye-catching packaging for your regular, promotional and seasonal lines. We have proven solutions that have revolutionised this category by presenting confectionery in an innovative way to the shopper.",
    ],
    images: img([
      "2022/01/Gloria-Muffins-FINAL.png", "2022/01/Dandy-Rolls-FINAL.jpg", "2022/01/Dandy-Bobby-FINAL.jpg", "2022/01/Crystal-Candy-Fruit-Jubes-FINAL.jpg",
      "2022/01/Cheddars-and-Water-biscuits-2.jpg", "2022/01/charhons.jpg", "2022/01/Charhons-Biscuits-FINAL.jpg", "2022/01/4-Pack-Biscuits.jpg",
      "2022/01/Proton-Cookies-FINAL.jpg", "2022/01/Proton-Cake-Mix-FINAL.jpg", "2022/01/pascall.jpg", "2022/01/Pascall-Mint-FINAL.jpg",
      "2022/01/lobels.jpg", "2022/01/Lobels-Snax-FINAL.jpg", "2022/01/lebena.jpg", "2022/01/knoll.jpg",
    ]),
  },
  {
    slug: "teas-and-coffees",
    name: "Teas and Coffees",
    short: "CPL recognizes the unique needs of coffee and tea packaging.",
    body: [
      "CPL recognizes the unique needs of coffee and tea packaging. From protecting your blend to promoting your brand, CPL Flexible Packaging provides the advanced engineering and innovation-driven design and printing that make your packaging stand up and your products stand out. CPL’s family of coffee and Tea packaging films provide a range of formats, barriers and closures to create the perfect environment for preserving freshness and extending shelf-life. For specialty loose leaf tea and coffee, pouches with innovative designs and convenience features can make your product easy for consumers to use.",
    ],
    images: img([
      "2022/01/mountain-dew.jpg", "2022/01/fresh-leaves.jpg", "2022/01/Crest-75g.jpg", "2022/01/ariston.jpg", "2021/11/stella-1.png",
      "2022/01/Three-Leaves.jpg", "2022/01/Three-Leaves-250g.jpg", "2022/01/stella.jpg", "2022/01/quick-brew.jpg",
    ]),
  },
  {
    slug: "other",
    name: "Other",
    short: "Besides food packaging, CPL is also serving a number of different applications with flexible packaging materials.",
    body: [
      "Besides food packaging, CPL is also serving a number of different applications with flexible packaging materials.",
      "From personal and home care products to chemical, nutraceutical and pharmaceutical packaging, the innovative packaging materials delivered by CPL enable the preservation of the key ingredients for an extended shelf life, pursuing at the same time the challenge of full recyclability and even compostability.",
      "Whether it be an aroma or a flavor not to diffuse out of the package or a contaminant (oxygen, moisture or other gases) not to react with the internal ingredients of the recipe, CPL’s materials literally play an active role.",
      "CPL aims at becoming the provider of advanced packaging solutions in all of those fields of application where conventional packaging lacks to provide optimal answers, through strong relationships with end-users and establishing key partnerships along the entire value chain.",
    ],
    images: img([
      "2022/01/RICE-COMBINED.png", "2022/01/Pulled-Sugar.jpg", "2022/01/MAMA-COMBINED.png", "2022/01/Lafarge-Supa-Grout.jpg",
      "2022/01/IRVINES-PET-Food.png", "2022/01/FARAI-COMBINED.png", "2022/01/Driptech.png", "2022/01/avanoes-seeds.png",
      "2022/04/spuds-reel.png", "2022/04/dandy-reel.png", "2022/01/Sunspun.jpg", "2022/01/grout-5kg.png",
    ]),
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export const clients = img([
  "2021/11/unilever-logo-1.png", "2021/11/surrey-1.png", "2021/11/nestle-logo-1.png", "2021/11/kefalos-logo_0-1.png",
  "2021/11/irvines_logo-1.png", "2021/11/dandy-logo-1.png", "2021/11/dairibord_logo-1.png", "2021/11/cairns-logo-1.png",
]).map((src) => ({ src, name: (src.split("/").pop() ?? "").replace(/[-_](logo|1|0).*$/i, "").replace(/-logo.*$/, "") }));

export type Post = {
  slug: string;
  type: "news" | "blog";
  title: string;
  date: string;
  excerpt: string;
  image: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "commitment-to-service-excellence",
    type: "news",
    title: "Commitment to Service Excellence",
    date: "14 February 2018",
    excerpt: "As always, our number one goal is customer satisfaction through offering the best quality products and solutions when it comes to packaging.",
    image: asset("2022/01/Unilever-Cert-and-trophy.jpg"),
    body: [
      "As always, our number one goal is customer satisfaction through offering the best quality products and solutions when it comes to packaging.",
      "Unilever Recognise and Appreciate our Commitment to Service and Excellence.",
    ],
  },
  {
    slug: "naqa-awards",
    type: "news",
    title: "NAQA Awards",
    date: "2 February 2018",
    excerpt: "CPL won the 1st Runner-Up Product of the year (SME) – 2017 National Quality Awards (NAQA)",
    image: asset("2022/01/naqa-award.jpg"),
    body: ["CPL won the 1st Runner-Up Product of the year (SME) – 2017 National Quality Awards (NAQA)"],
  },
  {
    slug: "a-first-for-zimbabwe-stand-up-pouch-making-machine",
    type: "blog",
    title: "A First For Zimbabwe – Stand Up Pouch Making Machine",
    date: "17 December 2017",
    excerpt: "As we continue to buttress our position into the market as the leading flexible packaging manufacturer who strive to offer the market with innovative and exciting products",
    image: pouchMachinePhoto.url,
    body: [
      "As we continue to buttress our position into the market as the leading flexible packaging manufacturer who strive to offer the market with innovative and exciting products, we are proud to announce the introduction of the first Stand Up Pouch (Doy Pack) making machine in Zimbabwe. The machine has options for re-closeable zipper, euro-slot punching devices for easy merchandising, tear knicks for easy opening as well as punched holes for carrier handles on bigger pouches. The machine also has capabilities to produce 4 sided (Quad Seal) bags, standard flat pouches with Clear Front and silver or gold Back. Various products are packaged in these pouches from biltong, frozen mixed chicken portions, Spices, Cereals, detergents, chemicals and so many other dry powdered or granular products.",
    ],
  },
  {
    slug: "cpl-attains-ukas-fssc-22000-certification",
    type: "news",
    title: "CPL Attains UKAS FSSC 22000 Certification",
    date: "30 November 2017",
    excerpt: "As an organization we strive to give our customers the best possible quality. We tirelessly continue to look at ways of improving our offering through investment into the right technology as well as modern day quality systems.",
    image: asset("2022/01/certificate.jpg"),
    body: [
      "As an organization we strive to give our customers the best possible quality. We tirelessly continue to look at ways of improving our offering through investment into the right technology as well as modern day quality systems. Back in 2001, we became the first flexible packaging company to adopt ISO 9001 and as the consumers continue to evolve and become more sophisticated and with the growth of our markets into multinationals, more demand for quality and food safe packaging saw us invest in a United Kingdom Association of Standards Certificate in Food Safety Certification System (UKAS FSSC 22000), audited and verified by Bureau Veritas. This has been a major milestone as we have again become the first flexible packaging in Zimbabwe to attain such a standard. As always, we continue to lead and others follow.",
    ],
  },
  {
    slug: "winner-product-of-year-2016-saz-naqa-sadc-quality-awards",
    type: "news",
    title: "Winner – Product Of Year 2016 SAZ NAQA & SADC Quality Awards",
    date: "9 October 2017",
    excerpt: "CPL is proud to announce that it was voted as the overall winner of the Best Product of the Year 2016 in the Standards Association of Zimbabwe (SAZ) National Annual Quality Awards (NAQA).",
    image: asset("2022/01/awards.jpg"),
    body: [
      "CPL is proud to announce that it was voted as the overall winner of the Best Product of the Year 2016 in the Standards Association of Zimbabwe (SAZ) National Annual Quality Awards (NAQA). Beginning of the year 2017 CPL was chosen to represent Zimbabwe in the regional event of 2017 SADC Quality Awards where we flew the Zimbabwean Flag higher by scooping the same award at regional level, fortressing our position in the market as a force to reckon in the flexible packaging industry not only in the domestic market but at regional and international levels.",
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const history: { year: string; text: string[] }[] = [
  { year: "2022", text: ["The company bought new Gravure Printing Machine to be fully operational in 2023."] },
  { year: "2021", text: ["The company bought new Bag Machine."] },
  { year: "2017", text: ["Continuing with the retooling exercise and the company bought 2 slitters."] },
  { year: "2015", text: [
    "Continuing with the retooling exercise in September 2015 the company went on to acquire a state of the art shaft less 8 colour rotogravure printing press with automatic register control together with a high speed slitter. Both machines became fully operationally in April 2016, and with the introduction of these modern fast and highly efficient machines, capacity doubled.",
    "CPL remains dedicated to being a market leader in flexible packaging, by maintaining our high levels of quality, service and innovation.",
  ] },
  { year: "2014", text: ["2014 saw the company further re-tooling. A brand new state of the art pouch making machine was acquired in January 2015 and became fully operational by June of the same year. This enabled CPL to become the first company in Zimbabwe to have the capability of producing both 2/3 side sealed laminated flat pouches as well as Stand Up pouches and quad seal pouches with options of having a reclose able zip-lock, tear Knicks for easy opening, euro-slot or round holes for easy merchandising and punched holes for easy carriage on big pouches."] },
  { year: "2010", text: [
    "The company managed to survive the turbulent times, and in March 2010, acquired a new bag making machine and a solvent less laminator, increasing the lamination and bagging capacity by more than 100%.",
    "In the same year CPL went on to win the inaugural FIMA (South Africa) Golden Roll Awards by scooping a Gold Medal and a Bronze Medal in the Out of Africa Category for the innovative use of Bopp films.",
  ] },
  { year: "1990", text: [
    "1990 to present day. The last decade saw the company boldly re-engineering its business conduct resulting in dramatic growth. Computerisation of internal systems and controls aided the identification of non-profitable products which were discontinued and increased focus on profitable products. This was instrumental in the formation of Graphiti from the in-house art studio to not only producing artwork and origination for CPL but also for their own external customers. Another addition for servicing smaller customer needs was MaxPak a retail outlet for CPL.",
    "As quality consciousness was primary to the company, it obtained ISO 9001 certification in 1999 boosting customer confidence especially in the ever growing export market. The company also continued its machine replacement program, the highlight of which was the purchase of a six colour Flexographic W & H printer and two Vega bag making machines which enabled the company to become the first Zimbabwean sole provider of a niche market. Rewards were reaped when the company became the first ever Zimbabwean packaging company to win awards in the premier South African Gold Pack competition. International bench-marking of the company’s quality came in the form of an award in the Exxon Mobil Europe OPPack competition, another first for a Zimbabwean company. All the awards were for products printed on the new press.",
  ] },
  { year: "1976", text: ["The company name was abbreviated to CPL (Private) Limited as a diverse range of materials was being converted, not only cellophane. The growth necessitated the extension of the factory to accommodate raw materials and machinery."] },
  { year: "1973", text: ["The company moved premises to the present day site, a specially designed factory built for laminating and printing. New equipment including a gravure press, laminator, polythene extruder and pouch machine were bought as time progressed."] },
  { year: "1962", text: ["Printing machines and waxing machines were imported from BCD’s South African plant and the company also started servicing neighbour countries needs. In the late sixties the company’s name was changed to Cellophane Packaging (Private) Limited."] },
  { year: "1959", text: ["British Cellophane Limited opened a branch in Zimbabwe called British Cellophane Distributors (BCD) that sold plain sheets and bags which came from their British and South African factories."] },
];

export type Award = {
  year: string;
  title: string;
  summary?: string;
  entries?: { product: string; material: string; print?: string; accolade?: string }[];
};

export const awards: Award[] = [
  { year: "2017", title: "SADC Quality Awards", summary: "Winner of the Best Product Small to Medium Enterprise" },
  { year: "2016", title: "SAZ National Annual Quality Awards", summary: "Winner of the Best Product Small to Medium Enterprise" },
  {
    year: "2010",
    title: "South Africa FIMA Golden Roll Awards",
    summary: "CPL was the first Zimbabwean packaging company to win the Gold Trophy on the out of Africa Category at the inaugural FIMA Golden Roll Awards in this premier packaging competition which awards companies for the innovative use of Bopp films.",
    entries: [
      { product: "Willard’s Things, Cairns Foods Zimbabwe", material: "FIMA Clear BOPP 20um laminated to Metalized BOPP 20um", print: "High fidelity process Flexographic" },
      { product: "Probrands Candles, Probrands Zimbabwe", material: "FIMA White Opaque BOPP 30um", print: "Spot Line Flexographic Surface Print.", accolade: "Moving the pack from traditional paper packaging to a flexible white opaque Bopp pack which reduced the cost of the packaging tremendously as well as improved appearance on the shelf resulted in Probrands becoming the leader in this new pack presentation and CPL being the first Zimbabwean supplier of the same. The first company to offer packaging for candles in white Bopp material" },
    ],
  },
  {
    year: "2000",
    title: "Exxon Mobil Plastics Europe, OPPack Award",
    entries: [
      { product: "Charm, Olivine Industries Zimbabwe", material: "Mobil, White BOPP, Oppalyte 42MH648. One side Acrylic coated one side Low Temperature Sealing coated", print: "High fidelity process Flexographic", accolade: "Replacing traditional paper wrapping with Oppalyte film selected for easy machinability, improved speed on the packaging machine, stiffness, odour barrier, perfect optical properties and overall clean glossy design." },
    ],
  },
  {
    year: "1999",
    title: "South Africa Gold Pack Awards",
    summary: "Previous recognition in 1997 and pride in quality led to continuous outstanding work and once again the company received awards at the next Gold Pack Awards. These comprised of three awards for flexographically printed Lobels Biscuit packs Chocolate Digestive and Zebra as well as Nestle Zimbabwe Cerelac 100g pack",
  },
  {
    year: "1997",
    title: "South Africa Gold Pack Awards",
    summary: "CPL was the first Zimbabwean packaging company to win Gold Pack Awards in this premier packaging competition.",
    entries: [
      { product: "Kentucky Cookies, Lobel Biscuits Zimbabwe", material: "Trespaphan, Clear BOPP 20um laminated to White BOPP 28um", print: "High fidelity process Flexographic", accolade: "Using flexographic printing close to gravure quality while remaining economical and facilitating the penetration of sophisticated export market by Lobel Biscuits. The previous high costs of gravure cylinders inhibited short runs for the biscuit pack" },
      { product: "Cold Power, Colgate Palmolive Zimbabwe", material: "Trespaphan, Clear BOPP 20um laminated to White Polyethylene", print: "High fidelity process Flexographic", accolade: "Quality, high gloss flexographic print providing excellent market appeal. Moving the pack from traditional cardboard box to flexible laminated pack which maintained barrier properties, reduced pack cost, improved filling efficiency and resulted in Colgate Palmolive becoming the Zimbabwean market leader in this new pack presentation and CPL the first Zimbabwean supplier of the pack." },
    ],
  },
];

export const contact = {
  address: ["1 Tilbury Road, Willowvale", "Harare, Zimbabwe"],
  gps: "-17.882331, 30.968389",
  postal: "P.O Box 3511",
  phones: ["+263 242 611 600-8 , 612 991-4", "+263 8644850429-30"],
  email: "sales@cpl.co.zw",
  website: "www.cpl.co.zw",
  sales: [
    { name: "Mr Tinashe Jonhera", tel: "+263-4-611600-6 ext 130", cell: "+263 712 410 420", email: "tinashe@cpl.co.zw" },
    { name: "Mrs Plaxedes Tom", tel: "+263-4-611600-6 ext 109", cell: "+263 733 621 180", email: "plax@cpl.co.zw" },
  ],
  social: [
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100090735970980" },
    { name: "Twitter", href: "https://twitter.com/CPL_Zimbabwe" },
    { name: "YouTube", href: "https://www.youtube.com/channel/UCeaeM2MTDGtiVUpqmIkhuaQ" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/cpl-zimbabwe-the-packaging-people-aa03bb266/" },
    { name: "Instagram", href: "https://www.instagram.com/cpl_zimbabwe/" },
  ],
};

export const certificates = {
  fssc: asset("2022/01/Vortigen-FSSC-FSC01-Exp-6.10.2019.pdf"),
  fssc2: asset("2022/01/Vortigen-FSSC-FSC01-Exp-6.10.20191.pdf"),
};

export const brandImages = {
  logo: cplLogo.url,
  maxpakLogo: asset("2022/01/maxpak-logo.png"),
  graphiti: asset("2022/01/graphitti_0.jpg"),
};
