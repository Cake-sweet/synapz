import DOMPurify from 'dompurify';

// Common words that shouldn't be linked alone
const COMMON_WORDS = new Set([
  'The', 'A', 'An', 'And', 'Or', 'But', 'In', 'On', 'At', 'To', 'For',
  'Of', 'With', 'By', 'From', 'Is', 'Are', 'Was', 'Were', 'Be', 'Been',
  'Being', 'Have', 'Has', 'Had', 'Do', 'Does', 'Did', 'Will', 'Would',
  'Could', 'Should', 'May', 'Might', 'Must', 'Shall', 'Can', 'This',
  'That', 'These', 'Those', 'It', 'Its', 'They', 'Them', 'Their', 'There',
  'He', 'She', 'His', 'Her', 'Him', 'We', 'Us', 'Our', 'You', 'Your',
  'I', 'Me', 'My', 'What', 'Which', 'Who', 'Whom', 'Whose', 'Where',
  'When', 'Why', 'How', 'All', 'Each', 'Every', 'Both', 'Few', 'More',
  'Most', 'Other', 'Some', 'Such', 'No', 'Not', 'Only', 'Same', 'So',
  'Than', 'Too', 'Very', 'Just', 'Also', 'Now', 'Here', 'Then', 'Once',
  // Days and months
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
  'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December',
]);

// Words that can appear at the start of a proper noun phrase
const ALLOWED_STARTERS = new Set(['The', 'A', 'An', 'Of']);

// Known entities that should always be linked (manual overrides)
const KNOWN_ENTITIES: Record<string, string> = {
  // Historical figures
  'Cleopatra': 'Cleopatra',
  'Einstein': 'Albert_Einstein',
  'Albert Einstein': 'Albert_Einstein',
  'Napoleon': 'Napoleon',
  'Darwin': 'Charles_Darwin',
  'Newton': 'Isaac_Newton',
  'Shakespeare': 'William_Shakespeare',
  'Tesla': 'Nikola_Tesla',
  
  // Places
  'Great Wall of China': 'Great_Wall_of_China',
  'Great Wall': 'Great_Wall_of_China',
  'Egypt': 'Egypt',
  'China': 'China',
  'Rome': 'Rome',
  'Oxford University': 'University_of_Oxford',
  'Oxford': 'University_of_Oxford',
  'Aztec Empire': 'Aztec_Empire',
  'Aztec': 'Aztec',
  'Tenochtitlán': 'Tenochtitlan',
  'Zanzibar': 'Zanzibar',
  'Britain': 'Great_Britain',
  'Australia': 'Australia',
  'Egyptian': 'Ancient_Egypt',
  
  // Science terms
  'Venus': 'Venus',
  'Mars': 'Mars',
  'Moon': 'Moon',
  'Earth': 'Earth',
  'Sun': 'Sun',
  'T-Rex': 'Tyrannosaurus',
  'Tyrannosaurus Rex': 'Tyrannosaurus',
  'Stegosaurus': 'Stegosaurus',
  'NASA': 'NASA',
  
  // Animals
  'Octopus': 'Octopus',
  'Wombat': 'Wombat',
  'Kangaroo': 'Kangaroo',
  'Cat': 'Cat',
  'Shark': 'Shark',
  
  // Scientific concepts
  'Mpemba effect': 'Mpemba_effect',
  'Great Pyramid of Giza': 'Great_Pyramid_of_Giza',
  'Great Pyramid': 'Great_Pyramid_of_Giza',
  'Eiffel Tower': 'Eiffel_Tower',
  
  // Organizations
  'Smithsonian': 'Smithsonian_Institution',
  'National Geographic': 'National_Geographic_(magazine)',
  'Kellogg': 'Kellogg_Company',
  
  // Other
  'Froot Loops': 'Froot_Loops',
  'Banana': 'Banana',
  'Strawberry': 'Strawberry',
  'Honey': 'Honey',
  'Cloud': 'Cloud',
  'Snowflake': 'Snowflake',
  'Cumulus cloud': 'Cumulus_cloud',
};

/**
 * Detects if a word is a proper noun (capitalized and not a common word)
 */
function isProperNoun(word: string): boolean {
  if (!word || word.length === 0) return false;
  // Check if first letter is uppercase and the word isn't a common word
  const firstChar = word[0];
  if (firstChar !== firstChar.toUpperCase()) return false;
  if (firstChar !== firstChar.toLowerCase()) return false; // Ensure it's a letter
  return !COMMON_WORDS.has(word);
}

/**
 * Converts a phrase to a Wikipedia-friendly URL slug
 */
function toWikipediaSlug(phrase: string): string {
  return phrase
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^\w_\-\u00C0-\u017F]/g, ''); // Keep letters, numbers, underscores, hyphens, and extended Latin
}

/**
 * Finds all proper noun sequences in text
 */
function findProperNounSequences(text: string): Array<{ word: string; start: number; end: number }> {
  const sequences: Array<{ word: string; start: number; end: number }> = [];
  
  // First, check for known entities (longest match first)
  const sortedEntities = Object.keys(KNOWN_ENTITIES).sort((a, b) => b.length - a.length);
  
  for (const entity of sortedEntities) {
    const regex = new RegExp(`\\b${entity.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
    let match;
    while ((match = regex.exec(text)) !== null) {
      // Check if this position is already covered
      const isCovered = sequences.some(
        s => (match!.index >= s.start && match!.index < s.end) ||
             (match!.index + match[0].length > s.start && match!.index + match[0].length <= s.end)
      );
      if (!isCovered) {
        sequences.push({
          word: entity,
          start: match.index,
          end: match.index + match[0].length,
        });
      }
    }
  }
  
  // Then find individual proper nouns not already covered
  const wordPattern = /\b[A-Z][a-zA-Z\u00C0-\u017F]*\b/g;
  let match;
  
  while ((match = wordPattern.exec(text)) !== null) {
    const word = match[0];
    
    // Skip if already covered by a known entity
    const isCovered = sequences.some(
      s => match!.index >= s.start && match!.index < s.end
    );
    
    if (!isCovered && isProperNoun(word) && !COMMON_WORDS.has(word)) {
      sequences.push({
        word,
        start: match.index,
        end: match.index + word.length,
      });
    }
  }
  
  // Sort by position
  sequences.sort((a, b) => a.start - b.start);
  
  return sequences;
}

/**
 * Converts proper nouns in text to Wikipedia links
 * @param text - The text to process
 * @param manualKeywords - Optional array of {word, wikiSlug} for manual overrides
 * @returns Sanitized HTML string with links
 */
export function linkifyText(
  text: string,
  manualKeywords?: Array<{ word: string; wikiSlug?: string }>
): string {
  if (!text) return '';
  
  // Add manual keywords to known entities temporarily
  const tempEntities = { ...KNOWN_ENTITIES };
  if (manualKeywords && manualKeywords.length > 0) {
    for (const keyword of manualKeywords) {
      tempEntities[keyword.word] = keyword.wikiSlug || toWikipediaSlug(keyword.word);
    }
  }
  
  // Find all proper noun sequences
  const sequences = findProperNounSequences(text);
  
  if (sequences.length === 0) {
    return DOMPurify.sanitize(text);
  }
  
  // Build the result string with links
  let result = '';
  let lastEnd = 0;
  
  for (const seq of sequences) {
    // Add text before this sequence
    result += text.slice(lastEnd, seq.start);
    
    // Get the Wikipedia slug
    const wikiSlug = tempEntities[seq.word] || toWikipediaSlug(seq.word);
    
    // Add the linked text
    result += `<a href="https://en.wikipedia.org/wiki/${wikiSlug}" target="_blank" rel="noopener noreferrer" class="text-violet-400 underline decoration-violet-400/50 hover:text-violet-300 hover:decoration-violet-300 transition-colors cursor-pointer">${seq.word}</a>`;
    
    lastEnd = seq.end;
  }
  
  // Add remaining text
  result += text.slice(lastEnd);
  
  // Sanitize the result
  return DOMPurify.sanitize(result, {
    ALLOWED_TAGS: ['a', 'b', 'i', 'em', 'strong', 'span'],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'class'],
  });
}

/**
 * Extract proper nouns from text for preview or manual review
 */
export function extractProperNouns(text: string): string[] {
  const sequences = findProperNounSequences(text);
  const nouns = new Set(sequences.map(s => s.word));
  return Array.from(nouns);
}
