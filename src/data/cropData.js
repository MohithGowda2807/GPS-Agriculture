// Crop recommendation data based on Kaggle Crop Recommendation Dataset
// Each crop has optimal ranges for N, P, K, temperature, humidity, pH, rainfall

export const CROPS = [
  {
    name: 'Rice',
    icon: '🌾',
    season: 'Kharif',
    optimal: { N: [60, 100], P: [35, 65], K: [35, 55], temp: [20, 27], humidity: [80, 95], ph: [5.0, 7.0], rainfall: [150, 250] },
    tips: 'Requires standing water. Best grown in lowland areas with clay soil. Transplanting is ideal during monsoon.',
    duration: '120-150 days',
    water: 'Very High'
  },
  {
    name: 'Maize',
    icon: '🌽',
    season: 'Kharif/Rabi',
    optimal: { N: [60, 100], P: [35, 65], K: [15, 35], temp: [18, 27], humidity: [55, 75], ph: [5.5, 7.5], rainfall: [60, 110] },
    tips: 'Well-drained loamy soil preferred. Sensitive to waterlogging. Apply nitrogen in split doses.',
    duration: '90-120 days',
    water: 'Medium'
  },
  {
    name: 'Chickpea',
    icon: '🫘',
    season: 'Rabi',
    optimal: { N: [15, 45], P: [55, 85], K: [70, 90], temp: [17, 24], humidity: [14, 20], ph: [6.5, 8.0], rainfall: [60, 100] },
    tips: 'Grows well in cool, dry conditions. Avoid waterlogged soils. Inoculate seeds with Rhizobium.',
    duration: '90-120 days',
    water: 'Low'
  },
  {
    name: 'Kidney Beans',
    icon: '🫘',
    season: 'Kharif',
    optimal: { N: [0, 30], P: [55, 80], K: [15, 25], temp: [15, 23], humidity: [18, 25], ph: [5.5, 7.0], rainfall: [60, 140] },
    tips: 'Prefers well-drained soil. Sensitive to frost. Ideal for hilly regions.',
    duration: '100-140 days',
    water: 'Medium'
  },
  {
    name: 'Pigeon Peas',
    icon: '🌱',
    season: 'Kharif',
    optimal: { N: [0, 30], P: [55, 80], K: [15, 25], temp: [18, 36], humidity: [30, 65], ph: [5.0, 7.5], rainfall: [60, 150] },
    tips: 'Drought-tolerant. Can be intercropped with cereals. Deep root system improves soil.',
    duration: '150-270 days',
    water: 'Low'
  },
  {
    name: 'Moth Beans',
    icon: '🌱',
    season: 'Kharif',
    optimal: { N: [15, 30], P: [40, 65], K: [15, 25], temp: [24, 34], humidity: [40, 65], ph: [6.0, 7.5], rainfall: [25, 70] },
    tips: 'Extremely drought-resistant. Ideal for arid and semi-arid regions. Sandy soils preferred.',
    duration: '60-75 days',
    water: 'Very Low'
  },
  {
    name: 'Mung Bean',
    icon: '🌱',
    season: 'Kharif/Summer',
    optimal: { N: [0, 25], P: [40, 65], K: [15, 25], temp: [25, 35], humidity: [80, 90], ph: [6.0, 7.5], rainfall: [30, 60] },
    tips: 'Short-duration crop. Good for summer cultivation. Fixes nitrogen in soil.',
    duration: '60-75 days',
    water: 'Low'
  },
  {
    name: 'Black Gram',
    icon: '🌱',
    season: 'Kharif',
    optimal: { N: [30, 50], P: [55, 75], K: [15, 25], temp: [25, 35], humidity: [60, 75], ph: [6.0, 7.5], rainfall: [60, 100] },
    tips: 'Tolerates shade. Can be grown as intercrop. Well-drained loamy soil ideal.',
    duration: '80-100 days',
    water: 'Low'
  },
  {
    name: 'Lentil',
    icon: '🫘',
    season: 'Rabi',
    optimal: { N: [0, 25], P: [55, 80], K: [15, 25], temp: [18, 30], humidity: [35, 65], ph: [6.0, 8.0], rainfall: [35, 55] },
    tips: 'Cool-season crop. Light loamy soils preferred. Avoid heavy clay soils.',
    duration: '100-120 days',
    water: 'Low'
  },
  {
    name: 'Pomegranate',
    icon: '🍎',
    season: 'Year-round',
    optimal: { N: [0, 25], P: [0, 20], K: [35, 55], temp: [18, 36], humidity: [80, 92], ph: [5.5, 7.5], rainfall: [35, 65] },
    tips: 'Drought-tolerant once established. Well-drained soil essential. Prune for better fruiting.',
    duration: '5-7 months (fruiting)',
    water: 'Medium'
  },
  {
    name: 'Banana',
    icon: '🍌',
    season: 'Year-round',
    optimal: { N: [80, 120], P: [70, 100], K: [45, 55], temp: [25, 35], humidity: [75, 85], ph: [6.0, 7.5], rainfall: [100, 175] },
    tips: 'Rich, well-drained soil. Regular watering essential. Wind protection needed.',
    duration: '12-18 months',
    water: 'Very High'
  },
  {
    name: 'Mango',
    icon: '🥭',
    season: 'Summer',
    optimal: { N: [0, 25], P: [15, 35], K: [25, 40], temp: [27, 37], humidity: [45, 65], ph: [5.5, 7.5], rainfall: [40, 70] },
    tips: 'Deep well-drained soil. Avoid waterlogging. Young trees need shade protection.',
    duration: 'Perennial (fruits at 4-6 years)',
    water: 'Medium'
  },
  {
    name: 'Grapes',
    icon: '🍇',
    season: 'Year-round',
    optimal: { N: [15, 35], P: [120, 145], K: [195, 205], temp: [23, 35], humidity: [80, 84], ph: [5.5, 6.5], rainfall: [30, 50] },
    tips: 'Well-drained sandy loam. Needs trellising. Prune heavily for good yield.',
    duration: 'Perennial (fruits at 2-3 years)',
    water: 'Medium'
  },
  {
    name: 'Watermelon',
    icon: '🍉',
    season: 'Summer',
    optimal: { N: [80, 110], P: [5, 20], K: [45, 55], temp: [24, 28], humidity: [80, 90], ph: [6.0, 7.0], rainfall: [40, 60] },
    tips: 'Sandy loam soil. Needs warm weather. Mulching helps retain moisture.',
    duration: '80-100 days',
    water: 'High'
  },
  {
    name: 'Muskmelon',
    icon: '🍈',
    season: 'Summer',
    optimal: { N: [80, 110], P: [5, 20], K: [45, 55], temp: [27, 30], humidity: [90, 95], ph: [6.0, 7.0], rainfall: [20, 40] },
    tips: 'Warm season crop. Sandy soil with good drainage. Avoid overhead irrigation.',
    duration: '75-90 days',
    water: 'Medium'
  },
  {
    name: 'Apple',
    icon: '🍎',
    season: 'Year-round',
    optimal: { N: [0, 30], P: [120, 145], K: [195, 205], temp: [8, 24], humidity: [90, 95], ph: [5.5, 6.5], rainfall: [100, 130] },
    tips: 'Requires chilling hours. Hilly regions ideal. Well-drained loamy soil.',
    duration: 'Perennial (fruits at 4-8 years)',
    water: 'Medium'
  },
  {
    name: 'Orange',
    icon: '🍊',
    season: 'Year-round',
    optimal: { N: [0, 25], P: [5, 20], K: [5, 15], temp: [10, 35], humidity: [90, 95], ph: [6.0, 8.0], rainfall: [100, 115] },
    tips: 'Subtropical climate ideal. Well-drained clay loam. Regular pruning needed.',
    duration: 'Perennial (fruits at 3-5 years)',
    water: 'Medium'
  },
  {
    name: 'Papaya',
    icon: '🥭',
    season: 'Year-round',
    optimal: { N: [35, 65], P: [55, 70], K: [45, 55], temp: [33, 43], humidity: [90, 95], ph: [6.0, 7.0], rainfall: [35, 55] },
    tips: 'Fast-growing. Needs warm climate. Avoid waterlogging. Rich organic soil.',
    duration: '9-12 months',
    water: 'High'
  },
  {
    name: 'Coconut',
    icon: '🥥',
    season: 'Year-round',
    optimal: { N: [15, 30], P: [5, 15], K: [25, 35], temp: [25, 30], humidity: [90, 95], ph: [5.5, 7.0], rainfall: [130, 180] },
    tips: 'Coastal regions ideal. Sandy loam soil. Tolerates saline conditions.',
    duration: 'Perennial (fruits at 5-7 years)',
    water: 'High'
  },
  {
    name: 'Cotton',
    icon: '🌿',
    season: 'Kharif',
    optimal: { N: [100, 140], P: [35, 65], K: [15, 25], temp: [23, 27], humidity: [75, 80], ph: [6.0, 8.0], rainfall: [60, 110] },
    tips: 'Deep black soil ideal. Requires long frost-free period. Integrated pest management essential.',
    duration: '150-180 days',
    water: 'Medium'
  },
  {
    name: 'Jute',
    icon: '🌿',
    season: 'Kharif',
    optimal: { N: [60, 100], P: [35, 60], K: [35, 50], temp: [23, 37], humidity: [70, 90], ph: [6.0, 7.5], rainfall: [150, 200] },
    tips: 'Warm and humid climate. Alluvial soil preferred. Needs standing water during growth.',
    duration: '100-120 days',
    water: 'High'
  },
  {
    name: 'Coffee',
    icon: '☕',
    season: 'Year-round',
    optimal: { N: [80, 120], P: [15, 35], K: [25, 35], temp: [23, 28], humidity: [55, 70], ph: [6.0, 7.0], rainfall: [120, 170] },
    tips: 'Shade-grown coffee has better quality. Hilly regions ideal. Rich organic soil needed.',
    duration: 'Perennial (fruits at 3-5 years)',
    water: 'High'
  }
];

// Calculate match score for a crop given input parameters
export function calculateCropScore(crop, inputs) {
  const params = ['N', 'P', 'K', 'temp', 'humidity', 'ph', 'rainfall'];
  const inputMap = {
    N: inputs.nitrogen,
    P: inputs.phosphorus,
    K: inputs.potassium,
    temp: inputs.temperature,
    humidity: inputs.humidity,
    ph: inputs.ph,
    rainfall: inputs.rainfall
  };

  let totalScore = 0;
  let paramCount = 0;

  for (const param of params) {
    const value = parseFloat(inputMap[param]);
    if (isNaN(value)) continue;

    const [min, max] = crop.optimal[param];
    const range = max - min;
    const mid = (min + max) / 2;

    let score;
    if (value >= min && value <= max) {
      // Within optimal range — score based on proximity to center
      const distFromMid = Math.abs(value - mid);
      score = 1 - (distFromMid / (range / 2)) * 0.2; // 80-100%
    } else {
      // Outside optimal range — penalize based on distance
      const dist = value < min ? min - value : value - max;
      const penalty = dist / (range || 1);
      score = Math.max(0, 0.8 - penalty * 0.3);
    }

    totalScore += score;
    paramCount++;
  }

  return paramCount > 0 ? (totalScore / paramCount) * 100 : 0;
}

// Get top N crop recommendations
export function getRecommendations(inputs, topN = 5) {
  const scored = CROPS.map(crop => ({
    ...crop,
    score: calculateCropScore(crop, inputs)
  }));

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topN);
}
