const MULTI_CHAR_MAPPINGS = {
    sht: 'щ',
    zh: 'ж',
    ch: 'ч',
    sh: 'ш',
    ts: 'ц',
    yu: 'ю',
    ya: 'я'
};

const NUMBER_MAPPINGS = {
    '4': 'ч',
    '6': 'ш'
};

const SINGLE_CHAR_MAPPINGS = {
    a: 'а',
    b: 'б',
    v: 'в',
    g: 'г',
    d: 'д',
    e: 'е',
    z: 'з',
    i: 'и',
    k: 'к',
    l: 'л',
    m: 'м',
    n: 'н',
    o: 'о',
    p: 'п',
    r: 'р',
    s: 'с',
    t: 'т',
    u: 'у',
    f: 'ф',
    h: 'х',
    c: 'ц',
    j: 'й',
    y: 'ъ'
};

const SORTED_MULTI_SEQUENCES = Object.keys(MULTI_CHAR_MAPPINGS)
    .sort((a, b) => b.length - a.length);

function isUpperCase(char) {
    return char === char.toUpperCase() && char !== char.toLowerCase();
}

function applyCase(source, target) {
    if (source.length === 0 || target.length === 0) return target;

    if (isUpperCase(source[0])) {
        return target[0].toUpperCase() + target.slice(1);
    }
    return target;
}

function translate(text) {
    if (!text) return '';

    let result = '';
    let i = 0;

    while (i < text.length) {
        let matched = false;

        const char = text[i];
        if (NUMBER_MAPPINGS[char]) {
            result += NUMBER_MAPPINGS[char];
            i += 1;
            matched = true;
            continue;
        }

        for (const sequence of SORTED_MULTI_SEQUENCES) {
            const substring = text.slice(i, i + sequence.length).toLowerCase();

            if (substring === sequence) {
                const cyrillic = MULTI_CHAR_MAPPINGS[sequence];
                result += applyCase(text.slice(i, i + sequence.length), cyrillic);
                i += sequence.length;
                matched = true;
                break;
            }
        }

        if (matched) continue;

        const lowerChar = char.toLowerCase();
        if (SINGLE_CHAR_MAPPINGS[lowerChar]) {
            const cyrillic = SINGLE_CHAR_MAPPINGS[lowerChar];
            result += applyCase(char, cyrillic);
            i += 1;
            continue;
        }

        result += char;
        i += 1;
    }

    return result;
}

module.exports = {
    translate
};
