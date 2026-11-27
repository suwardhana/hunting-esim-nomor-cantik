const API_CONFIG = {
  baseUrl: 'https://ola-api.ioh.co.id/api/number',
  brand: '3id',
  ctype: 'esim',
  category: '', // '' (semua), atau 'regular', 'SILVER', 'GOLD', 'PLATINUM'
  limit: 50,
  concurrency: 10,
  timeoutMs: 10000,
  topResults: 50,
};

function generateAestheticNumbers() {
  const patterns = {
    trailingZeros: () => {
      const nums = [];
      // 1-digit prefix + 5 zeros (100000, 200000, etc.)
      for (let i = 1; i <= 9; i++) nums.push(i.toString().padEnd(6, '0'));
      // 2-digit prefix + 4 zeros (120000, 340000, etc.)
      for (let i = 10; i <= 99; i++) nums.push(i.toString().padEnd(6, '0'));
      // 3-digit prefix + 3 zeros (123000, 456000, etc.)
      for (let i = 100; i <= 999; i++) nums.push(i.toString().padEnd(6, '0'));
      return nums;
    },
    trailingZerosFour: () => {
      const nums = [];

      // 1-digit prefix + 4 zeros (e.g., 10000, 20000, ..., 90000)
      for (let i = 1; i <= 9; i++) {
        nums.push(i.toString().padEnd(5, '0')); // 1-digit + 4 zeros
      }

      // 2-digit prefix + 4 zeros (e.g., 100000, 110000, ..., 990000)
      for (let i = 10; i <= 99; i++) {
        nums.push(i.toString().padEnd(6, '0')); // 2-digits + 4 zeros
      }

      return nums;
    },
    repeatingPairs: () => {
      const nums = [];
      for (let a = 0; a <= 9; a++) {
        for (let b = 0; b <= 9; b++) {
          for (let c = 0; c <= 9; c++) {
            nums.push(`${a}${a}${b}${b}${c}${c}`);
          }
        }
      }
      return nums;
    },
    sequential: () => {
      const nums = [];
      // Ascending sequences (012345, 123456, etc.)
      for (let start = 0; start <= 4; start++) {
        nums.push([...Array(6)].map((_, i) => (start + i) % 10).join(''));
      }
      // Descending sequences (987654, 876543, etc.)
      for (let start = 9; start >= 5; start--) {
        nums.push([...Array(6)].map((_, i) => (start - i + 10) % 10).join(''));
      }
      return nums;
    },
    palindrome: () => {
      const nums = [];
      for (let a = 0; a <= 9; a++) {
        for (let b = 0; b <= 9; b++) {
          for (let c = 0; c <= 9; c++) {
            nums.push(`${a}${b}${c}${c}${b}${a}`);
          }
        }
      }
      return nums;
    },
    sameDigits: () => {
      return Array.from({ length: 10 }, (_, i) => String(i).repeat(6));
    },
    repeatingTriplets: () => {
      const nums = [];
      for (let a = 0; a <= 9; a++) {
        for (let b = 0; b <= 9; b++) {
          nums.push(`${a}${a}${a}${b}${b}${b}`);
        }
      }
      return nums;
    },
    alternatingPairs: () => {
      const nums = [];
      for (let a = 0; a <= 9; a++) {
        for (let b = 0; b <= 9; b++) {
          nums.push(`${a}${b}`.repeat(3)); // ABABAB
        }
      }
      return nums;
    },
    mirrorNumbers: () => {
      const nums = [];
      for (let a = 0; a <= 9; a++) {
        for (let b = 0; b <= 9; b++) {
          for (let c = 0; c <= 9; c++) {
            nums.push(`${a}${b}${c}${c}${b}${a}`);
          }
        }
      }
      return nums;
    },
    geometricSequence: () => {
      const nums = [];
      for (let start = 0; start <= 9; start++) {
        for (let step = 1; step <= 4; step++) {
          const digits = [];
          for (let i = 0; i < 6; i++) {
            digits.push((start + i * step) % 10);
          }
          nums.push(digits.join(''));
        }
      }
      return nums;
    },
    checkerboard: () => {
      const nums = [];
      for (let high = 5; high <= 9; high++) {
        for (let low = 0; low <= 4; low++) {
          nums.push(`${high}${low}${high}${low}${high}${low}`);
          nums.push(`${low}${high}${low}${high}${low}${high}`);
        }
      }
      return nums;
    },
    centralSymmetry: () => {
      const nums = [];
      for (let a = 0; a <= 9; a++) {
        for (let b = 0; b <= 9; b++) {
          for (let c = 0; c <= 9; c++) {
            nums.push(`${a}${b}${c}${c}${b}${a}`);
          }
        }
      }
      return nums;
    },
    aaaabb: () => {
      const numbers = [];
      // Loop through possible values for A (1-9 to avoid leading zeros)
      for (let a = 0; a <= 9; a++) {
        // Loop through possible values for B (0-9)
        for (let b = 0; b <= 9; b++) {
          // Create the AAAABB pattern
          const number = `${a}${a}${a}${a}${b}${b}`;
          numbers.push(number);
        }
      }
      return numbers;
    },
    aabbbb: () => {
      const numbers = [];
      // Loop through possible values for A (0-9)
      for (let a = 0; a <= 9; a++) {
        // Loop through possible values for B (0-9)
        for (let b = 0; b <= 9; b++) {
          // Create the AABBBB pattern
          const number = `${a}${a}${b}${b}${b}${b}`;
          numbers.push(number);
        }
      }
      return numbers;
    },
    aaaaab: () => {
      const numbers = [];
      // Loop through possible values for A (0-9)
      for (let a = 0; a <= 9; a++) {
        // Loop through possible values for B (0-9)
        for (let b = 0; b <= 9; b++) {
          // Create the AAAAAB pattern
          const number = `${a}${a}${a}${a}${a}${b}`;
          numbers.push(number);
        }
      }
      return numbers;
    },
    abbbbb: () => {
      const numbers = [];
      // Loop through possible values for A (0-9)
      for (let a = 0; a <= 9; a++) {
        // Loop through possible values for B (0-9)
        for (let b = 0; b <= 9; b++) {
          // Create the ABBBBB pattern
          const number = `${a}${b}${b}${b}${b}${b}`;
          numbers.push(number);
        }
      }
      return numbers;
    },
    abacad: () => {
      const numbers = [];
      // Loop through possible values for A (0-9)
      for (let a = 0; a <= 9; a++) {
        // Loop through possible starting values for B (0-7, since B+2 must be <= 9)
        for (let b = 0; b <= 7; b++) {
          const c = b + 1; // Increment by 1
          const d = b + 2; // Increment by 2
          // Create the abacad pattern
          const number = `${a}${b}${a}${c}${a}${d}`;
          numbers.push(number);
        }
      }
      return numbers;
    },
    aabaab: () => {
      const numbers = [];
      // Loop through possible values for A (0-9)
      for (let a = 0; a <= 9; a++) {
        // Loop through possible values for B (0-9)
        for (let b = 0; b <= 9; b++) {
          // Create the AABAAB pattern
          const number = `${a}${a}${b}${a}${a}${b}`;
          numbers.push(number);
        }
      }
      return numbers;
    },
    abbabb: () => {
      const numbers = [];
      // Loop through possible values for A (0-9)
      for (let a = 0; a <= 9; a++) {
        // Loop through possible values for B (0-9)
        for (let b = 0; b <= 9; b++) {
          // Create the ABBABB pattern
          const number = `${a}${b}${b}${a}${b}${b}`;
          numbers.push(number);
        }
      }
      return numbers;
    },
    aabbcc: () => {
      const numbers = [];
      // Loop through possible values for A (0-9)
      for (let a = 0; a <= 9; a++) {
        // Loop through possible values for B (0-9)
        for (let b = 0; b <= 9; b++) {
          // Loop through possible values for C (0-9)
          for (let c = 0; c <= 9; c++) {
            // Create the AABBCC pattern
            const number = `${a}${a}${b}${b}${c}${c}`;
            numbers.push(number);
          }
        }
      }
      return numbers;
    }
  };

  // Generate all possible numbers
  const allNumbers = [
    ...patterns.trailingZeros(),
    ...patterns.trailingZerosFour(),
    ...patterns.repeatingPairs(),
    // ...patterns.sequential(),
    // ...patterns.palindrome(),
    // ...patterns.sameDigits(),
    // ...patterns.repeatingTriplets(),
    // ...patterns.alternatingPairs(),
    // ...patterns.mirrorNumbers(),
    // ...patterns.geometricSequence(),
    // ...patterns.checkerboard(),
    // ...patterns.centralSymmetry(),
    // ...patterns.aaaabb(),
    // ...patterns.aabbbb(),
    // ...patterns.aaaaab(),
    // ...patterns.abbbbb(),
    // ...patterns.abacad(),
    // ...patterns.aabaab(),
    // ...patterns.abbabb(),
    // ...patterns.aabbcc(),
  ];

  // Deduplicate and filter out 000000
  const uniqueNumbers = [...new Set(allNumbers)].filter(n => n !== '000000');

  // Shuffle and select 50
  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  return shuffle(uniqueNumbers).slice(0, 300);
  // return shuffle(uniqueNumbers);
}

/**
 * Generate 3-digit and 4-digit aesthetic search terms tailored for Tri's live eSIM pool.
 */
function generateEsimAestheticTerms() {
  const quadDigits = Array.from({ length: 10 }, (_, d) => String(d).repeat(4));
  const tripleDigits = Array.from({ length: 10 }, (_, d) => String(d).repeat(3));

  const sequential4 = [];
  for (let start = 0; start <= 6; start++) {
    sequential4.push(`${start}${start + 1}${start + 2}${start + 3}`);
  }
  for (let start = 9; start >= 3; start--) {
    sequential4.push(`${start}${start - 1}${start - 2}${start - 3}`);
  }

  const thousands = [];
  for (let d = 1; d <= 9; d++) {
    thousands.push(`${d}000`, `${d}${d}00`, `000${d}`);
  }

  const doublePairs4 = [];
  const alternating4 = [];
  const palindrome4 = [];
  for (let a = 0; a <= 9; a++) {
    for (let b = 0; b <= 9; b++) {
      if (a === b) continue;
      doublePairs4.push(`${a}${a}${b}${b}`);
      alternating4.push(`${a}${b}${a}${b}`);
      palindrome4.push(`${a}${b}${b}${a}`);
    }
  }

  return [...new Set([
    ...quadDigits,
    ...tripleDigits,
    ...sequential4,
    ...thousands,
    ...doublePairs4,
    ...alternating4,
    ...palindrome4,
  ])];
}

function isSequential(str) {
  if (str.length < 2) return false;
  const step = Number(str[1]) - Number(str[0]);
  if (step !== 1 && step !== -1) return false;
  for (let i = 2; i < str.length; i++) {
    if (Number(str[i]) - Number(str[i - 1]) !== step) return false;
  }
  return true;
}

function getMaxConsecutiveRun(str) {
  let maxRun = 0;
  let currentRun = 0;
  let prevChar = '';
  for (const ch of str) {
    currentRun = ch === prevChar ? currentRun + 1 : 1;
    prevChar = ch;
    if (currentRun > maxRun) maxRun = currentRun;
  }
  return maxRun;
}

function hasSequentialSubstring(str, len) {
  for (let i = 0; i <= str.length - len; i++) {
    if (isSequential(str.slice(i, i + len))) return true;
  }
  return false;
}

function scoreAestheticNumber(entry) {
  const { number, price } = entry;
  const body = number.slice(4);
  const tail4 = number.slice(-4);
  const tail6 = number.slice(-6);
  const tags = [];
  let score = 0;

  if (number.length <= 10) {
    score += 40;
    tags.push('10-digit');
  } else if (number.length === 11) {
    score += 25;
    tags.push('11-digit');
  } else if (number.length === 12) {
    score += 10;
    tags.push('12-digit');
  }

  const maxRunFull = getMaxConsecutiveRun(number);
  const maxRunBody = getMaxConsecutiveRun(body);
  if (maxRunFull >= 5) {
    score += 60;
    tags.push('5-kembar');
  } else if (maxRunFull === 4) {
    score += 40;
    tags.push('4-kembar');
  } else if (maxRunBody === 3) {
    score += 18;
    tags.push('3-kembar');
  }

  if (/(.)\1{2,}$/.test(number)) {
    score += 15;
    tags.push('ekor-kembar');
  }

  if (number.endsWith('000')) {
    score += 35;
    tags.push('ekor-000');
  } else if (number.endsWith('00')) {
    score += 15;
    tags.push('ekor-00');
  }

  if (/^(\d)\1{3}$/.test(tail4)) {
    score += 40;
    tags.push('ekor-AAAA');
  } else if (/^(\d)\1(\d)\2$/.test(tail4) && tail4[0] !== tail4[2]) {
    score += 25;
    tags.push('ekor-AABB');
  } else if (/^(\d)(\d)\1\2$/.test(tail4) && tail4[0] !== tail4[1]) {
    score += 25;
    tags.push('ekor-ABAB');
  } else if (/^(\d)(\d)\2\1$/.test(tail4) && tail4[0] !== tail4[1]) {
    score += 20;
    tags.push('ekor-ABBA');
  }

  if (isSequential(tail4)) {
    score += 28;
    tags.push('ekor-urut');
  }

  if (
    /^(\d)\1(\d)\2(\d)\3$/.test(tail6) ||
    /^(\d)(\d)\1\2\1\2$/.test(tail6) ||
    /^(\d)(\d)(\d)\1\2\3$/.test(tail6) ||
    /^(\d)(\d)(\d)\3\2\1$/.test(tail6)
  ) {
    score += 40;
    tags.push('ekor-6cantik');
  }

  if (hasSequentialSubstring(body, 5)) {
    score += 30;
    tags.push('urut-5');
  } else if (hasSequentialSubstring(body, 4)) {
    score += 15;
    tags.push('urut-4');
  }

  const uniqueCount = new Set(body).size;
  if (uniqueCount <= 2) {
    score += 45;
    tags.push('<=2-angka');
  } else if (uniqueCount === 3) {
    score += 28;
    tags.push('3-angka');
  } else if (uniqueCount === 4) {
    score += 12;
    tags.push('4-angka');
  }

  return {
    number,
    price,
    length: number.length,
    score,
    tags,
  };
}

async function fetchNumbersByTerm(term) {
  const params = new URLSearchParams({
    terms: term,
    brand: API_CONFIG.brand,
    ctype: API_CONFIG.ctype,
    category: API_CONFIG.category,
    limit: String(API_CONFIG.limit),
  });

  const response = await fetch(`${API_CONFIG.baseUrl}?${params.toString()}`, {
    method: 'GET',
    headers: {
      'accept': 'application/json',
      'accept-language': 'en-US,en;q=0.9,id-ID;q=0.8,id;q=0.7',
      'referer': 'https://perdana.tri.co.id/',
    },
    signal: AbortSignal.timeout(API_CONFIG.timeoutMs),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for term ${term}`);
  }

  const payload = await response.json();
  if (payload?.status !== 'success' || !Array.isArray(payload?.data?.numbers)) {
    throw new Error(`Unexpected API response for term ${term}`);
  }

  return payload.data.numbers
    .map(item => ({
      number: item.number || item.msisdn,
      price: item.price ?? 0,
      esim: Boolean(item.esim),
    }))
    .filter(item => Boolean(item.number));
}

// API checking function
async function checkNumbers() {
  const terms = generateEsimAestheticTerms();
  console.log(`Scanning ${terms.length} aesthetic eSIM terms...`);

  const uniqueEntries = new Map();
  let nextIndex = 0;
  let failedCount = 0;

  async function worker() {
    while (nextIndex < terms.length) {
      const currentIndex = nextIndex++;
      const term = terms[currentIndex];
      try {
        const found = await fetchNumbersByTerm(term);
        for (const entry of found) {
          if (!uniqueEntries.has(entry.number)) {
            uniqueEntries.set(entry.number, entry);
          }
        }
      } catch (error) {
        failedCount++;
      }
    }
  }

  const workerCount = Math.min(API_CONFIG.concurrency, terms.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  if (failedCount > 0) {
    console.warn(`Warning: ${failedCount} of ${terms.length} requests failed.`);
  }

  return [...uniqueEntries.values()];
}

function processAndSortNumbers(entries) {
  return entries
    .map(scoreAestheticNumber)
    .sort((a, b) => (
      b.score - a.score ||
      a.length - b.length ||
      a.number.localeCompare(b.number)
    ));
}

// Run the check and output results
checkNumbers()
  .then(validNumbers => {
    const rankedNumbers = processAndSortNumbers(validNumbers);
    console.log(`Total unique working eSIM numbers: ${rankedNumbers.length}`);
    const topList = rankedNumbers.slice(0, API_CONFIG.topResults);
    console.log(`\nTop ${topList.length} aesthetic eSIM numbers:`);
    topList.forEach((item, index) => {
      const rank = `#${index + 1}`.padEnd(4);
      const num = item.number.padEnd(13);
      const priceStr = `Rp${item.price}`;
      console.log(`${rank} ${num} (${item.length}d | ${priceStr} | score: ${item.score} | ${item.tags.join(', ')})`);
    });
  })
  .catch(error => {
    console.error('Error:', error);
  });