// AI Chatbot knowledge base for agricultural queries

const KNOWLEDGE_BASE = [
  {
    keywords: ['tomato', 'yellow', 'spot', 'leaf'],
    response: {
      text: 'Yellow spots on tomato leaves can indicate several conditions:',
      items: [
        '**Early Blight** — Dark concentric rings with yellow halos. Apply mancozeb fungicide.',
        '**Septoria Leaf Spot** — Small circular spots with gray centers. Remove affected leaves.',
        '**Nutrient Deficiency** — Nitrogen (overall yellowing) or Magnesium (yellowing between veins).',
        '**Spider Mites** — Tiny yellow stippling. Check leaf undersides. Use neem oil.'
      ],
      followUp: 'Upload an image for more accurate diagnosis using our Disease Detection tool.'
    }
  },
  {
    keywords: ['rice', 'brown', 'spot'],
    response: {
      text: 'Brown spots on rice can be caused by:',
      items: [
        '**Brown Spot Disease** — Caused by Bipolaris oryzae. Apply propiconazole fungicide.',
        '**Blast Disease** — Diamond-shaped lesions. Use tricyclazole fungicide.',
        '**Sheath Blight** — Irregular spots on leaf sheath. Reduce nitrogen, improve drainage.'
      ],
      followUp: 'Ensure your rice paddies have proper water management. Avoid excessive nitrogen.'
    }
  },
  {
    keywords: ['fertilizer', 'how', 'much', 'apply'],
    response: {
      text: 'Fertilizer application depends on your crop and soil test results. General guidelines:',
      items: [
        '**Rice** — N:P:K ratio of 120:60:40 kg/ha. Apply nitrogen in 3 split doses.',
        '**Wheat** — N:P:K ratio of 120:60:40 kg/ha. All P&K at sowing, N in 2 splits.',
        '**Vegetables** — Apply well-decomposed FYM (20-25 t/ha) + NPK based on soil test.',
        '**Fruit Trees** — Ring application around tree drip line. Increase with tree age.'
      ],
      followUp: 'Always get a soil test before applying fertilizers. Over-fertilization can damage crops and soil.'
    }
  },
  {
    keywords: ['water', 'irrigation', 'when', 'how'],
    response: {
      text: 'Smart irrigation guidelines:',
      items: [
        '**Check soil moisture** — Insert finger 2-3 inches into soil. If dry, irrigate.',
        '**Best time** — Early morning (6-9 AM) to reduce evaporation.',
        '**Drip irrigation** — Most efficient (90% efficiency). Best for vegetables and orchards.',
        '**Flood irrigation** — Only for rice and crops needing standing water.',
        '**Weather-based** — Skip irrigation if rain is expected within 24 hours.'
      ],
      followUp: 'Check our Smart Irrigation module for personalized recommendations based on your location and weather.'
    }
  },
  {
    keywords: ['pest', 'insect', 'bug', 'worm', 'caterpillar'],
    response: {
      text: 'For pest management, follow Integrated Pest Management (IPM):',
      items: [
        '**Step 1: Identify** — Correctly identify the pest before treatment.',
        '**Step 2: Monitor** — Use yellow sticky traps, pheromone traps, light traps.',
        '**Step 3: Cultural control** — Crop rotation, clean cultivation, proper spacing.',
        '**Step 4: Biological control** — Use natural enemies (ladybugs, Trichogramma wasps).',
        '**Step 5: Chemical control** — Use as last resort. Follow recommended dosages.'
      ],
      followUp: 'For specific pest identification, upload a photo to our Disease Detection module.'
    }
  },
  {
    keywords: ['soil', 'ph', 'acidic', 'alkaline', 'test'],
    response: {
      text: 'Soil pH affects nutrient availability. Most crops prefer pH 6.0-7.0:',
      items: [
        '**pH < 5.5 (Acidic)** — Apply agricultural lime (2-4 t/ha). Good for tea, blueberries.',
        '**pH 5.5-6.5** — Ideal for most vegetables, potatoes, strawberries.',
        '**pH 6.5-7.5** — Best for cereals, legumes, most field crops.',
        '**pH > 7.5 (Alkaline)** — Apply gypsum or sulfur. May cause iron/zinc deficiency.',
        '**Testing** — Get soil tested at your nearest Krishi Vigyan Kendra (KVK).'
      ],
      followUp: 'Enter your soil pH in the Crop Recommendation module for best crop suggestions.'
    }
  },
  {
    keywords: ['organic', 'natural', 'pesticide', 'home', 'remedy'],
    response: {
      text: 'Effective organic pest and disease remedies:',
      items: [
        '**Neem Oil Spray** — 5ml/L water. Controls aphids, whiteflies, mites. Apply in evening.',
        '**Garlic-Chili Spray** — Blend 10 garlic cloves + 5 chilies in 1L water. Strain and spray.',
        '**Cow Urine Spray** — 10% solution. Natural fungicide and growth promoter.',
        '**Trichoderma** — Mix with FYM and apply to soil. Controls soil-borne diseases.',
        '**Panchagavya** — Fermented mix of cow products. Excellent growth promoter.'
      ],
      followUp: 'Organic remedies work best as preventive measures. Apply regularly during growing season.'
    }
  },
  {
    keywords: ['crop', 'rotation', 'what', 'after', 'next', 'plant'],
    response: {
      text: 'Crop rotation improves soil health and reduces pest/disease buildup:',
      items: [
        '**After Rice** — Plant legumes (chickpea, lentil) to restore nitrogen.',
        '**After Potato** — Plant cereals (wheat, maize) to break disease cycle.',
        '**After Tomato** — Avoid other Solanaceae (pepper, eggplant). Plant cereals or legumes.',
        '**After Cotton** — Plant wheat or gram. Helps control bollworm.',
        '**General Rule** — Alternate between cereals, legumes, and vegetables.'
      ],
      followUp: 'Use our Crop Recommendation tool with your soil data to find the best next crop.'
    }
  },
  {
    keywords: ['weather', 'rain', 'forecast', 'season', 'monsoon'],
    response: {
      text: 'Weather-based farming tips:',
      items: [
        '**Before Rain** — Complete sowing of Kharif crops. Prepare field drainage channels.',
        '**During Rain** — Monitor for fungal diseases. Avoid pesticide spraying.',
        '**After Rain** — Drain excess water. Apply foliar nutrients. Check for pest buildup.',
        '**Dry Spell** — Mulch to conserve moisture. Irrigate critical crops first.',
        '**Cold Wave** — Cover nurseries. Apply potash to improve cold tolerance.'
      ],
      followUp: 'Check our Weather Intelligence module for real-time forecasts for your location.'
    }
  },
  {
    keywords: ['seed', 'variety', 'best', 'hybrid', 'choose'],
    response: {
      text: 'Choosing the right seed variety is crucial:',
      items: [
        '**Buy certified seeds** from authorized dealers or state seed corporations.',
        '**Check variety suitability** for your agro-climatic zone.',
        '**Hybrid vs. Open-pollinated** — Hybrids give higher yield but seeds cannot be saved.',
        '**Disease resistance** — Choose varieties resistant to common diseases in your area.',
        '**Seed treatment** — Treat seeds with fungicide (Thiram/Carbendazim) before sowing.'
      ],
      followUp: 'Contact your local KVK or agricultural university for variety recommendations specific to your region.'
    }
  },
  {
    keywords: ['harvest', 'when', 'ready', 'mature', 'pick'],
    response: {
      text: 'Harvest timing varies by crop. Key indicators:',
      items: [
        '**Rice** — 80% grains turn golden. Moisture content ~20-22%. Cut and thresh.',
        '**Wheat** — Golden color, grain is hard. Moisture ~12-14%.',
        '**Tomato** — Breaker stage (pink color) for transport, full red for local sale.',
        '**Mango** — Shoulders fill out. Slight color change. Stem snaps easily.',
        '**General** — Harvest in morning hours. Avoid harvesting when crop is wet.'
      ],
      followUp: 'Proper post-harvest handling is equally important. Dry, clean, and store properly.'
    }
  },
  {
    keywords: ['market', 'price', 'sell', 'income', 'profit'],
    response: {
      text: 'Tips to get better prices for your produce:',
      items: [
        '**Grade and sort** your produce before selling. Quality fetches premium prices.',
        '**Check MSP** (Minimum Support Price) for your crop at procurement centers.',
        '**Use e-NAM** — National Agriculture Market online platform for better price discovery.',
        '**Farmer Producer Organizations (FPO)** — Join an FPO for collective bargaining power.',
        '**Value addition** — Simple processing (drying, packaging) can increase value by 30-50%.'
      ],
      followUp: 'Stay updated on market prices through Kisan Suvidha app or your local APMC.'
    }
  },
  {
    keywords: ['hello', 'hi', 'hey', 'help', 'start'],
    response: {
      text: 'Welcome to AgriGuard AI! 🌾 I can help you with:',
      items: [
        '🌱 **Crop recommendations** — Ask "What crop should I grow?"',
        '🔬 **Disease identification** — Describe symptoms or upload an image',
        '💧 **Irrigation advice** — Ask "When should I water?"',
        '🌿 **Organic farming** — Ask about natural remedies',
        '📊 **Soil management** — Ask about pH, fertilizers, nutrients',
        '🐛 **Pest control** — Ask about pest management',
        '🌤️ **Weather advice** — Ask about weather-based farming'
      ],
      followUp: 'Try asking a specific question about your farm or crops!'
    }
  }
];

// Quick reply suggestions
export const QUICK_REPLIES = [
  'What crops are good for this season?',
  'My tomato leaves have yellow spots',
  'When should I irrigate?',
  'How to control pests naturally?',
  'What fertilizer should I use?',
  'Tell me about crop rotation',
  'My soil pH is too low',
  'How to prepare for monsoon?'
];

// Match user message to knowledge base
export function getResponse(message) {
  const lowerMsg = message.toLowerCase().trim();

  // Score each knowledge entry
  let bestMatch = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (lowerMsg.includes(keyword)) {
        score += 1;
      }
    }
    // Bonus for matching multiple keywords
    if (score > 1) score *= 1.5;

    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  if (bestMatch && bestScore >= 1) {
    return bestMatch.response;
  }

  // Default response
  return {
    text: "I understand you're asking about farming. Here are some ways I can help:",
    items: [
      'Describe **crop symptoms** and I\'ll suggest possible diseases',
      'Ask about **fertilizer** recommendations for your crop',
      'Ask about **irrigation** timing and methods',
      'Ask about **pest control** strategies',
      'Ask about **crop rotation** plans'
    ],
    followUp: 'Try being more specific, or use one of the quick reply suggestions below!'
  };
}

export default KNOWLEDGE_BASE;
