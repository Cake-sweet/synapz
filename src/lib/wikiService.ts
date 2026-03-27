import ZAI from 'z-ai-web-dev-sdk';

// Category detection keywords
const CATEGORY_KEYWORDS: Record<string, string[]> = {
  Science: [
    'atom', 'molecule', 'cell', 'dna', 'gene', 'physics', 'chemistry', 'biology',
    'quantum', 'particle', 'electron', 'proton', 'neutron', 'nucleus', 'energy',
    'force', 'gravity', 'relativity', 'evolution', 'species', 'organism', 'bacteria',
    'virus', 'protein', 'enzyme', 'hormone', 'neuron', 'brain', 'heart', 'blood',
    'oxygen', 'carbon', 'hydrogen', 'nitrogen', 'photosynthesis', 'ecosystem',
    'climate', 'weather', 'atmosphere', 'ocean', 'earthquake', 'volcano', 'mineral',
    'planet', 'star', 'galaxy', 'universe', 'black hole', 'radiation', 'nuclear',
    'telescope', 'microscope', 'experiment', 'hypothesis', 'theory', 'discovery',
    'inventor', 'scientist', 'nobel', 'research', 'laboratory', 'study found',
    'octopus', 'shark', 'wombat', 'kangaroo', 'animal', 'plant', 'insect',
  ],
  History: [
    'war', 'battle', 'empire', 'kingdom', 'dynasty', 'revolution', 'treaty',
    'conquest', 'invasion', 'colonization', 'independence', 'civilization',
    'ancient', 'medieval', 'renaissance', 'century', 'bc', 'ad', 'era',
    'emperor', 'king', 'queen', 'prince', 'princess', 'dictator', 'president',
    'leader', 'general', 'army', 'military', 'navy', 'soldier', 'knight',
    'castle', 'fortress', 'palace', 'temple', 'monument', 'artifact', 'ruins',
    'civilization', 'culture', 'tradition', 'heritage', 'archaeology', 'pharaoh',
    'cleopatra', 'napoleon', 'caesar', 'alexander', 'genghis', 'churchill',
    'lincoln', 'washington', 'aztec', 'roman', 'greek', 'egyptian', 'mayan',
    'british', 'french', 'german', 'russian', 'chinese', 'japanese', 'indian',
    'world war', 'revolution', 'colonial', 'imperial', 'feudal', 'monarchy',
  ],
  Nature: [
    'forest', 'jungle', 'desert', 'mountain', 'river', 'lake', 'ocean', 'sea',
    'wildlife', 'endangered', 'extinction', 'conservation', 'habitat', 'ecosystem',
    'biodiversity', 'species', 'wild animal', 'predator', 'prey', 'migration',
    'hibernation', 'camouflage', 'adaptation', 'evolution', 'natural selection',
    'weather', 'storm', 'hurricane', 'tornado', 'flood', 'drought', 'wildfire',
    'earthquake', 'tsunami', 'volcano', 'glacier', 'ice', 'snow', 'rain',
    'tropical', 'arctic', 'antarctic', 'amazon', 'sahara', 'himalaya', 'pacific',
    'coral', 'reef', 'rainforest', 'savanna', 'tundra', 'wetland', 'swamp',
    'bird', 'mammal', 'reptile', 'amphibian', 'fish', 'whale', 'dolphin',
    'eagle', 'lion', 'tiger', 'elephant', 'bear', 'wolf', 'fox', 'deer',
  ],
  Architecture: [
    'building', 'structure', 'architecture', 'architect', 'design', 'construction',
    'skyscraper', 'tower', 'bridge', 'dam', 'monument', 'statue', 'memorial',
    'cathedral', 'church', 'mosque', 'temple', 'synagogue', 'palace', 'castle',
    'fortress', 'museum', 'gallery', 'theater', 'stadium', 'arena', 'stadium',
    'pyramid', 'colosseum', 'parthenon', 'taj mahal', 'eiffel tower', 'great wall',
    'gothic', 'baroque', 'renaissance', 'modern', 'contemporary', 'brutalist',
    'art deco', 'neoclassical', 'romanesque', 'byzantine', 'islamic', 'japanese',
    'concrete', 'steel', 'glass', 'wood', 'stone', 'marble', 'brick', 'iron',
    'foundation', 'pillar', 'column', 'arch', 'dome', 'spire', 'facade', 'roof',
  ],
  Food: [
    'food', 'cuisine', 'recipe', 'ingredient', 'cooking', 'kitchen', 'chef',
    'restaurant', 'dish', 'meal', 'breakfast', 'lunch', 'dinner', 'dessert',
    'appetizer', 'snack', 'beverage', 'drink', 'wine', 'beer', 'coffee', 'tea',
    'fruit', 'vegetable', 'meat', 'fish', 'seafood', 'poultry', 'dairy',
    'grain', 'bread', 'pasta', 'rice', 'noodle', 'soup', 'salad', 'sauce',
    'spice', 'herb', 'seasoning', 'flavor', 'taste', 'sweet', 'sour', 'bitter',
    'salty', 'umami', 'texture', 'aroma', 'smell', 'delicious', 'cuisine',
    'italian', 'french', 'chinese', 'japanese', 'indian', 'mexican', 'thai',
    'mediterranean', 'american', 'african', 'korean', 'vietnamese', 'spanish',
    'nutrition', 'vitamin', 'protein', 'carbohydrate', 'fat', 'calorie',
    'organic', 'vegetarian', 'vegan', 'gluten', 'allergy', 'diet', 'health',
    'chocolate', 'honey', 'sugar', 'salt', 'oil', 'butter', 'cheese', 'cream',
  ],
  Technology: [
    'computer', 'software', 'hardware', 'internet', 'website', 'app', 'application',
    'algorithm', 'code', 'programming', 'developer', 'engineer', 'technology',
    'artificial intelligence', 'ai', 'machine learning', 'robot', 'automation',
    'smartphone', 'tablet', 'laptop', 'desktop', 'server', 'cloud', 'database',
    'cybersecurity', 'hacking', 'encryption', 'blockchain', 'cryptocurrency',
    'virtual reality', 'augmented reality', 'gaming', 'console', 'graphics',
    'processor', 'memory', 'storage', 'bandwidth', 'network', 'wifi', 'bluetooth',
    'electric vehicle', 'battery', 'charging', 'renewable energy', 'solar', 'wind',
    'satellite', 'gps', 'navigation', 'drone', 'spacecraft', 'rocket', 'spacex',
    'tesla', 'apple', 'google', 'microsoft', 'amazon', 'facebook', 'meta',
  ],
};

// Text cleaning utility
export function cleanText(text: string): string {
  return text
    // Remove Wikipedia citation markers [1], [2], [citation needed], etc.
    .replace(/\[\d+\]/g, '')
    .replace(/\[citation needed\]/gi, '')
    .replace(/\[clarification needed\]/gi, '')
    .replace(/\[original research\?\]/gi, '')
    .replace(/\[dead link\]/gi, '')
    .replace(/\[when\?\]/gi, '')
    .replace(/\[who\?\]/gi, '')
    .replace(/\[how\?\]/gi, '')
    .replace(/\[why\?\]/gi, '')
    .replace(/\[example needed\]/gi, '')
    .replace(/\[better source needed\]/gi, '')
    // Remove other common Wikipedia markers
    .replace(/\{\{[^}]+\}\}/g, '')
    .replace(/<!--[^>]+-->/g, '')
    // Clean up whitespace
    .replace(/\s+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// Auto-categorize based on keywords
export function categorizeText(text: string): string {
  const lowerText = text.toLowerCase();
  const scores: Record<string, number> = {};

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    let score = 0;
    for (const keyword of keywords) {
      const regex = new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      const matches = lowerText.match(regex);
      if (matches) {
        score += matches.length;
      }
    }
    scores[category] = score;
  }

  // Find the category with the highest score
  let maxScore = 0;
  let bestCategory = 'Science'; // Default category

  for (const [category, score] of Object.entries(scores)) {
    if (score > maxScore) {
      maxScore = score;
      bestCategory = category;
    }
  }

  // If no strong match, default to Science
  if (maxScore === 0) {
    return 'Science';
  }

  return bestCategory;
}

// Wikipedia API service
export class WikipediaService {
  private zai: Awaited<ReturnType<typeof ZAI.create>> | null = null;

  async initialize() {
    this.zai = await ZAI.create();
  }

  // Fetch "Did You Know" facts from Wikipedia main page
  async fetchDailyFacts(): Promise<Array<{ title: string; text: string; source: string }>> {
    if (!this.zai) {
      await this.initialize();
    }

    const facts: Array<{ title: string; text: string; source: string }> = [];

    try {
      // Read Wikipedia main page
      const result = await this.zai!.functions.invoke('page_reader', {
        url: 'https://en.wikipedia.org/wiki/Main_Page',
      });

      if (result.data?.html) {
        // Extract "Did You Know" section
        const html = result.data.html;
        
        // Look for DYK section patterns
        const dykMatch = html.match(/Did you know[\s\S]*?<ul[\s\S]*?<\/ul>/i);
        
        if (dykMatch) {
          const dykSection = dykMatch[0];
          
          // Extract individual facts (usually in <li> tags)
          const liMatches = dykSection.matchAll(/<li>([\s\S]*?)<\/li>/gi);
          
          for (const match of liMatches) {
            const rawText = match[1]
              .replace(/<[^>]*>/g, ' ') // Remove HTML tags
              .replace(/\s+/g, ' ')
              .trim();
            
            const cleanedText = cleanText(rawText);
            
            if (cleanedText.length > 50 && cleanedText.length < 500) {
              // Create a title from the first sentence or key phrase
              const titleMatch = cleanedText.match(/^([^.]*)/);
              const title = titleMatch 
                ? titleMatch[1].slice(0, 60) + (titleMatch[1].length > 60 ? '...' : '')
                : 'Interesting Fact';
              
              facts.push({
                title: title.replace(/\.\.\.$/, '').trim() || 'Did You Know',
                text: cleanedText,
                source: 'Wikipedia',
              });
            }
          }
        }
      }
    } catch (error) {
      console.error('Error fetching Wikipedia daily facts:', error);
    }

    return facts;
  }

  // Search for random interesting facts
  async searchRandomFacts(count: number = 10): Promise<Array<{ title: string; text: string; source: string }>> {
    if (!this.zai) {
      await this.initialize();
    }

    const facts: Array<{ title: string; text: string; source: string }> = [];
    
    // Interesting fact search queries
    const searchQueries = [
      'interesting facts about animals',
      'amazing science facts',
      'historical facts you didn\'t know',
      'surprising facts about the human body',
      'mind-blowing space facts',
      'weird but true facts',
      'fascinating nature facts',
      'incredible technology facts',
      'random fun facts',
      'unbelievable but true facts',
    ];

    try {
      // Pick random queries
      const shuffled = searchQueries.sort(() => 0.5 - Math.random());
      const selectedQueries = shuffled.slice(0, Math.ceil(count / 5));

      for (const query of selectedQueries) {
        if (facts.length >= count) break;

        const searchResults = await this.zai!.functions.invoke('web_search', {
          query: query,
          num: 5,
        });

        for (const result of searchResults) {
          if (facts.length >= count) break;

          // Skip certain domains that might not have good fact content
          const skipDomains = ['youtube.com', 'twitter.com', 'facebook.com', 'instagram.com'];
          if (skipDomains.some(domain => result.host_name.includes(domain))) {
            continue;
          }

          try {
            // Read the page content
            const pageResult = await this.zai!.functions.invoke('page_reader', {
              url: result.url,
            });

            if (pageResult.data?.html) {
              // Extract potential facts from the content
              const text = cleanText(pageResult.data.html);
              
              // Look for sentence patterns that might be facts
              const sentences = text.match(/[^.!?]*[.!?]/g) || [];
              
              for (const sentence of sentences) {
                if (facts.length >= count) break;
                
                const cleaned = cleanText(sentence);
                
                // Filter for fact-like sentences
                if (
                  cleaned.length > 80 &&
                  cleaned.length < 300 &&
                  !cleaned.includes('click here') &&
                  !cleaned.includes('subscribe') &&
                  !cleaned.includes('advertisement') &&
                  !cleaned.toLowerCase().includes('sign up') &&
                  !cleaned.toLowerCase().includes('cookie') &&
                  cleaned.split(' ').length > 10
                ) {
                  // Use the search result title or create one
                  const title = result.name.slice(0, 60) || 'Interesting Fact';
                  
                  // Check for duplicates
                  if (!facts.some(f => f.text === cleaned)) {
                    facts.push({
                      title: title.replace(/\s*[-|]\s*.*$/, '').trim(),
                      text: cleaned,
                      source: result.host_name.replace('www.', ''),
                    });
                  }
                }
              }
            }
          } catch {
            // Skip pages that fail to load
            continue;
          }
        }
      }
    } catch (error) {
      console.error('Error searching for random facts:', error);
    }

    return facts;
  }

  // Fetch facts about a specific topic
  async fetchFactsAboutTopic(topic: string, count: number = 5): Promise<Array<{ title: string; text: string; source: string }>> {
    if (!this.zai) {
      await this.initialize();
    }

    const facts: Array<{ title: string; text: string; source: string }> = [];

    try {
      // Search for facts about the topic
      const searchResults = await this.zai!.functions.invoke('web_search', {
        query: `${topic} facts interesting`,
        num: count,
      });

      for (const result of searchResults) {
        if (facts.length >= count) break;

        try {
          const pageResult = await this.zai!.functions.invoke('page_reader', {
            url: result.url,
          });

          if (pageResult.data?.html) {
            const text = cleanText(pageResult.data.html);
            const sentences = text.match(/[^.!?]*[.!?]/g) || [];

            for (const sentence of sentences) {
              if (facts.length >= count) break;

              const cleaned = cleanText(sentence);

              if (
                cleaned.length > 80 &&
                cleaned.length < 300 &&
                cleaned.toLowerCase().includes(topic.toLowerCase()) &&
                !cleaned.includes('click here') &&
                !cleaned.includes('subscribe')
              ) {
                if (!facts.some(f => f.text === cleaned)) {
                  facts.push({
                    title: `${topic} Fact`,
                    text: cleaned,
                    source: result.host_name.replace('www.', ''),
                  });
                }
              }
            }
          }
        } catch {
          continue;
        }
      }
    } catch (error) {
      console.error(`Error fetching facts about ${topic}:`, error);
    }

    return facts;
  }
}

// Export singleton instance
export const wikipediaService = new WikipediaService();
