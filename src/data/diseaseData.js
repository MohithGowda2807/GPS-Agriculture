// Disease detection simulation data
// Based on PlantVillage Dataset — 38 classes across 14 crops

export const DISEASES = [
  {
    id: 'tomato_late_blight',
    plant: 'Tomato',
    disease: 'Late Blight',
    confidence_range: [88, 97],
    symptoms: 'Water-soaked spots on leaves that turn brown. White mold may appear on undersides in humid conditions.',
    cause: 'Phytophthora infestans (Oomycete)',
    treatment: [
      'Apply copper-based fungicide immediately',
      'Remove and destroy affected plant parts',
      'Improve air circulation between plants',
      'Avoid overhead watering'
    ],
    prevention: 'Use resistant varieties. Apply preventive fungicides during humid weather. Maintain proper spacing.',
    severity: 'high',
    icon: '🍅'
  },
  {
    id: 'tomato_early_blight',
    plant: 'Tomato',
    disease: 'Early Blight',
    confidence_range: [85, 96],
    symptoms: 'Dark concentric rings (target-like spots) on lower leaves. Leaves yellow and drop off.',
    cause: 'Alternaria solani (Fungus)',
    treatment: [
      'Apply chlorothalonil or mancozeb fungicide',
      'Remove lower infected leaves',
      'Mulch around base to prevent soil splash',
      'Ensure proper plant nutrition'
    ],
    prevention: 'Rotate crops. Use resistant varieties. Avoid overhead irrigation.',
    severity: 'medium',
    icon: '🍅'
  },
  {
    id: 'tomato_bacterial_spot',
    plant: 'Tomato',
    disease: 'Bacterial Spot',
    confidence_range: [82, 94],
    symptoms: 'Small, dark, water-soaked spots on leaves. Spots may have yellow halos. Fruit shows raised, scab-like spots.',
    cause: 'Xanthomonas campestris (Bacteria)',
    treatment: [
      'Apply copper hydroxide spray',
      'Remove heavily infected plants',
      'Disinfect garden tools',
      'Avoid working with wet plants'
    ],
    prevention: 'Use certified disease-free seeds. Practice crop rotation. Avoid overhead watering.',
    severity: 'medium',
    icon: '🍅'
  },
  {
    id: 'tomato_leaf_mold',
    plant: 'Tomato',
    disease: 'Leaf Mold',
    confidence_range: [84, 95],
    symptoms: 'Pale green to yellow spots on upper leaf surfaces. Olive-green to brown velvety mold on undersides.',
    cause: 'Passalora fulva (Fungus)',
    treatment: [
      'Improve greenhouse ventilation',
      'Reduce humidity below 85%',
      'Apply fungicide containing chlorothalonil',
      'Remove affected leaves'
    ],
    prevention: 'Use resistant varieties. Maintain good air circulation. Avoid leaf wetness.',
    severity: 'medium',
    icon: '🍅'
  },
  {
    id: 'tomato_mosaic_virus',
    plant: 'Tomato',
    disease: 'Mosaic Virus',
    confidence_range: [80, 93],
    symptoms: 'Mottled light and dark green pattern on leaves. Leaves may curl or become distorted. Stunted growth.',
    cause: 'Tomato Mosaic Virus (TMV)',
    treatment: [
      'No cure available — remove infected plants',
      'Disinfect all tools with 10% bleach',
      'Wash hands after handling infected plants',
      'Do not save seeds from infected plants'
    ],
    prevention: 'Use resistant varieties. Disinfect tools. Avoid tobacco products near plants (TMV survives in tobacco).',
    severity: 'high',
    icon: '🍅'
  },
  {
    id: 'tomato_yellow_leaf_curl',
    plant: 'Tomato',
    disease: 'Yellow Leaf Curl Virus',
    confidence_range: [86, 96],
    symptoms: 'Severe curling and yellowing of leaves. Stunted plant growth. Flowers drop prematurely.',
    cause: 'Tomato Yellow Leaf Curl Virus (TYLCV) — transmitted by whiteflies',
    treatment: [
      'Control whitefly population with insecticides',
      'Use yellow sticky traps',
      'Remove and destroy infected plants',
      'Apply neem oil as organic option'
    ],
    prevention: 'Use whitefly-resistant varieties. Install insect-proof mesh. Monitor whitefly populations.',
    severity: 'high',
    icon: '🍅'
  },
  {
    id: 'potato_early_blight',
    plant: 'Potato',
    disease: 'Early Blight',
    confidence_range: [85, 95],
    symptoms: 'Dark brown spots with concentric rings on leaves. Lower leaves affected first. Tubers may show dark, sunken lesions.',
    cause: 'Alternaria solani (Fungus)',
    treatment: [
      'Apply mancozeb or chlorothalonil fungicide',
      'Remove infected plant debris',
      'Maintain adequate soil moisture',
      'Ensure proper potassium nutrition'
    ],
    prevention: 'Use certified seed potatoes. Practice 3-year crop rotation. Apply mulch.',
    severity: 'medium',
    icon: '🥔'
  },
  {
    id: 'potato_late_blight',
    plant: 'Potato',
    disease: 'Late Blight',
    confidence_range: [88, 97],
    symptoms: 'Water-soaked lesions on leaves that quickly enlarge. White fuzzy growth on leaf undersides. Tubers rot with reddish-brown granular decay.',
    cause: 'Phytophthora infestans (Oomycete)',
    treatment: [
      'Apply metalaxyl-based fungicide immediately',
      'Destroy all infected plants and tubers',
      'Do not compost infected material',
      'Increase air flow around plants'
    ],
    prevention: 'Plant resistant varieties. Use certified seed. Monitor weather closely — spreads fast in cool, wet conditions.',
    severity: 'high',
    icon: '🥔'
  },
  {
    id: 'apple_scab',
    plant: 'Apple',
    disease: 'Apple Scab',
    confidence_range: [83, 95],
    symptoms: 'Olive-green to dark brown velvety spots on leaves and fruit. Leaves may curl and drop early.',
    cause: 'Venturia inaequalis (Fungus)',
    treatment: [
      'Apply captan or myclobutanil fungicide',
      'Remove fallen infected leaves',
      'Prune to improve air circulation',
      'Apply lime sulfur in dormant season'
    ],
    prevention: 'Plant scab-resistant varieties. Rake and destroy fallen leaves. Proper tree spacing.',
    severity: 'medium',
    icon: '🍎'
  },
  {
    id: 'apple_black_rot',
    plant: 'Apple',
    disease: 'Black Rot',
    confidence_range: [82, 94],
    symptoms: 'Large brown leaf spots with frog-eye pattern. Fruit develops spreading black rot from blossom end.',
    cause: 'Diplodia seriata (Fungus)',
    treatment: [
      'Prune dead and canker-infected branches',
      'Apply captan fungicide during growing season',
      'Remove mummified fruits',
      'Maintain tree vigor through fertilization'
    ],
    prevention: 'Remove all sources of infection. Prune cankers. Maintain good tree health.',
    severity: 'medium',
    icon: '🍎'
  },
  {
    id: 'corn_common_rust',
    plant: 'Corn',
    disease: 'Common Rust',
    confidence_range: [85, 96],
    symptoms: 'Small, circular to elongated cinnamon-brown pustules on both leaf surfaces. Heavy infections cause leaf yellowing.',
    cause: 'Puccinia sorghi (Fungus)',
    treatment: [
      'Apply triazole fungicide (propiconazole)',
      'Usually treatment not needed for mature plants',
      'Monitor closely during cooler, humid weather'
    ],
    prevention: 'Plant resistant hybrids. Early planting to avoid peak spore periods.',
    severity: 'low',
    icon: '🌽'
  },
  {
    id: 'corn_northern_leaf_blight',
    plant: 'Corn',
    disease: 'Northern Leaf Blight',
    confidence_range: [84, 95],
    symptoms: 'Long, cigar-shaped gray-green lesions on leaves. Lesions may coalesce and cause large areas of dead leaf tissue.',
    cause: 'Exserohilum turcicum (Fungus)',
    treatment: [
      'Apply strobilurin fungicide at early signs',
      'Foliar fungicide most effective at tasseling',
      'Ensure adequate crop nutrition'
    ],
    prevention: 'Plant resistant hybrids. Rotate crops. Till infected residue into soil.',
    severity: 'medium',
    icon: '🌽'
  },
  {
    id: 'grape_black_rot',
    plant: 'Grape',
    disease: 'Black Rot',
    confidence_range: [85, 96],
    symptoms: 'Tan spots with dark borders on leaves. Berries turn brown, shrivel, and become hard black mummies.',
    cause: 'Guignardia bidwellii (Fungus)',
    treatment: [
      'Apply myclobutanil or mancozeb fungicide',
      'Remove all mummified berries',
      'Improve canopy air circulation',
      'Begin spray program at bud break'
    ],
    prevention: 'Sanitation — remove all mummies. Open canopy. Regular fungicide program.',
    severity: 'high',
    icon: '🍇'
  },
  {
    id: 'pepper_bacterial_spot',
    plant: 'Bell Pepper',
    disease: 'Bacterial Spot',
    confidence_range: [82, 93],
    symptoms: 'Small, water-soaked spots on leaves that become raised and scab-like on fruit. Leaf spots may have yellow halos.',
    cause: 'Xanthomonas campestris (Bacteria)',
    treatment: [
      'Apply copper-based bactericide',
      'Remove severely infected plants',
      'Avoid overhead irrigation',
      'Disinfect pruning tools'
    ],
    prevention: 'Use disease-free transplants. Practice crop rotation. Avoid working in wet fields.',
    severity: 'medium',
    icon: '🫑'
  },
  {
    id: 'strawberry_leaf_scorch',
    plant: 'Strawberry',
    disease: 'Leaf Scorch',
    confidence_range: [81, 93],
    symptoms: 'Irregular purple spots on leaves that enlarge and burn edges. Leaves appear scorched. Reduced fruit production.',
    cause: 'Diplocarpon earlianum (Fungus)',
    treatment: [
      'Apply captan fungicide',
      'Remove infected leaves',
      'Improve air circulation',
      'Avoid overhead watering'
    ],
    prevention: 'Plant resistant varieties. Renovate beds after harvest. Thin plants for air flow.',
    severity: 'medium',
    icon: '🍓'
  },
  {
    id: 'healthy',
    plant: 'Various',
    disease: 'Healthy',
    confidence_range: [90, 99],
    symptoms: 'No visible symptoms of disease. Leaves show normal color, shape, and texture.',
    cause: 'N/A',
    treatment: [
      'Continue regular care and monitoring',
      'Maintain proper watering schedule',
      'Apply balanced fertilizer as needed',
      'Monitor for early signs of stress'
    ],
    prevention: 'Continue good agricultural practices. Regular monitoring. Proper nutrition.',
    severity: 'none',
    icon: '🌿'
  }
];

// Simulate disease detection — picks a random disease matching visual characteristics
export function simulateDetection(imageFile) {
  return new Promise((resolve) => {
    // Simulate processing time
    const delay = 1500 + Math.random() * 2000;

    setTimeout(() => {
      // Analyze image properties for a realistic-feeling simulation
      const fileSize = imageFile.size;
      const fileName = imageFile.name.toLowerCase();

      // Check filename for hints
      let matchedDisease = null;
      for (const disease of DISEASES) {
        const searchTerms = [
          disease.plant.toLowerCase(),
          disease.disease.toLowerCase().replace(/\s+/g, ''),
          disease.disease.toLowerCase()
        ];
        for (const term of searchTerms) {
          if (fileName.includes(term)) {
            matchedDisease = disease;
            break;
          }
        }
        if (matchedDisease) break;
      }

      // If no filename match, pick based on file characteristics
      if (!matchedDisease) {
        // Use file size as a seed for deterministic-feeling results
        const index = Math.floor((fileSize % (DISEASES.length - 1)));
        matchedDisease = DISEASES[index];
      }

      // Generate confidence within the disease's range
      const [minConf, maxConf] = matchedDisease.confidence_range;
      const confidence = minConf + Math.random() * (maxConf - minConf);

      resolve({
        disease: matchedDisease,
        confidence: Math.round(confidence * 10) / 10,
        processingTime: Math.round(delay),
        timestamp: new Date().toISOString()
      });
    }, delay);
  });
}
