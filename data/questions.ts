import { Question } from '../types';

export const questionBank: Question[] = [
  // Clinical Chemistry
  {
    id: 1,
    discipline: 'Clinical Chemistry',
    question: 'Which organ is primarily responsible for urea synthesis?',
    options: {
      A: 'Kidney',
      B: 'Liver',
      C: 'Pancreas',
      D: 'Spleen'
    },
    correctAnswer: 'B'
  },
  {
    id: 2,
    discipline: 'Clinical Chemistry',
    question: 'What is the normal fasting blood glucose level?',
    options: {
      A: '70-100 mg/dL',
      B: '100-120 mg/dL',
      C: '120-140 mg/dL',
      D: '60-80 mg/dL'
    },
    correctAnswer: 'A'
  },
  {
    id: 3,
    discipline: 'Clinical Chemistry',
    question: 'The enzyme used to measure blood glucose in enzymatic methods is:',
    options: {
      A: 'Urease',
      B: 'Hexokinase',
      C: 'Amylase',
      D: 'Peroxidase'
    },
    correctAnswer: 'B'
  },
  {
    id: 4,
    discipline: 'Clinical Chemistry',
    question: 'Which of the following is a marker for myocardial infarction?',
    options: {
      A: 'ALT',
      B: 'Creatinine',
      C: 'Troponin I',
      D: 'Albumin'
    },
    correctAnswer: 'C'
  },
  {
    id: 5,
    discipline: 'Clinical Chemistry',
    question: 'Hyperbilirubinemia causes:',
    options: {
      A: 'Cyanosis',
      B: 'Jaundice',
      C: 'Acidosis',
      D: 'Hematuria'
    },
    correctAnswer: 'B'
  },
  {
    id: 6,
    discipline: 'Clinical Chemistry',
    question: 'HbA1c reflects blood glucose levels over:',
    options: {
      A: '1 week',
      B: '2 weeks',
      C: '6-8 weeks',
      D: '12 weeks'
    },
    correctAnswer: 'C'
  },
  {
    id: 7,
    discipline: 'Clinical Chemistry',
    question: 'A positive Benedict\'s test indicates the presence of:',
    options: {
      A: 'Proteins',
      B: 'Glucose',
      C: 'Lipids',
      D: 'Ketones'
    },
    correctAnswer: 'B'
  },
  {
    id: 8,
    discipline: 'Clinical Chemistry',
    question: 'Which electrolyte is most abundant intracellularly?',
    options: {
      A: 'Sodium',
      B: 'Potassium',
      C: 'Calcium',
      D: 'Chloride'
    },
    correctAnswer: 'B'
  },
  {
    id: 9,
    discipline: 'Clinical Chemistry',
    question: 'AST is also known as:',
    options: {
      A: 'ALT',
      B: 'SGPT',
      C: 'SGOT',
      D: 'ALP'
    },
    correctAnswer: 'C'
  },
  {
    id: 10,
    discipline: 'Clinical Chemistry',
    question: 'Which of the following is a tumor marker?',
    options: {
      A: 'CRP',
      B: 'PSA',
      C: 'GGT',
      D: 'LDH'
    },
    correctAnswer: 'B'
  },

  // Hematology
  {
    id: 21,
    discipline: 'Hematology',
    question: 'Which anticoagulant is used for complete blood count (CBC)?',
    options: {
      A: 'Heparin',
      B: 'EDTA',
      C: 'Sodium citrate',
      D: 'Fluoride'
    },
    correctAnswer: 'B'
  },
  {
    id: 22,
    discipline: 'Hematology',
    question: 'Rouleaux formation is commonly seen in:',
    options: {
      A: 'Iron deficiency anemia',
      B: 'Multiple myeloma',
      C: 'Thalassemia',
      D: 'Sickle cell anemia'
    },
    correctAnswer: 'B'
  },
  {
    id: 23,
    discipline: 'Hematology',
    question: 'The normal hemoglobin range for adult males is:',
    options: {
      A: '10-12 g/dL',
      B: '13-17 g/dL',
      C: '15-18 g/dL',
      D: '8-11 g/dL'
    },
    correctAnswer: 'B'
  },
  {
    id: 24,
    discipline: 'Hematology',
    question: 'Which stain is used for reticulocyte count?',
    options: {
      A: 'Giemsa',
      B: 'Wright',
      C: 'Leishman',
      D: 'New Methylene Blue'
    },
    correctAnswer: 'D'
  },

  // Microbiology
  {
    id: 31,
    discipline: 'Microbiology',
    question: 'The Gram stain was developed by:',
    options: {
      A: 'Pasteur',
      B: 'Koch',
      C: 'Gram',
      D: 'Lister'
    },
    correctAnswer: 'C'
  },
  {
    id: 32,
    discipline: 'Microbiology',
    question: 'Gram-positive cocci in clusters suggest:',
    options: {
      A: 'Streptococcus',
      B: 'Neisseria',
      C: 'Staphylococcus',
      D: 'Enterococcus'
    },
    correctAnswer: 'C'
  },

  // More Clinical Chemistry
  {
    id: 11,
    discipline: 'Clinical Chemistry',
    question: 'The most common anticoagulant used for glucose estimation is:',
    options: {
      A: 'EDTA',
      B: 'Sodium citrate',
      C: 'Fluoride oxalate',
      D: 'Heparin'
    },
    correctAnswer: 'C'
  },
  {
    id: 12,
    discipline: 'Clinical Chemistry',
    question: 'Creatinine is a marker of:',
    options: {
      A: 'Liver function',
      B: 'Kidney function',
      C: 'Lung function',
      D: 'Pancreatic function'
    },
    correctAnswer: 'B'
  },
  {
    id: 13,
    discipline: 'Clinical Chemistry',
    question: 'Which test is used to detect ketone bodies in urine?',
    options: {
      A: 'Benedict\'s test',
      B: 'Rothera\'s test',
      C: 'Biuret test',
      D: 'Heat test'
    },
    correctAnswer: 'B'
  },
  {
    id: 14,
    discipline: 'Clinical Chemistry',
    question: 'The normal range of serum calcium is:',
    options: {
      A: '4-6 mg/dL',
      B: '6-8 mg/dL',
      C: '8.5-10.5 mg/dL',
      D: '12-14 mg/dL'
    },
    correctAnswer: 'C'
  },
  {
    id: 15,
    discipline: 'Clinical Chemistry',
    question: 'Serum albumin is synthesized in the:',
    options: {
      A: 'Kidney',
      B: 'Spleen',
      C: 'Liver',
      D: 'Pancreas'
    },
    correctAnswer: 'C'
  },
  {
    id: 16,
    discipline: 'Clinical Chemistry',
    question: 'What is the function of HDL cholesterol?',
    options: {
      A: 'Delivers cholesterol to tissues',
      B: 'Removes excess cholesterol from cells',
      C: 'Causes atherosclerosis',
      D: 'Synthesizes triglycerides'
    },
    correctAnswer: 'B'
  },
  {
    id: 17,
    discipline: 'Clinical Chemistry',
    question: 'The major buffer system in blood is:',
    options: {
      A: 'Phosphate',
      B: 'Bicarbonate',
      C: 'Protein',
      D: 'Hemoglobin'
    },
    correctAnswer: 'B'
  },
  {
    id: 18,
    discipline: 'Clinical Chemistry',
    question: 'What enzyme increases in acute pancreatitis?',
    options: {
      A: 'AST',
      B: 'ALT',
      C: 'Amylase',
      D: 'LDH'
    },
    correctAnswer: 'C'
  },
  {
    id: 19,
    discipline: 'Clinical Chemistry',
    question: 'Hypernatremia refers to high levels of:',
    options: {
      A: 'Potassium',
      B: 'Sodium',
      C: 'Calcium',
      D: 'Magnesium'
    },
    correctAnswer: 'B'
  },
  {
    id: 20,
    discipline: 'Clinical Chemistry',
    question: 'The color of the top of a tube containing sodium fluoride is:',
    options: {
      A: 'Red',
      B: 'Yellow',
      C: 'Grey',
      D: 'Green'
    },
    correctAnswer: 'C'
  },

  // More Hematology
  {
    id: 25,
    discipline: 'Hematology',
    question: 'ESR is measured using:',
    options: {
      A: 'Neubauer chamber',
      B: 'Wintrobe tube',
      C: 'Centrifuge',
      D: 'Colorimeter'
    },
    correctAnswer: 'B'
  },
  {
    id: 26,
    discipline: 'Hematology',
    question: 'Which WBC is increased in allergic reactions?',
    options: {
      A: 'Neutrophils',
      B: 'Lymphocytes',
      C: 'Eosinophils',
      D: 'Monocytes'
    },
    correctAnswer: 'C'
  },
  {
    id: 27,
    discipline: 'Hematology',
    question: 'How many lobes does a neutrophil nucleus typically have?',
    options: {
      A: '1',
      B: '2',
      C: '3-5',
      D: '6-8'
    },
    correctAnswer: 'C'
  },
  {
    id: 28,
    discipline: 'Hematology',
    question: 'Which clotting factor is also known as fibrinogen?',
    options: {
      A: 'I',
      B: 'II',
      C: 'V',
      D: 'X'
    },
    correctAnswer: 'A'
  },
  {
    id: 29,
    discipline: 'Hematology',
    question: 'Prolonged bleeding time is seen in:',
    options: {
      A: 'Hemophilia',
      B: 'Platelet disorders',
      C: 'DIC',
      D: 'Leukemia'
    },
    correctAnswer: 'B'
  },
  {
    id: 30,
    discipline: 'Hematology',
    question: 'Auer rods are seen in:',
    options: {
      A: 'AML',
      B: 'ALL',
      C: 'CML',
      D: 'CLL'
    },
    correctAnswer: 'A'
  },

  // More Microbiology
  {
    id: 33,
    discipline: 'Microbiology',
    question: 'The Ziehl-Neelsen stain is used for:',
    options: {
      A: 'Gram-negative bacilli',
      B: 'Spirochetes',
      C: 'Acid-fast bacilli',
      D: 'Fungi'
    },
    correctAnswer: 'C'
  },
  {
    id: 34,
    discipline: 'Microbiology',
    question: 'The culture medium used for Mycobacterium tuberculosis is:',
    options: {
      A: 'MacConkey agar',
      B: 'Blood agar',
      C: 'Lowenstein-Jensen medium',
      D: 'Sabouraud agar'
    },
    correctAnswer: 'C'
  },
  {
    id: 35,
    discipline: 'Microbiology',
    question: 'Which of the following is catalase-positive?',
    options: {
      A: 'Streptococcus',
      B: 'Staphylococcus',
      C: 'Enterococcus',
      D: 'Clostridium'
    },
    correctAnswer: 'B'
  },
  {
    id: 36,
    discipline: 'Microbiology',
    question: 'Which organism shows greenish pigment on nutrient agar?',
    options: {
      A: 'Proteus',
      B: 'Pseudomonas aeruginosa',
      C: 'E. coli',
      D: 'Klebsiella'
    },
    correctAnswer: 'B'
  },
  {
    id: 37,
    discipline: 'Microbiology',
    question: 'What does MacConkey agar differentiate?',
    options: {
      A: 'Gram-positive from Gram-negative',
      B: 'Motile from non-motile',
      C: 'Lactose fermenters from non-fermenters',
      D: 'Spore formers'
    },
    correctAnswer: 'C'
  },

  // Parasitology
  {
    id: 46,
    discipline: 'Parasitology',
    question: 'Malaria is transmitted by:',
    options: {
      A: 'Tsetse fly',
      B: 'Female Anopheles mosquito',
      C: 'Sand fly',
      D: 'Black fly'
    },
    correctAnswer: 'B'
  },
  {
    id: 47,
    discipline: 'Parasitology',
    question: 'The infective stage of Plasmodium is:',
    options: {
      A: 'Trophozoite',
      B: 'Sporozoite',
      C: 'Merozoite',
      D: 'Gametocyte'
    },
    correctAnswer: 'B'
  },
  {
    id: 48,
    discipline: 'Parasitology',
    question: 'Which parasite causes sleeping sickness?',
    options: {
      A: 'Leishmania donovani',
      B: 'Trypanosoma brucei',
      C: 'Entamoeba histolytica',
      D: 'Giardia lamblia'
    },
    correctAnswer: 'B'
  },
  {
    id: 49,
    discipline: 'Parasitology',
    question: 'The diagnostic stage of Entamoeba histolytica is:',
    options: {
      A: 'Sporozoite',
      B: 'Trophozoite',
      C: 'Cyst',
      D: 'Merozoite'
    },
    correctAnswer: 'C'
  },
  {
    id: 50,
    discipline: 'Parasitology',
    question: 'Elephantiasis is caused by:',
    options: {
      A: 'Loa loa',
      B: 'Trichinella',
      C: 'Wuchereria bancrofti',
      D: 'Onchocerca volvulus'
    },
    correctAnswer: 'C'
  },

  // Immunology
  {
    id: 56,
    discipline: 'Immunology',
    question: 'The primary immune organ is the:',
    options: {
      A: 'Liver',
      B: 'Thymus',
      C: 'Spleen',
      D: 'Lymph nodes'
    },
    correctAnswer: 'B'
  },
  {
    id: 57,
    discipline: 'Immunology',
    question: 'The antibody produced first during an infection is:',
    options: {
      A: 'IgA',
      B: 'IgG',
      C: 'IgM',
      D: 'IgE'
    },
    correctAnswer: 'C'
  },
  {
    id: 58,
    discipline: 'Immunology',
    question: 'Which cell type produces antibodies?',
    options: {
      A: 'T cells',
      B: 'Plasma cells',
      C: 'Neutrophils',
      D: 'Dendritic cells'
    },
    correctAnswer: 'B'
  },
  {
    id: 59,
    discipline: 'Immunology',
    question: 'Opsonization enhances:',
    options: {
      A: 'Antibody production',
      B: 'Phagocytosis',
      C: 'Antigen recognition',
      D: 'Cell division'
    },
    correctAnswer: 'B'
  },
  {
    id: 60,
    discipline: 'Immunology',
    question: 'The Rh factor is primarily composed of:',
    options: {
      A: 'IgA',
      B: 'IgM',
      C: 'Protein antigens',
      D: 'Carbohydrate antigens'
    },
    correctAnswer: 'C'
  },
  {
    id: 61,
    discipline: 'Immunology',
    question: 'Anaphylaxis is mediated by:',
    options: {
      A: 'IgG',
      B: 'IgM',
      C: 'IgA',
      D: 'IgE'
    },
    correctAnswer: 'D'
  },
  {
    id: 62,
    discipline: 'Immunology',
    question: 'Which complement pathway is antibody dependent?',
    options: {
      A: 'Classical',
      B: 'Lectin',
      C: 'Alternative',
      D: 'None'
    },
    correctAnswer: 'A'
  },
  {
    id: 63,
    discipline: 'Immunology',
    question: 'Which is an example of Type IV hypersensitivity?',
    options: {
      A: 'Anaphylaxis',
      B: 'Hemolytic anemia',
      C: 'Contact dermatitis',
      D: 'Serum sickness'
    },
    correctAnswer: 'C'
  },
  {
    id: 64,
    discipline: 'Immunology',
    question: 'CD4 cells are also known as:',
    options: {
      A: 'Helper T cells',
      B: 'Cytotoxic T cells',
      C: 'B cells',
      D: 'NK cells'
    },
    correctAnswer: 'A'
  },
  {
    id: 65,
    discipline: 'Immunology',
    question: 'Monoclonal antibodies are produced by:',
    options: {
      A: 'Hybridoma technology',
      B: 'ELISA',
      C: 'Immunodiffusion',
      D: 'Phagocytosis'
    },
    correctAnswer: 'A'
  },

  // Histopathology
  {
    id: 66,
    discipline: 'Histopathology',
    question: 'The fixative commonly used for tissue preservation is:',
    options: {
      A: 'Acetone',
      B: 'Formalin',
      C: 'Ethanol',
      D: 'Xylene'
    },
    correctAnswer: 'B'
  },
  {
    id: 67,
    discipline: 'Histopathology',
    question: 'The stain used for general tissue morphology is:',
    options: {
      A: 'PAS',
      B: 'Ziehl-Neelsen',
      C: 'H&E (Hematoxylin & Eosin)',
      D: 'Giemsa'
    },
    correctAnswer: 'C'
  },
  {
    id: 68,
    discipline: 'Histopathology',
    question: 'The embedding medium in histology is:',
    options: {
      A: 'Paraffin wax',
      B: 'Formalin',
      C: 'Alcohol',
      D: 'Agar'
    },
    correctAnswer: 'A'
  },

  // Medical Mycology
  {
    id: 76,
    discipline: 'Medical Mycology',
    question: 'Candida albicans causes:',
    options: {
      A: 'Malaria',
      B: 'Candidiasis',
      C: 'Ringworm',
      D: 'Blastomycosis'
    },
    correctAnswer: 'B'
  },
  {
    id: 77,
    discipline: 'Medical Mycology',
    question: 'The stain commonly used for fungal elements is:',
    options: {
      A: 'Gram stain',
      B: 'PAS',
      C: 'Lactophenol cotton blue',
      D: 'Ziehl-Neelsen'
    },
    correctAnswer: 'C'
  },
  {
    id: 78,
    discipline: 'Medical Mycology',
    question: 'Fungal infections are called:',
    options: {
      A: 'Mycoses',
      B: 'Viremia',
      C: 'Bacteremia',
      D: 'Fungemia'
    },
    correctAnswer: 'A'
  },

  // Virology
  {
    id: 86,
    discipline: 'Virology',
    question: 'HIV primarily infects:',
    options: {
      A: 'CD8+ cells',
      B: 'CD4+ T cells',
      C: 'B cells',
      D: 'Neutrophils'
    },
    correctAnswer: 'B'
  },
  {
    id: 87,
    discipline: 'Virology',
    question: 'Hepatitis B virus is a:',
    options: {
      A: 'DNA virus',
      B: 'RNA virus',
      C: 'Retrovirus',
      D: 'Prion'
    },
    correctAnswer: 'A'
  },
  {
    id: 88,
    discipline: 'Virology',
    question: 'Which virus causes cervical cancer?',
    options: {
      A: 'Hepatitis C',
      B: 'HPV',
      C: 'EBV',
      D: 'HSV'
    },
    correctAnswer: 'B'
  },

  // Blood Transfusion Science
  {
    id: 91,
    discipline: 'Blood Transfusion Science',
    question: 'The universal donor blood group is:',
    options: {
      A: 'AB+',
      B: 'O+',
      C: 'O-',
      D: 'A-'
    },
    correctAnswer: 'C'
  },
  {
    id: 92,
    discipline: 'Blood Transfusion Science',
    question: 'Which antigen is responsible for hemolytic disease of the newborn?',
    options: {
      A: 'A antigen',
      B: 'B antigen',
      C: 'Rh D antigen',
      D: 'H antigen'
    },
    correctAnswer: 'C'
  },
  {
    id: 93,
    discipline: 'Blood Transfusion Science',
    question: 'The most common blood group in the world is:',
    options: {
      A: 'A',
      B: 'B',
      C: 'AB',
      D: 'O'
    },
    correctAnswer: 'D'
  },

  // Cytology
  {
    id: 101,
    discipline: 'Cytology',
    question: 'Which of the following stains is commonly used in exfoliative cytology?',
    options: {
      A: 'Gram stain',
      B: 'Ziehl-Neelsen stain',
      C: 'Papanicolaou stain',
      D: 'PAS stain'
    },
    correctAnswer: 'C'
  },
  {
    id: 102,
    discipline: 'Cytology',
    question: 'Which of the following is the primary fixative used in cytology smears?',
    options: {
      A: 'Formalin',
      B: 'Ethanol',
      C: 'Acetone',
      D: 'Bouin\'s fluid'
    },
    correctAnswer: 'B'
  },

  // Histochemistry
  {
    id: 126,
    discipline: 'Histochemistry',
    question: 'Histochemistry is primarily concerned with:',
    options: {
      A: 'Gross morphology of tissues',
      B: 'DNA fingerprinting',
      C: 'Chemical components of cells and tissues',
      D: 'Blood clotting'
    },
    correctAnswer: 'C'
  },
  {
    id: 127,
    discipline: 'Histochemistry',
    question: 'Periodic Acid-Schiff (PAS) stains:',
    options: {
      A: 'DNA',
      B: 'Lipids',
      C: 'Glycogen and mucopolysaccharides',
      D: 'Proteins'
    },
    correctAnswer: 'C'
  }
];

export const getQuestionsByDiscipline = (discipline: string) => {
  return questionBank.filter(q => q.discipline === discipline);
};

export const getAllDisciplines = () => {
  return [...new Set(questionBank.map(q => q.discipline))];
};

export const getRandomQuestions = (count: number, disciplines?: string[]) => {
  let filteredQuestions = questionBank;
  
  if (disciplines && disciplines.length > 0) {
    filteredQuestions = questionBank.filter(q => disciplines.includes(q.discipline));
  }
  
  const shuffled = [...filteredQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, shuffled.length));
};