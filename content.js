// All site content lives here. See CLAUDE.md for the topic format.
// Topics appear in the order listed.
const TOPICS = [
  {
    id: 'array-string-indices',
    group: 'structures',
    title: 'Array and string indices',
    summary: 'An index is a distance from the start, so the first item is at index 0 and the last is at length − 1.',
    figure: `<svg viewBox="0 0 640 230" role="img" aria-label="An array of five 4-byte items starting at address 100. Index 3 is at address 112. Index 5 is out of range.">
      <rect class="node" x="70" y="60" width="90" height="70"/><text x="115" y="95">7</text><text x="115" y="35">0</text><text x="115" y="155">100</text>
      <rect class="node" x="160" y="60" width="90" height="70"/><text x="205" y="95">2</text><text x="205" y="35">1</text><text x="205" y="155">104</text>
      <rect class="node" x="250" y="60" width="90" height="70"/><text x="295" y="95">9</text><text x="295" y="35">2</text><text x="295" y="155">108</text>
      <rect class="hot" x="340" y="60" width="90" height="70"/><text class="onhot" x="385" y="95">4</text><text x="385" y="35">3</text><text x="385" y="155">112</text>
      <rect class="node" x="430" y="60" width="90" height="70"/><text x="475" y="95">5</text><text x="475" y="35">4</text><text x="475" y="155">116</text>
      <rect class="edge" stroke-dasharray="6 6" x="520" y="60" width="90" height="70"/><text x="565" y="35">5</text><text x="565" y="85">out of</text><text x="565" y="106">range</text>
      <text x="32" y="35">index</text><text x="32" y="95">item</text><text x="32" y="155">addr.</text><text x="320" y="205">address of index 3 = 100 + 3 × 4 = 112</text>
    </svg>`,
    sections: [
      { title: 'How arrays are stored', html: `<ul>
        <li>An array stores its items side by side in one block of memory, and remembers where the block starts and how long it is.</li>
        <li>Reading or writing by index is one address calculation, so it takes the same time for any index and any length.</li>
      </ul>` },
      { title: 'Out of range', html: `<ul>
        <li>An index outside 0 to length − 1 is out of range. Most out of range bugs are off by one.</li>
        <li>Python, Java and C# stop with an error.</li>
        <li>JavaScript gives <code>undefined</code>.</li>
        <li>C++ square brackets give undefined behavior. One exception: reading a <code>std::string</code> at index = length gives a null character.</li>
        <li>Python exception: −1 to −length are valid and count back from the end, so <code>items[-1]</code> is the last item.</li>
      </ul>` },
      { title: 'Looping', html: `<ul>
        <li>Loop by value when you only need the items.</li>
        <li>Loop by index when positions matter or you need to change the array.</li>
      </ul>` },
      { title: 'Strings', html: `<ul>
        <li>Strings follow the same indexing rules.</li>
        <li>They're immutable in Python, JavaScript, TypeScript, Java and C#, and mutable in C++.</li>
        <li>To build a string one piece at a time, collect the pieces and join them once, or use a string builder.</li>
      </ul>` },
    ],
  },
  {
    id: 'big-o',
    group: 'algorithms',
    title: 'Big O',
    summary: 'Count the steps to see how the work grows with n.',
    figure: `<svg viewBox="0 0 640 325" role="img" aria-label="Grid of i and j for n = 5. The highlighted cells, where j is greater than i, are the comparisons: 4, 3, 2, 1 and 0 per row, 10 in total.">
      <text x="80" y="80">i = 0</text><text x="150" y="38">j = 0</text><text x="520" y="80">4</text><rect class="node" x="120" y="60" width="60" height="40"/><rect class="hot" x="180" y="60" width="60" height="40"/><rect class="hot" x="240" y="60" width="60" height="40"/><rect class="hot" x="300" y="60" width="60" height="40"/><rect class="hot" x="360" y="60" width="60" height="40"/>
      <text x="80" y="120">i = 1</text><text x="210" y="38">j = 1</text><text x="520" y="120">3</text><rect class="node" x="120" y="100" width="60" height="40"/><rect class="node" x="180" y="100" width="60" height="40"/><rect class="hot" x="240" y="100" width="60" height="40"/><rect class="hot" x="300" y="100" width="60" height="40"/><rect class="hot" x="360" y="100" width="60" height="40"/>
      <text x="80" y="160">i = 2</text><text x="270" y="38">j = 2</text><text x="520" y="160">2</text><rect class="node" x="120" y="140" width="60" height="40"/><rect class="node" x="180" y="140" width="60" height="40"/><rect class="node" x="240" y="140" width="60" height="40"/><rect class="hot" x="300" y="140" width="60" height="40"/><rect class="hot" x="360" y="140" width="60" height="40"/>
      <text x="80" y="200">i = 3</text><text x="330" y="38">j = 3</text><text x="520" y="200">1</text><rect class="node" x="120" y="180" width="60" height="40"/><rect class="node" x="180" y="180" width="60" height="40"/><rect class="node" x="240" y="180" width="60" height="40"/><rect class="node" x="300" y="180" width="60" height="40"/><rect class="hot" x="360" y="180" width="60" height="40"/>
      <text x="80" y="240">i = 4</text><text x="390" y="38">j = 4</text><text x="520" y="240">0</text><rect class="node" x="120" y="220" width="60" height="40"/><rect class="node" x="180" y="220" width="60" height="40"/><rect class="node" x="240" y="220" width="60" height="40"/><rect class="node" x="300" y="220" width="60" height="40"/><rect class="node" x="360" y="220" width="60" height="40"/>
      <text x="520" y="38">comparisons</text><text x="320" y="295">4 + 3 + 2 + 1 + 0 = 5 × 4 / 2 = 10</text>
    </svg>`,
    sections: [
      { title: 'Comparing every pair', html: `<ul>
        <li>With n numbers, the first row has n − 1 comparisons, the next has n − 2, and so on down to 1.</li>
        <li>Adding those up gives n × (n − 1) / 2.</li>
        <li>Big O keeps only the fastest growing part and drops constants, so this is <code>O(n²)</code>.</li>
      </ul>` },
      { title: 'Two loops', html: `<ul>
        <li>Two loops don't always mean n². It depends on whether one is inside the other.</li>
        <li>One after the other: n + n = 2n steps, which is <code>O(n)</code>.</li>
        <li>One inside the other, each running n times: n × n steps, which is <code>O(n²)</code>.</li>
        <li>Exception: if the inner loop runs a fixed number of times, such as 3, that's 3n steps, which is still <code>O(n)</code>.</li>
      </ul>` },
      { title: 'Multiplier or growth', html: `<ul>
        <li>Whether you count n + 2 or 2n + 2, both almost exactly double when a large n doubles. At n = 1,000, n + 2 goes from 1,002 to 2,002.</li>
        <li>Choices like "should the for line count?" only change the fixed multiplier or add a constant, never how the count grows.</li>
        <li>A difference in the multiplier is something a faster computer can fix. A difference in how the count grows is not.</li>
        <li>When n goes from a thousand to a million, an n² algorithm does a million times more work. Upgrading your computer won't make it a million times faster, and a larger n would outgrow any speedup.</li>
      </ul>` },
      { title: 'Simplifying to Big O', html: `<p>Take a count of 4n² + 7n + 20 steps.</p>
      <ol>
        <li>Find the term that outgrows the others and delete the rest: 4n² + 7n + 20 becomes 4n². At n = 1,000, that term is already 99.8% of the total.</li>
        <li>Remove the number in front: 4n² becomes n², so the code is <code>O(n²)</code>.</li>
      </ol>` },
      { title: 'What O(n²) means', html: `<ul>
        <li>It's a ceiling: past some size of n, the step count never goes above a constant times n².</li>
        <li>For example, 4n² + 7n + 20 stays at or below 5n² for every n from 10 up.</li>
        <li>It describes growth, not running time. Two <code>O(n²)</code> programs can take very different times on the same input.</li>
      </ul>` },
    ],
    complexity: {
      columns: ['Big O', 'Name', 'Pattern', 'Example'],
      rows: [
        ['O(1)', 'Constant', 'Same number of steps for any n', 'Read nums[i]; find a key in a hash map (on average, O(n) at worst)'],
        ['O(log\u00a0n)', 'Logarithmic', 'Each step halves what is left', 'Binary search in a sorted array'],
        ['O(n)', 'Linear', 'Visit each item once', 'Add up a list of numbers'],
        ['O(n\u00a0log\u00a0n)', 'Linearithmic', 'About log n rounds, each touching all n items', 'Merge sort'],
        ['O(n²)', 'Quadratic', 'Compare each item with every other', 'Count equal pairs (code below)'],
      ],
    },
    code: [{ title: 'Python: count equal pairs', src: String.raw`
n = len(nums)
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if nums[i] == nums[j]:
            count += 1
` }],
  },
];
