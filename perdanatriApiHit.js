const API_CONFIG = {
  baseUrl: 'https://ola-api.ioh.co.id/api/number',
  brand: '3id',
  ctype: 'sim',
  category: '', // '' (semua), atau 'regular', 'SILVER', 'GOLD', 'PLATINUM' (note: filter SILVER sering kosong)
  limit: 20,
  concurrency: 10,
  timeoutMs: 10000,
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
    // ...patterns.trailingZeros(),
    // ...patterns.trailingZerosFour(),
    // ...patterns.repeatingPairs(),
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
    ...patterns.abacad(),
    ...patterns.aabaab(),
    ...patterns.abbabb(),
    ...patterns.aabbcc(),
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

  return shuffle(uniqueNumbers).slice(0, 100);
  // return shuffle(uniqueNumbers);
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
    .map(item => item.number || item.msisdn)
    .filter(Boolean);
}

// API checking function
async function checkNumbers() {
  const numbers = generateAestheticNumbers();

  const results = [];
  let nextIndex = 0;
  let failedCount = 0;

  async function worker() {
    while (nextIndex < numbers.length) {
      const currentIndex = nextIndex++;
      const term = numbers[currentIndex];
      try {
        const found = await fetchNumbersByTerm(term);
        if (found.length > 0) {
          results.push(found);
        }
      } catch (error) {
        failedCount++;
      }
    }
  }

  const workerCount = Math.min(API_CONFIG.concurrency, numbers.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  if (failedCount > 0) {
    console.warn(`Warning: ${failedCount} of ${numbers.length} requests failed.`);
  }

  return results;
}

function processAndSortNumbers(nestedArray) {
  // Step 1: Flatten and deduplicate into a single-dimensional array
  const flattenedArray = [...new Set(nestedArray.flat())];

  // Step 2: Sort the array by the length of each number (shortest first)
  const sortedArray = flattenedArray.sort((a, b) => a.length - b.length);

  return sortedArray;
}

// Run the check and output results
checkNumbers()
  .then(validNumbers => {
    const sortedNumbers = processAndSortNumbers(validNumbers);
    console.log('Valid numbers:', sortedNumbers);
    console.log('Total valid:', sortedNumbers.length);
  })
  .catch(error => {
    console.error('Error:', error);
  });