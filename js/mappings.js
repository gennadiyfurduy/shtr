/**
 * Shlyokavitsa to Bulgarian Cyrillic transliteration mappings
 *
 * Shlyokavitsa is a system of writing Bulgarian using Latin characters
 * and numbers, commonly used in informal digital communication.
 */

// Multi-character sequences (must be processed before single characters)
// Ordered by length (longest first) for proper matching
const MULTI_CHAR_MAPPINGS = {
    'sht': 'щ',
    'zh': 'ж',
    'ch': 'ч',
    'sh': 'ш',
    'ts': 'ц',
    'yu': 'ю',
    'ya': 'я'
};

// Number mappings (Shlyokavitsa-specific)
const NUMBER_MAPPINGS = {
    '4': 'ч',  // "четири" (four) starts with ч
    '6': 'ш'   // "шест" (six) starts with ш
};

// Single letter mappings (standard Latin to Cyrillic)
const SINGLE_CHAR_MAPPINGS = {
    'a': 'а',
    'b': 'б',
    'v': 'в',
    'g': 'г',
    'd': 'д',
    'e': 'е',
    'z': 'з',
    'i': 'и',
    'k': 'к',
    'l': 'л',
    'm': 'м',
    'n': 'н',
    'o': 'о',
    'p': 'п',
    'r': 'р',
    's': 'с',
    't': 'т',
    'u': 'у',
    'f': 'ф',
    'h': 'х',
    'c': 'ц',
    'j': 'й',
    'y': 'ъ'
};

// Create sorted array of multi-char sequences by length (longest first)
const SORTED_MULTI_SEQUENCES = Object.keys(MULTI_CHAR_MAPPINGS)
    .sort((a, b) => b.length - a.length);
