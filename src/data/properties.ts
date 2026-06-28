export type ListingType = "rent" | "sale" | "short" | "international";

export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  priceNote?: string;
  type: ListingType;
  beds: number;
  baths: number;
  sqft?: string;
  description: string;
  features: string[];
  images: string[];
  sourceUrl: string;
  tone: "indigo" | "violet" | "amber" | "teal" | "rose" | "emerald" | "slate" | "sand";
}

// Real listings & photos sourced from g2gproperties.uk
export const properties: Property[] = [
  {
    id: "seven-sisters-n15",
    title: "2 Bedroom in Seven Sisters",
    location: "N15 5AX, London",
    price: "£2,400",
    priceNote: "per month",
    type: "rent",
    beds: 2,
    baths: 1,
    description:
      "Beautifully presented two-bedroom apartment in Seven Sisters (N15) offering modern, fully furnished living. Thoughtfully designed with stylish interiors — perfect for professionals, sharers or small families. All bills included.",
    features: ["Fully furnished", "All bills included", "Available now", "Zone 3", "Modern interiors"],
    images: [
      "https://g2gproperties.uk/wp-content/uploads/2026/03/0f4c87e0-6f54-4725-a84e-7c52398f9e81.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2026/03/b01e3d64-77f2-4f39-b27c-c1943ae14ea1.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2026/03/56f08a13-605c-47d8-b430-ed06b67b9bd4.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2026/03/1f3b9a1b-19c7-4e37-af10-3ee9d43a4c63.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2026/03/b2e4c59e-62e2-4668-a853-4ab60088209e.jpeg",
    ],
    sourceUrl: "https://g2gproperties.uk/listing/2-bedroom-in-seven-sisters/",
    tone: "slate",
  },
  {
    id: "canary-wharf-penthouse",
    title: "2 Bedroom Penthouse",
    location: "Canary Wharf, E14",
    price: "£400",
    priceNote: "per night",
    type: "short",
    beds: 2,
    baths: 2,
    description:
      "Luxurious two-bedroom penthouse in Canary Wharf. Parking, O2 cable car nearby, train station and beach close by. A stunning short-term stay with panoramic city views.",
    features: ["Parking", "O2 Cable Car nearby", "Train station close", "Beach close by", "Penthouse"],
    images: [
      "https://g2gproperties.uk/wp-content/uploads/listing-uploads/gallery/2023/03/29883A13-4DB3-4BED-A849-22F0B8C3B634.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/listing-uploads/gallery/2023/03/2C656BA6-45EF-456F-99AA-44C2D12F8BF9.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/listing-uploads/gallery/2023/03/E80E6EE2-4774-49C5-9F76-CA79CCE3F80D.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/listing-uploads/gallery/2023/03/65474B9A-E4B0-4CC3-A066-B7B5D6ED86B4.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/listing-uploads/gallery/2023/03/A4A4DA4F-8B96-4699-BEB5-EDB6DC6C8D20.jpeg",
    ],
    sourceUrl: "https://g2gproperties.uk/listing/2-bedroom-penthouse-apartment-canary-wharf/",
    tone: "violet",
  },
  {
    id: "canary-wharf-rent",
    title: "2 Bedroom in Canary Wharf",
    location: "E14 0LW, Canary Wharf",
    price: "On request",
    priceNote: "per month",
    type: "rent",
    beds: 2,
    baths: 2,
    description:
      "Stylish city living in the heart of Canary Wharf. A modern two-bedroom apartment finished to a high standard, moments from Jubilee Line and the Wharf's restaurants, shops and waterfront.",
    features: ["Stylish finish", "Jubilee Line", "Waterfront", "Concierge building", "Modern kitchen"],
    images: [
      "https://g2gproperties.uk/wp-content/uploads/2026/03/9998340d-9ed9-483c-9f2c-67fec380cdf8.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2026/03/b1bbc785-9df6-4b0d-809b-513283454c86.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2026/03/99b6b2a6-9256-40ef-9155-ae31368eefe0.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2026/03/a154656a-000f-4a19-a977-5491ab69b2d2.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2026/03/12a2468a-c797-4c6b-95b7-0057d49e454c.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2026/03/06a4060f-a17e-4c36-b98c-193e25623b14.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2026/03/2d02ab06-3a98-437e-869f-5bcad400dfe4.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2026/03/8d544d71-8a7e-4a57-a86a-abde7aa94dc3.jpeg",
    ],
    sourceUrl: "https://g2gproperties.uk/listing/2-bedroom-in-canary-wharf/",
    tone: "indigo",
  },
  {
    id: "royal-wharf",
    title: "2 Bedroom Apartment Royal Wharf",
    location: "Royal Wharf, E16",
    price: "On request",
    priceNote: "per month",
    type: "rent",
    beds: 2,
    baths: 2,
    description:
      "A serene two-bedroom apartment in the Royal Wharf development with clubhouse, pool and Thames-side promenades. Bright open-plan living and contemporary finishes throughout.",
    features: ["Clubhouse access", "Pool & spa", "Thames-side walks", "Concierge", "Elizabeth Line"],
    images: [
      "https://g2gproperties.uk/wp-content/uploads/2023/03/F892CC03-87DB-4FBB-92E9-0E3CF50170FA.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/03/8C103C52-91CC-4DB8-ADD6-0E49F0DF781C.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/03/B12943F2-CA27-40D3-AFF0-F344E9F2E0C3.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/03/9433A230-DF9C-4862-94B2-7B352F500B56-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/03/8EBA012A-FD5D-4F0F-BA00-43B804D09AC2-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/03/3FFD66C5-E995-4E0F-AE37-E5F8392AE765-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/03/A0B95058-4C1E-4E3C-960A-8BB08016E5E8-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/03/528728D5-86C2-48D3-9200-5ACEC647EF9E-scaled.jpeg",
    ],
    sourceUrl: "https://g2gproperties.uk/listing/2-bedroom-apartment-royal-wharf/",
    tone: "teal",
  },
  {
    id: "bermondsey-short",
    title: "2 Bedroom in Bermondsey",
    location: "Bermondsey, London",
    price: "£260",
    priceNote: "per night",
    type: "short",
    beds: 2,
    baths: 1,
    description:
      "Beautifully decorated two-bedroom apartment in Bermondsey offering a bright open-plan living space, modern fitted kitchen and two generously sized bedrooms. Stylish finishes in one of London's most vibrant neighbourhoods.",
    features: ["Open-plan living", "Modern kitchen", "Vibrant area", "Linen included", "Self check-in"],
    images: [
      "https://g2gproperties.uk/wp-content/uploads/2025/12/IMG_6321.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/IMG_6320.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/IMG_6319.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/IMG_6315.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/IMG_6313.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/IMG_6312.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/IMG_6311.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/IMG_6309.jpeg",
    ],
    sourceUrl: "https://g2gproperties.uk/listing/2-bedroom-in-bermondsey/",
    tone: "rose",
  },
  {
    id: "e16-rent",
    title: "2 Bedroom to Rent",
    location: "E16 2QJ, London",
    price: "£2,600",
    priceNote: "per month",
    type: "rent",
    beds: 2,
    baths: 2,
    description:
      "A bright and modern two-bedroom, two-bathroom apartment in the heart of E16. Spacious open-plan living, stylish finish and complete convenience — a comfortable home moments from transport links.",
    features: ["2 bathrooms", "Open-plan living", "Stylish finish", "Excellent transport", "Refurbished"],
    images: [
      "https://g2gproperties.uk/wp-content/uploads/2025/12/24-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/22-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/21-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/20-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/18-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/17-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/15-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/9-scaled.jpeg",
    ],
    sourceUrl: "https://g2gproperties.uk/listing/2-bedroom-to-rent-2/",
    tone: "indigo",
  },
  {
    id: "bow",
    title: "2 Bedroom in Bow",
    location: "E3 2PX, Bow",
    price: "On request",
    priceNote: "per month",
    type: "rent",
    beds: 2,
    baths: 2,
    description:
      "Stunning 2 bed 2 bath modern apartment in Bow, E3. Contemporary interiors, generous living spaces and excellent transport links into the City and Canary Wharf.",
    features: ["2 bathrooms", "Modern build", "Excellent transport", "Bright interiors"],
    images: [
      "https://g2gproperties.uk/wp-content/uploads/2025/12/8dfadba4-2951-4aef-9cb1-e7d557c2a9b7.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/91132b64-1c8f-4092-afdb-fe79c6c9977f.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/15509b55-9613-4f96-9610-cf5c0a2ddfa2.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/8365f908-4946-40e9-9764-f8f13f87d6c8.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/b77b23d9-b7a1-4d95-b36a-b0c3676ab342.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/a76d70fc-1443-4271-9b41-377fed960474.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/8c4e2936-8099-4b24-9e3e-e51a894fd836.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2025/12/4b8d319f-fa62-496e-bac8-d0410e488ea2.jpeg",
    ],
    sourceUrl: "https://g2gproperties.uk/listing/2-bedroom-in-bow/",
    tone: "emerald",
  },
  {
    id: "bermondsey-sale",
    title: "2 Bedroom Flat in Bermondsey",
    location: "SE16 4AE, Bermondsey",
    price: "£530,000",
    type: "sale",
    beds: 2,
    baths: 1,
    description:
      "Charming 2-bedroom flat in a prime Bermondsey location. Bright, generously proportioned and ideally placed for the riverside, Bermondsey Street and Canada Water transport links.",
    features: ["Prime location", "Bright interiors", "Riverside walks", "Excellent transport", "Leasehold"],
    images: [
      "https://g2gproperties.uk/wp-content/uploads/2024/07/DADC9F4B-ECCC-4B61-8504-200D296362C1.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2024/07/B2C2F5F4-8717-47D4-A05E-3AC96387BD68.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2024/07/51ED73D0-FDCB-4894-8644-F0215C9AE157.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2024/07/6DAA9335-1224-4772-A475-9B53274C5C62.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2024/07/562FDF8C-27B1-4B20-900B-2CDF46957199.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2024/07/936921BE-3822-4951-9A0F-A30CDF13E1C1.jpeg",
    ],
    sourceUrl: "https://g2gproperties.uk/listing/2-bedroom-flat-in-bermondsey/",
    tone: "amber",
  },
  {
    id: "dagenham-house",
    title: "3 Bedroom House in Dagenham",
    location: "Dagenham, London",
    price: "On request",
    priceNote: "per night",
    type: "short",
    beds: 3,
    baths: 2,
    description:
      "Home away from home — a spacious three-bedroom house in Dagenham, ideal for families and longer short-term stays. Comfortable, well-equipped and perfectly located for ExCeL, City Airport and central London.",
    features: ["3 bedrooms", "Family friendly", "Self check-in", "Workspace", "Garden"],
    images: [
      "https://g2gproperties.uk/wp-content/uploads/2024/11/031F2A15-AC5F-4B9D-A482-D8E3393F0D43-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2024/11/0D0AAC89-08B0-4325-B434-11861E53AADC-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2024/11/18EFBEB7-4D61-44ED-85A1-3C627271DE72-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2024/11/3DF3A51D-6F16-4265-87A8-75E295EDE5DC-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2024/11/56312D93-237B-4E19-A134-BC59775670F4-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2024/11/6D2D99C0-CF52-4BA1-96CC-35DE644F968C-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2024/11/9F2CC647-20A3-4CB1-A1FE-0CF3F2A62DD6-scaled.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2024/11/C1C366ED-5611-48FC-918C-7F2F9970F70D-scaled.jpeg",
    ],
    sourceUrl: "https://g2gproperties.uk/listing/3-bedroom-house-3/",
    tone: "emerald",
  },
  {
    id: "algarve-villa",
    title: "2 Bedroom Villa — Algarve",
    location: "Salgados Palm Village, Algarve",
    price: "On request",
    type: "international",
    beds: 2,
    baths: 2,
    description:
      "A two-bedroom villa apartment in the heart of the Algarve at Salgados Palm Village Apartments & Suites. Resort facilities, pools, and a short stroll to one of Portugal's finest beaches.",
    features: ["Resort facilities", "Pools & spa", "Beach close by", "Turn-key", "Rental yield"],
    images: [
      "https://g2gproperties.uk/wp-content/uploads/2023/06/0749FA66-2542-45C0-8B4F-60F5259C474A.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/06/08A22033-C026-4A07-82A1-120B166E0E35.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/06/37E4EAB5-6FBB-488B-889D-8FB9A338D2AC.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/06/48EA3D3F-7BAD-4E06-85EE-537A9C9CED47.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/06/57633643-FC36-49B2-8F76-474C6A7210D7.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/06/7BA69C50-DB9C-40E0-A04A-C62556ED5D63.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/06/7D058DC9-5AD0-4EC6-A000-ED121ECC2C04.jpeg",
      "https://g2gproperties.uk/wp-content/uploads/2023/06/7FB5872B-D5F8-48B9-8925-99A0F53DDBC0.jpeg",
    ],
    sourceUrl: "https://g2gproperties.uk/listing/2-bedroom-villa/",
    tone: "sand",
  },
];

export const typeLabel = (t: ListingType) =>
  ({ rent: "To Rent", sale: "For Sale", short: "Short Term Rental", international: "International" })[t];

export const toneGradient = (tone: Property["tone"]) => {
  const map: Record<Property["tone"], string> = {
    indigo: "from-indigo-900 via-slate-900 to-black",
    violet: "from-violet-900 via-purple-950 to-black",
    amber: "from-amber-800 via-stone-900 to-black",
    teal: "from-teal-800 via-slate-900 to-black",
    rose: "from-rose-900 via-stone-950 to-black",
    emerald: "from-emerald-900 via-stone-950 to-black",
    slate: "from-slate-700 via-slate-900 to-black",
    sand: "from-yellow-800 via-stone-900 to-black",
  };
  return map[tone];
};
