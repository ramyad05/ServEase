// Data layer for the Service Details page.
//
// 1. It finds the service the customer clicked in your EXISTING Browse Services data file
//    (./browseServicesData) without needing to know its export name or exact field names.
// 2. It adds the extra details that the browse list does not have (description, provider info,
//    working hours, sample reviews). Those extras are MOCK content generated from the service's
//    category and id, so every service shows stable, different-looking details.
//
// If a field shows up empty on the page, add its name to the matching list in KEYS below.
import * as browseData from "./browseServicesData";

const KEYS = {
  id: ["id", "slug", "serviceId", "_id"],
  name: ["name", "title", "serviceName"],
  provider: ["provider", "providerName", "providerFullName"],
  category: ["category", "categoryName"],
  price: ["price", "startingPrice", "priceFrom", "cost", "rate", "amount"],
  priceUnit: ["priceUnit", "unit", "priceType", "pricingUnit"],
  rating: ["rating", "averageRating", "avgRating", "stars"],
  location: ["location", "city", "area", "address"],
  image: ["image", "imageUrl", "img", "thumbnail", "photo"],
  description: ["description", "about", "summary", "details"],
};

const pick = (obj, keys) => {
  for (const key of keys) {
    const value = obj?.[key];
    if (value !== undefined && value !== null && value !== "") return value;
  }
  return undefined;
};

// Some data files store related values as objects, e.g. provider: { name: "..." }.
const asText = (value) =>
  value && typeof value === "object" ? value.name ?? value.title ?? value.city : value;

// Find the array of services inside the browse data module (named export or default export).
function findServiceList() {
  const arrays = [browseData.default, ...Object.values(browseData)].filter(
    (v) => Array.isArray(v) && v.length > 0 && typeof v[0] === "object" && v[0] !== null
  );
  const score = (list) =>
    (pick(list[0], KEYS.id) !== undefined ? 1 : 0) +
    (pick(list[0], KEYS.name) !== undefined ? 1 : 0) +
    (pick(list[0], KEYS.price) !== undefined ? 2 : 0);
  return arrays.sort((a, b) => score(b) - score(a))[0] ?? [];
}

const rawServices = findServiceList();

function normalizeService(raw) {
  const rating = Number(pick(raw, KEYS.rating));
  return {
    id: String(pick(raw, KEYS.id)),
    name: asText(pick(raw, KEYS.name)) ?? "Service",
    provider: asText(pick(raw, KEYS.provider)) ?? "Service provider",
    category: asText(pick(raw, KEYS.category)),
    price: pick(raw, KEYS.price),
    priceUnit: asText(pick(raw, KEYS.priceUnit)),
    rating: Number.isFinite(rating) ? rating : null,
    location: asText(pick(raw, KEYS.location)),
    image: typeof pick(raw, KEYS.image) === "string" ? pick(raw, KEYS.image) : undefined,
    description: asText(pick(raw, KEYS.description)),
  };
}

// Returns the normalized service for the id in the URL, or null when there is no such service.
export function getServiceById(param) {
  const raw = rawServices.find((s) =>
    KEYS.id.some((key) => s[key] !== undefined && String(s[key]) === String(param))
  );
  return raw ? normalizeService(raw) : null;
}

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function formatPrice(price) {
  if (typeof price === "number") return inr.format(price);
  if (typeof price === "string" && price.trim() !== "") {
    return /^\d+(\.\d+)?$/.test(price.trim()) ? inr.format(Number(price)) : price;
  }
  return "Price on request";
}

// ---------- MOCK details generated from category + id ----------

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const week = (weekday, saturday, sunday) =>
  DAYS.map((day, i) => ({ day, hours: i < 5 ? weekday : i === 5 ? saturday : sunday }));

const GENERIC = {
  about: "A dependable local service. The provider agrees the scope of work and the price with you before starting.",
  included: ["Discussion of your requirements", "The service itself, carried out by the provider", "Clear communication throughout"],
  hours: week("9:00 AM – 6:00 PM", "9:00 AM – 6:00 PM", "Closed"),
  comments: ["Professional and on time.", "Clear communication and good work.", "Fair price and friendly service.", "Would happily book again."],
};

const TEMPLATES = {
  "Home Services": {
    about: "Reliable help for jobs around the home. The provider inspects the work, explains what is needed and agrees the price with you before starting.",
    included: ["On-site inspection and diagnosis", "Repair or installation work", "Basic tools and fittings for standard jobs", "Clean-up after the work is done"],
    hours: week("9:00 AM – 6:00 PM", "9:00 AM – 6:00 PM", "Closed"),
    comments: ["Arrived on time and sorted the problem quickly.", "Explained the issue clearly and the price matched what we agreed.", "Neat work and left the area clean.", "Friendly and professional, would book again."],
  },
  "Cleaning Services": {
    about: "Thorough cleaning for your home and spaces, done with the provider's own equipment and cleaning supplies.",
    included: ["Room-by-room cleaning of the agreed areas", "Equipment and supplies brought by the provider", "Dusting, scrubbing and floor care", "A walkthrough when the work is finished"],
    hours: week("8:00 AM – 6:00 PM", "8:00 AM – 6:00 PM", "9:00 AM – 2:00 PM"),
    comments: ["The house looked spotless afterwards.", "Thorough work and very punctual.", "Paid attention to the small details.", "Great value, will book again."],
  },
  Education: {
    about: "Personal lessons tailored to the learner's level and goals, with a clear plan and regular feedback.",
    included: ["An initial discussion of the learner's level and goals", "Lessons planned around the learner's pace", "Practice material and guidance", "Regular feedback on progress"],
    hours: week("4:00 PM – 8:00 PM", "9:00 AM – 1:00 PM", "Closed"),
    comments: ["My child enjoys the sessions and is more confident now.", "Patient, well-prepared and easy to talk to.", "Clear explanations and regular feedback.", "Flexible with timings and very supportive."],
  },
  "Technical Services": {
    about: "Diagnosis and repair for laptops, phones and related devices. The provider explains the fault and the cost before any work begins.",
    included: ["Diagnosis of the problem", "Repair or replacement of the faulty part", "Testing after the repair", "Advice on looking after the device"],
    hours: week("10:00 AM – 7:00 PM", "10:00 AM – 7:00 PM", "Closed"),
    comments: ["Diagnosed the problem fast and explained the fix.", "My device works like new again.", "Fair pricing and no unnecessary add-ons.", "Quick turnaround and polite service."],
  },
  "Vehicle Services": {
    about: "Servicing and mechanical help for your vehicle, with the work explained and agreed before it starts.",
    included: ["Inspection of the vehicle", "Servicing or repair as agreed", "Checks of key safety items", "A summary of the work done"],
    hours: week("9:00 AM – 7:00 PM", "9:00 AM – 7:00 PM", "10:00 AM – 2:00 PM"),
    comments: ["Thorough check-up and honest advice on what needed fixing.", "Service done on schedule with no surprises on the bill.", "The vehicle runs noticeably smoother now.", "Professional team and clear updates."],
  },
  "Personal Care": {
    about: "Beauty and grooming services delivered by a trained professional, with hygiene and comfort in mind.",
    included: ["A short consultation about what you would like", "The selected service", "Hygienic, well-maintained tools and products", "Aftercare tips"],
    hours: week("10:00 AM – 8:00 PM", "10:00 AM – 8:00 PM", "10:00 AM – 8:00 PM"),
    comments: ["Felt relaxed throughout and loved the result.", "Punctual, hygienic and very professional.", "Exactly the look I asked for.", "Comfortable experience, will book again."],
  },
};

const REVIEWERS = ["Priya S.", "Rahul M.", "Anjali K.", "Vikram R.", "Meena N.", "Arjun P.", "Kavya H.", "Suresh B."];
const LANGUAGES = ["Kannada, English", "Kannada, English, Hindi", "English, Hindi", "Kannada, Hindi"];
const WHEN = ["2 weeks ago", "1 month ago", "2 months ago"];

function hashOf(text) {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return h;
}

const initials = (name) =>
  name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");

export function buildServiceDetails(service) {
  const t = TEMPLATES[service.category] ?? GENERIC;
  const h = hashOf(service.id);
  const base = Math.min(5, Math.max(3, Math.round(service.rating ?? 4)));

  const reviews = [0, 1, 2].map((i) => {
    const reviewer = REVIEWERS[(h + i * 3) % REVIEWERS.length];
    return {
      id: `${service.id}-review-${i}`,
      reviewer,
      initials: initials(reviewer),
      rating: i === 1 ? Math.min(5, base + 1) : base,
      when: WHEN[i],
      comment: t.comments[(h + i) % t.comments.length],
    };
  });

  return {
    description:
      service.description ??
      `${service.name} by ${service.provider}. ${t.about}`,
    included: t.included,
    provider: {
      name: service.provider,
      initials: initials(service.provider),
      experienceYears: 3 + (h % 10),
      languages: LANGUAGES[h % LANGUAGES.length],
      serviceArea: service.location,
      bio: `${service.provider} offers ${(service.category ?? "local service").toLowerCase()}${
        service.location ? ` in ${service.location}` : ""
      } and focuses on clear communication and dependable work.`,
    },
    hours: t.hours,
    reviews,
  };
}