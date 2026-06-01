// Biosafety alerts data — simulated threats and risk scoring

export const THREAT_TYPES = {
  PEST: 'pest',
  DISEASE: 'disease',
  INVASIVE_SPECIES: 'invasive_species',
  WEATHER: 'weather',
  CONTAMINATION: 'contamination'
};

export const SEVERITY_LEVELS = {
  LOW: { label: 'Low', color: '#22c55e', value: 1 },
  MEDIUM: { label: 'Medium', color: '#f59e0b', value: 2 },
  HIGH: { label: 'High', color: '#ef4444', value: 3 },
  CRITICAL: { label: 'Critical', color: '#dc2626', value: 4 }
};

// Simulated regional biosafety alerts
export const REGIONAL_ALERTS = [
  {
    id: 'alert_001',
    type: THREAT_TYPES.PEST,
    title: 'Fall Armyworm Outbreak',
    description: 'Fall Armyworm (Spodoptera frugiperda) infestation reported in multiple districts. Maize and sorghum crops at high risk.',
    severity: 'HIGH',
    radius_km: 25,
    affected_crops: ['Maize', 'Sorghum', 'Rice'],
    location: { lat: 12.95, lng: 77.58 },
    date: '2024-11-15',
    source: 'ICAR Advisory',
    actions: [
      'Scout fields regularly for egg masses and early larval stages',
      'Apply recommended insecticides (Emamectin benzoate 5% SG)',
      'Use pheromone traps for monitoring',
      'Report sightings to local agricultural officer'
    ]
  },
  {
    id: 'alert_002',
    type: THREAT_TYPES.DISEASE,
    title: 'Bacterial Leaf Blight in Rice',
    description: 'Bacterial leaf blight (Xanthomonas oryzae) outbreak confirmed in paddy fields. High humidity favoring spread.',
    severity: 'MEDIUM',
    radius_km: 15,
    affected_crops: ['Rice'],
    location: { lat: 13.02, lng: 77.65 },
    date: '2024-11-12',
    source: 'State Agriculture Dept.',
    actions: [
      'Avoid excess nitrogen fertilizer',
      'Ensure proper field drainage',
      'Apply copper-based bactericide if symptoms appear',
      'Use resistant varieties for next planting'
    ]
  },
  {
    id: 'alert_003',
    type: THREAT_TYPES.INVASIVE_SPECIES,
    title: 'Parthenium Weed Spread',
    description: 'Parthenium hysterophorus (Congress grass) spreading rapidly in uncultivated areas. Can cause allergies and reduce crop yield.',
    severity: 'LOW',
    radius_km: 30,
    affected_crops: ['All crops'],
    location: { lat: 12.90, lng: 77.50 },
    date: '2024-11-10',
    source: 'District Agricultural Office',
    actions: [
      'Manual uprooting before flowering stage',
      'Introduce Mexican beetle (Zygogramma bicolorata) as biocontrol',
      'Avoid letting plants go to seed',
      'Maintain clean field borders'
    ]
  },
  {
    id: 'alert_004',
    type: THREAT_TYPES.PEST,
    title: 'Locust Swarm Warning',
    description: 'Desert locust swarms moving eastward. Potential threat to standing crops within 48-72 hours.',
    severity: 'CRITICAL',
    radius_km: 50,
    affected_crops: ['All crops'],
    location: { lat: 13.10, lng: 77.40 },
    date: '2024-11-14',
    source: 'Locust Warning Organization',
    actions: [
      'Prepare spraying equipment with Malathion',
      'Report any locust sightings immediately',
      'Coordinate with neighboring farmers for joint spraying',
      'Protect seedling nurseries with nets if available'
    ]
  },
  {
    id: 'alert_005',
    type: THREAT_TYPES.WEATHER,
    title: 'Heavy Rainfall Warning',
    description: 'IMD predicts heavy to very heavy rainfall in the next 48 hours. Risk of waterlogging and crop damage.',
    severity: 'HIGH',
    radius_km: 40,
    affected_crops: ['Rice', 'Cotton', 'Vegetables'],
    location: { lat: 12.97, lng: 77.59 },
    date: '2024-11-16',
    source: 'India Meteorological Department',
    actions: [
      'Ensure proper field drainage channels are clear',
      'Harvest mature crops if possible',
      'Protect stored produce from moisture',
      'Delay fertilizer application until rain subsides'
    ]
  },
  {
    id: 'alert_006',
    type: THREAT_TYPES.DISEASE,
    title: 'Tomato Leaf Curl Virus',
    description: 'TLCV spreading through whitefly vectors. Tomato nurseries and young plantations most vulnerable.',
    severity: 'MEDIUM',
    radius_km: 20,
    affected_crops: ['Tomato', 'Chili', 'Bell Pepper'],
    location: { lat: 12.85, lng: 77.70 },
    date: '2024-11-13',
    source: 'Horticultural Department',
    actions: [
      'Install yellow sticky traps to monitor whitefly populations',
      'Apply imidacloprid or thiamethoxam for whitefly control',
      'Use virus-free seedlings from certified nurseries',
      'Remove and destroy infected plants immediately'
    ]
  }
];

// Calculate distance between two coordinates (Haversine formula)
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Calculate biosafety risk score for a location
export function calculateRiskScore(location, weather, diseaseHistory = []) {
  let weatherRisk = 0;
  let diseaseRisk = 0;
  let locationRisk = 0;

  // Weather risk (0-35)
  if (weather) {
    const { humidity, rain_chance } = weather.forecast?.[1] || {};
    if (humidity > 85) weatherRisk += 15;
    else if (humidity > 70) weatherRisk += 8;
    if (rain_chance > 70) weatherRisk += 12;
    else if (rain_chance > 40) weatherRisk += 6;
    if (weather.current?.temp > 35) weatherRisk += 8;
    else if (weather.current?.temp > 30) weatherRisk += 4;
  }

  // Disease risk based on history (0-35)
  const recentDiseases = diseaseHistory.filter(d => {
    const daysAgo = (Date.now() - new Date(d.date).getTime()) / (1000 * 60 * 60 * 24);
    return daysAgo < 30;
  });
  diseaseRisk = Math.min(35, recentDiseases.length * 10);

  // Location risk based on nearby alerts (0-30)
  if (location) {
    const nearbyAlerts = REGIONAL_ALERTS.filter(alert => {
      const dist = calculateDistance(location.lat, location.lng, alert.location.lat, alert.location.lng);
      return dist <= alert.radius_km;
    });
    locationRisk = Math.min(30, nearbyAlerts.length * 8);
  }

  const totalRisk = weatherRisk + diseaseRisk + locationRisk;

  let level;
  if (totalRisk >= 70) level = SEVERITY_LEVELS.CRITICAL;
  else if (totalRisk >= 45) level = SEVERITY_LEVELS.HIGH;
  else if (totalRisk >= 25) level = SEVERITY_LEVELS.MEDIUM;
  else level = SEVERITY_LEVELS.LOW;

  return {
    total: Math.min(100, totalRisk),
    weather: weatherRisk,
    disease: diseaseRisk,
    location: locationRisk,
    level
  };
}

// Get alerts relevant to a location
export function getRelevantAlerts(location) {
  if (!location) return REGIONAL_ALERTS;

  return REGIONAL_ALERTS.map(alert => {
    const distance = calculateDistance(location.lat, location.lng, alert.location.lat, alert.location.lng);
    return { ...alert, distance: Math.round(distance * 10) / 10 };
  }).sort((a, b) => a.distance - b.distance);
}
