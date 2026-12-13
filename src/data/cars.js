// Sample car data. Prices are per day in Pakistani Rupees (demo values).
// All cars are based at DriveEase branches in Lahore.
// Photos: real photographs from Wikimedia Commons (CC BY / CC BY-SA).

const cars = [
  {
    id: "v01",
    brand: "Suzuki",
    model: "Swift GLX",
    year: 2024,
    category: "Economy",
    price: 5500,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    location: "Gulberg III",
    rating: 4.5,
    available: true,
    description: "Nimble, fuel-efficient and easy to park — the Swift is the smart pick for city errands and short trips around town.",
    features: [
      "Apple CarPlay",
      "Rear camera",
      "Push start",
      "Bluetooth"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Suzuki_Swift_(2024)_hybrid_DSC_7922.jpg/960px-Suzuki_Swift_(2024)_hybrid_DSC_7922.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Suzuki_Swift_(2024)_hybrid_DSC_7922.jpg/1280px-Suzuki_Swift_(2024)_hybrid_DSC_7922.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Suzuki_Swift_(2024)_hybrid_IMG_8936.jpg/1280px-Suzuki_Swift_(2024)_hybrid_IMG_8936.jpg"
    ]
  },
  {
    id: "v02",
    brand: "Toyota",
    model: "Yaris ATIV",
    year: 2023,
    category: "Economy",
    price: 6500,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    location: "Allama Iqbal Intl. Airport",
    rating: 4.4,
    available: true,
    description: "A comfortable compact sedan with a roomy boot and Toyota reliability — ideal for business travel on a budget.",
    features: [
      "Cruise control",
      "Bluetooth",
      "Rear AC vents",
      "ABS"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/2019_Toyota_Yaris_ATIV_1.2_S%2B_Sedans_(28-01-2020)_01.jpg/960px-2019_Toyota_Yaris_ATIV_1.2_S%2B_Sedans_(28-01-2020)_01.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/2019_Toyota_Yaris_ATIV_1.2_S%2B_Sedans_(28-01-2020)_01.jpg/1280px-2019_Toyota_Yaris_ATIV_1.2_S%2B_Sedans_(28-01-2020)_01.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/2019_Toyota_Yaris_ATIV_1.2_S%2B_Sedans_(28-01-2020)_02.jpg/1280px-2019_Toyota_Yaris_ATIV_1.2_S%2B_Sedans_(28-01-2020)_02.jpg"
    ]
  },
  {
    id: "v03",
    brand: "Honda",
    model: "City Aspire",
    year: 2024,
    category: "Economy",
    price: 7000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    location: "Johar Town",
    rating: 4.6,
    available: true,
    description: "Refined, quiet and surprisingly spacious. The City Aspire makes long highway runs feel effortless.",
    features: [
      "Paddle shifters",
      "Touchscreen",
      "Rear camera",
      "Keyless entry"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Honda_City_GN2_1.5_RS_Platinum_White_Pearl_-_front.jpg/960px-Honda_City_GN2_1.5_RS_Platinum_White_Pearl_-_front.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Honda_City_GN2_1.5_RS_Platinum_White_Pearl_-_front.jpg/1280px-Honda_City_GN2_1.5_RS_Platinum_White_Pearl_-_front.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Honda_City_GN2_1.5_RS_Platinum_White_Pearl_-_rear.jpg/1280px-Honda_City_GN2_1.5_RS_Platinum_White_Pearl_-_rear.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/0_Honda_City_(7th_generation)_sedan.jpg/1280px-0_Honda_City_(7th_generation)_sedan.jpg"
    ]
  },
  {
    id: "v04",
    brand: "Kia",
    model: "Picanto",
    year: 2023,
    category: "Economy",
    price: 4800,
    transmission: "Manual",
    fuel: "Petrol",
    seats: 4,
    location: "Bahria Town",
    rating: 4.2,
    available: true,
    description: "Our most affordable ride. Compact, easy to park in Liberty or Anarkali, and perfect for solo travellers or couples.",
    features: [
      "Bluetooth",
      "Power windows",
      "ABS"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/2018_Kia_Picanto_3_Automatic_1.2_Front.jpg/960px-2018_Kia_Picanto_3_Automatic_1.2_Front.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/2018_Kia_Picanto_3_Automatic_1.2_Front.jpg/1280px-2018_Kia_Picanto_3_Automatic_1.2_Front.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/2017_Kia_Picanto_GT-Line_S_1.2_Rear.jpg/1280px-2017_Kia_Picanto_GT-Line_S_1.2_Rear.jpg"
    ]
  },
  {
    id: "v05",
    brand: "Toyota",
    model: "Corolla Altis Grande",
    year: 2024,
    category: "Sedan",
    price: 9500,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    location: "Allama Iqbal Intl. Airport",
    rating: 4.7,
    available: true,
    description: "The country's favourite sedan, in top Grande trim — leather seats, sunroof and a smooth CVT.",
    features: [
      "Sunroof",
      "Leather seats",
      "Cruise control",
      "Rear camera"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/2019_Toyota_Corolla_Altis_(front).jpg/960px-2019_Toyota_Corolla_Altis_(front).jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/2019_Toyota_Corolla_Altis_(front).jpg/1280px-2019_Toyota_Corolla_Altis_(front).jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/2019_Toyota_Corolla_Altis_(rear).jpg/1280px-2019_Toyota_Corolla_Altis_(rear).jpg"
    ]
  },
  {
    id: "v06",
    brand: "Honda",
    model: "Civic RS Turbo",
    year: 2024,
    category: "Sedan",
    price: 12500,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    location: "DHA Phase 5",
    rating: 4.8,
    available: true,
    description: "Sharp styling meets turbocharged punch. The Civic RS brings a sporty edge to everyday driving.",
    features: [
      "Honda Sensing",
      "Wireless charging",
      "Bose audio",
      "Sunroof"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/2022_Honda_Civic_RS_1.5_FE1_(20220317)_02.jpg/960px-2022_Honda_Civic_RS_1.5_FE1_(20220317)_02.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/2022_Honda_Civic_RS_1.5_FE1_(20220317)_02.jpg/1280px-2022_Honda_Civic_RS_1.5_FE1_(20220317)_02.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/2021_Honda_Civic_RS_sedan_(Indonesia)_interior.jpg/1280px-2021_Honda_Civic_RS_sedan_(Indonesia)_interior.jpg"
    ]
  },
  {
    id: "v07",
    brand: "Hyundai",
    model: "Elantra Hybrid",
    year: 2024,
    category: "Sedan",
    price: 11000,
    transmission: "Automatic",
    fuel: "Hybrid",
    seats: 5,
    location: "Model Town",
    rating: 4.6,
    available: true,
    description: "Exceptional fuel economy with a modern cabin. Glide through city traffic silently on electric power.",
    features: [
      "Digital cluster",
      "Lane keep assist",
      "Ventilated seats",
      "Smart key"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/2021_Hyundai_Elantra_Limited_in_Quartz_White,_front_right.jpg/960px-2021_Hyundai_Elantra_Limited_in_Quartz_White,_front_right.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/2021_Hyundai_Elantra_Limited_in_Quartz_White,_front_right.jpg/1280px-2021_Hyundai_Elantra_Limited_in_Quartz_White,_front_right.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/2020_Beijing-Hyundai_Elantra_(rear).jpg/1280px-2020_Beijing-Hyundai_Elantra_(rear).jpg"
    ]
  },
  {
    id: "v08",
    brand: "Changan",
    model: "Alsvin Lumiere",
    year: 2023,
    category: "Sedan",
    price: 8000,
    transmission: "Manual",
    fuel: "Petrol",
    seats: 5,
    location: "Cantt (Fortress Stadium)",
    rating: 4.1,
    available: false,
    description: "Feature-packed and practical, the Alsvin offers excellent value for family trips.",
    features: [
      "Sunroof",
      "Touchscreen",
      "Rear camera"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Chang'an_Alsvin_Sedan_Shishi_01_2022-04-23.jpg/960px-Chang'an_Alsvin_Sedan_Shishi_01_2022-04-23.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Chang'an_Alsvin_Sedan_Shishi_01_2022-04-23.jpg/1280px-Chang'an_Alsvin_Sedan_Shishi_01_2022-04-23.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Chang'an_Alsvin_Sedan_Sanming_01_2022-07-21.jpg/1280px-Chang'an_Alsvin_Sedan_Sanming_01_2022-07-21.jpg"
    ]
  },
  {
    id: "v09",
    brand: "Toyota",
    model: "Fortuner Legender",
    year: 2024,
    category: "SUV",
    price: 24000,
    transmission: "Automatic",
    fuel: "Diesel",
    seats: 7,
    location: "Model Town",
    rating: 4.8,
    available: true,
    description: "A rugged 7-seater that is just as composed on Lahore's Ring Road as on the M-2 heading north.",
    features: [
      "4x4",
      "7 seats",
      "Hill descent control",
      "Power tailgate"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Toyota_Fortuner_GUN156_Legender_2.8_LTD_4x4_Platinum_White_Pearl_x_Attitude_Black_Mica.jpg/960px-Toyota_Fortuner_GUN156_Legender_2.8_LTD_4x4_Platinum_White_Pearl_x_Attitude_Black_Mica.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Toyota_Fortuner_GUN156_Legender_2.8_LTD_4x4_Platinum_White_Pearl_x_Attitude_Black_Mica.jpg/1280px-Toyota_Fortuner_GUN156_Legender_2.8_LTD_4x4_Platinum_White_Pearl_x_Attitude_Black_Mica.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/2020_Toyota_Fortuner_2.8_Legender_4WD.jpg/1280px-2020_Toyota_Fortuner_2.8_Legender_4WD.jpg"
    ]
  },
  {
    id: "v10",
    brand: "Kia",
    model: "Sportage AWD",
    year: 2024,
    category: "SUV",
    price: 16500,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    location: "Gulberg III",
    rating: 4.7,
    available: true,
    description: "Stylish crossover with all-wheel drive, a panoramic roof and plenty of room for the whole family.",
    features: [
      "AWD",
      "Panoramic roof",
      "Apple CarPlay",
      "Rear camera"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Kia_Sportage_(NQ5)_1X7A0326_(edited).jpg/960px-Kia_Sportage_(NQ5)_1X7A0326_(edited).jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Kia_Sportage_(NQ5)_1X7A0326_(edited).jpg/1280px-Kia_Sportage_(NQ5)_1X7A0326_(edited).jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/2023_Kia_Sportage_(NQ5)_in_White,_rear_right.jpg/1280px-2023_Kia_Sportage_(NQ5)_in_White,_rear_right.jpg"
    ]
  },
  {
    id: "v11",
    brand: "Hyundai",
    model: "Tucson Ultimate",
    year: 2023,
    category: "SUV",
    price: 17500,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    location: "Bahria Town",
    rating: 4.6,
    available: true,
    description: "Bold design and generous equipment. The Tucson is a confident companion for long road trips.",
    features: [
      "Blind-spot monitor",
      "Heated seats",
      "Smart cruise",
      "Wireless charging"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Hyundai_Tucson_(NX4)_1X7A0424.jpg/960px-Hyundai_Tucson_(NX4)_1X7A0424.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Hyundai_Tucson_(NX4)_1X7A0424.jpg/1280px-Hyundai_Tucson_(NX4)_1X7A0424.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Hyundai_Tucson_(NX4)_IMG_3678.jpg/1280px-Hyundai_Tucson_(NX4)_IMG_3678.jpg"
    ]
  },
  {
    id: "v12",
    brand: "Toyota",
    model: "Land Cruiser V8",
    year: 2022,
    category: "SUV",
    price: 38000,
    transmission: "Automatic",
    fuel: "Diesel",
    seats: 7,
    location: "Johar Town",
    rating: 4.9,
    available: false,
    description: "Legendary go-anywhere capability with full-size luxury. Popular for VIP transfers and northern tours.",
    features: [
      "4x4",
      "Crawl control",
      "Cool box",
      "Premium audio"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/2014_Toyota_Land_Cruiser_200_VX_V8_in_Black,_front_right.jpg/960px-2014_Toyota_Land_Cruiser_200_VX_V8_in_Black,_front_right.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/2014_Toyota_Land_Cruiser_200_VX_V8_in_Black,_front_right.jpg/1280px-2014_Toyota_Land_Cruiser_200_VX_V8_in_Black,_front_right.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Toyota_Land_Cruiser_200_4.5_VX_V8_Black_-_rear.jpg/1280px-Toyota_Land_Cruiser_200_4.5_VX_V8_Black_-_rear.jpg"
    ]
  },
  {
    id: "v13",
    brand: "Mercedes-Benz",
    model: "E 200 AMG Line",
    year: 2024,
    category: "Luxury",
    price: 45000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    location: "DHA Phase 5",
    rating: 4.9,
    available: true,
    description: "Executive comfort, a dual-screen cockpit and serene ride quality — arrive in style for any occasion.",
    features: [
      "Burmester audio",
      "Ambient lighting",
      "Massage seats",
      "Driver assistance"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Mercedes-Benz_E_200_AVANTGARDE_(4AA-214050C)_front.jpg/960px-Mercedes-Benz_E_200_AVANTGARDE_(4AA-214050C)_front.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Mercedes-Benz_E_200_AVANTGARDE_(4AA-214050C)_front.jpg/1280px-Mercedes-Benz_E_200_AVANTGARDE_(4AA-214050C)_front.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Mercedes-Benz_E_200_AVANTGARDE_(4AA-214050C)_rear.jpg/1280px-Mercedes-Benz_E_200_AVANTGARDE_(4AA-214050C)_rear.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Mercedes-Benz_E_200_AVANTGARDE_(4AA-214050C)_interior.jpg/1280px-Mercedes-Benz_E_200_AVANTGARDE_(4AA-214050C)_interior.jpg"
    ]
  },
  {
    id: "v14",
    brand: "BMW",
    model: "530e M Sport",
    year: 2023,
    category: "Luxury",
    price: 48000,
    transmission: "Automatic",
    fuel: "Hybrid",
    seats: 5,
    location: "Model Town",
    rating: 4.8,
    available: true,
    description: "The sporty executive saloon. Plug-in hybrid efficiency with BMW's trademark driving dynamics.",
    features: [
      "Head-up display",
      "Gesture control",
      "Harman Kardon",
      "Parking assistant"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/BMW_G30_530e_LCI_M_Sport_Carbon_Black_Metallic_(1).jpg/960px-BMW_G30_530e_LCI_M_Sport_Carbon_Black_Metallic_(1).jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/BMW_G30_530e_LCI_M_Sport_Carbon_Black_Metallic_(1).jpg/1280px-BMW_G30_530e_LCI_M_Sport_Carbon_Black_Metallic_(1).jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/BMW_G30_530e_IMG_4327.jpg/1280px-BMW_G30_530e_IMG_4327.jpg"
    ]
  },
  {
    id: "v15",
    brand: "Audi",
    model: "A6 S line",
    year: 2023,
    category: "Luxury",
    price: 42000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    location: "Cantt (Fortress Stadium)",
    rating: 4.7,
    available: true,
    description: "Understated elegance with Matrix LED lights and a beautifully crafted interior.",
    features: [
      "Virtual cockpit",
      "Matrix LED",
      "Bang & Olufsen",
      "Quattro AWD"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Audi_A6_45_TFSI_Quattro_S_Line_C8_Florett_Silver_Metallic_(10).jpg/960px-Audi_A6_45_TFSI_Quattro_S_Line_C8_Florett_Silver_Metallic_(10).jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Audi_A6_45_TFSI_Quattro_S_Line_C8_Florett_Silver_Metallic_(10).jpg/1280px-Audi_A6_45_TFSI_Quattro_S_Line_C8_Florett_Silver_Metallic_(10).jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Audi_A6_40_TDI_S_Line_C8_Mythos_Black_Metallic_(2).jpg/1280px-Audi_A6_40_TDI_S_Line_C8_Mythos_Black_Metallic_(2).jpg"
    ]
  },
  {
    id: "v16",
    brand: "Range Rover",
    model: "Velar R-Dynamic",
    year: 2023,
    category: "Luxury",
    price: 60000,
    transmission: "Automatic",
    fuel: "Diesel",
    seats: 5,
    location: "Gulberg III",
    rating: 4.8,
    available: true,
    description: "Avant-garde luxury SUV with flush door handles, Touch Pro Duo and all-terrain composure.",
    features: [
      "Air suspension",
      "Meridian audio",
      "Terrain response",
      "Panoramic roof"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Range-Rover_Velar_R-Dynamic_front.jpg/960px-Range-Rover_Velar_R-Dynamic_front.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Range-Rover_Velar_R-Dynamic_front.jpg/1280px-Range-Rover_Velar_R-Dynamic_front.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/2017_Land_Rover_Range_Rover_Velar_R-Dynamic_HSE_3_2.0.jpg/1280px-2017_Land_Rover_Range_Rover_Velar_R-Dynamic_HSE_3_2.0.jpg"
    ]
  },
  {
    id: "v17",
    brand: "Porsche",
    model: "911 Carrera S",
    year: 2023,
    category: "Sports",
    price: 85000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 4,
    location: "DHA Phase 5",
    rating: 5,
    available: true,
    description: "The definitive sports car. 443 hp, rear-engined precision and an unforgettable soundtrack.",
    features: [
      "Sport Chrono",
      "PASM suspension",
      "Bose audio",
      "Launch control"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/2019_Porsche_911_Carrera_S_S-A_3.0_Front.jpg/960px-2019_Porsche_911_Carrera_S_S-A_3.0_Front.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/2019_Porsche_911_Carrera_S_S-A_3.0_Front.jpg/1280px-2019_Porsche_911_Carrera_S_S-A_3.0_Front.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/2019_Porsche_911_Carrera_S_S-A_3.0_Rear.jpg/1280px-2019_Porsche_911_Carrera_S_S-A_3.0_Rear.jpg"
    ]
  },
  {
    id: "v18",
    brand: "Ford",
    model: "Mustang GT",
    year: 2022,
    category: "Sports",
    price: 55000,
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 4,
    location: "Bahria Town",
    rating: 4.8,
    available: true,
    description: "Iconic American muscle. Turn heads at weddings, photo shoots or a weekend coastal drive.",
    features: [
      "Track apps",
      "Active exhaust",
      "Digital cluster",
      "Launch control"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/2019_Ford_Mustang_GT_5.0_facelift_Front.jpg/960px-2019_Ford_Mustang_GT_5.0_facelift_Front.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/2019_Ford_Mustang_GT_5.0_facelift_Front.jpg/1280px-2019_Ford_Mustang_GT_5.0_facelift_Front.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/2019_Ford_Mustang_GT_5.0_facelift_Rear.jpg/1280px-2019_Ford_Mustang_GT_5.0_facelift_Rear.jpg"
    ]
  },
  {
    id: "v19",
    brand: "Toyota",
    model: "GR86",
    year: 2023,
    category: "Sports",
    price: 32000,
    transmission: "Manual",
    fuel: "Petrol",
    seats: 4,
    location: "Johar Town",
    rating: 4.7,
    available: true,
    description: "Lightweight, rear-wheel drive and pure fun — the enthusiast's choice with a crisp 6-speed manual.",
    features: [
      "Limited-slip diff",
      "Sport seats",
      "Track mode",
      "Apple CarPlay"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Toyota_GR86_RZ_(3BA-ZN8-A2E8)_front.jpg/960px-Toyota_GR86_RZ_(3BA-ZN8-A2E8)_front.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Toyota_GR86_RZ_(3BA-ZN8-A2E8)_front.jpg/1280px-Toyota_GR86_RZ_(3BA-ZN8-A2E8)_front.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/2021-2022_Toyota_GR86_RZ_2.4_3BA-ZN8_(20220908).jpg/1280px-2021-2022_Toyota_GR86_RZ_2.4_3BA-ZN8_(20220908).jpg"
    ]
  },
  {
    id: "v20",
    brand: "Tesla",
    model: "Model 3 Long Range",
    year: 2024,
    category: "Electric",
    price: 26000,
    transmission: "Automatic",
    fuel: "Electric",
    seats: 5,
    location: "Gulberg III",
    rating: 4.9,
    available: true,
    description: "Minimalist, quick and silent. Over 500 km of range with Autopilot and over-the-air updates.",
    features: [
      "Autopilot",
      "Glass roof",
      "15\" touchscreen",
      "Supercharging"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/2023_Tesla_Model_3_Highland_Long_Range_AWD.jpg/960px-2023_Tesla_Model_3_Highland_Long_Range_AWD.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/2023_Tesla_Model_3_Highland_Long_Range_AWD.jpg/1280px-2023_Tesla_Model_3_Highland_Long_Range_AWD.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/2024_Tesla_Model_3_Highland_Performance_AWD_(Rear).jpg/1280px-2024_Tesla_Model_3_Highland_Performance_AWD_(Rear).jpg"
    ]
  },
  {
    id: "v21",
    brand: "BYD",
    model: "Atto 3",
    year: 2024,
    category: "Electric",
    price: 15000,
    transmission: "Automatic",
    fuel: "Electric",
    seats: 5,
    location: "Cantt (Fortress Stadium)",
    rating: 4.5,
    available: true,
    description: "A practical electric crossover with a playful interior and impressive standard safety tech.",
    features: [
      "Rotating screen",
      "V2L power outlet",
      "Panoramic roof",
      "ADAS"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/BYD_Atto_3_1X7A6495.jpg/960px-BYD_Atto_3_1X7A6495.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/BYD_Atto_3_1X7A6495.jpg/1280px-BYD_Atto_3_1X7A6495.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/BYD_Atto_3_front-left.jpg/1280px-BYD_Atto_3_front-left.jpg"
    ]
  },
  {
    id: "v22",
    brand: "Hyundai",
    model: "Ioniq 5",
    year: 2023,
    category: "Electric",
    price: 22000,
    transmission: "Automatic",
    fuel: "Electric",
    seats: 5,
    location: "Model Town",
    rating: 4.8,
    available: true,
    description: "Retro-futuristic design with a lounge-like cabin and ultra-fast 800V charging.",
    features: [
      "800V fast charging",
      "Relaxation seats",
      "Augmented-reality HUD",
      "V2L"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Hyundai_Ioniq_5_IAA_2021_1X7A0189.jpg/960px-Hyundai_Ioniq_5_IAA_2021_1X7A0189.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Hyundai_Ioniq_5_IAA_2021_1X7A0189.jpg/1280px-Hyundai_Ioniq_5_IAA_2021_1X7A0189.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/2021_Hyundai_Ioniq_5_(France)_rear_view.jpg/1280px-2021_Hyundai_Ioniq_5_(France)_rear_view.jpg"
    ]
  },
  {
    id: "v23",
    brand: "Audi",
    model: "e-tron GT",
    year: 2023,
    category: "Electric",
    price: 70000,
    transmission: "Automatic",
    fuel: "Electric",
    seats: 4,
    location: "DHA Phase 5",
    rating: 4.9,
    available: false,
    description: "A four-door electric grand tourer with supercar acceleration and a sculpted silhouette.",
    features: [
      "Air suspension",
      "Matrix LED",
      "quattro AWD",
      "B&O audio"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/2022_Audi_e-tron_GT_in_White,_front_left_(NYIAS_2022).jpg/960px-2022_Audi_e-tron_GT_in_White,_front_left_(NYIAS_2022).jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/2022_Audi_e-tron_GT_in_White,_front_left_(NYIAS_2022).jpg/1280px-2022_Audi_e-tron_GT_in_White,_front_left_(NYIAS_2022).jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Audi_RS_e-tron_GT_quattro_(front_view).jpg/1280px-Audi_RS_e-tron_GT_quattro_(front_view).jpg"
    ]
  }

];

export default cars;
