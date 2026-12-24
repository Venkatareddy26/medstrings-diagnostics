import { matches, whatsappUrl } from "./catalogue.js";

// Specialities and the starting fee come from the public homepage of
// https://themedstrings.com/home, checked on 24 December 2026.
export const CONSULTATION_FROM = 199;
export const centres = ["Bhimavaram", "Malkipuram"];
export const isCentre = (value) => centres.includes(value);

export const specialities = [
  {
    id: "dentist",
    name: "Dentist",
    icon: "tooth",
    concern: "Tooth or gum trouble",
    description: "Toothache, sensitivity, bleeding gums and dental checkups",
    keywords: "dental teeth tooth gum cavity mouth",
  },
  {
    id: "nutrition",
    name: "Nutrition",
    icon: "apple",
    concern: "Diet and weight",
    description: "Eating well, weight management and sports nutrition",
    keywords: "nutritionist dietitian diet weight food sports",
  },
  {
    id: "physiotherapist",
    name: "Physiotherapist",
    icon: "joint",
    concern: "Back, neck or joint pain",
    description: "Joint, back and neck pain, stiffness and injury recovery",
    keywords: "physiotherapy physio back neck knee joint pain injury",
  },
  {
    id: "cardiologist",
    name: "Cardiologist",
    icon: "heart",
    concern: "Heart health",
    description: "Blood pressure, heart checkups and ongoing heart care",
    keywords: "cardiology heart blood pressure bp cholesterol",
  },
];

export const conditions = [
  ["Toothache", "tooth", "dentist"],
  ["Bleeding gums", "drop", "dentist"],
  ["Weight management", "apple", "nutrition"],
  ["Diabetes diet", "file", "nutrition"],
  ["Back pain", "fullbody", "physiotherapist"],
  ["Knee pain", "joint", "physiotherapist"],
  ["High blood pressure", "microscope", "cardiologist"],
  ["Heart checkup", "heart", "cardiologist"],
].map(([name, icon, speciality]) => ({ name, icon, speciality }));

const doctorSorts = {
  fee: (a, b) => a.fee - b.fee,
  experience: (a, b) => b.years - a.years,
};
export function filterDoctors(list, { speciality, mode, sort }) {
  const shown = list.filter(
    (item) =>
      (!speciality || item.speciality === speciality) &&
      (!mode || item.modes.includes(mode)),
  );
  return doctorSorts[sort] ? shown.sort(doctorSorts[sort]) : shown;
}

// DEMO PROFILES. These people are invented. Replace every entry with a real,
// verified doctor (including a registration number) and remove `sample: true`
// before launch. The portraits are illustrations drawn for this site.
export const doctors = [
  ["dentist", "Dr. Ananya R.", "BDS, MDS", 9, "Telugu, English", 299, "Mon to Sat, 10 am to 1 pm", ["clinic"]],
  ["dentist", "Dr. Kiran T.", "BDS", 5, "Telugu, Hindi, English", 199, "Mon to Fri, 4 pm to 8 pm", ["video", "clinic"]],
  ["nutrition", "Dr. Meghana S.", "MSc, PhD Nutrition", 7, "Telugu, English", 199, "Mon to Sat, 9 am to 12 pm", ["video", "clinic"]],
  ["nutrition", "Dr. Farhan A.", "MSc Dietetics", 4, "Hindi, English", 199, "Tue to Sun, 5 pm to 8 pm", ["video"]],
  ["physiotherapist", "Dr. Suresh V.", "BPT, MPT", 11, "Telugu, English", 349, "Mon to Sat, 8 am to 12 pm", ["clinic"]],
  ["physiotherapist", "Dr. Lavanya P.", "BPT", 6, "Telugu, Hindi", 249, "Mon to Fri, 3 pm to 7 pm", ["video", "clinic"]],
  ["cardiologist", "Dr. Raghav N.", "MBBS, MD, DM", 16, "Telugu, Hindi, English", 499, "Mon to Fri, 10 am to 2 pm", ["video", "clinic"]],
  ["cardiologist", "Dr. Nisha K.", "MBBS, MD, DM", 12, "Hindi, English", 499, "Wed to Sun, 4 pm to 7 pm", ["video"]],
].map(
  ([speciality, name, qualification, years, languages, fee, timings, modes], index) => ({
    id: `demo-${index + 1}`,
    sample: true,
    speciality,
    name,
    qualification,
    years,
    photo: `/assets/care/doctor-${index + 1}.svg`,
    languages,
    fee,
    timings,
    modes,
  }),
);

// Shown only in the demo login. Not real patient information.
export const demoActivity = [
  {
    icon: "calendar",
    title: "Upcoming appointment",
    main: "Dr. Raghav N., Cardiologist",
    text: "Video consultation, tomorrow at 10:30 am",
    status: "Confirmed",
  },
  {
    icon: "file",
    title: "Latest report",
    main: "Complete Blood Picture",
    text: "Sample collected at home",
    status: "Ready",
  },
  {
    icon: "pill",
    title: "Medicine order",
    main: "3 items from your prescription",
    text: "Expected today by 7 pm",
    status: "On the way",
  },
];

export const modes = {
  video: { name: "Video consultation", icon: "video" },
  clinic: { name: "Clinic visit", icon: "clinic" },
};
export const timesOfDay = ["Morning", "Afternoon", "Evening"];

const account = "https://themedstrings.com";
export const accountLinks = [
  ["user", "My profile", "/myprofile"],
  ["stethoscope", "My consultations", "/myconsultations"],
  ["microscope", "My lab tests", "/mylabtests"],
  ["pill", "Medicine orders", "/medicineorders"],
  ["file", "My health records", "/myhealthrecords"],
  ["card", "My transactions", "/mytransactions"],
  ["heart", "My favourites", "/myfavourites"],
  ["shield", "My subscriptions", "/mysubscription"],
].map(([icon, label, path]) => ({ icon, label, href: account + path }));
export const chemistUrl = `${account}/m_chemist`;
export const vaccineUrl = `${account}/short_track`;
export const homeCollectionUrl =
  "https://ehr.themedstrings.com/med-string-home-samples";

export const findSpeciality = (id) =>
  specialities.find((item) => item.id === id);

export function matchSpecialities(query) {
  const words = query.trim().toLowerCase().split(/\s+/);
  return specialities.filter((item) => {
    const text =
      `${item.name} ${item.concern} ${item.description} ${item.keywords}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

export function searchCare(data, query, limit = 4) {
  if (!query.trim()) return { specialities: [], packages: [], tests: [] };
  return {
    specialities: matchSpecialities(query),
    packages: data.packages.filter((item) => matches(item, query)).slice(0, limit),
    tests: data.tests.filter((item) => matches(item, query)).slice(0, limit),
  };
}

export const labSearchUrl = (query) => `/?q=${encodeURIComponent(query)}`;

export function featuredPackages(data) {
  return ["MW-G01", "MW-D02", "MW-HEALTH-BASIC", "MW-C03"]
    .map((id) => data.packages.find((item) => item.id === id))
    .filter(Boolean);
}

export function consultationUrl({ mode, speciality, doctor, centre, date, time }) {
  const day =
    date &&
    new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  const lines = [
    "Hello Medstrings, I would like to request a consultation.",
    "",
    `Type: ${modes[mode].name}`,
    `Speciality: ${findSpeciality(speciality)?.name ?? "Not sure, please guide me"}`,
    // Sample profiles are design placeholders, never real people.
    doctor && !doctor.sample && `Doctor: ${doctor.name}`,
    mode === "clinic" && `Preferred centre: ${centre}`,
    !!day && `Preferred date: ${day}`,
    !!time && `Preferred time: ${time}`,
    "",
    "Please confirm the doctor, fee and available time.",
  ];
  return whatsappUrl(lines.filter((line) => typeof line === "string").join("\n"));
}
