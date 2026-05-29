const tabConfig = {
  flights: {
    title: "Flights",
    fields: [
      { name: "from", label: "From", type: "text", placeholder: "City or airport", required: true },
      { name: "to", label: "To", type: "text", placeholder: "Destination", required: true },
      { name: "depart", label: "Depart", type: "date", required: true },
      { name: "return", label: "Return", type: "date" },
      {
        name: "tripType",
        label: "Trip type",
        type: "select",
        options: ["One way", "Round", "Multi-city"],
      },
      { name: "travelers", label: "Travelers", type: "stepper", min: 1, max: 9, value: 1 },
      {
        name: "cabin",
        label: "Cabin",
        type: "select",
        options: ["Economy", "Premium", "Business", "First"],
      },
      {
        name: "fare",
        label: "Fare",
        type: "select",
        options: ["Saver", "Flexi", "Super Saver"],
      },
    ],
  },
  hotels: {
    title: "Hotels",
    fields: [
      { name: "city", label: "City", type: "text", placeholder: "Where to?", required: true },
      { name: "checkin", label: "Check-in", type: "date", required: true },
      { name: "checkout", label: "Check-out", type: "date", required: true },
      { name: "rooms", label: "Rooms", type: "stepper", min: 1, max: 6, value: 1 },
      { name: "guests", label: "Guests", type: "stepper", min: 1, max: 10, value: 2 },
      {
        name: "brand",
        label: "Hotel brand",
        type: "select",
        options: [
          "Any",
          "Taj",
          "ITC Hotels",
          "Radisson",
          "Marriott",
          "Hyatt",
          "Hilton",
          "Accor",
          "IHG",
          "Oberoi",
        ],
      },
    ],
  },
  trains: {
    title: "Trains",
    fields: [
      { name: "from", label: "From", type: "text", placeholder: "Origin", required: true },
      { name: "to", label: "To", type: "text", placeholder: "Destination", required: true },
      { name: "depart", label: "Date", type: "date", required: true },
      { name: "class", label: "Class", type: "select", options: ["SL", "3A", "2A", "1A"] },
      { name: "quota", label: "Quota", type: "select", options: ["General", "Tatkal", "Ladies"] },
      {
        name: "coach",
        label: "Coach",
        type: "select",
        options: ["Chair Car", "Executive", "Sleeper", "AC 3 Tier"],
      },
    ],
  },
  holidays: {
    title: "Holidays",
    fields: [
      { name: "origin", label: "From", type: "text", placeholder: "Home city", required: true },
      { name: "destination", label: "To", type: "text", placeholder: "Dream spot", required: true },
      { name: "month", label: "Month", type: "select", options: ["June", "July", "August", "September"] },
      { name: "budget", label: "Budget", type: "select", options: ["Under 15k", "15k-30k", "30k+"] },
      { name: "travelers", label: "Travelers", type: "stepper", min: 1, max: 8, value: 2 },
      {
        name: "theme",
        label: "Theme",
        type: "select",
        options: ["Beach", "Mountains", "Culture", "Food", "Adventure"],
      },
    ],
  },
  cabs: {
    title: "Cabs",
    fields: [
      { name: "pickup", label: "Pickup", type: "text", placeholder: "Enter pickup", required: true },
      { name: "drop", label: "Drop", type: "text", placeholder: "Enter drop", required: true },
      { name: "pickupTime", label: "Pickup time", type: "datetime-local", required: true },
      { name: "tripType", label: "Trip type", type: "select", options: ["One way", "Round"] },
    ],
  },
};

const citySuggestions = [
  "Amaravati",
  "Itanagar",
  "Dispur",
  "Patna",
  "Raipur",
  "Panaji",
  "Gandhinagar",
  "Chandigarh",
  "Shimla",
  "Ranchi",
  "Bengaluru",
  "Thiruvananthapuram",
  "Bhopal",
  "Mumbai",
  "Imphal",
  "Shillong",
  "Aizawl",
  "Kohima",
  "Bhubaneswar",
  "Jaipur",
  "Gangtok",
  "Chennai",
  "Hyderabad",
  "Agartala",
  "Lucknow",
  "Dehradun",
  "Kolkata",
  "Port Blair",
  "Leh",
  "Kavaratti",
  "Puducherry",
  "New Delhi",
  "Srinagar",
  "Goa",
  "Varanasi",
  "Udaipur",
  "Darjeeling",
  "Pune",
  "Ahmedabad",
  "Kochi",
];

const internationalSuggestions = [
  "Dubai",
  "Singapore",
  "Bangkok",
  "Kuala Lumpur",
  "London",
  "Paris",
  "Tokyo",
  "Seoul",
  "Sydney",
  "Istanbul",
  "Bali",
  "New York",
];

const suggestionFields = new Set([
  "from",
  "to",
  "city",
  "origin",
  "destination",
  "pickup",
  "drop",
]);

function realPhotoUrl(tags, lock) {
  return `https://loremflickr.com/1200/800/${tags}?lock=${lock}`;
}

const fallbackPhoto =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80";

const destinationVisuals = {
  default: {
    landmark: "Travel Snapshot",
    image: fallbackPhoto,
  },
  Tourwave: {
    landmark: "Travel Snapshot",
    image: fallbackPhoto,
  },
  Coorg: {
    landmark: "Abbey Falls",
    image: realPhotoUrl("coorg,waterfall", 1),
  },
  Dubai: {
    landmark: "Burj Khalifa",
    image: realPhotoUrl("dubai,skyline", 2),
  },
  Singapore: {
    landmark: "Marina Bay Sands",
    image: realPhotoUrl("singapore,skyline", 3),
  },
  Bangkok: {
    landmark: "Wat Arun",
    image: realPhotoUrl("bangkok,temple", 4),
  },
  London: {
    landmark: "Big Ben",
    image: realPhotoUrl("london,big-ben", 5),
  },
  Paris: {
    landmark: "Eiffel Tower",
    image: realPhotoUrl("paris,eiffel-tower", 6),
  },
  Tokyo: {
    landmark: "Tokyo Tower",
    image: realPhotoUrl("tokyo,city", 7),
  },
  Sydney: {
    landmark: "Opera House",
    image: realPhotoUrl("sydney,opera-house", 8),
  },
  Istanbul: {
    landmark: "Blue Mosque",
    image: realPhotoUrl("istanbul,mosque", 9),
  },
  Jaipur: {
    landmark: "Hawa Mahal",
    image: realPhotoUrl("jaipur,palace", 10),
  },
  Meghalaya: {
    landmark: "Living Root Bridge",
    image: realPhotoUrl("meghalaya,waterfall", 11),
  },
  Rishikesh: {
    landmark: "Lakshman Jhula",
    image: realPhotoUrl("rishikesh,bridge", 12),
  },
  Udaipur: {
    landmark: "Lake Pichola",
    image: realPhotoUrl("udaipur,lake-palace", 13),
  },
  Darjeeling: {
    landmark: "Toy Train",
    image: realPhotoUrl("darjeeling,mountains", 14),
  },
  Pondicherry: {
    landmark: "Rock Beach",
    image: realPhotoUrl("pondicherry,beach", 15),
  },
  Goa: {
    landmark: "Baga Beach",
    image: realPhotoUrl("goa,beach", 16),
  },
  Ooty: {
    landmark: "Nilgiri Mountain Railway",
    image: realPhotoUrl("ooty,hills", 17),
  },
  Kerala: {
    landmark: "Kerala Houseboat",
    image: realPhotoUrl("kerala,houseboat", 18),
  },
  Leh: {
    landmark: "Leh Landscapes",
    image: realPhotoUrl("leh,mountains", 19),
  },
  "New Delhi": {
    landmark: "India Gate",
    image: realPhotoUrl("new-delhi,india-gate", 20),
  },
  Chennai: {
    landmark: "Shore Temple",
    image: realPhotoUrl("chennai,shore-temple", 21),
  },
  Hyderabad: {
    landmark: "Charminar",
    image: realPhotoUrl("hyderabad,charminar", 22),
  },
  Kolkata: {
    landmark: "Howrah Bridge",
    image: realPhotoUrl("kolkata,bridge", 23),
  },
  Mumbai: {
    landmark: "Gateway of India",
    image: realPhotoUrl("mumbai,gateway-of-india", 24),
  },
  Kochi: {
    landmark: "Chinese Fishing Nets",
    image: realPhotoUrl("kochi,harbour", 25),
  },
  Bengaluru: {
    landmark: "Vidhana Soudha",
    image: realPhotoUrl("bengaluru,city", 26),
  },
  Pune: {
    landmark: "Shaniwar Wada",
    image: realPhotoUrl("pune,fort", 27),
  },
  Guwahati: {
    landmark: "Saraighat Bridge",
    image: realPhotoUrl("guwahati,river", 28),
  },
  Varanasi: {
    landmark: "Varanasi Ghat",
    image: realPhotoUrl("varanasi,ghat", 29),
  },
  Hampi: {
    landmark: "Vittala Temple",
    image: realPhotoUrl("hampi,temple", 30),
  },
  Andaman: {
    landmark: "Radhanagar Beach",
    image: realPhotoUrl("andaman,beach", 31),
  },
  Bali: {
    landmark: "Tanah Lot",
    image: realPhotoUrl("bali,temple", 32),
  },
};

const destinationAliases = Object.fromEntries(
  Object.keys(destinationVisuals)
    .filter((name) => name !== "default")
    .map((name) => [name.toLowerCase(), name]),
);

Object.assign(destinationAliases, {
  delhi: "New Delhi",
  ladakh: "Leh",
  puducherry: "Pondicherry",
  portblair: "Andaman",
  "port blair": "Andaman",
  kochi: "Kochi",
  cochin: "Kochi",
  shillong: "Meghalaya",
  haridwar: "Rishikesh",
  bangalore: "Bengaluru",
});

const sampleResults = {
  flights: [
    { badge: "Beach route", title: "IndiGo Wave Saver", meta: "Bengaluru to Goa", price: "INR 5,420", destination: "Goa" },
    { badge: "Mountain route", title: "Vistara Flex", meta: "New Delhi to Leh", price: "INR 8,960", destination: "Leh" },
    { badge: "Backwater hop", title: "Air India Comfort", meta: "Mumbai to Kochi", price: "INR 6,780", destination: "Kochi" },
    { badge: "Heritage break", title: "SpiceJet Early", meta: "Hyderabad to Jaipur", price: "INR 4,980", destination: "Jaipur" },
    { badge: "Luxury weekend", title: "Emirates Connect", meta: "Mumbai to Dubai", price: "INR 22,800", destination: "Dubai" },
    { badge: "City lights", title: "Singapore Hopper", meta: "Chennai to Singapore", price: "INR 19,600", destination: "Singapore" },
    { badge: "Europe special", title: "Air France Escape", meta: "New Delhi to Paris", price: "INR 48,900", destination: "Paris" },
    { badge: "West End route", title: "British Airways Select", meta: "Mumbai to London", price: "INR 52,300", destination: "London" },
    { badge: "Food crawl", title: "Thai Smile Fare", meta: "Kolkata to Bangkok", price: "INR 18,450", destination: "Bangkok" },
    { badge: "Japan pick", title: "ANA City Light", meta: "Bengaluru to Tokyo", price: "INR 57,600", destination: "Tokyo" },
    { badge: "Harbour escape", title: "Qantas Coastline", meta: "New Delhi to Sydney", price: "INR 63,900", destination: "Sydney" },
    { badge: "Island add-on", title: "AirAsia Island Link", meta: "Kochi to Bali", price: "INR 31,400", destination: "Bali" },
  ],
  hotels: [
    { badge: "Capital stay", title: "Radisson Blu Marina", meta: "New Delhi | Airport pickup + breakfast", price: "INR 6,900", destination: "New Delhi" },
    { badge: "Temple coast", title: "ITC Royal Suite", meta: "Chennai | 5-star comfort + sea breeze", price: "INR 9,400", destination: "Chennai" },
    { badge: "Palace wing", title: "Taj Palace View", meta: "Jaipur | Heritage wing + rooftop dining", price: "INR 8,750", destination: "Jaipur" },
    { badge: "City hub", title: "Hyatt Regency", meta: "Hyderabad | Business stay + old city access", price: "INR 7,200", destination: "Hyderabad" },
    { badge: "River outlook", title: "Hilton Riverside", meta: "Kolkata | River view + breakfast", price: "INR 6,450", destination: "Kolkata" },
    { badge: "Skyline rooms", title: "Marriott Sky", meta: "Mumbai | Marine drive access", price: "INR 10,200", destination: "Mumbai" },
    { badge: "French quarter", title: "Le Pondy Beachfront", meta: "Pondicherry | Beach road + cafe access", price: "INR 8,300", destination: "Pondicherry" },
    { badge: "Lake luxury", title: "Udaivilas Signature", meta: "Udaipur | Sunset deck + lake transfer", price: "INR 16,900", destination: "Udaipur" },
    { badge: "Tea valley", title: "Mayfair Hill Retreat", meta: "Darjeeling | Mountain balcony + breakfast", price: "INR 9,850", destination: "Darjeeling" },
    { badge: "Harbor charm", title: "Brunton Boatyard", meta: "Kochi | Heritage rooms + harbor walk", price: "INR 12,400", destination: "Kochi" },
    { badge: "Beach resort", title: "Fort Aguada Escape", meta: "Goa | Pool + beach transfer", price: "INR 11,600", destination: "Goa" },
    { badge: "Skyline icon", title: "Marina Bay Collection", meta: "Singapore | Sky deck + city pass", price: "INR 21,800", destination: "Singapore" },
  ],
  trains: [
    { badge: "Fastest pick", title: "Vande Bharat", meta: "New Delhi to Jaipur", price: "INR 1,420", destination: "Jaipur" },
    { badge: "Coastal ride", title: "Tejas Express", meta: "Mumbai to Goa", price: "INR 1,960", destination: "Goa" },
    { badge: "Business route", title: "Shatabdi Express", meta: "Chennai to Bengaluru", price: "INR 1,240", destination: "Bengaluru" },
    { badge: "Deccan line", title: "Duronto", meta: "Hyderabad to Pune", price: "INR 1,780", destination: "Pune" },
    { badge: "Northeast link", title: "Humsafar", meta: "Kolkata to Guwahati", price: "INR 1,620", destination: "Guwahati" },
    { badge: "Ghat stop", title: "Intercity", meta: "Lucknow to Varanasi", price: "INR 520", destination: "Varanasi" },
    { badge: "Heritage rail", title: "Darjeeling Himalayan Railway", meta: "New Jalpaiguri to Darjeeling", price: "INR 1,250", destination: "Darjeeling" },
    { badge: "Toy train", title: "Nilgiri Mountain Railway", meta: "Mettupalayam to Ooty", price: "INR 980", destination: "Ooty" },
    { badge: "Lake line", title: "Chetak Express", meta: "Jaipur to Udaipur", price: "INR 1,540", destination: "Udaipur" },
    { badge: "Pilgrim route", title: "Jan Shatabdi", meta: "New Delhi to Haridwar", price: "INR 1,090", destination: "Rishikesh" },
  ],
  holidays: [
    { badge: "Temple trail", title: "Hampi Heritage", meta: "3N 4D curated circuit", price: "INR 12,900", destination: "Hampi" },
    { badge: "Island escape", title: "Andaman Blue", meta: "4N 5D beach plan", price: "INR 29,800", destination: "Andaman" },
    { badge: "High-altitude pick", title: "Ladakh Starlit", meta: "5N 6D mountain route", price: "INR 36,500", destination: "Leh" },
    { badge: "Cliff sunset", title: "Bali Sun Escape", meta: "5N 6D coastal stay", price: "INR 45,200", destination: "Bali" },
    { badge: "Urban luxe", title: "Singapore Urban", meta: "4N 5D skyline stay", price: "INR 42,700", destination: "Singapore" },
    { badge: "Sea breeze", title: "Goa Beach Break", meta: "3N 4D beach stay", price: "INR 16,400", destination: "Goa" },
    { badge: "Coffee country", title: "Coorg Mist Trails", meta: "4N 5D cabin stay", price: "INR 18,900", destination: "Coorg" },
    { badge: "Pink city", title: "Jaipur Heritage Run", meta: "3N 4D palace route", price: "INR 14,300", destination: "Jaipur" },
  ],
  cabs: [
    { badge: "Airport run", title: "Sedan Plus", meta: "New Delhi airport transfer", price: "INR 780", destination: "New Delhi" },
    { badge: "City SUV", title: "SUV Comfort", meta: "Mumbai outstation pickup", price: "INR 1,850", destination: "Mumbai" },
    { badge: "Local day", title: "Mini City", meta: "Bengaluru 8-hour rental", price: "INR 1,200", destination: "Bengaluru" },
    { badge: "Group mover", title: "Tempo Traveller", meta: "Jaipur 12-hour group ride", price: "INR 3,600", destination: "Jaipur" },
    { badge: "Resort transfer", title: "Luxury Sedan", meta: "Goa hotel pickup", price: "INR 2,450", destination: "Goa" },
    { badge: "Island shuttle", title: "Coastline Cab", meta: "Kochi harbor transfer", price: "INR 1,540", destination: "Kochi" },
  ],
};

const tabButtons = document.querySelectorAll(".tab");
const fieldGrid = document.getElementById("fieldGrid");
const form = document.getElementById("searchForm");
const resultsSection = document.getElementById("results");
const resultsGrid = document.getElementById("resultsGrid");
const swapButton = document.getElementById("swapFields");
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");
const dealTrack = document.getElementById("dealTrack");
const dealPrev = document.getElementById("dealPrev");
const dealNext = document.getElementById("dealNext");
const viewDemo = document.getElementById("viewDemo");
const openBookingHistory = document.getElementById("openBookingHistory");
const openSupport = document.getElementById("openSupport");
const signupBtn = document.getElementById("signupBtn");
const darkModeBtn = document.getElementById("darkModeBtn");

const modal = document.getElementById("actionModal");
const modalInfoView = document.getElementById("modalInfoView");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const closeModal = document.getElementById("closeModal");
const confirmModal = document.getElementById("confirmModal");
const bookingForm = document.getElementById("bookingForm");
const bookingTitle = document.getElementById("bookingTitle");
const bookingSubtitle = document.getElementById("bookingSubtitle");
const bookingSuccessView = document.getElementById("bookingSuccessView");
const bookingSuccessTitle = document.getElementById("bookingSuccessTitle");
const bookingSuccessMessage = document.getElementById("bookingSuccessMessage");
const bookingEmailPreview = document.getElementById("bookingEmailPreview");
const bookingName = document.getElementById("bookingName");
const bookingEmail = document.getElementById("bookingEmail");
const bookingPhone = document.getElementById("bookingPhone");
const bookingOrigin = document.getElementById("bookingOrigin");
const bookingDestination = document.getElementById("bookingDestination");
const bookingDate = document.getElementById("bookingDate");
const bookingMembersInput = document.getElementById("bookingMembers");
const bookingPreference = document.getElementById("bookingPreference");
const bookingRequests = document.getElementById("bookingRequests");
const bookingMembersList = document.getElementById("bookingMembersList");
const bookingCancel = document.getElementById("bookingCancel");
const closeSuccessModal = document.getElementById("closeSuccessModal");
const bookAnotherTrip = document.getElementById("bookAnotherTrip");

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");
const loginSubmit = document.getElementById("loginSubmit");
const clearRecentSearchesBtn = document.getElementById("clearRecentSearches");
const clearSavedTripsBtn = document.getElementById("clearSavedTrips");
const savedTripsList = document.getElementById("savedTripsList");
const savedTripsCount = document.getElementById("savedTripsCount");
const clearBookingsBtn = document.getElementById("clearBookings");
const bookingsList = document.getElementById("bookingsList");
const bookingsCount = document.getElementById("bookingsCount");
const bookingsSection = document.getElementById("bookings");

let activeTab = "flights";
let currentBookingTrip = null;

function createCityDatalist() {
  if (document.getElementById("cityOptions")) {
    return;
  }

  const datalist = document.createElement("datalist");
  datalist.id = "cityOptions";

  const unique = Array.from(new Set([...citySuggestions, ...internationalSuggestions])).sort();
  unique.forEach((city) => {
    const option = document.createElement("option");
    option.value = city;
    datalist.appendChild(option);
  });

  document.body.appendChild(datalist);
}

function renderFields(tabKey) {
  fieldGrid.innerHTML = "";
  const config = tabConfig[tabKey];

  config.fields.forEach((field) => {
    const fieldEl = document.createElement("div");
    fieldEl.className = "field";

    const label = document.createElement("label");
    label.textContent = field.label;
    fieldEl.appendChild(label);

    if (field.type === "select") {
      const select = document.createElement("select");
      select.name = field.name;

      field.options.forEach((option) => {
        const opt = document.createElement("option");
        opt.value = option;
        opt.textContent = option;
        select.appendChild(opt);
      });

      fieldEl.appendChild(select);
    } else if (field.type === "stepper") {
      const stepper = document.createElement("div");
      stepper.className = "stepper";

      const minus = document.createElement("button");
      minus.type = "button";
      minus.textContent = "-";

      const input = document.createElement("input");
      input.type = "number";
      input.name = field.name;
      input.value = field.value;
      input.min = field.min;
      input.max = field.max;
      input.readOnly = true;

      const plus = document.createElement("button");
      plus.type = "button";
      plus.textContent = "+";

      minus.addEventListener("click", () => {
        input.value = Math.max(field.min, Number(input.value) - 1);
      });

      plus.addEventListener("click", () => {
        input.value = Math.min(field.max, Number(input.value) + 1);
      });

      stepper.append(minus, input, plus);
      fieldEl.appendChild(stepper);
    } else {
      const input = document.createElement("input");
      input.type = field.type;
      input.name = field.name;
      input.placeholder = field.placeholder || "";

      if (field.required) {
        input.required = true;
      }

      if (field.type === "text" && suggestionFields.has(field.name)) {
        input.setAttribute("list", "cityOptions");
      }

      fieldEl.appendChild(input);
    }

    fieldGrid.appendChild(fieldEl);
  });

  updateSwapVisibility();
}

function updateSwapVisibility() {
  const fromField = form.querySelector("input[name='from']");
  const toField = form.querySelector("input[name='to']");
  swapButton.style.display = fromField && toField ? "inline-flex" : "none";
}

function swapFields() {
  const fromField = form.querySelector("input[name='from']");
  const toField = form.querySelector("input[name='to']");

  if (!fromField || !toField) {
    return;
  }

  const next = fromField.value;
  fromField.value = toField.value;
  toField.value = next;
}

function normalizeDestinationName(name) {
  if (!name) {
    return "default";
  }

  return destinationAliases[name.toLowerCase()] || name;
}

function guessDestination(...values) {
  const searchable = values.filter(Boolean).join(" ").toLowerCase();
  const aliases = Object.keys(destinationAliases).sort((first, second) => second.length - first.length);
  const match = aliases.find((alias) => searchable.includes(alias));

  return match ? destinationAliases[match] : "default";
}

function getDestinationVisual(destinationName) {
  const normalized = normalizeDestinationName(destinationName);
  return {
    name: normalized,
    visual: destinationVisuals[normalized] || destinationVisuals.default,
  };
}

function fillDestinationMedia(container, destinationName) {
  const destination = destinationName || guessDestination(container.dataset.destination);
  const { name, visual } = getDestinationVisual(destination);

  container.classList.add("destination-media");
  container.replaceChildren();

  const image = document.createElement("img");
  image.className = "destination-photo";
  image.src = visual.image;
  image.alt = `${name} featuring ${visual.landmark}`;
  image.loading = "lazy";
  image.decoding = "async";
  image.referrerPolicy = "no-referrer";
  const secondaryPhoto = `https://source.unsplash.com/1200x800/?${encodeURIComponent(name)},travel`;
  image.onerror = () => {
    if (!image.dataset.retry) {
      image.dataset.retry = "secondary";
      image.src = secondaryPhoto;
      return;
    }

    image.onerror = null;
    image.src = fallbackPhoto;
  };

  const tag = document.createElement("span");
  tag.className = "destination-tag";
  tag.textContent = visual.landmark;

  container.append(image, tag);
}

function createDestinationMedia(destinationName) {
  const container = document.createElement("div");
  fillDestinationMedia(container, destinationName);
  return container;
}

function setModalView(view) {
  modalInfoView.hidden = view !== "info";
  bookingForm.hidden = view !== "booking";
  bookingSuccessView.hidden = view !== "success";
}

function getTomorrowDate() {
  const nextDay = new Date();
  nextDay.setDate(nextDay.getDate() + 1);
  return nextDay.toISOString().split("T")[0];
}

function guessOriginFromTrip(trip) {
  if (!trip?.meta) {
    return "";
  }

  const routeMatch = trip.meta.match(/^(.+?)\s+to\s+(.+)$/i);
  if (routeMatch) {
    return routeMatch[1].trim();
  }

  const pipeMatch = trip.meta.split("|")[0];
  if (pipeMatch && pipeMatch !== trip.destination) {
    return pipeMatch.trim();
  }

  return "";
}

function defaultPreferenceForTrip(trip) {
  if (!trip) {
    return "Economy";
  }

  if (trip.type === "Hotel") {
    return "Premium";
  }
  if (trip.type === "Package" || trip.type === "Deal") {
    return "Family";
  }

  return "Economy";
}

function renderBookingMemberFields(count, names = []) {
  bookingMembersList.innerHTML = "";

  for (let index = 0; index < count; index += 1) {
    const label = document.createElement("label");
    label.className = "booking-field";

    const span = document.createElement("span");
    span.textContent = `Member ${index + 1} name`;

    const input = document.createElement("input");
    input.type = "text";
    input.name = `memberName${index + 1}`;
    input.placeholder = `Traveler ${index + 1}`;
    input.required = true;
    input.value = names[index] || "";

    label.append(span, input);
    bookingMembersList.appendChild(label);
  }
}

function resetBookingForm() {
  currentBookingTrip = null;
  bookingForm.reset();
  bookingDate.value = getTomorrowDate();
  bookingMembersInput.value = "1";
  renderBookingMemberFields(1);
}

function openInfoModal(title, message, buttonLabel = "Continue") {
  setModalView("info");
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  confirmModal.textContent = buttonLabel;
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
}

function openBookingModal(trip) {
  currentBookingTrip = trip;
  setModalView("booking");
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");

  bookingTitle.textContent = `Book ${trip.title}`;
  bookingSubtitle.textContent = `${trip.type} | ${trip.meta}${trip.price ? ` | ${trip.price}` : ""}`;
  bookingName.value = localStorage.getItem("tourwaveUser") || "";
  bookingEmail.value = localStorage.getItem("tourwaveUserEmail") || "";
  bookingPhone.value = "";
  bookingOrigin.value = guessOriginFromTrip(trip);
  bookingDestination.value = trip.destination;
  bookingDate.value = getTomorrowDate();
  bookingMembersInput.value = "1";
  bookingPreference.value = defaultPreferenceForTrip(trip);
  bookingRequests.value = "";
  renderBookingMemberFields(1);
}

function getBookings() {
  return JSON.parse(localStorage.getItem("tourwaveBookings")) || [];
}

function getSavedTrips() {
  return JSON.parse(localStorage.getItem("tourwaveSavedTrips")) || [];
}

function buildTripId(trip) {
  return `${trip.title}|${trip.destination}|${trip.price || trip.meta}`;
}

function isTripSaved(tripId) {
  return getSavedTrips().some((trip) => trip.id === tripId);
}

function getCardType(card) {
  if (card.closest("#flight-highlights") || card.dataset.tripType === "flights") {
    return "Flight";
  }
  if (card.closest("#hotel-brands") || card.dataset.tripType === "hotels") {
    return "Hotel";
  }
  if (card.closest("#rail") || card.dataset.tripType === "trains") {
    return "Train";
  }
  if (card.closest("#deals")) {
    return "Deal";
  }
  if (card.closest("#destinations")) {
    return "Destination";
  }
  if (card.closest(".hero")) {
    return "Package";
  }
  return "Trip";
}

function extractCardData(card) {
  const title = card.querySelector("h3")?.textContent.trim() || "Tourwave Favorite";
  const destination = normalizeDestinationName(card.dataset.destination || guessDestination(title, card.textContent));
  const meta =
    [...card.querySelectorAll("p")]
      .filter((paragraph) => !paragraph.classList.contains("card-label"))
      .map((paragraph) => paragraph.textContent.trim())
      .find(Boolean) || `${destination} getaway`;
  const price =
    card.querySelector(".price")?.textContent.trim() ||
    card.querySelector(".pill")?.textContent.trim() ||
    "";

  const trip = {
    title,
    destination,
    meta,
    price,
    type: getCardType(card),
  };

  return {
    ...trip,
    id: buildTripId(trip),
  };
}

function renderSavedTrips() {
  if (!savedTripsList || !savedTripsCount) {
    return;
  }

  const trips = getSavedTrips();
  savedTripsCount.textContent = String(trips.length);
  savedTripsList.innerHTML = "";

  if (trips.length === 0) {
    savedTripsList.innerHTML = '<div class="feature-card">No saved trips yet.</div>';
    return;
  }

  trips.forEach((trip) => {
    const card = document.createElement("article");
    card.className = "result-card";
    card.dataset.destination = trip.destination;

    const badge = document.createElement("p");
    badge.className = "card-label";
    badge.textContent = trip.type;

    const title = document.createElement("h3");
    title.textContent = trip.title;

    const meta = document.createElement("p");
    meta.textContent = trip.meta;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const removeButton = document.createElement("button");
    removeButton.className = "ghost-button";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => {
      const remaining = getSavedTrips().filter((savedTrip) => savedTrip.id !== trip.id);
      localStorage.setItem("tourwaveSavedTrips", JSON.stringify(remaining));
      renderSavedTrips();
      syncSaveButtons();
    });

    const openButton = document.createElement("button");
    openButton.className = "secondary-button";
    openButton.type = "button";
    openButton.textContent = "View";
    openButton.addEventListener("click", () => {
      openInfoModal(trip.title, `${trip.meta}${trip.price ? ` | ${trip.price}` : ""}`, "Close");
    });

    card.append(createDestinationMedia(trip.destination), badge, title, meta);

    if (trip.price) {
      const price = document.createElement("span");
      price.className = "price";
      price.textContent = trip.price;
      card.appendChild(price);
    }

    actions.append(openButton, removeButton);
    card.appendChild(actions);
    savedTripsList.appendChild(card);
  });
}

function renderBookings() {
  if (!bookingsList || !bookingsCount) {
    return;
  }

  const bookings = getBookings();
  bookingsCount.textContent = String(bookings.length);
  bookingsList.innerHTML = "";

  if (bookings.length === 0) {
    bookingsList.innerHTML = '<div class="feature-card">No bookings confirmed yet.</div>';
    return;
  }

  bookings.forEach((booking) => {
    const card = document.createElement("article");
    card.className = "result-card";
    card.dataset.destination = booking.destination;

    const badge = document.createElement("p");
    badge.className = "card-label";
    badge.textContent = `${booking.type} | ${booking.confirmationCode}`;

    const title = document.createElement("h3");
    title.textContent = booking.title;

    const meta = document.createElement("p");
    meta.textContent = `${booking.travelDate} | ${booking.members} travelers`;

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = booking.price || "Confirmed";

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const viewButton = document.createElement("button");
    viewButton.className = "secondary-button";
    viewButton.type = "button";
    viewButton.textContent = "View email";
    viewButton.addEventListener("click", () => {
      openInfoModal(
        `Confirmation ${booking.confirmationCode}`,
        `Email ready for ${booking.email}. Lead traveler: ${booking.name}. ${booking.destination} on ${booking.travelDate}.`,
        "Close",
      );
    });

    const removeButton = document.createElement("button");
    removeButton.className = "ghost-button";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => {
      const remaining = getBookings().filter((item) => item.confirmationCode !== booking.confirmationCode);
      localStorage.setItem("tourwaveBookings", JSON.stringify(remaining));
      renderBookings();
    });

    actions.append(viewButton, removeButton);
    card.append(createDestinationMedia(booking.destination), badge, title, meta, price, actions);
    bookingsList.appendChild(card);
  });
}

function toggleSavedTrip(trip) {
  const savedTrips = getSavedTrips();
  const exists = savedTrips.some((savedTrip) => savedTrip.id === trip.id);

  if (exists) {
    localStorage.setItem(
      "tourwaveSavedTrips",
      JSON.stringify(savedTrips.filter((savedTrip) => savedTrip.id !== trip.id)),
    );
  } else {
    localStorage.setItem(
      "tourwaveSavedTrips",
      JSON.stringify([trip, ...savedTrips].slice(0, 18)),
    );
  }

  renderSavedTrips();
  syncSaveButtons();
}

function createSaveButton(trip) {
  const button = document.createElement("button");
  button.className = "ghost-button save-trip-button";
  button.type = "button";
  button.dataset.tripId = trip.id;

  button.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleSavedTrip(trip);
  });

  return button;
}

function syncSaveButtons() {
  document.querySelectorAll(".save-trip-button").forEach((button) => {
    const saved = isTripSaved(button.dataset.tripId);
    button.classList.toggle("active", saved);
    button.textContent = saved ? "Saved" : "Save";
  });
}

function ensureCardActions(card) {
  const parent = card.classList.contains("image-card") ? card.querySelector(".card-body") : card;
  let actions = parent.querySelector(".card-actions");

  if (!actions) {
    actions = document.createElement("div");
    actions.className = "card-actions";

    [...parent.children].forEach((child) => {
      if (
        (child.tagName === "BUTTON" || child.tagName === "A") &&
        !child.classList.contains("save-trip-button")
      ) {
        actions.appendChild(child);
      }
    });

    parent.appendChild(actions);
  }

  return actions;
}

function attachSaveButtonsToStaticCards() {
  document
    .querySelectorAll(
      ".hero-card[data-destination], .image-card[data-destination], .deal-card[data-destination], #flight-highlights .result-card[data-destination], #hotel-brands .result-card[data-destination], .rail-card[data-destination]",
    )
    .forEach((card) => {
      if (card.querySelector(".save-trip-button")) {
        return;
      }

      const actions = ensureCardActions(card);
      if (
        !actions.querySelector(".secondary-button") &&
        card.matches("#flight-highlights .result-card, #hotel-brands .result-card, .rail-card")
      ) {
        const bookButton = document.createElement("button");
        bookButton.className = "secondary-button";
        bookButton.type = "button";
        bookButton.textContent = card.matches(".rail-card") ? "Reserve" : "Book now";
        bookButton.addEventListener("click", () => {
          openBookingModal(extractCardData(card));
        });
        actions.appendChild(bookButton);
      }
      actions.appendChild(createSaveButton(extractCardData(card)));
    });

  syncSaveButtons();
}

function decorateStaticDestinationCards() {
  document
    .querySelectorAll(
      ".hero-card[data-destination], .gateway-card[data-destination], .deal-card[data-destination], .result-card[data-destination], .rail-card[data-destination]",
    )
    .forEach((card) => {
      if (card.querySelector(".destination-media")) {
        return;
      }

      const destination = card.dataset.destination || guessDestination(card.textContent);
      card.prepend(createDestinationMedia(destination));
    });

  document.querySelectorAll(".image-card[data-destination] .card-media").forEach((media) => {
    const card = media.closest(".image-card");
    const destination = card?.dataset.destination || guessDestination(card?.textContent || "");
    fillDestinationMedia(media, destination);
  });

  attachSaveButtonsToStaticCards();
}

function renderResults(tabKey) {
  resultsGrid.innerHTML = "";
  const cards = sampleResults[tabKey] || [];

  cards.forEach((card) => {
    const cardEl = document.createElement("article");
    cardEl.className = "result-card";
    cardEl.dataset.destination = card.destination || guessDestination(card.title, card.meta);
    cardEl.dataset.tripType = tabKey;

    const media = createDestinationMedia(cardEl.dataset.destination);

    if (card.badge) {
      const badge = document.createElement("p");
      badge.className = "card-label";
      badge.textContent = card.badge;
      cardEl.appendChild(media);
      cardEl.appendChild(badge);
    } else {
      cardEl.appendChild(media);
    }

    const title = document.createElement("h3");
    title.textContent = card.title;

    const meta = document.createElement("p");
    meta.textContent = card.meta;

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = card.price;

    const trip = {
      title: card.title,
      destination: cardEl.dataset.destination,
      meta: card.meta,
      price: card.price,
      type: getCardType(cardEl),
    };
    trip.id = buildTripId(trip);

    const action = document.createElement("button");
    action.className = "secondary-button";
    action.textContent = "Book now";
    action.addEventListener("click", () => {
      openBookingModal(trip);
    });

    const actions = document.createElement("div");
    actions.className = "card-actions";
    actions.append(action, createSaveButton(trip));

    cardEl.append(title, meta, price, actions);
    resultsGrid.appendChild(cardEl);
  });

  syncSaveButtons();
  resultsSection.classList.add("active");
  resultsSection.scrollIntoView({ behavior: "smooth" });
}

function closeModalWindow() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  setModalView("info");
  resetBookingForm();
}

function handleTabClick(event) {
  const tabKey = event.target.dataset.tab;

  if (!tabKey) {
    return;
  }

  activeTab = tabKey;
  tabButtons.forEach((tab) => tab.classList.remove("active"));
  event.target.classList.add("active");
  renderFields(tabKey);
}

function saveRecentRoute(from, to) {
  if (!from || !to) {
    return;
  }

  const searches = JSON.parse(localStorage.getItem("tourwaveSearches")) || [];
  searches.unshift(`${from} -> ${to}`);
  localStorage.setItem("tourwaveSearches", JSON.stringify(searches.slice(0, 5)));
}

function handleFormSubmit(event) {
  event.preventDefault();

  if (![...form.querySelectorAll("input[required]")].every((input) => input.value)) {
    openInfoModal("Missing details", "Please fill in the required fields to continue.", "Close");
    return;
  }

  renderResults(activeTab);

  const from = form.querySelector("input[name='from']");
  const to = form.querySelector("input[name='to']");
  saveRecentRoute(from?.value, to?.value);
  loadRecentSearches();
}

function fillFieldWithCity(city) {
  const fieldOrder = ["from", "to", "city", "origin", "destination", "pickup", "drop"];

  for (const name of fieldOrder) {
    const field = form.querySelector(`input[name='${name}']`);
    if (field && !field.value) {
      field.value = city;
      return;
    }
  }

  const toField = form.querySelector("input[name='to']");
  if (toField) {
    toField.value = city;
  }
}

function handleSuggestionClick(event) {
  const chip = event.target.closest("[data-city], [data-from], [data-to]");
  if (!chip) {
    return;
  }

  const fromField = form.querySelector("input[name='from']");
  const toField = form.querySelector("input[name='to']");
  const cityField = form.querySelector("input[name='city']");

  if (chip.dataset.from && fromField) {
    fromField.value = chip.dataset.from;
  }

  if (chip.dataset.to && toField) {
    toField.value = chip.dataset.to;
  }

  if (chip.dataset.city) {
    if (cityField) {
      cityField.value = chip.dataset.city;
    } else {
      fillFieldWithCity(chip.dataset.city);
    }
  }
}

function setupModalTriggers() {
  document.body.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-modal]");
    if (!trigger) {
      return;
    }

    const bookingCard = trigger.closest(".hero-card, .image-card, .deal-card");
    if (bookingCard) {
      openBookingModal(extractCardData(bookingCard));
      return;
    }

    openInfoModal(trigger.dataset.openModal, "Your Tourwave specialist will reach out shortly.", "Close");
  });
}

function setupNavToggle() {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

function setupDealsScroll() {
  dealPrev.addEventListener("click", () => {
    dealTrack.scrollBy({ left: -280, behavior: "smooth" });
  });

  dealNext.addEventListener("click", () => {
    dealTrack.scrollBy({ left: 280, behavior: "smooth" });
  });
}

function syncThemeLabel() {
  darkModeBtn.textContent = document.body.classList.contains("dark-mode") ? "Sun" : "Moon";
}

function applyUserState(username) {
  if (username) {
    loginBtn.textContent = `Hi ${username}`;
    loginBtn.disabled = true;
    logoutBtn.hidden = false;
    signupBtn.hidden = true;
    return;
  }

  loginBtn.textContent = "Login";
  loginBtn.disabled = false;
  logoutBtn.hidden = true;
  signupBtn.hidden = false;
}

function spotlightSection(section) {
  if (!section) {
    return;
  }

  section.classList.add("section-focus");
  window.setTimeout(() => {
    section.classList.remove("section-focus");
  }, 1600);
}

function buildConfirmationCode() {
  return `TW-${Date.now().toString(36).toUpperCase()}`;
}

function buildEmailPreview(booking) {
  return [
    `To: ${booking.email}`,
    `Subject: Tourwave confirmation ${booking.confirmationCode}`,
    "",
    `Hi ${booking.name},`,
    `Your ${booking.type.toLowerCase()} booking for ${booking.title} is confirmed.`,
    `Destination: ${booking.destination}`,
    `Travel date: ${booking.travelDate}`,
    `Travelers: ${booking.memberNames.join(", ")}`,
    `Contact: ${booking.phone}`,
    booking.requests ? `Special requests: ${booking.requests}` : "Special requests: None",
    "",
    "Smooth Journeys, Memorable Waves",
  ].join("\n");
}

function openBookingSuccess(booking) {
  setModalView("success");
  bookingSuccessTitle.textContent = `${booking.title} is booked`;
  bookingSuccessMessage.textContent = `Confirmation ${booking.confirmationCode} has been created for ${booking.name}. A confirmation email preview is ready for ${booking.email}.`;
  bookingEmailPreview.textContent = buildEmailPreview(booking);
}

function handleBookingSubmit(event) {
  event.preventDefault();

  if (!bookingForm.reportValidity()) {
    return;
  }

  const memberNames = [...bookingMembersList.querySelectorAll("input")]
    .map((input) => input.value.trim())
    .filter(Boolean);

  if (memberNames.length !== Number(bookingMembersInput.value)) {
    openInfoModal("Traveler details missing", "Please enter every member name to continue.", "Close");
    return;
  }

  const booking = {
    confirmationCode: buildConfirmationCode(),
    title: currentBookingTrip?.title || bookingTitle.textContent,
    destination: bookingDestination.value,
    meta: currentBookingTrip?.meta || "",
    price: currentBookingTrip?.price || "",
    type: currentBookingTrip?.type || "Trip",
    name: bookingName.value.trim(),
    email: bookingEmail.value.trim(),
    phone: bookingPhone.value.trim(),
    origin: bookingOrigin.value.trim(),
    travelDate: bookingDate.value,
    members: Number(bookingMembersInput.value),
    memberNames,
    preference: bookingPreference.value,
    requests: bookingRequests.value.trim(),
    bookedAt: new Date().toISOString(),
  };

  const existing = getBookings();
  localStorage.setItem("tourwaveBookings", JSON.stringify([booking, ...existing].slice(0, 20)));
  renderBookings();
  openBookingSuccess(booking);
}

function setupBookingForm() {
  bookingMembersInput.addEventListener("input", () => {
    const count = Math.min(8, Math.max(1, Number(bookingMembersInput.value) || 1));
    bookingMembersInput.value = String(count);
    const currentNames = [...bookingMembersList.querySelectorAll("input")].map((input) => input.value);
    renderBookingMemberFields(count, currentNames);
  });

  bookingForm.addEventListener("submit", handleBookingSubmit);
  bookingCancel.addEventListener("click", closeModalWindow);
  closeSuccessModal.addEventListener("click", closeModalWindow);
  bookAnotherTrip.addEventListener("click", () => {
    closeModalWindow();
    document.getElementById("search").scrollIntoView({ behavior: "smooth" });
  });
}

function setupButtons() {
  swapButton.addEventListener("click", swapFields);

  viewDemo.addEventListener("click", () => {
    document.getElementById("deals").scrollIntoView({ behavior: "smooth" });
  });

  openBookingHistory.addEventListener("click", () => {
    bookingsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    spotlightSection(bookingsSection);

    if (getBookings().length === 0) {
      window.setTimeout(() => {
        openInfoModal(
          "Booking History",
          "No bookings are confirmed yet. Complete a booking and it will appear in your booking history.",
          "Close",
        );
      }, 250);
    }
  });

  openSupport.addEventListener("click", () => {
    openInfoModal(
      "Support",
      "Need help with bookings, cancellations, or traveler details? Reach us at support@tourwave.travel or call +91 90000 12345.",
      "Close",
    );
  });

  signupBtn.addEventListener("click", () => {
    loginModal.classList.add("active");
  });

  closeModal.addEventListener("click", closeModalWindow);
  confirmModal.addEventListener("click", closeModalWindow);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModalWindow();
    }
  });

  const savedTheme = localStorage.getItem("tourwaveTheme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }

  syncThemeLabel();
  darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem(
      "tourwaveTheme",
      document.body.classList.contains("dark-mode") ? "dark" : "light",
    );
    syncThemeLabel();
  });

  clearRecentSearchesBtn.addEventListener("click", () => {
    localStorage.removeItem("tourwaveSearches");
    loadRecentSearches();
  });

  clearSavedTripsBtn.addEventListener("click", () => {
    localStorage.removeItem("tourwaveSavedTrips");
    renderSavedTrips();
    syncSaveButtons();
  });

  clearBookingsBtn.addEventListener("click", () => {
    localStorage.removeItem("tourwaveBookings");
    renderBookings();
  });
}

function setupLogin() {
  const savedUser = localStorage.getItem("tourwaveUser");
  applyUserState(savedUser);

  loginBtn.addEventListener("click", () => {
    loginModal.classList.add("active");
  });

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("tourwaveUser");
    localStorage.removeItem("tourwaveUserEmail");
    applyUserState("");
    openInfoModal("Logged out", "You have been signed out of Tourwave.", "Close");
  });

  closeLogin.addEventListener("click", () => {
    loginModal.classList.remove("active");
  });

  loginModal.addEventListener("click", (event) => {
    if (event.target === loginModal) {
      loginModal.classList.remove("active");
    }
  });

  loginSubmit.addEventListener("click", () => {
    const email = document.querySelector("#loginModal input[type='email']").value.trim();
    const password = document.querySelector("#loginModal input[type='password']").value.trim();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    const username = email.split("@")[0];
    localStorage.setItem("tourwaveUser", username);
    localStorage.setItem("tourwaveUserEmail", email);

    applyUserState(username);
    loginModal.classList.remove("active");

    alert(`Welcome ${username}! Login Successful.`);
  });
}

function loadRecentSearches() {
  const container = document.getElementById("recentSearchList");
  if (!container) {
    return;
  }

  const searches = JSON.parse(localStorage.getItem("tourwaveSearches")) || [];

  if (searches.length === 0) {
    container.innerHTML = '<div class="feature-card">No recent searches yet.</div>';
    return;
  }

  container.innerHTML = "";

  searches.forEach((search) => {
    const card = document.createElement("div");
    card.className = "feature-card";
    card.textContent = search;
    container.appendChild(card);
  });
}

function init() {
  createCityDatalist();
  renderFields(activeTab);
  decorateStaticDestinationCards();
  loadRecentSearches();
  renderSavedTrips();
  renderBookings();
  resetBookingForm();

  tabButtons.forEach((tab) => tab.addEventListener("click", handleTabClick));
  form.addEventListener("submit", handleFormSubmit);
  document.body.addEventListener("click", handleSuggestionClick);

  setupModalTriggers();
  setupNavToggle();
  setupDealsScroll();
  setupButtons();
  setupBookingForm();
  setupLogin();
}

init();
