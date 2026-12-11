// Education, training and languages: rendered by the home page, written into /llms.txt and the CV PDFs.
// The CV shows each degree as its own row with the year on the right, so degrees keep their parts.
export const DEGREES = [
  { degree: "BSc Accounting", school: "Alexandria University, Faculty of Commerce (English section)", year: "2010" },
];

export const TRAINING = [
  "ATPCO fare filing and coding, two-week instructor-led programme, Nile Air head office",
  "Business Process Outsourcing Skills Programme, Information Technology Institute (ITI), nine months",
];

export const EDUCATION = [...DEGREES.map(({ degree, school, year }) => `${degree}, ${school}, ${year}`), ...TRAINING];

export const LANGUAGES = "Arabic (native) · English (full professional) · French (basic)";
