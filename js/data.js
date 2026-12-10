/* Verdane Estates - listing data.
   To add a home, copy one entry below, change the fields and give it a new id.

   type : "house" | "condo" | "apartment"
   mode : "sale" | "rent"   (rent prices are per month)
   beds : 0 means studio
   sqm  : floor area, lot is the lot area (houses only)
   listed : how many days ago the listing went live
*/

window.VERDANE = {
  currency: { locale: "en-PH", code: "PHP", symbol: "₱" },

  listings: [
    {
      id: 1, type: "house", mode: "sale",
      title: "Garden house in Ayala Alabang", area: "Ayala Alabang", city: "Muntinlupa",
      price: 38500000, beds: 4, baths: 4, sqm: 320, lot: 450, listed: 3,
      description: "A bright two-storey home in a gated village, with a landscaped garden, a covered patio and a family room that opens to the lawn. The kitchen was renovated last year and the main bedroom has its own dressing room. Schools and the town center are a short drive away.",
      features: ["Garden", "3-car garage", "Gated village", "Maid's room"]
    },
    {
      id: 2, type: "house", mode: "sale",
      title: "Modern townhouse in Teachers Village", area: "Teachers Village", city: "Quezon City",
      price: 14800000, beds: 3, baths: 3, sqm: 165, lot: 110, listed: 6,
      description: "Three-storey townhouse with an open living area, a roof deck and two parking slots. The street is quiet, yet a five-minute walk from cafes, a wet market and the main road for jeepney and bus routes. Fixtures are new and the home is ready for move-in.",
      features: ["Roof deck", "2 parking slots", "Move-in ready"]
    },
    {
      id: 3, type: "house", mode: "sale",
      title: "Corner lot family home in BF Homes", area: "BF Homes", city: "Parañaque",
      price: 22000000, beds: 4, baths: 3, sqm: 260, lot: 300, listed: 12,
      description: "Corner-lot home with extra windows, a wide driveway and a ground-floor bedroom suited to parents or grandparents. The village has 24-hour security and a nearby park with a jogging path. The house was repainted recently and has a new roof.",
      features: ["Corner lot", "24-hour security", "New roof", "Ground-floor bedroom"]
    },
    {
      id: 4, type: "house", mode: "sale",
      title: "Hillside house with a ridge view", area: "Maharlika West", city: "Tagaytay",
      price: 12800000, beds: 3, baths: 2, sqm: 180, lot: 400, listed: 9,
      description: "A cool-weather retreat with a view of the ridge from the living room and a deck made for morning coffee. It works as a weekend home or a year-round base for remote work, with fiber internet already installed. The main restaurant strip is about 15 minutes away.",
      features: ["Ridge view", "Fiber internet", "Large deck", "Fireplace"]
    },
    {
      id: 5, type: "house", mode: "sale",
      title: "Renovated home in Kapitolyo", area: "Kapitolyo", city: "Pasig",
      price: 31000000, beds: 4, baths: 4, sqm: 280, lot: 220, listed: 2,
      description: "A walkable neighborhood known for its food scene. This rebuilt two-storey home has high ceilings, an open kitchen and a ground-floor studio room that works well as an office. Two covered parking slots are included.",
      features: ["Home office", "2 covered slots", "Open kitchen", "High ceilings"]
    },
    {
      id: 6, type: "house", mode: "rent",
      title: "Family house near schools in Banilad", area: "Banilad", city: "Cebu City",
      price: 85000, beds: 4, baths: 3, sqm: 240, lot: 320, listed: 5,
      description: "A quiet Banilad street, close to two international schools and a shopping center. Every bedroom has air conditioning, there is a small garden and space for three cars. Furnished or unfurnished on request, with a minimum lease of one year.",
      features: ["Furnishing optional", "Garden", "3-car parking", "Air-conditioned"]
    },
    {
      id: 7, type: "condo", mode: "sale",
      title: "Two-bedroom with a skyline view", area: "Bonifacio Global City", city: "Taguig",
      price: 18900000, beds: 2, baths: 2, sqm: 74, listed: 4,
      description: "A high-floor corner unit facing the skyline, with floor-to-ceiling windows and a balcony. The building has a pool, gym and co-working lounge, and the unit comes with one parking slot. Restaurants, offices and the park are all within walking distance.",
      features: ["Corner unit", "Balcony", "1 parking slot", "Pool and gym"]
    },
    {
      id: 8, type: "condo", mode: "sale",
      title: "Studio with a sleeping loft", area: "Poblacion", city: "Makati",
      price: 6200000, beds: 0, baths: 1, sqm: 28, listed: 8,
      description: "A compact studio set up for a single owner or as an investment unit. A fitted wardrobe, a kitchenette and a sleeping loft keep the space comfortable. The building is a few minutes from bars, cafes and the Makati business district.",
      features: ["Sleeping loft", "Fitted wardrobe", "Near business district"]
    },
    {
      id: 9, type: "condo", mode: "sale",
      title: "One-bedroom near Shaw Boulevard", area: "Shaw Boulevard", city: "Mandaluyong",
      price: 7400000, beds: 1, baths: 1, sqm: 36, listed: 15,
      description: "A quiet one-bedroom on a mid-level floor, a short walk from the MRT station. The building has a 24-hour concierge and a small lap pool. Association dues are lower than most in the area, and the unit is sold with its air conditioner and water heater.",
      features: ["Near MRT", "Concierge", "Lap pool", "Low dues"]
    },
    {
      id: 10, type: "condo", mode: "sale",
      title: "Two-bedroom near Cebu IT Park", area: "Lahug", city: "Cebu City",
      price: 9800000, beds: 2, baths: 2, sqm: 58, listed: 11,
      description: "A two-bedroom unit near Cebu IT Park, popular with remote workers and young families. The living room opens to a balcony, and the building offers a pool, a function room and covered parking. Restaurants and a grocery are across the street.",
      features: ["Balcony", "Covered parking", "Pool", "Near grocery"]
    },
    {
      id: 11, type: "condo", mode: "rent",
      title: "Furnished one-bedroom in BGC", area: "Bonifacio Global City", city: "Taguig",
      price: 45000, beds: 1, baths: 1, sqm: 42, listed: 1,
      description: "A fully furnished one-bedroom with a work desk, a fast fiber connection and access to the building pool and gym. Utilities are billed separately. Available immediately with a six-month minimum lease.",
      features: ["Fully furnished", "Fiber internet", "Pool and gym", "6-month lease"]
    },
    {
      id: 12, type: "condo", mode: "rent",
      title: "Two-bedroom at Ortigas Center", area: "Ortigas Center", city: "Pasig",
      price: 38000, beds: 2, baths: 1, sqm: 52, listed: 7,
      description: "A semi-furnished two-bedroom close to the offices and malls of Ortigas Center. Each bedroom has its own air conditioner, and the building has 24/7 security with a covered parking slot available to rent. A one-year lease is preferred.",
      features: ["Semi-furnished", "24/7 security", "Parking for rent"]
    },
    {
      id: 13, type: "apartment", mode: "rent",
      title: "Bright one-bedroom in Kamuning", area: "Kamuning", city: "Quezon City",
      price: 22000, beds: 1, baths: 1, sqm: 32, listed: 3,
      description: "A second-floor corner apartment with plenty of natural light and a small balcony. Water and a shared laundry area are included in the rent. A grocery, a clinic and jeepney routes are all within walking distance.",
      features: ["Corner unit", "Balcony", "Shared laundry", "Water included"]
    },
    {
      id: 14, type: "apartment", mode: "rent",
      title: "Furnished studio in Poblacion", area: "Poblacion", city: "Makati",
      price: 28000, beds: 0, baths: 1, sqm: 26, listed: 6,
      description: "A fully furnished studio in a four-storey walk-up, a few minutes from restaurants and the business district. It includes a kitchenette, a washer and weekly cleaning. Suited to one person on a short or flexible lease.",
      features: ["Fully furnished", "Weekly cleaning", "Washer", "Flexible lease"]
    },
    {
      id: 15, type: "apartment", mode: "rent",
      title: "Spacious two-bedroom in Addition Hills", area: "Addition Hills", city: "Mandaluyong",
      price: 35000, beds: 2, baths: 1, sqm: 55, listed: 10,
      description: "A spacious two-bedroom with separate living and dining areas, a built-in kitchen and a private parking slot. The building is pet friendly and has a rooftop garden shared by residents. One month deposit and one month advance.",
      features: ["Pet friendly", "Rooftop garden", "Private parking", "Built-in kitchen"]
    },
    {
      id: 16, type: "apartment", mode: "rent",
      title: "One-bedroom near Cebu Business Park", area: "Cebu Business Park", city: "Cebu City",
      price: 24000, beds: 1, baths: 1, sqm: 38, listed: 13,
      description: "A tidy third-floor apartment within walking distance of Cebu Business Park. It comes with a fridge, a stove and curtains, and the rest is yours to furnish. The building is quiet, with a caretaker on site and a small parking area.",
      features: ["Walkable location", "Caretaker on site", "Parking area"]
    }
  ]
};
