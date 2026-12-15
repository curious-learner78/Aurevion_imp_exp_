const TRADE_PRODUCTS = [
  // --- 1. AGRI & SPICES (10 Products) ---
  {
    id: "AG-01",
    name: "1121 Steam & Sella Basmati Rice",
    sector: "agri",
    sectorLabel: "Agri & Spices",
    mode: "Export",
    hsCode: "HS 1006.30",
    route: "Mundra / Nhava Sheva -> GCC, EU & North America",
    incoterms: "FOB / CIF",
    packaging: "25kg / 50kg PP & Non-Woven Bags",
    summary: "Extra-long grain aged Basmati rice with <12.5% moisture and sortex-cleaned purity."
  },
  {
    id: "AG-02",
    name: "IR64 Parboiled & Raw Non-Basmati Rice",
    sector: "agri",
    sectorLabel: "Agri & Spices",
    mode: "Export",
    hsCode: "HS 1006.30",
    route: "Kakinada / Vizag -> West Africa & Southeast Asia",
    incoterms: "FOB / CFR",
    packaging: "50kg PP Woven Sacks",
    summary: "High-volume commercial grade parboiled and white rice for wholesale food distributors."
  },
  {
    id: "AG-03",
    name: "Alleppey & Salem Turmeric Fingers / Powder",
    sector: "agri",
    sectorLabel: "Agri & Spices",
    mode: "Export",
    hsCode: "HS 0910.30",
    route: "Tuticorin / Cochin -> USA, UK, UAE & Japan",
    incoterms: "FOB / CIF",
    packaging: "25kg Multi-Wall Kraft / Jute Bags",
    summary: "High-curcumin (3%–5%+) polished turmeric fingers and steam-sterilized ground powder."
  },
  {
    id: "AG-04",
    name: "Malabar Tellicherry Bold Black Pepper",
    sector: "agri",
    sectorLabel: "Agri & Spices",
    mode: "Export",
    hsCode: "HS 0904.11",
    route: "Cochin -> Europe, North America & Middle East",
    incoterms: "FOB / CIF",
    packaging: "25kg / 50kg Food-Grade Liner Bags",
    summary: "500–550 GL garbled black pepper cleaned to ASTA/ESA microbiological standards."
  },
  {
    id: "AG-05",
    name: "Green Cardamom Pods (7mm–8mm+ Bold)",
    sector: "agri",
    sectorLabel: "Agri & Spices",
    mode: "Export",
    hsCode: "HS 0908.31",
    route: "Cochin / Air Cargo -> Saudi Arabia, UAE & Kuwait",
    incoterms: "CIF / CIP",
    packaging: "5kg / 10kg Vacuum Cartons",
    summary: "Aromatic green cardamom pods graded by sieve size and color retention."
  },
  {
    id: "AG-06",
    name: "Whole Cashew Kernels (W180 / W240 / W320)",
    sector: "agri",
    sectorLabel: "Agri & Spices",
    mode: "Export / Import",
    hsCode: "HS 0801.32",
    route: "Tuticorin / Mangalore -> EU, USA & Japan",
    incoterms: "FOB / CIF",
    packaging: "10kg / 2x25lb Vacuum Flexi Pouches",
    summary: "Export-grade white whole cashew kernels plus raw cashew nut (RCN) import sourcing."
  },
  {
    id: "AG-07",
    name: "Arabica & Robusta Green Coffee Beans",
    sector: "agri",
    sectorLabel: "Agri & Spices",
    mode: "Export",
    hsCode: "HS 0901.11",
    route: "Mangalore / Cochin -> Italy, Germany & Korea",
    incoterms: "FOB / CIF",
    packaging: "60kg GrainPro Lined Jute Bags",
    summary: "Washed Plantation A and Robusta Cherry AA green beans for international roasters."
  },
  {
    id: "AG-08",
    name: "Dehydrated Onion & Garlic Flakes / Powder",
    sector: "agri",
    sectorLabel: "Agri & Spices",
    mode: "Export",
    hsCode: "HS 0712.20",
    route: "Mundra / Pipavav -> Europe, Russia & Brazil",
    incoterms: "FOB / CIF",
    packaging: "20kg / 25kg Poly-Lined Cartons",
    summary: "White and red dehydrated onion kibbled, minced, and powder for seasoning manufacturers."
  },
  {
    id: "AG-09",
    name: "Chickpeas, Lentils & Yellow Peas (Pulses)",
    sector: "agri",
    sectorLabel: "Agri & Spices",
    mode: "Export / Import",
    hsCode: "HS 0713.20",
    route: "Canada / Australia / India -> Global Ports",
    incoterms: "CIF / CFR",
    packaging: "25kg / 50kg PP Bags or Bulk",
    summary: "Machine-cleaned Kabuli chickpeas, red lentils, and yellow peas with phytosanitary certification."
  },
  {
    id: "AG-10",
    name: "Desiccated Coconut & Organic Jaggery Powder",
    sector: "agri",
    sectorLabel: "Agri & Spices",
    mode: "Export",
    hsCode: "HS 0801.11",
    route: "Tuticorin -> Middle East, UK & Australia",
    incoterms: "FOB / CIF",
    packaging: "25kg Kraft Paper Bags with Inner Liner",
    summary: "High-fat desiccated coconut powder and chemical-free cane jaggery for food processors."
  },

  // --- 2. TEXTILES & APPAREL (9 Products) ---
  {
    id: "TX-01",
    name: "100% Combed & Carded Cotton Ring-Spun Yarn",
    sector: "textile",
    sectorLabel: "Textiles & Apparel",
    mode: "Export",
    hsCode: "HS 5205.22",
    route: "Tuticorin / Chennai -> Bangladesh, Vietnam, Peru & EU",
    incoterms: "FOB / CIF",
    packaging: "Palletized Cartons / PP Cones",
    summary: "Ne 20s to Ne 60s weaving and knitting yarns tested on Uster standards."
  },
  {
    id: "TX-02",
    name: "GOTS-Certified Organic Cotton Greige & Dyed Fabric",
    sector: "textile",
    sectorLabel: "Textiles & Apparel",
    mode: "Export",
    hsCode: "HS 5208.32",
    route: "Nhava Sheva / Chennai -> Germany, UK & USA",
    incoterms: "FOB / CIF",
    packaging: "Roll Packing in Moisture-Barrier Film",
    summary: "Poplin, twill, sateen, and single-jersey knitted rolls with OEKO-TEX compliance."
  },
  {
    id: "TX-03",
    name: "Knitwear & Ready-Made Casual Apparel",
    sector: "textile",
    sectorLabel: "Textiles & Apparel",
    mode: "Export",
    hsCode: "HS 6109.10",
    route: "Tuticorin / Air -> UK, EU & North America",
    incoterms: "FOB / DDP",
    packaging: "Export Cartons (Assorted Size Ratios)",
    summary: "Private-label T-shirts, polo shirts, hoodies, and woven shirts with AQL 2.5 inspection."
  },
  {
    id: "TX-04",
    name: "Hospitality Terry Towels & Bath Linens",
    sector: "textile",
    sectorLabel: "Textiles & Apparel",
    mode: "Export",
    hsCode: "HS 6302.60",
    route: "Nhava Sheva / Mundra -> USA, UAE & Hospitality Chains",
    incoterms: "FOB / CIF",
    packaging: "Compressed Bales / Master Cartons",
    summary: "450–650 GSM ring-spun cotton bath towels, hand towels, and hotel bathrobes."
  },
  {
    id: "TX-05",
    name: "Percale & Sateen Bed Sheets / Home Textiles",
    sector: "textile",
    sectorLabel: "Textiles & Apparel",
    mode: "Export",
    hsCode: "HS 6302.31",
    route: "Tuticorin / Mundra -> EU, UK & Australia",
    incoterms: "FOB / CIF",
    packaging: "Retail PVC/Fabric Zip Bags in Cartons",
    summary: "200TC to 400TC cotton bed linen sets, cushion covers, and woven curtains."
  },
  {
    id: "TX-06",
    name: "Indigo & Stretch Denim Fabric Rolls",
    sector: "textile",
    sectorLabel: "Textiles & Apparel",
    mode: "Export / Import",
    hsCode: "HS 5209.42",
    route: "Mundra -> Turkey, Egypt, Bangladesh & Colombia",
    incoterms: "FOB / CFR",
    packaging: "50m–80m Inspected Fabric Rolls",
    summary: "8 oz to 14.5 oz rigid and elastane denim fabrics for jeanswear manufacturers."
  },
  {
    id: "TX-07",
    name: "Polyester Viscose (PV) & Technical Suiting Fabrics",
    sector: "textile",
    sectorLabel: "Textiles & Apparel",
    mode: "Export / Import",
    hsCode: "HS 5515.11",
    route: "Nhava Sheva -> Middle East, Africa & Latin America",
    incoterms: "FOB / CIF",
    packaging: "Bales / Tube Rolls",
    summary: "Wrinkle-resistant corporate uniform and formal suiting fabrics in custom shade cards."
  },
  {
    id: "TX-08",
    name: "Eco-Friendly Jute Hessian & Shopping Tote Bags",
    sector: "textile",
    sectorLabel: "Textiles & Apparel",
    mode: "Export",
    hsCode: "HS 4202.22",
    route: "Kolkata / Haldia -> Europe, UK, Japan & USA",
    incoterms: "FOB / CIF",
    packaging: "100–200 Pcs per Corrugated Master Carton",
    summary: "Biodegradable laminated jute retail bags and hessian cloth for sustainable packaging."
  },
  {
    id: "TX-09",
    name: "Industrial Workwear & Flame-Retardant Garments",
    sector: "textile",
    sectorLabel: "Textiles & Apparel",
    mode: "Export",
    hsCode: "HS 6203.42",
    route: "Chennai / Nhava Sheva -> GCC Oilfields & EU",
    incoterms: "FOB / CIF",
    packaging: "Individual Polybags in Export Cartons",
    summary: "High-visibility coveralls, heavy-duty twill trousers, and EN-ISO compliant safety apparel."
  },

  // --- 3. STEEL & METALS (9 Products) ---
  {
    id: "ST-01",
    name: "Hot Rolled (HR) Steel Coils & Sheets",
    sector: "steel",
    sectorLabel: "Steel & Metals",
    mode: "Export / Import",
    hsCode: "HS 7208.39",
    route: "Paradip / Vizag / East Asia -> GCC, EU & Africa",
    incoterms: "FOB / CFR",
    packaging: "Mill Standard Eye-to-Sky / Horizontal Coils",
    summary: "ASTM A36 / EN 10025 structural and commercial grade HR coils (1.6mm–16mm thickness)."
  },
  {
    id: "ST-02",
    name: "Cold Rolled (CR) & Galvanized (GI) Steel Coils",
    sector: "steel",
    sectorLabel: "Steel & Metals",
    mode: "Export / Import",
    hsCode: "HS 7210.49",
    route: "Mundra / Nhava Sheva -> Middle East & Europe",
    incoterms: "FOB / CIF",
    packaging: "Waterproof VCI Paper + Steel Wrapper",
    summary: "Zero-spangle and regular-spangle Z120–Z275 galvanized coils for roofing and appliances."
  },
  {
    id: "ST-03",
    name: "Deformed TMT Steel Rebars (Fe500D / Fe550D)",
    sector: "steel",
    sectorLabel: "Steel & Metals",
    mode: "Export",
    hsCode: "HS 7214.20",
    route: "Vizag / Paradip -> East Africa, GCC & Sri Lanka",
    incoterms: "FOB / CFR",
    packaging: "12m Standard Bundles (2–3 MT/Bundle)",
    summary: "High-ductility thermo-mechanically treated reinforcement bars with full Mill Test Certificates."
  },
  {
    id: "ST-04",
    name: "Austenitic Stainless Steel Sheets & Plates (304 / 316L)",
    sector: "steel",
    sectorLabel: "Steel & Metals",
    mode: "Export / Import",
    hsCode: "HS 7219.33",
    route: "Mundra / Nhava Sheva -> EU, USA, Turkey & UAE",
    incoterms: "FOB / CIF",
    packaging: "PVC-Coated Wooden Pallets / Crates",
    summary: "2B, BA, and No.4 brushed finish stainless sheets for food, pharma, and architectural fabrication."
  },
  {
    id: "ST-05",
    name: "Seamless & ERW Carbon / Alloy Steel Pipes",
    sector: "steel",
    sectorLabel: "Steel & Metals",
    mode: "Export / Import",
    hsCode: "HS 7304.19",
    route: "Nhava Sheva / Mundra -> Saudi Arabia, Qatar & USA",
    incoterms: "FOB / CIF",
    packaging: "Hexagonal Strapped Bundles with End Caps",
    summary: "API 5L / ASTM A106 Grade B line pipes for oil, gas, water, and structural infrastructure."
  },
  {
    id: "ST-06",
    name: "Structural Steel Angles, Channels & H-Beams",
    sector: "steel",
    sectorLabel: "Steel & Metals",
    mode: "Export",
    hsCode: "HS 7216.33",
    route: "Vizag / Kolkata -> Middle East & East Africa",
    incoterms: "FOB / CFR",
    packaging: "6m / 12m Steel-Strapped Mill Bundles",
    summary: "ISMB, UPN, and equal/unequal structural sections for bridges, warehouses, and towers."
  },
  {
    id: "ST-07",
    name: "Primary Aluminum Ingots & Wire Rods (EC Grade)",
    sector: "steel",
    sectorLabel: "Steel & Metals",
    mode: "Export / Import",
    hsCode: "HS 7601.10",
    route: "Paradip / GCC Ports -> Global Cable & Foundry Buyers",
    incoterms: "FOB / CIF",
    packaging: "1 MT Strapped Ingot Bundles / Coils",
    summary: "99.7% min purity P1020 aluminum ingots and electrical conductor wire rods."
  },
  {
    id: "ST-08",
    name: "Ductile Iron (DI) Pipes & Municipal Castings",
    sector: "steel",
    sectorLabel: "Steel & Metals",
    mode: "Export",
    hsCode: "HS 7303.00",
    route: "Kolkata / Mundra -> GCC, North Africa & Europe",
    incoterms: "FOB / CIF",
    packaging: "Containerized / Break-Bulk Nested",
    summary: "EN 545 / ISO 2531 cement-mortar lined ductile iron pipes and manhole covers."
  },
  {
    id: "ST-09",
    name: "High-Tensile Steel Wire Rods & Fasteners",
    sector: "steel",
    sectorLabel: "Steel & Metals",
    mode: "Export / Import",
    hsCode: "HS 7318.15",
    route: "Nhava Sheva / Chennai -> Germany, USA & UAE",
    incoterms: "FOB / CIF",
    packaging: "25kg Cartons on Heat-Treated Pallets",
    summary: "DIN/ASTM Grade 8.8 & 10.9 hex bolts, stud bolts, nuts, and wire rod coils."
  },

  // --- 4. OILS & ENERGY (9 Products) ---
  {
    id: "OL-01",
    name: "Refined Sunflower & Soybean Edible Oil",
    sector: "oil",
    sectorLabel: "Oils & Energy",
    mode: "Export / Import",
    hsCode: "HS 1512.19",
    route: "Black Sea / South America / Mundra -> Middle East & Africa",
    incoterms: "CIF / CFR",
    packaging: "1L–5L PET Bottles, 20L Jerrycans & Flexitanks",
    summary: "Winterized, deodorized edible vegetable oils packed for retail and foodservice."
  },
  {
    id: "OL-02",
    name: "RBD Palm Olein & Crude Palm Oil",
    sector: "oil",
    sectorLabel: "Oils & Energy",
    mode: "Import",
    hsCode: "HS 1511.90",
    route: "Malaysia & Indonesia -> Chennai, Krishnapatnam & Kandla",
    incoterms: "CIF / CFR",
    packaging: "Flexitanks / Bulk Parcel Tankers",
    summary: "RSPO-certified refined palm olein and crude palm oil for food and oleochemical plants."
  },
  {
    id: "OL-03",
    name: "Commercial & Cold-Pressed Castor Oil (FSG / BSS)",
    sector: "oil",
    sectorLabel: "Oils & Energy",
    mode: "Export",
    hsCode: "HS 1515.30",
    route: "Kandla / Mundra -> China, EU, USA & Japan",
    incoterms: "FOB / CIF",
    packaging: "200kg MS/HDPE Drums, IBC Totes & ISO Tanks",
    summary: "First Special Grade (FSG) and Pale Pressed Grade castor oil for pharmaceuticals and polymers."
  },
  {
    id: "OL-04",
    name: "Virgin Coconut Oil & Refined Groundnut Oil",
    sector: "oil",
    sectorLabel: "Oils & Energy",
    mode: "Export",
    hsCode: "HS 1513.19",
    route: "Tuticorin / Cochin -> USA, UK, UAE & Singapore",
    incoterms: "FOB / CIF",
    packaging: "Food-Grade Drums, Jerrycans & Retail Jars",
    summary: "Cold-extracted virgin coconut oil and filtered peanut oil with full lab analysis."
  },
  {
    id: "OL-05",
    name: "Group I & Group II Virgin Base Oils (SN150 / SN500)",
    sector: "oil",
    sectorLabel: "Oils & Energy",
    mode: "Export / Import",
    hsCode: "HS 2710.19",
    route: "UAE / Korea / Mundra -> South Asia & East Africa",
    incoterms: "CFR / CIF",
    packaging: "208L Steel Drums & 22 MT Flexitanks",
    summary: "High-viscosity-index base stocks for automotive and industrial lubricant blenders."
  },
  {
    id: "OL-06",
    name: "Automotive & Industrial Synthetic Lubricants",
    sector: "oil",
    sectorLabel: "Oils & Energy",
    mode: "Export",
    hsCode: "HS 2710.19",
    route: "Nhava Sheva / Jebel Ali -> Africa, GCC & South Asia",
    incoterms: "FOB / CIF",
    packaging: "1L, 4L, 20L Pails & 208L Drums",
    summary: "API-certified diesel engine oils, hydraulic fluids (AW46/68), and gear lubricants."
  },
  {
    id: "OL-07",
    name: "Paving Grade Bitumen (60/70 & 80/100)",
    sector: "oil",
    sectorLabel: "Oils & Energy",
    mode: "Export / Import",
    hsCode: "HS 2713.20",
    route: "GCC Hubs -> India, East Africa & Southeast Asia",
    incoterms: "CFR / CIF",
    packaging: "New Steel Drums & Jumbo Bitubags",
    summary: "Penetration-grade road construction bitumen tested for softening point and ductility."
  },
  {
    id: "OL-08",
    name: "White Mineral Oil & Petroleum Jelly (Pharma/Cosmetic)",
    sector: "oil",
    sectorLabel: "Oils & Energy",
    mode: "Export",
    hsCode: "HS 2712.10",
    route: "Nhava Sheva / Mundra -> EU, USA, LATAM & ASEAN",
    incoterms: "FOB / CIF",
    packaging: "175kg/180kg HDPE & Epoxy-Lined Drums",
    summary: "USP/BP grade light and heavy liquid paraffin and snow-white petroleum jelly."
  },
  {
    id: "OL-09",
    name: "Calcined Petroleum Coke (CPC) & Industrial Fuels",
    sector: "oil",
    sectorLabel: "Oils & Energy",
    mode: "Export / Import",
    hsCode: "HS 2713.12",
    route: "Paradip / Kandla -> Middle East & Aluminum Smelters",
    incoterms: "FOB / CFR",
    packaging: "1 MT Jumbo Bags / Bulk Vessels",
    summary: "Low-sulfur calcined petroleum coke for anode production and metallurgical applications."
  },

  // --- 5. INDUSTRIAL CHEMICALS (9 Products) ---
  {
    id: "CH-01",
    name: "Caustic Soda Flakes & Pearls (99% Min NaOH)",
    sector: "chemical",
    sectorLabel: "Chemicals",
    mode: "Export / Import",
    hsCode: "HS 2815.11",
    route: "Mundra / Dahej -> Africa, Middle East & Southeast Asia",
    incoterms: "FOB / CIF",
    packaging: "25kg 3-Ply PP/PE Bags on Shrink-Wrapped Pallets",
    summary: "Membrane-grade sodium hydroxide flakes for alumina, textiles, soap, and water treatment."
  },
  {
    id: "CH-02",
    name: "Dense & Light Soda Ash (Sodium Carbonate 99.2%)",
    sector: "chemical",
    sectorLabel: "Chemicals",
    mode: "Export / Import",
    hsCode: "HS 2836.20",
    route: "Pipavav / Mundra -> GCC, East Africa & South Asia",
    incoterms: "FOB / CIF",
    packaging: "50kg PP Bags / 1000kg Jumbo Bags",
    summary: "Low-chloride dense soda ash for float glass manufacturing and detergent plants."
  },
  {
    id: "CH-03",
    name: "Rutile & Anatase Titanium Dioxide (TiO2)",
    sector: "chemical",
    sectorLabel: "Chemicals",
    mode: "Export / Import",
    hsCode: "HS 3206.11",
    route: "China / EU / India -> Global Paint & Polymer Plants",
    incoterms: "CIF / FOB",
    packaging: "25kg Paper-Plastic Composite Bags",
    summary: "High-opacity chloride and sulfate process TiO2 pigments for coatings, plastics, and inks."
  },
  {
    id: "CH-04",
    name: "Citric Acid Monohydrate & Anhydrous (Food/Pharma)",
    sector: "chemical",
    sectorLabel: "Chemicals",
    mode: "Import / Export",
    hsCode: "HS 2918.14",
    route: "Global Hubs -> Beverage, Pharma & Cleaning Formulators",
    incoterms: "CIF / FOB",
    packaging: "25kg Kraft Bags with PE Liner",
    summary: "BP/USP/FCC compliant crystalline citric acid with full COA and batch traceability."
  },
  {
    id: "CH-05",
    name: "Hydrogen Peroxide (35% / 50% Industrial Grade)",
    sector: "chemical",
    sectorLabel: "Chemicals",
    mode: "Export / Import",
    hsCode: "HS 2847.00",
    route: "Nhava Sheva / Mundra -> Middle East & Africa",
    incoterms: "FOB / CIF",
    packaging: "30kg/35kg Vented HDPE Carboys & IBC Totes",
    summary: "Stabilized H2O2 for pulp and paper bleaching, textile processing, and effluent treatment."
  },
  {
    id: "CH-06",
    name: "Suspension PVC Resin (K65 / K67) & HDPE Granules",
    sector: "chemical",
    sectorLabel: "Chemicals",
    mode: "Import / Export",
    hsCode: "HS 3904.10",
    route: "GCC / USA / East Asia -> Pipe & Packaging Extruders",
    incoterms: "CIF / CFR",
    packaging: "25kg Valve Bags / 1.25 MT Octabins",
    summary: "Prime extrusion and injection-molding polymer resins for pipes, profiles, and blow molding."
  },
  {
    id: "CH-07",
    name: "Poly Aluminium Chloride (PAC) & Water Treatment Chemicals",
    sector: "chemical",
    sectorLabel: "Chemicals",
    mode: "Export",
    hsCode: "HS 2827.32",
    route: "Mundra / Nhava Sheva -> GCC, Africa & ASEAN",
    incoterms: "FOB / CIF",
    packaging: "25kg PP Bags (Spray-Dried Yellow/White Powder)",
    summary: "30% Al2O3 high-basicity PAC coagulant for municipal potable water and industrial wastewater."
  },
  {
    id: "CH-08",
    name: "Reactive, Vat & Disperse Textile Dyes",
    sector: "chemical",
    sectorLabel: "Chemicals",
    mode: "Export",
    hsCode: "HS 3204.16",
    route: "Nhava Sheva / Mundra -> Bangladesh, Turkey, Vietnam & Brazil",
    incoterms: "FOB / CIF",
    packaging: "25kg HDPE Drums / Cartons",
    summary: "ZDHC-compliant high-exhaustion reactive dyes for cotton and disperse dyes for polyester."
  },
  {
    id: "CH-09",
    name: "Sulfuric Acid, Phosphoric Acid & Specialty Solvents",
    sector: "chemical",
    sectorLabel: "Chemicals",
    mode: "Export / Import",
    hsCode: "HS 2809.20",
    route: "Mundra / Tuticorin -> Fertilizer & Chemical Processors",
    incoterms: "FOB / CFR",
    packaging: "ISO Tanks / UN-Certified
      summary: "Industrial and technical-grade acids and solvents handled under strict IMDG documentation."
  },

  // --- 6. ENGINEERING & PACKAGING (8 Products) ---
  {
    id: "EN-01",
    name: "CNC Machined Automotive & Hydraulic Components",
    sector: "engineering",
    sectorLabel: "Engineering & Packaging",
    mode: "Export",
    hsCode: "HS 8708.99",
    route: "Chennai / Nhava Sheva -> Germany, USA & Mexico",
    incoterms: "FOB / DDP",
    packaging: "VCI Rust-Protected Wooden Crates",
    summary: "Precision-turned ferrous and aluminum components produced to customer CAD tolerances."
  },
  {
    id: "EN-02",
    name: "Industrial Gate, Globe, Ball & Butterfly Valves",
    sector: "engineering",
    sectorLabel: "Engineering & Packaging",
    mode: "Export",
    hsCode: "HS 8481.80",
    route: "Nhava Sheva / Mundra -> UAE, Saudi Arabia & Europe",
    incoterms: "FOB / CIF",
    packaging: "Fumigated Plywood Cases (ISPM-15)",
    summary: "API 600 / ASME Class 150–600 cast steel and stainless steel valves hydro-tested before dispatch."
  },
  {
    id: "EN-03",
    name: "Galvanized Solar Module Mounting Structures",
    sector: "engineering",
    sectorLabel: "Engineering & Packaging",
    mode: "Export",
    hsCode: "HS 7308.90",
    route: "Mundra / Chennai -> Middle East, Africa & Australia",
    incoterms: "FOB / CIF",
    packaging: "Pre-Punched Bundled Profiles with Fastener Kits",
    summary: "Hot-dip galvanized (80+ microns) ground-mount and rooftop solar racking systems."
  },
  {
    id: "EN-04",
    name: "Submersible Pumps & IE3 Industrial Electric Motors",
    sector: "engineering",
    sectorLabel: "Engineering & Packaging",
    mode: "Export",
    hsCode: "HS 8413.70",
    route: "Tuticorin / Chennai -> Africa, Middle East & South Asia",
    incoterms: "FOB / CIF",
    packaging: "Export Wooden Crates with Test Certificates",
    summary: "Stainless-steel borewell pumps and high-efficiency three-phase induction motors."
  },
  {
    id: "EN-05",
    name: "FIBC Bulk Jumbo Bags (Type A, B, C & Food Grade)",
    sector: "engineering",
    sectorLabel: "Engineering & Packaging",
    mode: "Export",
    hsCode: "HS 6305.32",
    route: "Mundra / Nhava Sheva -> EU, USA, UK & Australia",
    incoterms: "FOB / CIF",
    packaging: "Compressed Bales / Palletized Units",
    summary: "500kg–2000kg SWL UV-stabilized polypropylene bulk bags with 5:1 and 6:1 safety factors."
  },
  {
    id: "EN-06",
    name: "BOPP, BOPET & Cast Stretch Packaging Films",
    sector: "engineering",
    sectorLabel: "Engineering & Packaging",
    mode: "Export / Import",
    hsCode: "HS 3920.20",
    route: "Nhava Sheva / Mundra -> Europe, North America & GCC",
    incoterms: "FOB / CIF",
    packaging: "Suspended Core Rolls on Export Pallets",
    summary: "Heat-sealable, metallized, and matte barrier films for flexible food and industrial packaging."
  },
  {
    id: "EN-07",
    name: "High-Voltage Porcelain & Polymer Insulators",
    sector: "engineering",
    sectorLabel: "Engineering & Packaging",
    mode: "Export",
    hsCode: "HS 8546.20",
    route: "Mundra / Kolkata -> Power Utilities in Africa & LATAM",
    incoterms: "FOB / CIF",
    packaging: "Reinforced Export Wooden Crates",
    summary: "IEC-tested disc, pin, and silicone composite insulators up to 400kV transmission lines."
  },
  {
    id: "EN-08",
    name: "Heavy-Duty Corrugated Export Boxes & Kraft Liners",
    sector: "engineering",
    sectorLabel: "Engineering & Packaging",
    mode: "Export / Import",
    hsCode: "HS 4819.10",
    route: "Chennai / Mundra -> GCC & Regional Manufacturing Hubs",
    incoterms: "FOB / CIF",
    packaging: "Strapped Flat Bundles on Pallets",
    summary: "5-ply and 7-ply high-ECT moisture-resistant shipping cartons and virgin kraft liner rolls."
  }
];

const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const sectorButtons = document.querySelectorAll("#sectorFilters .filter-btn");
const sectorJumpCards = document.querySelectorAll(".sector-jump");
const modeFilter = document.getElementById("modeFilter");
const productSearch = document.getElementById("productSearch");
const resultsCount = document.getElementById("resultsCount");
const resetFiltersBtn = document.getElementById("resetFilters");

const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
const inquiryForm = document.getElementById("inquiryForm");
const laneDetailsInput = document.getElementById("laneDetails");
const tradeTypeSelect = document.getElementById("tradeType");
const formSuccess = document.getElementById("formSuccess");
const yearEl = document.getElementById("year");

let activeSector = "all";
let activeMode = "all";
let searchQuery = "";

function renderProducts() {
  const query = searchQuery.trim().toLowerCase();

  const filtered = TRADE_PRODUCTS.filter((item) => {
    const matchesSector = activeSector === "all" || item.sector === activeSector;
    const matchesMode =
      activeMode === "all" ||
      item.mode === activeMode ||
      (activeMode !== "Export / Import" && item.mode.includes(activeMode));
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.sectorLabel.toLowerCase().includes(query) ||
      item.hsCode.toLowerCase().includes(query) ||
      item.route.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query) ||
      item.incoterms.toLowerCase().includes(query);

    return matchesSector && matchesMode && matchesQuery;
  });

  resultsCount.textContent = `Showing ${filtered.length} of ${TRADE_PRODUCTS.length} product lines`;
  productGrid.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div>
        <div class="product-meta">
          <span class="badge-sector">${item.sectorLabel}</span>
          <span class="badge-hs">${item.hsCode} &bull; ${item.mode}</span>
        </div>
        <div class="product-route">${item.route}</div>
        <h3>${item.name}</h3>
        <p>${item.summary}</p>
      </div>
      <div>
        <div class="product-specs">
          <span>Terms: <strong>${item.incoterms}</strong></span>
          <span>Pack: ${item.packaging}</span>
        </div>
        <button type="button" class="quote-btn" data-product="${item.name}" data-hs="${item.hsCode}" data-mode="${item.mode}">
          Request Quote for This Product
        </button>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

// One-click prefill from any product card into the Inquiry Form
productGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".quote-btn");
  if (!btn) return;

  const prodName = btn.dataset.product;
  const hs = btn.dataset.hs;
  const mode = btn.dataset.mode;

  if (mode.includes("Import") && !mode.includes("Export")) {
    tradeTypeSelect.value = "Import Supply Inquiry";
  } else {
    tradeTypeSelect.value = "Export Purchase Inquiry";
  }

  laneDetailsInput.value = `Product: ${prodName} (${hs}) — Please share FOB/CIF pricing, MOQ, and lead time to destination port: `;
  document.getElementById("inquiry").scrollIntoView({ behavior: "smooth" });
  laneDetailsInput.focus();
});

function setSectorFilter(sector) {
  activeSector = sector;
  sectorButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.sector === sector);
  });
  renderProducts();
}

sectorButtons.forEach((btn) => {
  btn.addEventListener("click", () => setSectorFilter(btn.dataset.sector));
});

sectorJumpCards.forEach((card) => {
  card.addEventListener("click", () => {
    setSectorFilter(card.dataset.sector);
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });
});

modeFilter.addEventListener("change", (e) => {
  activeMode = e.target.value;
  renderProducts();
});

productSearch.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

resetFiltersBtn.addEventListener("click", () => {
  activeSector = "all";
  activeMode = "all";
  searchQuery = "";
  modeFilter.value = "all";
  productSearch.value = "";
  setSectorFilter("all");
});

// Mobile Navigation Toggle
navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Form Validation & Confirmation
function setError(id, message) {
  const el = document.getElementById(id);
  if (el) el.textContent = message;
}

inquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formSuccess.hidden = true;

  const name = document.getElementById("clientName").value.trim();
  const company = document.getElementById("companyName").value.trim();
  const email = document.getElementById("clientEmail").value.trim();
  const tradeType = tradeTypeSelect.value;
  const details = laneDetailsInput.value.trim();

  setError("nameError", "");
  setError("companyError", "");
  setError("emailError", "");
  setError("detailsError", "");

  let isValid = true;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name) {
    setError("nameError", "Please enter your name.");
    isValid = false;
  }
  if (!company) {
    setError("companyError", "Please enter your company or business name.");
    isValid = false;
  }
  if (!email || !emailPattern.test(email)) {
    setError("emailError", "Please enter a valid business email address.");
    isValid = false;
  }
  if (details.length < 15) {
    setError("detailsError", "Please include product, destination port, and volume details (at least 15 characters).");
    isValid = false;
  }

  if (!isValid) return;

  formSuccess.hidden = false;
  formSuccess.innerHTML = `
    <strong>Inquiry Logged:</strong> Thank you, <strong>${name}</strong> (${company}).
    Your <strong>${tradeType}</strong> request has been queued for the Aurevion Global Trading desk.
  `;
  inquiryForm.reset();
});

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

renderProducts();
