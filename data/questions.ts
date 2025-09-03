import { Question, Discipline } from '../types';

export const questionBank: Question[] = [
  // Electrolytes & Acid-Base (1-20)
  {
    id: 1,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'A patient with diabetic ketoacidosis has the following labs: Na* = 130 mmol/L, glucose = 25 mmol/L. The corrected sodium concentration is approximately:',
    options: {
      A: '130 mmol/L',
      B: '134 mmol/L',
      C: '138 mmol/L',
      D: '142 mmol/L'
    },
    correctAnswer: 'C'
  },
  {
    id: 2,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'Which of the following analytes is most affected by hemolysis in vitro?',
    options: {
      A: 'Calcium',
      B: 'Potassium',
      C: 'Chloride',
      D: 'Sodium'
    },
    correctAnswer: 'B'
  },
  {
    id: 3,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'Which of the following conditions is associated with a low anion gap?',
    options: {
      A: 'Lactic acidosis',
      B: 'Multiple myeloma',
      C: 'Diabetic ketoacidosis',
      D: 'Renal failure'
    },
    correctAnswer: 'B'
  },
  {
    id: 4,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'The osmolal gap is useful in diagnosing:',
    options: {
      A: 'Hyperthyroidism',
      B: 'Poisoning with toxic alcohols',
      C: 'Diabetes mellitus',
      D: 'Liver cirrhosis'
    },
    correctAnswer: 'B'
  },
  {
    id: 5,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'Which of the following is a cause of pseudohyponatremia?',
    options: {
      A: 'SIADH',
      B: 'Severe hyperglycemia',
      C: 'Hyperlipidemia',
      D: 'Renal failure'
    },
    correctAnswer: 'C'
  },
  {
    id: 6,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'A patient with serum Na* = 124 mmol/L, glucose = 40 mmol/L. Corrected sodium is approximately:',
    options: {
      A: '128 mmol/L',
      B: '132 mmol/L',
      C: '136 mmol/L',
      D: '140 mmol/L'
    },
    correctAnswer: 'C'
  },
  {
    id: 7,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'The most common cause of a normal anion gap metabolic acidosis is:',
    options: {
      A: 'Renal tubular acidosis',
      B: 'Diabetic ketoacidosis',
      C: 'Lactic acidosis',
      D: 'Methanol poisoning'
    },
    correctAnswer: 'A'
  },
  {
    id: 8,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'An increased osmolal gap (>10 mOsm/kg) is most consistent with:',
    options: {
      A: 'Severe dehydration',
      B: 'Toxic alcohol ingestion',
      C: 'Hypernatremia',
      D: 'SIADH'
    },
    correctAnswer: 'B'
  },
  {
    id: 9,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'Which electrolyte abnormality is typical in tumor lysis syndrome?',
    options: {
      A: 'Hypokalemia',
      B: 'Hypophosphatemia',
      C: 'Hyperkalemia',
      D: 'Hypouricemia'
    },
    correctAnswer: 'C'
  },
  {
    id: 10,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'A patient\'s ABG shows: pH 7.28, pCO2 60 mmHg, HCO3* 27 mmol/L. This indicates:',
    options: {
      A: 'Respiratory acidosis with partial compensation',
      B: 'Metabolic acidosis with respiratory compensation',
      C: 'Respiratory alkalosis',
      D: 'Metabolic alkalosis'
    },
    correctAnswer: 'A'
  },
  {
    id: 11,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'An anion gap of 28 mmol/L suggests:',
    options: {
      A: 'Normal state',
      B: 'Severe lactic acidosis',
      C: 'Renal tubular acidosis',
      D: 'Hypoalbuminemia'
    },
    correctAnswer: 'B'
  },
  {
    id: 12,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'Which of the following can cause spurious hypokalemia?',
    options: {
      A: 'Prolonged tourniquet use',
      B: 'Delayed sample separation in cold storage',
      C: 'Leukocytosis with high metabolic activity',
      D: 'EDTA contamination'
    },
    correctAnswer: 'C'
  },
  {
    id: 13,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'Which calculation is correct for serum osmolality?',
    options: {
      A: '2 x Na+ + Glucose/18 + Urea/2.8',
      B: 'Na* + K*+ CI + HCO3',
      C: 'Na+ x Cl / Urea',
      D: '(Na + K*) - (Cl + HCO3)'
    },
    correctAnswer: 'A'
  },
  {
    id: 14,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'Hyperchloremic metabolic acidosis with normal anion gap is typically due to:',
    options: {
      A: 'Severe diarrhea',
      B: 'Ethylene glycol poisoning',
      C: 'Lactic acidosis',
      D: 'Ketoacidosis'
    },
    correctAnswer: 'A'
  },
  {
    id: 15,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'Which of the following decreases ionized calcium levels?',
    options: {
      A: 'Acidosis',
      B: 'Alkalosis',
      C: 'Hyperkalemia',
      D: 'Hypophosphatemia'
    },
    correctAnswer: 'B'
  },
  {
    id: 16,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'SIADH is associated with:',
    options: {
      A: 'Low urine osmolality',
      B: 'High urine sodium',
      C: 'Hypernatremia',
      D: 'Metabolic alkalosis'
    },
    correctAnswer: 'B'
  },
  {
    id: 17,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'In metabolic alkalosis, expected respiratory compensation is:',
    options: {
      A: 'Hyperventilation',
      B: 'Hypoventilation',
      C: 'Increased renal H* secretion',
      D: 'Decreased renal bicarbonate retention'
    },
    correctAnswer: 'B'
  },
  {
    id: 18,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'The most common cause of hyponatremia in hospitalized patients is:',
    options: {
      A: 'SIADH',
      B: 'Heart failure',
      C: 'Renal failure',
      D: 'Hyperglycemia'
    },
    correctAnswer: 'A'
  },
  {
    id: 19,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'A patient\'s ABG: pH 7.52, HCO3- 33 mmol/L, pCO2 47 mmHg. Interpretation:',
    options: {
      A: 'Metabolic alkalosis with partial compensation',
      B: 'Respiratory alkalosis',
      C: 'Mixed acidosis',
      D: 'Normal ABG'
    },
    correctAnswer: 'A'
  },
  {
    id: 20,
    discipline: 'Clinical Chemistry - Electrolytes & Acid-Base',
    question: 'The "anion gap" is calculated as:',
    options: {
      A: '(Na* + K*) - (CI + HCO3)',
      B: '(Na+ - K*) - (CI + НCO3)',
      C: '(Na+ + CI) - (HCOz + K*)',
      D: '(Na + HCO3*) - (CI + K*)'
    },
    correctAnswer: 'A'
  },

  // Glucose Metabolism & Diabetes (21-40)
  {
    id: 21,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'A blood sample left at room temperature for several hours before separation will show:',
    options: {
      A: 'Glucose, ↓ Potassium',
      B: '↓ Glucose, ↑ Potassium',
      C: 'Stable glucose and potassium',
      D: '↑ Glucose, stable potassium'
    },
    correctAnswer: 'B'
  },
  {
    id: 22,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'HbA1c reflects glycemic control over:',
    options: {
      A: '1-2 weeks',
      B: '4-6 weeks',
      C: '8-12 weeks',
      D: '6 months'
    },
    correctAnswer: 'C'
  },
  {
    id: 23,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'Which condition can falsely lower HbA1c?',
    options: {
      A: 'Iron deficiency anemia',
      B: 'Hemolytic anemia',
      C: 'Vitamin B12 deficiency',
      D: 'Hyperlipidemia'
    },
    correctAnswer: 'B'
  },
  {
    id: 24,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'Which method is least affected by hemoglobin variants in HbA1c measurement?',
    options: {
      A: 'Ion-exchange HPLC',
      B: 'Immunoassay',
      C: 'Enzymatic assay',
      D: 'Electrophoresis'
    },
    correctAnswer: 'C'
  },
  {
    id: 25,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'Fructosamine reflects average glycemia over:',
    options: {
      A: '2-3 days',
      B: '2-3 weeks',
      C: '2-3 months',
      D: '6 months'
    },
    correctAnswer: 'B'
  },
  {
    id: 26,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'Which condition may give falsely high glucose readings with glucose oxidase method?',
    options: {
      A: 'High uric acid',
      B: 'High ascorbic acid',
      C: 'High creatinine',
      D: 'Low oxygen tension'
    },
    correctAnswer: 'D'
  },
  {
    id: 27,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'In Type 1 diabetes, the earliest autoantibody marker is:',
    options: {
      A: 'Anti-insulin antibody',
      B: 'GAD65 antibody',
      C: 'IA-2 antibody',
      D: 'ZnT8 antibody'
    },
    correctAnswer: 'A'
  },
  {
    id: 28,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'The renal threshold for glucose is approximately:',
    options: {
      A: '100 mg/dL',
      B: '120 mg/dL',
      C: '180 mg/dL',
      D: '250 mg/dL'
    },
    correctAnswer: 'C'
  },
  {
    id: 29,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'In diabetic ketoacidosis, serum osmolality is usually:',
    options: {
      A: 'Decreased',
      B: 'Normal',
      C: 'Increased',
      D: 'Variable'
    },
    correctAnswer: 'C'
  },
  {
    id: 30,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'C-peptide is useful in distinguishing:',
    options: {
      A: 'Type 1 vs Type 2 diabetes',
      B: 'Diabetes vs prediabetes',
      C: 'Stress hyperglycemia vs diabetes',
      D: 'HbA1c vs fructosamine'
    },
    correctAnswer: 'A'
  },
  {
    id: 31,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'A patient has fasting glucose = 6.4 mmol/L, 2-h OGTT = 8.2 mmol/L. Diagnosis:',
    options: {
      A: 'Normal glucose tolerance',
      B: 'Impaired fasting glucose',
      C: 'Diabetes mellitus',
      D: 'Impaired glucose tolerance'
    },
    correctAnswer: 'D'
  },
  {
    id: 32,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'Glucose measurement by hexokinase method involves monitoring:',
    options: {
      A: 'NADH production at 340 nm',
      B: 'Oxygen consumption',
      C: 'Reduction of copper ions',
      D: 'Production of lactate'
    },
    correctAnswer: 'A'
  },
  {
    id: 33,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'Which glycated protein assay is unaffected by hemoglobinopathies?',
    options: {
      A: 'HbA1c',
      B: 'Fructosamine',
      C: 'HPLC HbA1c',
      D: 'Ion-exchange chromatography'
    },
    correctAnswer: 'B'
  },
  {
    id: 34,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'In nonketotic hyperglycinemia, the abnormal metabolite is:',
    options: {
      A: 'Glucose',
      B: 'Glycine',
      C: 'Galactose',
      D: 'Lactate'
    },
    correctAnswer: 'B'
  },
  {
    id: 35,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'In glycogen storage disease type I (von Gierke), the defect is in:',
    options: {
      A: 'Glucose-6-phosphatase',
      B: 'Hexokinase',
      C: 'Phosphofructokinase',
      D: 'Pyruvate kinase'
    },
    correctAnswer: 'A'
  },
  {
    id: 36,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'Hypoglycemia after fructose ingestion suggests deficiency of:',
    options: {
      A: 'Aldolase B',
      B: 'Galactokinase',
      C: 'Glucose oxidase',
      D: 'Pyruvate dehydrogenase'
    },
    correctAnswer: 'A'
  },
  {
    id: 37,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'The oral glucose tolerance test is invalid if:',
    options: {
      A: 'Patient is dehydrated',
      B: 'Blood sample hemolyzed',
      C: 'Patient is anemic',
      D: 'Serum bilirubin elevated'
    },
    correctAnswer: 'A'
  },
  {
    id: 38,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'In neonatal hypoglycemia, the most common metabolic defect is:',
    options: {
      A: 'Galactosemia',
      B: 'Glycogen storage disease',
      C: 'Congenital hyperinsulinism',
      D: 'Fructose intolerance'
    },
    correctAnswer: 'C'
  },
  {
    id: 39,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'Which is the best long-term glycemic marker in end-stage renal disease?',
    options: {
      A: 'HbA1c',
      B: 'Glycated albumin',
      C: 'Random glucose',
      D: '2-h OGTT'
    },
    correctAnswer: 'B'
  },
  {
    id: 40,
    discipline: 'Clinical Chemistry - Glucose Metabolism',
    question: 'What is the normal fasting blood glucose range?',
    options: {
      A: '3.0-5.0 mmol/L',
      B: '4.0-6.0 mmol/L',
      C: '5.0-8.0 mmol/L',
      D: '2.0-4.0 mmol/L'
    },
    correctAnswer: 'B'
  },

  // Proteins & Enzymes (41-60)
  {
    id: 41,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'In nephrotic syndrome, the serum protein pattern typically shows:',
    options: {
      A: '↓Albumin, ↑α2-globulin, ↑β-lipoprotein',
      B: '↑Albumin, ↓α2-globulin',
      C: '↓γ-globulin only',
      D: 'Polyclonal γ-spike'
    },
    correctAnswer: 'A'
  },
  {
    id: 42,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'CRP is best measured by:',
    options: {
      A: 'Turbidimetry/nephelometry (high-sensitivity)',
      B: 'Biuret method',
      C: 'Dye-binding with BCG',
      D: 'Kjeldahl'
    },
    correctAnswer: 'A'
  },
  {
    id: 43,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'In CSF electrophoresis for multiple sclerosis, the hallmark is:',
    options: {
      A: 'Decreased albumin index',
      B: 'Oligoclonal bands in γ-region',
      C: 'α2 spike',
      D: 'Monoclonal IgM spike'
    },
    correctAnswer: 'B'
  },
  {
    id: 44,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'Which enzyme is most stable and specific for pancreatic injury?',
    options: {
      A: 'Total amylase',
      B: 'Salivary amylase',
      C: 'Lipase',
      D: 'LDH-1'
    },
    correctAnswer: 'C'
  },
  {
    id: 45,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'LDH "flip" (LDH-1 > LDH-2) is classically seen in:',
    options: {
      A: 'Viral hepatitis',
      B: 'Myocardial infarction or hemolysis',
      C: 'Pancreatitis',
      D: 'Obstructive jaundice'
    },
    correctAnswer: 'B'
  },
  {
    id: 46,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'Which condition elevates CK-BB?',
    options: {
      A: 'Skeletal muscle injury',
      B: 'Brain injury or carcinoma',
      C: 'Myocardial infarction',
      D: 'Hypothyroidism'
    },
    correctAnswer: 'B'
  },
  {
    id: 47,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'Total protein by Biuret is falsely low with:',
    options: {
      A: 'Hemolysis',
      B: 'Icterus',
      C: 'Marked lipemia (light scatter)',
      D: 'High γ-globulins'
    },
    correctAnswer: 'C'
  },
  {
    id: 48,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'Albumin by bromocresol green (BCG) may be falsely high in:',
    options: {
      A: 'Monoclonal gammopathy',
      B: 'Dehydration only',
      C: 'Acute blood loss',
      D: 'Severe hypernatremia'
    },
    correctAnswer: 'A'
  },
  {
    id: 49,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'A monoclonal spike with β-γ bridging suggests:',
    options: {
      A: 'Acute-phase reaction',
      B: 'Cirrhosis with polyclonal γ increase',
      C: 'Nephrotic syndrome',
      D: 'IgA myeloma (migrates toward β)'
    },
    correctAnswer: 'D'
  },
  {
    id: 50,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'Serum protein electrophoresis shows a narrow γ spike; most appropriate follow-up:',
    options: {
      A: 'Serum viscosity',
      B: 'Immunofixation electrophoresis',
      C: 'Ammonia level',
      D: 'Haptoglobin'
    },
    correctAnswer: 'B'
  },
  {
    id: 51,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'Prealbumin (transthyretin) is most useful to assess:',
    options: {
      A: 'Iron status',
      B: 'Short-term nutritional status',
      C: 'Long-term protein status',
      D: 'Inflammation'
    },
    correctAnswer: 'B'
  },
  {
    id: 52,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'Which increases with active sarcoidosis?',
    options: {
      A: 'ACE',
      B: 'Ceruloplasmin',
      C: 'Transferrin',
      D: 'Haptoglobin'
    },
    correctAnswer: 'A'
  },
  {
    id: 53,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'In acute intermittent porphyria, which precursor is elevated in urine?',
    options: {
      A: 'Coproporphyrin III',
      B: 'δ-ALA and PBG',
      C: 'Uroporphyrin I',
      D: 'Protoporphyrin IX'
    },
    correctAnswer: 'B'
  },
  {
    id: 54,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'Lead poisoning primarily inhibits:',
    options: {
      A: 'Uroporphyrinogen decarboxylase',
      B: 'ALA dehydratase & ferrochelatase',
      C: 'Porphobilinogen deaminase',
      D: 'ALA synthase'
    },
    correctAnswer: 'B'
  },
  {
    id: 55,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'In iron studies, the typical pattern in anemia of chronic disease is:',
    options: {
      A: '↓ Serum iron, ↑ TIBC, ↓ Ferritin',
      B: '↓ Serum iron, ↓ TIBC, ↑ Ferritin',
      C: '↑ Serum iron, ↓ TIBC, ↑ Ferritin',
      D: '↓ Serum iron, ↑ TIBC, ↑ Ferritin'
    },
    correctAnswer: 'B'
  },
  {
    id: 56,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'Which of the following enzymes is most specific for hepatocellular damage?',
    options: {
      A: 'ALP',
      B: 'AST',
      C: 'ALT',
      D: 'GGT'
    },
    correctAnswer: 'C'
  },
  {
    id: 57,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'In which condition is serum amylase normal but serum lipase markedly increased?',
    options: {
      A: 'Acute pancreatitis',
      B: 'Renal failure',
      C: 'Hypertriglyceridemia-associated pancreatitis',
      D: 'Mumps'
    },
    correctAnswer: 'C'
  },
  {
    id: 58,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'The laboratory test most specific for Wilson\'s disease is:',
    options: {
      A: 'Serum ceruloplasmin',
      B: 'Serum copper',
      C: '24-hour urinary copper',
      D: 'Serum ferritin'
    },
    correctAnswer: 'C'
  },
  {
    id: 59,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'The "delta check" in clinical chemistry is used for:',
    options: {
      A: 'Calibration verification',
      B: 'Comparing current and previous patient results',
      C: 'Internal quality control',
      D: 'External quality assessment'
    },
    correctAnswer: 'B'
  },
  {
    id: 60,
    discipline: 'Clinical Chemistry - Proteins & Enzymes',
    question: 'In myocardial infarction, Troponin I remains elevated for:',
    options: {
      A: '6-12 hours',
      B: '24 hours',
      C: '7-10 days',
      D: '14 days'
    },
    correctAnswer: 'C'
  },

  // Lipids & Lipoproteins (61-70)
  {
    id: 61,
    discipline: 'Clinical Chemistry - Lipids & Lipoproteins',
    question: 'The "Friedewald formula" for LDL estimation is invalid if:',
    options: {
      A: 'HDL > 1.5 mmol/L',
      B: 'Triglycerides > 4.5 mmol/L',
      C: 'LDL < 2.0 mmol/L',
      D: 'Total cholesterol < 3.5 mmol/L'
    },
    correctAnswer: 'B'
  },
  {
    id: 62,
    discipline: 'Clinical Chemistry - Lipids & Lipoproteins',
    question: 'In lipoprotein(a) [Lp(a)] testing, increased levels primarily raise risk of:',
    options: {
      A: 'Diabetes',
      B: 'Atherosclerotic CVD',
      C: 'Heart failure with preserved EF',
      D: 'Pulmonary embolism'
    },
    correctAnswer: 'B'
  },
  {
    id: 63,
    discipline: 'Clinical Chemistry - Lipids & Lipoproteins',
    question: 'Non-HDL cholesterol equals:',
    options: {
      A: 'TC - HDL-C',
      B: 'LDL-C - HDL-C',
      C: 'TG/5 - HDL-C',
      D: 'ApoB - ApoA1'
    },
    correctAnswer: 'A'
  },
  {
    id: 64,
    discipline: 'Clinical Chemistry - Lipids & Lipoproteins',
    question: 'Marked hypertriglyceridemia (>11.3 mmol/L; >1000 mg/dL) increases risk of:',
    options: {
      A: 'MI',
      B: 'Acute pancreatitis',
      C: 'Stroke exclusively',
      D: 'Atrial fibrillation'
    },
    correctAnswer: 'B'
  },
  {
    id: 65,
    discipline: 'Clinical Chemistry - Lipids & Lipoproteins',
    question: 'ApoB best reflects:',
    options: {
      A: 'HDL particle number',
      B: 'Total atherogenic particle number (VLDL/IDL/LDL)',
      C: 'LCAT activity',
      D: 'CETP activity'
    },
    correctAnswer: 'B'
  },
  {
    id: 66,
    discipline: 'Clinical Chemistry - Lipids & Lipoproteins',
    question: 'A patient on PCSK9 inhibitor shows the largest reduction in:',
    options: {
      A: 'HDL-C',
      B: 'Triglycerides',
      C: 'LDL-C',
      D: 'LpX'
    },
    correctAnswer: 'C'
  },
  {
    id: 67,
    discipline: 'Clinical Chemistry - Lipids & Lipoproteins',
    question: 'Cholestasis often elevates:',
    options: {
      A: 'Lp(a)',
      B: 'LDL-C only',
      C: 'Lipoprotein X (LpX)',
      D: 'HDL2'
    },
    correctAnswer: 'C'
  },
  {
    id: 68,
    discipline: 'Clinical Chemistry - Lipids & Lipoproteins',
    question: 'Direct LDL-C methods are preferable over Friedewald when:',
    options: {
      A: 'HDL-C high',
      B: 'TG elevated/moderately high or nonfasting',
      C: 'Total cholesterol low',
      D: 'Age < 18 years'
    },
    correctAnswer: 'B'
  },
  {
    id: 69,
    discipline: 'Clinical Chemistry - Lipids & Lipoproteins',
    question: 'Primary chylomicronemia (LPL deficiency) lipid pattern:',
    options: {
      A: 'High LDL-C',
      B: 'High HDL-C',
      C: 'Massive TG with creamy supernatant',
      D: 'Low TG, high Lp(a)'
    },
    correctAnswer: 'C'
  },
  {
    id: 70,
    discipline: 'Clinical Chemistry - Lipids & Lipoproteins',
    question: 'Which lipoprotein is considered "good" cholesterol?',
    options: {
      A: 'LDL',
      B: 'VLDL',
      C: 'HDL',
      D: 'Chylomicron'
    },
    correctAnswer: 'C'
  },

  // Liver Function (71-80)
  {
    id: 71,
    discipline: 'Clinical Chemistry - Liver Function',
    question: 'In a patient with obstructive jaundice, which pattern of liver enzymes is expected?',
    options: {
      A: '↑ALT, ↑AST, mild ↑ALP',
      B: 'Normal ALT, ↑ALP, ↑GGT',
      C: '↑ALT, ↑AST, normal ALP',
      D: '↑LDH, normal ALT, ↑bilirubin'
    },
    correctAnswer: 'B'
  },
  {
    id: 72,
    discipline: 'Clinical Chemistry - Liver Function',
    question: 'AST/ALT ratio >2 suggests:',
    options: {
      A: 'NAFLD',
      B: 'Alcoholic liver disease',
      C: 'Viral hepatitis',
      D: 'Autoimmune hepatitis'
    },
    correctAnswer: 'B'
  },
  {
    id: 73,
    discipline: 'Clinical Chemistry - Liver Function',
    question: 'Marked ↑ALP with ↑GGT indicates:',
    options: {
      A: 'Bone disease',
      B: 'Cholestasis/hepatic origin',
      C: 'Hemolysis',
      D: 'Thyrotoxicosis'
    },
    correctAnswer: 'B'
  },
  {
    id: 74,
    discipline: 'Clinical Chemistry - Liver Function',
    question: 'In Gilbert syndrome, the predominant abnormality is:',
    options: {
      A: '↑ Conjugated bilirubin',
      B: '↑ Unconjugated bilirubin (mild, fasting-induced)',
      C: '↑ALP',
      D: '↑Ammonia'
    },
    correctAnswer: 'B'
  },
  {
    id: 75,
    discipline: 'Clinical Chemistry - Liver Function',
    question: 'Urobilinogen in urine is typically:',
    options: {
      A: 'Absent in complete obstruction',
      B: 'High in complete obstruction',
      C: 'Absent in hemolysis',
      D: 'High in Gilbert syndrome only'
    },
    correctAnswer: 'A'
  },
  {
    id: 76,
    discipline: 'Clinical Chemistry - Liver Function',
    question: 'Ammonia specimens must be:',
    options: {
      A: 'Kept at room temperature',
      B: 'Collected in fluoride oxalate',
      C: 'Placed on ice and separated quickly',
      D: 'Collected postprandially'
    },
    correctAnswer: 'C'
  },
  {
    id: 77,
    discipline: 'Clinical Chemistry - Liver Function',
    question: 'In cholestasis, bile acids are:',
    options: {
      A: 'Normal',
      B: 'Decreased',
      C: 'Increased early and sensitive',
      D: 'Only increased in cirrhosis'
    },
    correctAnswer: 'C'
  },
  {
    id: 78,
    discipline: 'Clinical Chemistry - Liver Function',
    question: 'α1-antitrypsin phenotype PiZZ is associated with:',
    options: {
      A: 'Cirrhosis & early emphysema',
      B: 'Nephrotic syndrome',
      C: 'Hemolytic anemia',
      D: 'Porphyrias'
    },
    correctAnswer: 'A'
  },
  {
    id: 79,
    discipline: 'Clinical Chemistry - Liver Function',
    question: 'Which protein is synthesized by the liver and is a marker of synthetic function?',
    options: {
      A: 'Albumin',
      B: 'Globulin',
      C: 'Fibrinogen',
      D: 'Ferritin'
    },
    correctAnswer: 'A'
  },
  {
    id: 80,
    discipline: 'Clinical Chemistry - Liver Function',
    question: 'In acute hepatitis, which liver enzyme rises first?',
    options: {
      A: 'ALP',
      B: 'ALT',
      C: 'GGT',
      D: 'LDH'
    },
    correctAnswer: 'B'
  },

  // Renal Function (81-90)
  {
    id: 81,
    discipline: 'Clinical Chemistry - Renal Function',
    question: 'The most specific early marker of glomerular dysfunction:',
    options: {
      A: 'Serum creatinine',
      B: 'BUN',
      C: 'Cystatin C',
      D: 'Uric acid'
    },
    correctAnswer: 'C'
  },
  {
    id: 82,
    discipline: 'Clinical Chemistry - Renal Function',
    question: 'eGFR by CKD-EPI is least reliable in:',
    options: {
      A: 'Average BMI adults',
      B: 'Cachectic or amputee patients (abnormal muscle mass)',
      C: 'Middle-aged women',
      D: 'Well-trained athletes'
    },
    correctAnswer: 'B'
  },
  {
    id: 83,
    discipline: 'Clinical Chemistry - Renal Function',
    question: 'Pre-renal azotemia pattern:',
    options: {
      A: 'BUN:Cr< 10, FENa > 2%',
      B: 'BUN:Cr> 20, FENa< 1%',
      C: 'BUN:Cr = 10-15, FENa 1-2%',
      D: 'BUN:Cr> 30, FENa> 2%'
    },
    correctAnswer: 'B'
  },
  {
    id: 84,
    discipline: 'Clinical Chemistry - Renal Function',
    question: 'Creatinine Jaffe method is falsely high with:',
    options: {
      A: 'Glucose',
      B: 'Bilirubin (falsely low)',
      C: 'Ketones and cephalosporins (positive bias)',
      D: 'Hemoglobin'
    },
    correctAnswer: 'C'
  },
  {
    id: 85,
    discipline: 'Clinical Chemistry - Renal Function',
    question: 'Fractional excretion of sodium (FENa) requires:',
    options: {
      A: 'Serum/urine Na and Cr',
      B: 'Serum/urine K and Cr',
      C: 'Serum/urine urea only',
      D: 'Spot urine protein/Cr'
    },
    correctAnswer: 'A'
  },
  {
    id: 86,
    discipline: 'Clinical Chemistry - Renal Function',
    question: 'Which test is best for estimating the glomerular filtration rate (GFR)?',
    options: {
      A: 'Serum creatinine',
      B: 'Blood urea nitrogen (BUN)',
      C: 'Creatinine clearance',
      D: 'Urine protein'
    },
    correctAnswer: 'C'
  },
  {
    id: 87,
    discipline: 'Clinical Chemistry - Renal Function',
    question: 'An increased BUN:creatinine ratio suggests:',
    options: {
      A: 'Intrinsic renal disease',
      B: 'Prerenal azotemia',
      C: 'Normal kidney function',
      D: 'Hypokalemia'
    },
    correctAnswer: 'B'
  },
  {
    id: 88,
    discipline: 'Clinical Chemistry - Renal Function',
    question: 'Which test detects early diabetic nephropathy?',
    options: {
      A: 'Serum urea',
      B: 'Serum creatinine',
      C: 'Urine microalbumin',
      D: 'Urinalysis'
    },
    correctAnswer: 'C'
  },
  {
    id: 89,
    discipline: 'Clinical Chemistry - Renal Function',
    question: 'In nephrotic syndrome, which of the following is found in high amounts in urine?',
    options: {
      A: 'Urea',
      B: 'Creatinine',
      C: 'Protein',
      D: 'Glucose'
    },
    correctAnswer: 'C'
  },
  {
    id: 90,
    discipline: 'Clinical Chemistry - Renal Function',
    question: 'The primary source of urea in the body is:',
    options: {
      A: 'Muscle metabolism',
      B: 'DNA breakdown',
      C: 'Protein catabolism',
      D: 'Fat metabolism'
    },
    correctAnswer: 'C'
  },

  // Endocrinology (91-100)
  {
    id: 91,
    discipline: 'Clinical Chemistry - Endocrinology',
    question: 'A patient with hypercalcemia and low PTH most likely has:',
    options: {
      A: 'Primary hyperparathyroidism',
      B: 'Secondary hyperparathyroidism',
      C: 'Malignancy-associated hypercalcemia',
      D: 'Vitamin D deficiency'
    },
    correctAnswer: 'C'
  },
  {
    id: 92,
    discipline: 'Clinical Chemistry - Endocrinology',
    question: 'Primary hyperparathyroidism labs:',
    options: {
      A: '↑ Ca, ↓P, ↑PTH',
      B: '↓ Ca, ↑P, ↑PTH',
      C: '↑ Ca, ↑P, ↓PTH',
      D: '↓ Ca, ↓P, ↓PTH'
    },
    correctAnswer: 'A'
  },
  {
    id: 93,
    discipline: 'Clinical Chemistry - Endocrinology',
    question: 'Hypercalcemia with suppressed PTH suggests:',
    options: {
      A: 'Primary HPT',
      B: 'Familial hypocalciuric hypercalcemia',
      C: 'Malignancy (PTHrP) or vitamin D excess',
      D: 'Tertiary HPT'
    },
    correctAnswer: 'C'
  },
  {
    id: 94,
    discipline: 'Clinical Chemistry - Endocrinology',
    question: 'In Cushing syndrome screening, best initial test:',
    options: {
      A: 'Random cortisol',
      B: 'Late-night salivary cortisol',
      C: 'Morning ACTH',
      D: 'Urine sodium'
    },
    correctAnswer: 'B'
  },
  {
    id: 95,
    discipline: 'Clinical Chemistry - Endocrinology',
    question: 'Central (secondary) hypothyroidism pattern:',
    options: {
      A: '↑TSH, ↓ FT4',
      B: '↓TSH, ↓ FT4',
      C: '↑TSH, normal FT4',
      D: 'Normal TSH, ↓FT3'
    },
    correctAnswer: 'B'
  },
  {
    id: 96,
    discipline: 'Clinical Chemistry - Endocrinology',
    question: 'Euthyroid sick syndrome often shows:',
    options: {
      A: 'Low FT4',
      B: 'Isolated low T3 (↓T3)',
      C: 'High TSH',
      D: 'High FT3'
    },
    correctAnswer: 'B'
  },
  {
    id: 97,
    discipline: 'Clinical Chemistry - Endocrinology',
    question: 'Prolactin macroprolactin interference is best excluded by:',
    options: {
      A: 'Serial dilution',
      B: 'PEG precipitation',
      C: 'Heterophile blocking tube',
      D: 'Biotin depletion'
    },
    correctAnswer: 'B'
  },
  {
    id: 98,
    discipline: 'Clinical Chemistry - Endocrinology',
    question: '17-hydroxyprogesterone screening is used for:',
    options: {
      A: 'Addison disease',
      B: 'Congenital adrenal hyperplasia (21-hydroxylase deficiency)',
      C: 'Pheochromocytoma',
      D: 'Hyperthyroidism'
    },
    correctAnswer: 'B'
  },
  {
    id: 99,
    discipline: 'Clinical Chemistry - Endocrinology',
    question: 'Primary aldosteronism screening uses:',
    options: {
      A: '24-h urine cortisol',
      B: 'Aldosterone-renin ratio (ARR)',
      C: 'Plasma catecholamines',
      D: 'VMA'
    },
    correctAnswer: 'B'
  },
  {
    id: 100,
    discipline: 'Clinical Chemistry - Endocrinology',
    question: 'Pheochromocytoma biochemical test of choice:',
    options: {
      A: 'Plasma free metanephrines',
      B: 'Random catecholamines',
      C: '24-h VMA alone',
      D: 'Serum dopamine'
    },
    correctAnswer: 'A'
  },

  // Toxicology & Drug Monitoring (101-110)
  {
    id: 101,
    discipline: 'Clinical Chemistry - Toxicology',
    question: 'Acetaminophen toxicity nomogram requires time since ingestion between:',
    options: {
      A: '0-2 h',
      B: '4-24 h (single acute ingestion)',
      C: '24-72 h',
      D: 'Any time'
    },
    correctAnswer: 'B'
  },
  {
    id: 102,
    discipline: 'Clinical Chemistry - Toxicology',
    question: 'Salicylate toxicity acid-base pattern can show:',
    options: {
      A: 'Pure metabolic acidosis',
      B: 'Early respiratory alkalosis → mixed with metabolic acidosis',
      C: 'Pure respiratory acidosis',
      D: 'Pure metabolic alkalosis'
    },
    correctAnswer: 'B'
  },
  {
    id: 103,
    discipline: 'Clinical Chemistry - Toxicology',
    question: 'Digoxin immunoassays may be falsely high due to:',
    options: {
      A: 'HAMA only',
      B: 'Endogenous digoxin-like immunoreactive substances',
      C: 'Biotin interference',
      D: 'Hemoglobin'
    },
    correctAnswer: 'B'
  },
  {
    id: 104,
    discipline: 'Clinical Chemistry - Toxicology',
    question: 'Peak levels for aminoglycosides are drawn:',
    options: {
      A: 'Immediately after infusion starts',
      B: '30 min after end of infusion',
      C: 'Trough at any time',
      D: 'With morning labs'
    },
    correctAnswer: 'B'
  },
  {
    id: 105,
    discipline: 'Clinical Chemistry - Toxicology',
    question: 'Ethylene glycol poisoning hallmark lab:',
    options: {
      A: 'High osmolal gap → later high anion gap with calcium oxalate crystals',
      B: 'Low anion gap with hyperchloremia',
      C: 'Hyperammonemia',
      D: 'Hypermagnesemia'
    },
    correctAnswer: 'A'
  },
  {
    id: 106,
    discipline: 'Clinical Chemistry - Toxicology',
    question: 'In ethylene glycol poisoning, crystals seen in urine are:',
    options: {
      A: 'Calcium phosphate',
      B: 'Calcium oxalate',
      C: 'Cystine',
      D: 'Uric acid'
    },
    correctAnswer: 'B'
  },
  {
    id: 107,
    discipline: 'Clinical Chemistry - Toxicology',
    question: 'Biotin interference in sandwich immunoassays typically causes:',
    options: {
      A: 'Falsely high results',
      B: 'Falsely low results',
      C: 'No effect',
      D: 'Only affects cortisol'
    },
    correctAnswer: 'B'
  },
  {
    id: 108,
    discipline: 'Clinical Chemistry - Toxicology',
    question: 'The "delta gap" is used in:',
    options: {
      A: 'Evaluating mixed acid-base disorders',
      B: 'Assessing anion gap accuracy',
      C: 'Correcting sodium for hyperglycemia',
      D: 'Calculating serum osmolality'
    },
    correctAnswer: 'A'
  },
  {
    id: 109,
    discipline: 'Clinical Chemistry - Toxicology',
    question: 'In lactic acidosis, which is typically elevated?',
    options: {
      A: 'Lactate > 5 mmol/L',
      B: 'pH > 7.45',
      C: 'Bicarbonate > 26 mmol/L',
      D: 'pCO2 < 20 mmHg'
    },
    correctAnswer: 'A'
  },
  {
    id: 110,
    discipline: 'Clinical Chemistry - Toxicology',
    question: 'A low ceruloplasmin with high urinary copper suggests:',
    options: {
      A: 'Hemochromatosis',
      B: 'Wilson disease',
      C: 'A1AT deficiency',
      D: 'Autoimmune cholangitis'
    },
    correctAnswer: 'B'
  },

  // Tumor Markers (111-120)
  {
    id: 111,
    discipline: 'Clinical Chemistry - Tumor Markers',
    question: 'Which of the following is not a tumor marker?',
    options: {
      A: 'AFP',
      B: 'CEA',
      C: 'CA-125',
      D: 'ALT'
    },
    correctAnswer: 'D'
  },
  {
    id: 112,
    discipline: 'Clinical Chemistry - Tumor Markers',
    question: 'AFP is elevated in:',
    options: {
      A: 'Pancreatic carcinoma',
      B: 'Hepatocellular carcinoma & nonseminomatous germ cell tumors',
      C: 'Prostate cancer only',
      D: 'Thyroid cancer'
    },
    correctAnswer: 'B'
  },
  {
    id: 113,
    discipline: 'Clinical Chemistry - Tumor Markers',
    question: 'PSA density/velocity are used to:',
    options: {
      A: 'Replace PSA',
      B: 'Improve specificity for prostate cancer risk',
      C: 'Detect BPH exclusively',
      D: 'Monitor renal cancer'
    },
    correctAnswer: 'B'
  },
  {
    id: 114,
    discipline: 'Clinical Chemistry - Tumor Markers',
    question: 'CA 19-9 is primarily used in:',
    options: {
      A: 'Ovarian cancer screening',
      B: 'Pancreatic cancer monitoring',
      C: 'Colon cancer screening',
      D: 'Lung cancer diagnosis'
    },
    correctAnswer: 'B'
  },
  {
    id: 115,
    discipline: 'Clinical Chemistry - Tumor Markers',
    question: 'Calcitonin is a marker for:',
    options: {
      A: 'Follicular thyroid carcinoma',
      B: 'Medullary thyroid carcinoma',
      C: 'Papillary thyroid carcinoma',
      D: 'Anaplastic thyroid carcinoma'
    },
    correctAnswer: 'B'
  },
  {
    id: 116,
    discipline: 'Clinical Chemistry - Tumor Markers',
    question: 'Which tumor marker is used in the diagnosis of prostate cancer?',
    options: {
      A: 'AFP',
      B: 'CA-125',
      C: 'CEA',
      D: 'PSA'
    },
    correctAnswer: 'D'
  },
  {
    id: 117,
    discipline: 'Clinical Chemistry - Tumor Markers',
    question: 'AFP (alpha-fetoprotein) is raised in:',
    options: {
      A: 'Liver cancer',
      B: 'Breast cancer',
      C: 'Lung cancer',
      D: 'Pancreatic cancer'
    },
    correctAnswer: 'A'
  },
  {
    id: 118,
    discipline: 'Clinical Chemistry - Tumor Markers',
    question: 'Which of the following is a negative acute-phase reactant?',
    options: {
      A: 'CRP',
      B: 'Fibrinogen',
      C: 'Albumin',
      D: 'Ferritin'
    },
    correctAnswer: 'C'
  },
  {
    id: 119,
    discipline: 'Clinical Chemistry - Tumor Markers',
    question: 'Which of these is a marker of inflammation?',
    options: {
      A: 'C-reactive protein',
      B: 'Troponin',
      C: 'LDH',
      D: 'Uric acid'
    },
    correctAnswer: 'A'
  },
  {
    id: 120,
    discipline: 'Clinical Chemistry - Tumor Markers',
    question: 'Which marker is used to assess iron stores?',
    options: {
      A: 'Serum iron',
      B: 'TIBC',
      C: 'Transferrin',
      D: 'Ferritin'
    },
    correctAnswer: 'D'
  },

  // General Clinical Chemistry (121-160)
  {
    id: 121,
    discipline: 'Clinical Chemistry - General',
    question: 'The main reason arterial blood is preferred for blood gas analysis is:',
    options: {
      A: 'Less prone to hemolysis',
      B: 'Higher bicarbonate content',
      C: 'Reflects tissue oxygenation better',
      D: 'Lower contamination risk'
    },
    correctAnswer: 'C'
  },
  {
    id: 122,
    discipline: 'Clinical Chemistry - General',
    question: 'In metabolic alkalosis, which of the following findings is expected?',
    options: {
      A: '↓pH, ↑pCO2, ↓HCO3',
      B: '↑pH, ↑HCO3, ↑pCO2 (compensatory)',
      C: '↑pH, ↓HCO3, ↓pCO2',
      D: '↓pH, ↑HCO3, ↑pCO2'
    },
    correctAnswer: 'B'
  },
  {
    id: 123,
    discipline: 'Clinical Chemistry - General',
    question: 'Which of the following can cause spurious hypocalcemia?',
    options: {
      A: 'Hemolysis',
      B: 'Hypoalbuminemia',
      C: 'EDTA contamination',
      D: 'All of the above'
    },
    correctAnswer: 'D'
  },
  {
    id: 124,
    discipline: 'Clinical Chemistry - General',
    question: 'Respiratory alkalosis is characterized by:',
    options: {
      A: '↑pH, ↓pCO2, ↓HCO3',
      B: '↓pH, ↑pCO2, ↑HCO3',
      C: '↑pH, ↑pCO2, ↑HCO3',
      D: '↓pH, ↓pCO2, ↓HCO3'
    },
    correctAnswer: 'A'
  },
  {
    id: 125,
    discipline: 'Clinical Chemistry - General',
    question: 'Hypokalemia in metabolic alkalosis is primarily due to:',
    options: {
      A: 'Shift of K+ into cells',
      B: 'Renal loss due to aldosterone activity',
      C: 'Increased GI secretion',
      D: 'Hemodilution'
    },
    correctAnswer: 'B'
  },
  {
    id: 126,
    discipline: 'Clinical Chemistry - General',
    question: 'Which of the following is used in the glucose oxidase method?',
    options: {
      A: 'Hexokinase',
      B: 'Peroxidase',
      C: 'Dehydrogenase',
      D: 'Glucokinase'
    },
    correctAnswer: 'B'
  },
  {
    id: 127,
    discipline: 'Clinical Chemistry - General',
    question: 'Glucose is reabsorbed in the kidney at a renal threshold of:',
    options: {
      A: '10 mmol/L',
      B: '8 mmol/L',
      C: '5 mmol/L',
      D: '15 mmol/L'
    },
    correctAnswer: 'B'
  },
  {
    id: 128,
    discipline: 'Clinical Chemistry - General',
    question: 'Which hormone opposes the action of insulin?',
    options: {
      A: 'Glucagon',
      B: 'Amylin',
      C: 'Leptin',
      D: 'Somatostatin'
    },
    correctAnswer: 'A'
  },
  {
    id: 129,
    discipline: 'Clinical Chemistry - General',
    question: 'The primary energy source for the brain is:',
    options: {
      A: 'Protein',
      B: 'Fatty acids',
      C: 'Glucose',
      D: 'Ketones'
    },
    correctAnswer: 'C'
  },
  {
    id: 130,
    discipline: 'Clinical Chemistry - General',
    question: 'Which of the following is the primary hormone responsible for lowering blood glucose?',
    options: {
      A: 'Glucagon',
      B: 'Cortisol',
      C: 'Insulin',
      D: 'Epinephrine'
    },
    correctAnswer: 'C'
  },
  {
    id: 131,
    discipline: 'Clinical Chemistry - General',
    question: 'A fasting plasma glucose level of 130 mg/dL is classified as:',
    options: {
      A: 'Normal',
      B: 'Hypoglycemia',
      C: 'Impaired fasting glucose',
      D: 'Diabetes mellitus'
    },
    correctAnswer: 'D'
  },
  {
    id: 132,
    discipline: 'Clinical Chemistry - General',
    question: 'In Type 1 Diabetes Mellitus, the basic defect is:',
    options: {
      A: 'Insulin resistance',
      B: 'Autoimmune destruction of beta cells',
      C: 'Excess glucagon',
      D: 'Increased insulin production'
    },
    correctAnswer: 'B'
  },
  {
    id: 133,
    discipline: 'Clinical Chemistry - General',
    question: 'Which of the following is a complication of uncontrolled diabetes?',
    options: {
      A: 'Retinopathy',
      B: 'Nephropathy',
      C: 'Neuropathy',
      D: 'All of the above'
    },
    correctAnswer: 'D'
  },
  {
    id: 134,
    discipline: 'Clinical Chemistry - General',
    question: 'The most sensitive test for early liver cell injury is:',
    options: {
      A: 'Bilirubin',
      B: 'AST',
      C: 'ALT',
      D: 'PT/INR'
    },
    correctAnswer: 'C'
  },
  {
    id: 135,
    discipline: 'Clinical Chemistry - General',
    question: 'Which of the following is the major extracellular cation?',
    options: {
      A: 'Sodium',
      B: 'Potassium',
      C: 'Calcium',
      D: 'Magnesium'
    },
    correctAnswer: 'A'
  },
  {
    id: 136,
    discipline: 'Clinical Chemistry - General',
    question: 'Which of these is not a common cause of hyperkalemia?',
    options: {
      A: 'Renal failure',
      B: 'Addison\'s disease',
      C: 'Insulin overdose',
      D: 'Hemolysis'
    },
    correctAnswer: 'C'
  },
  {
    id: 137,
    discipline: 'Clinical Chemistry - General',
    question: 'Hypokalemia is associated with:',
    options: {
      A: 'Muscle weakness',
      B: 'Cardiac arrhythmias',
      C: 'Metabolic alkalosis',
      D: 'All of the above'
    },
    correctAnswer: 'D'
  },
  {
    id: 138,
    discipline: 'Clinical Chemistry - General',
    question: 'The normal arterial blood pH is:',
    options: {
      A: '6.8 - 7.0',
      B: '7.35 - 7.45',
      C: '7.45 - 7.55',
      D: '7.55 - 7.65'
    },
    correctAnswer: 'B'
  },
  {
    id: 139,
    discipline: 'Clinical Chemistry - General',
    question: 'Metabolic acidosis is characterized by:',
    options: {
      A: 'Low pH, low HCO3',
      B: 'High pH, high HCO3*',
      C: 'Low pH, high pCO2',
      D: 'High pH, low pCO2'
    },
    correctAnswer: 'A'
  },
  {
    id: 140,
    discipline: 'Clinical Chemistry - General',
    question: 'Which of the following conditions causes respiratory alkalosis?',
    options: {
      A: 'COPD',
      B: 'Anxiety',
      C: 'Vomiting',
      D: 'Renal failure'
    },
    correctAnswer: 'B'
  },
  {
    id: 141,
    discipline: 'Clinical Chemistry - General',
    question: 'A common cause of anion gap metabolic acidosis is:',
    options: {
      A: 'Vomiting',
      B: 'Diarrhea',
      C: 'Diabetic ketoacidosis',
      D: 'Hyperaldosteronism'
    },
    correctAnswer: 'C'
  },
  {
    id: 142,
    discipline: 'Clinical Chemistry - General',
    question: 'Compensation for metabolic alkalosis involves:',
    options: {
      A: 'Hyperventilation',
      B: 'Hypoventilation',
      C: 'Increased bicarbonate excretion',
      D: 'Decreased hydrogen ion secretion'
    },
    correctAnswer: 'B'
  },
  {
    id: 143,
    discipline: 'Clinical Chemistry - General',
    question: 'In obstructive jaundice, which of the following is typically elevated?',
    options: {
      A: 'Indirect bilirubin',
      B: 'ALT',
      C: 'ALP',
      D: 'Urobilinogen'
    },
    correctAnswer: 'C'
  },
  {
    id: 144,
    discipline: 'Clinical Chemistry - General',
    question: 'A low albumin level is indicative of:',
    options: {
      A: 'Acute infection',
      B: 'Liver failure',
      C: 'Dehydration',
      D: 'Hemolysis'
    },
    correctAnswer: 'B'
  },
  {
    id: 145,
    discipline: 'Clinical Chemistry - General',
    question: 'A high LDL level is associated with increased risk of:',
    options: {
      A: 'Stroke',
      B: 'Atherosclerosis',
      C: 'Myocardial infarction',
      D: 'All of the above'
    },
    correctAnswer: 'D'
  },
  {
    id: 146,
    discipline: 'Clinical Chemistry - General',
    question: 'Total cholesterol level below ___ is considered desirable.',
    options: {
      A: '250 mg/dL',
      B: '200 mg/dL',
      C: '180 mg/dL',
      D: '150 mg/dL'
    },
    correctAnswer: 'B'
  },
  {
    id: 147,
    discipline: 'Clinical Chemistry - General',
    question: 'Which enzyme helps in the transfer of cholesterol from tissues to the liver?',
    options: {
      A: 'Lecithin cholesterol acyltransferase (LCAT)',
      B: 'Lipoprotein lipase',
      C: 'HMG-CoA reductase',
      D: 'Cholesterol ester transfer protein'
    },
    correctAnswer: 'A'
  },
  {
    id: 148,
    discipline: 'Clinical Chemistry - General',
    question: 'Triglycerides are primarily transported in:',
    options: {
      A: 'HDL',
      B: 'LDL',
      C: 'VLDL',
      D: 'Chylomicrons'
    },
    correctAnswer: 'D'
  },
  {
    id: 149,
    discipline: 'Clinical Chemistry - General',
    question: 'Which enzyme is elevated in myocardial infarction within 4-6 hours?',
    options: {
      A: 'AST',
      B: 'ALT',
      C: 'CK-MB',
      D: 'GGT'
    },
    correctAnswer: 'C'
  },
  {
    id: 150,
    discipline: 'Clinical Chemistry - General',
    question: 'Which enzyme is most specific for pancreatitis?',
    options: {
      A: 'Amylase',
      B: 'Lipase',
      C: 'ALP',
      D: 'AST'
    },
    correctAnswer: 'B'
  },
  {
    id: 151,
    discipline: 'Clinical Chemistry - General',
    question: 'Which enzyme is found in bone and liver but not in heart?',
    options: {
      A: 'AST',
      B: 'ALP',
      C: 'CK-MB',
      D: 'LDH'
    },
    correctAnswer: 'B'
  },
  {
    id: 152,
    discipline: 'Clinical Chemistry - General',
    question: 'Which is the major intracellular cation?',
    options: {
      A: 'Sodium',
      B: 'Potassium',
      C: 'Calcium',
      D: 'Chloride'
    },
    correctAnswer: 'B'
  },
  {
    id: 153,
    discipline: 'Clinical Chemistry - General',
    question: 'What is the most common cause of hyperchloremia?',
    options: {
      A: 'Dehydration',
      B: 'Addison\'s disease',
      C: 'Vomiting',
      D: 'Respiratory alkalosis'
    },
    correctAnswer: 'A'
  },
  {
    id: 154,
    discipline: 'Clinical Chemistry - General',
    question: 'Elevated serum lactate indicates:',
    options: {
      A: 'Anaerobic metabolism',
      B: 'Alkalosis',
      C: 'Renal failure',
      D: 'Pancreatitis'
    },
    correctAnswer: 'A'
  },
  {
    id: 155,
    discipline: 'Clinical Chemistry - General',
    question: 'C-peptide is used to evaluate:',
    options: {
      A: 'Insulin resistance',
      B: 'Beta-cell function',
      C: 'Glucose tolerance',
      D: 'Glycosuria'
    },
    correctAnswer: 'B'
  },
  {
    id: 156,
    discipline: 'Clinical Chemistry - General',
    question: 'Which of these is not a symptom of diabetes mellitus?',
    options: {
      A: 'Polyuria',
      B: 'Polydipsia',
      C: 'Polyphagia',
      D: 'Polycythemia'
    },
    correctAnswer: 'D'
  },
  {
    id: 157,
    discipline: 'Clinical Chemistry - General',
    question: 'Urea is produced in the:',
    options: {
      A: 'Kidney',
      B: 'Liver',
      C: 'Muscle',
      D: 'Pancreas'
    },
    correctAnswer: 'B'
  },
  {
    id: 158,
    discipline: 'Clinical Chemistry - General',
    question: 'The main buffer system in the blood is:',
    options: {
      A: 'Ammonia',
      B: 'Bicarbonate',
      C: 'Phosphate',
      D: 'Protein'
    },
    correctAnswer: 'B'
  },
  {
    id: 159,
    discipline: 'Clinical Chemistry - General',
    question: 'Creatinine is a marker of:',
    options: {
      A: 'Hepatic function',
      B: 'Muscle damage',
      C: 'Glomerular filtration rate',
      D: 'Biliary function'
    },
    correctAnswer: 'C'
  },
  {
    id: 160,
    discipline: 'Clinical Chemistry - General',
    question: 'The normal serum sodium level is:',
    options: {
      A: '130-135 mmol/L',
      B: '135-145 mmol/L',
      C: '120-130 mmol/L',
      D: '145-155 mmol/L'
    },
    correctAnswer: 'B'
  },
  {
    id: 161,
    discipline: 'Clinical Chemistry - General',
    question: 'Which vitamin deficiency can cause elevated homocysteine?',
    options: {
      A: 'Vitamin B1',
      B: 'Vitamin B6',
      C: 'Vitamin B12',
      D: 'Vitamin C'
    },
    correctAnswer: 'C'
  },
  {
    id: 162,
    discipline: 'Clinical Chemistry - General',
    question: 'The major buffer system in blood is:',
    options: {
      A: 'Hemoglobin',
      B: 'Bicarbonate',
      C: 'Phosphate',
      D: 'Albumin'
    },
    correctAnswer: 'B'
  },
  {
    id: 163,
    discipline: 'Clinical Chemistry - General',
    question: 'Hypernatremia is commonly due to:',
    options: {
      A: 'Water loss',
      B: 'Salt loss',
      C: 'Diuretics',
      D: 'SIADH'
    },
    correctAnswer: 'A'
  },
  {
    id: 164,
    discipline: 'Clinical Chemistry - General',
    question: 'SIADH is characterized by:',
    options: {
      A: 'Hypernatremia',
      B: 'Hyponatremia',
      C: 'Hyperkalemia',
      D: 'Metabolic alkalosis'
    },
    correctAnswer: 'B'
  },
  {
    id: 165,
    discipline: 'Clinical Chemistry - General',
    question: 'Which test evaluates the exocrine function of the pancreas?',
    options: {
      A: 'Serum lipase',
      B: 'Fecal elastase',
      C: 'Serum amylase',
      D: 'Blood glucose'
    },
    correctAnswer: 'B'
  },
  {
    id: 166,
    discipline: 'Clinical Chemistry - General',
    question: 'Which hormone promotes calcium absorption from the gut?',
    options: {
      A: 'Parathyroid hormone',
      B: 'Calcitonin',
      C: 'Vitamin D',
      D: 'Aldosterone'
    },
    correctAnswer: 'C'
  },
  {
    id: 167,
    discipline: 'Clinical Chemistry - General',
    question: 'Hypercalcemia is commonly caused by:',
    options: {
      A: 'Hypoparathyroidism',
      B: 'Chronic renal failure',
      C: 'Hyperparathyroidism',
      D: 'Vitamin C deficiency'
    },
    correctAnswer: 'C'
  },
  {
    id: 168,
    discipline: 'Clinical Chemistry - General',
    question: 'Which of the following is a marker of myocardial infarction that remains elevated longest?',
    options: {
      A: 'CK-MB',
      B: 'Troponin I',
      C: 'Troponin T',
      D: 'Myoglobin'
    },
    correctAnswer: 'C'
  },
  {
    id: 169,
    discipline: 'Clinical Chemistry - General',
    question: 'Which condition is associated with elevated serum uric acid?',
    options: {
      A: 'Gout',
      B: 'Rickets',
      C: 'Osteoporosis',
      D: 'Cushing\'s syndrome'
    },
    correctAnswer: 'A'
  },
  {
    id: 170,
    discipline: 'Clinical Chemistry - General',
    question: 'Statin-induced transaminitis typically presents as:',
    options: {
      A: 'ALT > 10x ULN persistently',
      B: 'ALT/AST mild elevations, asymptomatic',
      C: 'Massive ALP rise',
      D: 'Isolated GGT rise'
    },
    correctAnswer: 'B'
  },
  {
    id: 171,
    discipline: 'Clinical Chemistry - General',
    question: 'Friedewald LDL-C is invalid when triglycerides are:',
    options: {
      A: '>2.3 mmol/L',
      B: '>3.4 mmol/L',
      C: '>4.5 mmol/L (~400 mg/dL)',
      D: '>6.0 mmol/L'
    },
    correctAnswer: 'C'
  },
  {
    id: 172,
    discipline: 'Clinical Chemistry - General',
    question: 'Which lab error falsely lowers sodium in indirect ISE methods?',
    options: {
      A: 'Hyperproteinemia',
      B: 'Hypoalbuminemia',
      C: 'Hyperchloremia',
      D: 'Hyperkalemia'
    },
    correctAnswer: 'A'
  }
];

// Utility functions
export function getAllDisciplines(): Discipline[] {
  const disciplines = new Set<Discipline>();
  questionBank.forEach(question => {
    disciplines.add(question.discipline);
  });
  return Array.from(disciplines).sort();
}

export function getQuestionsByDiscipline(discipline: Discipline): Question[] {
  return questionBank.filter(question => question.discipline === discipline);
}

export function getRandomQuestions(count: number, disciplines: Discipline[]): Question[] {
  const filteredQuestions = questionBank.filter(question => 
    disciplines.includes(question.discipline)
  );
  
  const shuffled = [...filteredQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}