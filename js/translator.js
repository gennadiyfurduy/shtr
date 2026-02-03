/**
 * Shlyokavitsa to Bulgarian Cyrillic Translator
 *
 * Uses longest-match-first algorithm to properly handle
 * multi-character sequences before single characters.
 */

/**
 * Check if a character is uppercase
 * @param {string} char - Single character to check
 * @returns {boolean}
 */
function isUpperCase(char) {
    return char === char.toUpperCase() && char !== char.toLowerCase();
}

/**
 * Apply case from source character(s) to target string
 * @param {string} source - Source character(s) to get case from
 * @param {string} target - Target string to apply case to
 * @returns {string} - Target with applied case
 */
function applyCase(source, target) {
    if (source.length === 0 || target.length === 0) return target;

    // Check if first character of source is uppercase
    if (isUpperCase(source[0])) {
        // Capitalize first character of target
        return target[0].toUpperCase() + target.slice(1);
    }
    return target;
}

/**
 * Translate Shlyokavitsa text to Bulgarian Cyrillic
 * @param {string} text - Input text in Shlyokavitsa
 * @returns {string} - Translated Cyrillic text
 */
function translate(text) {
    if (!text) return '';

    let result = '';
    let i = 0;

    while (i < text.length) {
        let matched = false;

        // First, check for number mappings
        const char = text[i];
        if (NUMBER_MAPPINGS[char]) {
            result += NUMBER_MAPPINGS[char];
            i++;
            matched = true;
            continue;
        }

        // Try to match multi-character sequences (longest first)
        for (const sequence of SORTED_MULTI_SEQUENCES) {
            const substring = text.slice(i, i + sequence.length).toLowerCase();

            if (substring === sequence) {
                const cyrillic = MULTI_CHAR_MAPPINGS[sequence];
                // Preserve the case of the first character
                result += applyCase(text.slice(i, i + sequence.length), cyrillic);
                i += sequence.length;
                matched = true;
                break;
            }
        }

        if (matched) continue;

        // Try single character mapping
        const lowerChar = char.toLowerCase();
        if (SINGLE_CHAR_MAPPINGS[lowerChar]) {
            const cyrillic = SINGLE_CHAR_MAPPINGS[lowerChar];
            result += applyCase(char, cyrillic);
            i++;
            continue;
        }

        // Pass through unchanged (Cyrillic, punctuation, spaces, etc.)
        result += char;
        i++;
    }

    return result;
}

// DOM Elements
const inputEl = document.getElementById('input');
const outputEl = document.getElementById('output');
const copyBtn = document.getElementById('copy-btn');
const clearBtn = document.getElementById('clear-btn');
const copyFeedback = document.getElementById('copy-feedback');

/**
 * Handle input and update output
 */
function handleInput() {
    const input = inputEl.value;
    outputEl.value = translate(input);
}

/**
 * Copy output to clipboard
 */
async function copyToClipboard() {
    const text = outputEl.value;
    if (!text) return;

    try {
        await navigator.clipboard.writeText(text);
        showCopyFeedback();
    } catch (err) {
        // Fallback for older browsers
        outputEl.select();
        document.execCommand('copy');
        showCopyFeedback();
    }
}

/**
 * Show copy feedback message
 */
function showCopyFeedback() {
    copyFeedback.classList.add('show');
    setTimeout(() => {
        copyFeedback.classList.remove('show');
    }, 1500);
}

/**
 * Clear both input and output
 */
function clearAll() {
    inputEl.value = '';
    outputEl.value = '';
    inputEl.focus();
}

// Event Listeners
inputEl.addEventListener('input', handleInput);
copyBtn.addEventListener('click', copyToClipboard);
clearBtn.addEventListener('click', clearAll);

// Focus input on page load
inputEl.focus();
