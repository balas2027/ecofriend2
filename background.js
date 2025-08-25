// // Sustainability dataset with keywords and ratings
// const sustainabilityDatabase = {
//   // Eco-Friendly Keywords
//   ecoFriendly: [
//     'bamboo', 'organic', 'biodegradable', 'reusable', 'recycled', 'sustainable',
//     'eco-friendly', 'solar', 'natural', 'hemp', 'jute', 'cotton', 'wooden',
//     'stainless steel', 'glass', 'ceramic', 'cork', 'linen', 'wool', 'silk',
//     'renewable', 'compostable', 'zero waste', 'upcycled', 'fair trade',
//     'carbon neutral', 'green', 'plant-based', 'vegan', 'cruelty-free',
//     'energy efficient', 'led', 'rechargeable', 'refillable', 'washable'
//   ],
  
//   // Moderate Keywords
//   moderate: [
//     'aluminum', 'metal', 'paper', 'cardboard', 'fabric', 'leather',
//     'synthetic', 'polyester', 'nylon', 'acrylic', 'rubber', 'silicone',
//     'vinyl', 'foam', 'composite', 'blend', 'mixed materials', 'hybrid'
//   ],
  
//   // Not Eco-Friendly Keywords
//   notEcoFriendly: [
//     'plastic', 'disposable', 'single-use', 'styrofoam', 'polystyrene',
//     'pvc', 'polyethylene', 'polypropylene', 'non-recyclable', 'toxic',
//     'chemical', 'synthetic leather', 'fast fashion', 'microplastic',
//     'non-biodegradable', 'petroleum', 'fossil fuel', 'bleached',
//     'processed', 'artificial', 'preservative', 'battery powered'
//   ]
// };

// // Product categories for better alternatives
// const alternativeCategories = {
//   bottle: ['Steel Water Bottle', 'Glass Water Bottle', 'Bamboo Bottle'],
//   bag: ['Jute Shopping Bag', 'Canvas Tote Bag', 'Organic Cotton Bag'],
//   utensils: ['Bamboo Cutlery Set', 'Stainless Steel Utensils', 'Wooden Spoons'],
//   container: ['Glass Food Container', 'Stainless Steel Lunchbox', 'Bamboo Storage'],
//   clothing: ['Organic Cotton T-Shirt', 'Hemp Clothing', 'Bamboo Fabric Clothes'],
//   cleaning: ['Eco-Friendly Detergent', 'Natural Cleaning Products', 'Biodegradable Soap'],
//   phone: ['Refurbished Phone', 'Eco Phone Case', 'Solar Phone Charger'],
//   laptop: ['Energy Efficient Laptop', 'Refurbished Computer', 'Eco-Friendly Tech'],
//   furniture: ['Bamboo Furniture', 'Reclaimed Wood Table', 'Sustainable Furniture'],
//   beauty: ['Organic Skincare', 'Natural Cosmetics', 'Zero Waste Beauty'],
//   food: ['Organic Food', 'Local Produce', 'Sustainable Snacks'],
//   toy: ['Wooden Toys', 'Organic Cotton Toys', 'Educational Eco Toys'],
//   book: ['E-Books', 'Recycled Paper Books', 'Digital Learning'],
//   shoe: ['Eco-Friendly Shoes', 'Sustainable Footwear', 'Recycled Material Shoes']
// };

// // Analyze product sustainability
// function analyzeProductSustainability(productTitle, productUrl = '') {
//   const title = productTitle.toLowerCase();
//   const url = productUrl.toLowerCase();
//   const fullText = `${title} ${url}`;
  
//   let ecoScore = 0;
//   let moderateScore = 0;
//   let notEcoScore = 0;
  
//   // Check for eco-friendly keywords
//   sustainabilityDatabase.ecoFriendly.forEach(keyword => {
//     if (fullText.includes(keyword)) {
//       ecoScore += 1;
//     }
//   });
  
//   // Check for moderate keywords
//   sustainabilityDatabase.moderate.forEach(keyword => {
//     if (fullText.includes(keyword)) {
//       moderateScore += 1;
//     }
//   });
  
//   // Check for not eco-friendly keywords
//   sustainabilityDatabase.notEcoFriendly.forEach(keyword => {
//     if (fullText.includes(keyword)) {
//       notEcoScore += 2; // Weight negative keywords more
//     }
//   });
  
//   // Determine rating
//   let rating, emoji, description, color;
  
//   if (ecoScore > 0 && notEcoScore === 0) {
//     rating = 'Eco-Friendly';
//     emoji = '🌱';
//     description = 'This product has sustainable characteristics!';
//     color = '#22c55e';
//   } else if (notEcoScore > ecoScore) {
//     rating = 'Not Eco-Friendly';
//     emoji = '❌';
//     description = 'Consider looking for sustainable alternatives.';
//     color = '#ef4444';
//   } else {
//     rating = 'Moderate';
//     emoji = '⚠️';
//     description = 'This product has mixed sustainability impact.';
//     color = '#f59e0b';
//   }
  
//   return {
//     rating,
//     emoji,
//     description,
//     color,
//     scores: { ecoScore, moderateScore, notEcoScore }
//   };
// }

// // Generate alternative products
// function generateAlternatives(productTitle, isAmazon = true) {
//   const title = productTitle.toLowerCase();
//   const alternatives = [];
  
//   // Try to categorize the product and suggest alternatives
//   for (const [category, suggestions] of Object.entries(alternativeCategories)) {
//     if (title.includes(category) || 
//         title.includes(category.slice(0, -1)) || // singular form
//         title.includes(category + 's')) { // plural form
      
//       suggestions.forEach(suggestion => {
//         const baseUrl = isAmazon ? 'https://www.amazon.in/s?k=' : 'https://www.flipkart.com/search?q=';
//         const searchQuery = encodeURIComponent(suggestion);
//         alternatives.push({
//           name: suggestion,
//           url: baseUrl + searchQuery
//         });
//       });
//       break;
//     }
//   }
  
//   // If no specific category found, provide generic eco alternatives
//   if (alternatives.length === 0) {
//     const genericAlternatives = [
//       'Eco-Friendly Alternative',
//       'Sustainable Product',
//       'Biodegradable Option'
//     ];
    
//     genericAlternatives.forEach(alt => {
//       const baseUrl = isAmazon ? 'https://www.amazon.in/s?k=' : 'https://www.flipkart.com/search?q=';
//       const searchQuery = encodeURIComponent(alt + ' ' + productTitle.split(' ')[0]);
//       alternatives.push({
//         name: alt,
//         url: baseUrl + searchQuery
//       });
//     });
//   }
  
//   return alternatives.slice(0, 3); // Return top 3 alternatives
// }

// // Listen for messages from content script and popup
// chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
//   if (request.action === 'analyzeProduct') {
//     const analysis = analyzeProductSustainability(request.productTitle, request.productUrl);
//     const alternatives = generateAlternatives(request.productTitle, request.isAmazon);
    
//     const result = {
//       productTitle: request.productTitle,
//       productUrl: request.productUrl,
//       analysis,
//       alternatives,
//       timestamp: Date.now()
//     };
    
//     // Store the result
//     chrome.storage.local.set({ lastAnalysis: result });
    
//     sendResponse(result);
//   }
  
//   if (request.action === 'getLastAnalysis') {
//     chrome.storage.local.get(['lastAnalysis'], (data) => {
//       sendResponse(data.lastAnalysis || null);
//     });
//     return true; // Keep channel open for async response
//   }
// });

// // Initialize extension
// chrome.runtime.onInstalled.addListener(() => {
//   console.log('EcoChoice Extension installed successfully!');
// });

// Gemini API Configuration
const GEMINI_API_KEY = 'AIzaSyAbfEe5tgKqsN2EXA73AAjCeRWUo5MMmfw';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent';

// AI-powered product sustainability analysis
async function analyzeProductWithGemini(productTitle, productUrl = '') {
  const prompt = `
Analyze the sustainability of this product for SDG 12 (Responsible Consumption and Production):

Product: "${productTitle}"
URL: ${productUrl}

Please provide a detailed analysis in the following JSON format:
{
  "sustainability_rating": "Eco-Friendly" | "Moderate" | "Not Eco-Friendly",
  "confidence_score": 0-100,
  "environmental_impact": {
    "materials": "Brief analysis of materials used",
    "manufacturing": "Manufacturing process sustainability",
    "durability": "Product lifespan and durability",
    "end_of_life": "Disposal/recycling considerations"
  },
  "key_factors": [
    "List of 3-5 key factors affecting sustainability"
  ],
  "description": "2-3 sentence explanation of the rating",
  "improvement_suggestions": [
    "2-3 specific ways this product type could be more sustainable"
  ]
}

Consider factors like:
- Raw materials (renewable, recycled, biodegradable)
- Manufacturing process (energy efficiency, waste, chemicals)
- Packaging (minimal, recyclable, plastic-free)
- Product lifespan (durability, repairability)
- End-of-life (recyclable, compostable, disposal impact)
- Brand sustainability practices
- Certifications (organic, fair trade, energy star)

Be accurate and evidence-based in your assessment.
`;

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.3,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const analysisText = data.candidates[0].content.parts[0].text;
    
    // Parse JSON from Gemini response
    let analysis;
    try {
      // Extract JSON from response (sometimes wrapped in markdown)
      const jsonMatch = analysisText.match(/```json\n?(.*?)\n?```/s) || analysisText.match(/\{.*\}/s);
      const jsonStr = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : analysisText;
      analysis = JSON.parse(jsonStr);
    } catch (parseError) {
      // Fallback if JSON parsing fails
      console.warn('Failed to parse Gemini JSON response, using fallback');
      return createFallbackAnalysis(productTitle);
    }

    // Convert to our expected format
    const rating = analysis.sustainability_rating;
    let emoji, color;
    
    switch (rating) {
      case 'Eco-Friendly':
        emoji = '🌱';
        color = '#22c55e';
        break;
      case 'Moderate':
        emoji = '⚠️';
        color = '#f59e0b';
        break;
      case 'Not Eco-Friendly':
      default:
        emoji = '❌';
        color = '#ef4444';
        break;
    }

    return {
      rating,
      emoji,
      description: analysis.description,
      color,
      confidence: analysis.confidence_score,
      detailedAnalysis: analysis,
      aiPowered: true
    };

  } catch (error) {
    console.error('Gemini API error:', error);
    return createFallbackAnalysis(productTitle);
  }
}

// Generate AI-powered alternative suggestions
async function generateAlternativesWithGemini(productTitle, isAmazon = true) {
  const platform = isAmazon ? 'Amazon' : 'Flipkart';
  const prompt = `
For this product: "${productTitle}"

Suggest 3 specific sustainable alternatives that are:
1. Actually available on ${platform}
2. More environmentally friendly
3. Functionally equivalent or better

Provide response in this JSON format:
{
  "alternatives": [
    {
      "name": "Specific product name with brand if known",
      "sustainability_benefit": "Why this is more sustainable",
      "search_terms": "Exact search terms to find this on ${platform}"
    }
  ]
}

Focus on:
- Real products that exist
- Specific brands/models when possible
- Clear sustainability improvements (materials, durability, certifications)
- Practical replacements, not just generic categories

Be specific and actionable.
`;

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.4,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 800,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const responseText = data.candidates[0].content.parts[0].text;
    
    // Parse JSON from Gemini response
    let alternatives;
    try {
      const jsonMatch = responseText.match(/```json\n?(.*?)\n?```/s) || responseText.match(/\{.*\}/s);
      const jsonStr = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : responseText;
      alternatives = JSON.parse(jsonStr);
    } catch (parseError) {
      console.warn('Failed to parse alternatives JSON, using fallback');
      return createFallbackAlternatives(productTitle, isAmazon);
    }

    // Convert to our expected format with URLs
    const baseUrl = isAmazon ? 'https://www.amazon.in/s?k=' : 'https://www.flipkart.com/search?q=';
    
    return alternatives.alternatives.map(alt => ({
      name: alt.name,
      benefit: alt.sustainability_benefit,
      url: baseUrl + encodeURIComponent(alt.search_terms)
    }));

  } catch (error) {
    console.error('Gemini alternatives error:', error);
    return createFallbackAlternatives(productTitle, isAmazon);
  }
}

// Fallback analysis when AI fails
function createFallbackAnalysis(productTitle) {
  const title = productTitle.toLowerCase();
  
  // Simple keyword-based fallback
  const ecoKeywords = ['bamboo', 'organic', 'sustainable', 'eco', 'natural', 'recycled'];
  const badKeywords = ['plastic', 'disposable', 'single-use'];
  
  const hasEco = ecoKeywords.some(keyword => title.includes(keyword));
  const hasBad = badKeywords.some(keyword => title.includes(keyword));
  
  if (hasEco && !hasBad) {
    return {
      rating: 'Eco-Friendly',
      emoji: '🌱',
      description: 'This product appears to have sustainable characteristics.',
      color: '#22c55e',
      confidence: 70,
      aiPowered: false
    };
  } else if (hasBad) {
    return {
      rating: 'Not Eco-Friendly',
      emoji: '❌',
      description: 'This product may have environmental concerns.',
      color: '#ef4444',
      confidence: 70,
      aiPowered: false
    };
  } else {
    return {
      rating: 'Moderate',
      emoji: '⚠️',
      description: 'This product has mixed sustainability characteristics.',
      color: '#f59e0b',
      confidence: 60,
      aiPowered: false
    };
  }
}

// Fallback alternatives when AI fails
function createFallbackAlternatives(productTitle, isAmazon) {
  const baseUrl = isAmazon ? 'https://www.amazon.in/s?k=' : 'https://www.flipkart.com/search?q=';
  const category = productTitle.split(' ')[0];
  
  return [
    {
      name: `Eco-Friendly ${category}`,
      benefit: 'More sustainable materials',
      url: baseUrl + encodeURIComponent(`sustainable eco ${category}`)
    },
    {
      name: `Organic ${category}`,
      benefit: 'Natural and biodegradable',
      url: baseUrl + encodeURIComponent(`organic natural ${category}`)
    },
    {
      name: `Recycled ${category}`,
      benefit: 'Made from recycled materials',
      url: baseUrl + encodeURIComponent(`recycled eco-friendly ${category}`)
    }
  ];
}

// Listen for messages from content script and popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyzeProduct') {
    // Use AI-powered analysis
    analyzeProductWithGemini(request.productTitle, request.productUrl)
      .then(async (analysis) => {
        // Get AI-powered alternatives
        const alternatives = await generateAlternativesWithGemini(request.productTitle, request.isAmazon);
        
        const result = {
          productTitle: request.productTitle,
          productUrl: request.productUrl,
          analysis,
          alternatives,
          timestamp: Date.now()
        };
        
        // Store the result
        chrome.storage.local.set({ lastAnalysis: result });
        
        sendResponse(result);
      })
      .catch(error => {
        console.error('Analysis failed:', error);
        // Fallback to simple analysis if AI fails
        const fallbackAnalysis = createFallbackAnalysis(request.productTitle);
        const fallbackAlternatives = createFallbackAlternatives(request.productTitle, request.isAmazon);
        
        const result = {
          productTitle: request.productTitle,
          productUrl: request.productUrl,
          analysis: fallbackAnalysis,
          alternatives: fallbackAlternatives,
          timestamp: Date.now()
        };
        
        chrome.storage.local.set({ lastAnalysis: result });
        sendResponse(result);
      });
    
    return true; // Keep channel open for async response
  }
  
  if (request.action === 'getLastAnalysis') {
    chrome.storage.local.get(['lastAnalysis'], (data) => {
      sendResponse(data.lastAnalysis || null);
    });
    return true; // Keep channel open for async response
  }
});

// Initialize extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('EcoChoice Extension with AI Analysis installed successfully!');
});