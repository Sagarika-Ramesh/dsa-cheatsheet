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
      { title: 'What log means', html: `<ul>
        <li>A log counts divisions: how many times you can divide a number by the base before you reach 1.</li>
        <li>Base 2: 16 → 8 → 4 → 2 → 1 is 4 divisions, so log₂ 16 = 4.</li>
        <li>Base 10: 1,000 → 100 → 10 → 1 is 3 divisions, so log₁₀ 1,000 = 3.</li>
        <li>A log undoes a power: 2³ = 8, so log₂ 8 = 3. The power starts with the 3 and gives 8; the log starts with the 8 and gives 3.</li>
        <li>Multiplying goes up, 1 → 2 → 4 → 8, and dividing comes back down, 8 → 4 → 2 → 1. Both take 3 steps.</li>
        <li>If the divisions don't land exactly on 1, the log is a decimal: log₂ 10 is about 3.32.</li>
        <li>Big O leaves the base out. Base 2 is always about 3.32 times base 10, and that's a constant multiplier.</li>
      </ul>` },
      { title: 'How they compare', html: `<figure class="fig"><svg style="max-width:520px;min-width:0" viewBox="0 0 430 345" role="img" aria-label="Line graph of time in steps against n from 1 to 20. O(1) and O(log n) stay near the bottom, O(n) rises steadily to 20, O(n log n) curves up to 86, and O(n²) passes 100 at n = 10.">
          <path class="edge" style="stroke-width:1;opacity:1" d="M45 290H320"/><text x="36" y="290" style="text-anchor:end">0</text>
          <path class="edge" style="stroke-width:1;opacity:0.35" d="M45 160H320"/><text x="36" y="160" style="text-anchor:end">50</text>
          <path class="edge" style="stroke-width:1;opacity:0.35" d="M45 30H320"/><text x="36" y="30" style="text-anchor:end">100</text><text x="45" y="308">0</text><text x="113.75" y="308">5</text><text x="182.5" y="308">10</text><text x="251.25" y="308">15</text><text x="320" y="308">20</text>
          <text x="182" y="332">n (input size)</text><text x="45" y="10" style="text-anchor:start">Time (steps)</text>
          <path fill="none" stroke-width="3" stroke-linejoin="round" style="stroke:light-dark(#2a78d6,#3987e5)" d="M58.8 287.4 320.0 287.4"/><text x="328" y="283" style="text-anchor:start">O(1)</text>
          <path fill="none" stroke-width="3" stroke-linejoin="round" style="stroke:light-dark(#12906a,#199e70)" d="M58.8 290.0 65.3 288.5 71.8 287.5 78.3 286.7 84.9 286.0 91.4 285.4 97.9 284.9 104.5 284.5 111.0 284.1 117.5 283.8 124.1 283.4 130.6 283.1 137.1 282.9 143.7 282.6 150.2 282.4 156.7 282.1 163.2 281.9 169.8 281.7 176.3 281.5 182.8 281.4 189.4 281.2 195.9 281.0 202.4 280.9 209.0 280.7 215.5 280.6 222.0 280.4 228.6 280.3 235.1 280.1 241.6 280.0 248.2 279.9 254.7 279.8 261.2 279.7 267.8 279.6 274.3 279.4 280.8 279.3 287.3 279.2 293.9 279.1 300.4 279.0 306.9 278.9 313.5 278.9 320.0 278.8"/><text x="328" y="260" style="text-anchor:start">O(log n)</text>
          <path fill="none" stroke-width="3" stroke-linejoin="round" style="stroke:light-dark(#b97d00,#c98500)" d="M58.8 287.4 320.0 238.0"/><text x="328" y="236" style="text-anchor:start">O(n)</text>
          <path fill="none" stroke-width="3" stroke-linejoin="round" style="stroke:light-dark(#d6508a,#d55181)" d="M58.8 290.0 65.3 287.8 71.8 285.1 78.3 281.9 84.9 278.4 91.4 274.6 97.9 270.5 104.5 266.2 111.0 261.8 117.5 257.1 124.1 252.3 130.6 247.3 137.1 242.2 143.7 237.0 150.2 231.6 156.7 226.2 163.2 220.6 169.8 214.9 176.3 209.2 182.8 203.3 189.4 197.4 195.9 191.4 202.4 185.3 209.0 179.1 215.5 172.9 222.0 166.6 228.6 160.2 235.1 153.8 241.6 147.3 248.2 140.8 254.7 134.1 261.2 127.5 267.8 120.8 274.3 114.0 280.8 107.2 287.3 100.3 293.9 93.4 300.4 86.4 306.9 79.4 313.5 72.4 320.0 65.3"/><text x="328" y="65" style="text-anchor:start">O(n log n)</text>
          <path fill="none" stroke-width="3" stroke-linejoin="round" style="stroke:light-dark(#d9541a,#d95926)" d="M58.8 287.4 61.8 286.1 64.9 284.5 68.0 282.7 71.1 280.6 74.2 278.3 77.3 275.6 80.4 272.8 83.5 269.6 86.6 266.2 89.7 262.5 92.8 258.6 95.9 254.4 99.0 249.9 102.1 245.2 105.2 240.2 108.2 235.0 111.3 229.5 114.4 223.7 117.5 217.7 120.6 211.3 123.7 204.8 126.8 198.0 129.9 190.9 133.0 183.5 136.1 175.9 139.2 168.0 142.3 159.9 145.4 151.4 148.5 142.8 151.6 133.8 154.7 124.6 157.8 115.2 160.8 105.5 163.9 95.5 167.0 85.2 170.1 74.7 173.2 63.9 176.3 52.9 179.4 41.6 182.5 30.0"/><text x="138" y="42">O(n²)</text>
        </svg></figure>
        <p>Steps at larger sizes (log is base 2, rounded):</p>
        <div class="scroll"><table><thead><tr><th>Big O</th><th>n = 10</th><th>n = 100</th><th>n = 1,000</th></tr></thead><tbody>
          <tr><td>O(1)</td><td>1</td><td>1</td><td>1</td></tr>
          <tr><td>O(log&nbsp;n)</td><td>3</td><td>7</td><td>10</td></tr>
          <tr><td>O(n)</td><td>10</td><td>100</td><td>1,000</td></tr>
          <tr><td>O(n&nbsp;log&nbsp;n)</td><td>33</td><td>664</td><td>9,966</td></tr>
          <tr><td>O(n²)</td><td>100</td><td>10,000</td><td>1,000,000</td></tr>
        </tbody></table></div>` },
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
  {
    id: 'hash-map',
    group: 'structures',
    title: 'Hash map',
    summary: 'Save a value under a key and get it back in about the same time, however much you have saved.',
    figure: `<svg viewBox="0 0 640 240" role="img" aria-label="The key ana goes through a hash function, which picks slot 2 of 5. That slot holds the key ana and its value, 31.">
      <rect class="node" x="440" y="20" width="170" height="36"/><text x="422" y="38">0</text>
      <rect class="node" x="440" y="56" width="170" height="36"/><text x="422" y="74">1</text>
      <rect class="hot" x="440" y="92" width="170" height="36"/><text x="422" y="110">2</text><text class="onhot" x="525" y="110">ana → 31</text>
      <rect class="node" x="440" y="128" width="170" height="36"/><text x="422" y="146">3</text>
      <rect class="node" x="440" y="164" width="170" height="36"/><text x="422" y="182">4</text><text x="525" y="182">raj → 27</text>
      <rect class="node" x="20" y="84" width="100" height="52"/><text x="70" y="110">"ana"</text><text x="70" y="62">key</text>
      <rect class="node" x="190" y="84" width="150" height="52"/><text x="265" y="110">hash function</text>
      <path class="edge" d="M122 110H184M176 103l8 7-8 7M342 110H404M396 103l8 7-8 7"/>
      <text x="265" y="62">picks the slot</text><text x="525" y="222">slots</text>
    </svg>`,
    sections: [
      { title: 'Why it matters', html: `<ul>
        <li>It's one of the most useful structures for coding interviews. Many problems get easier when you save what you've already worked out.</li>
        <li>When you're stuck, ask what you could save on this pass so you don't have to search for it later.</li>
      </ul>` },
      { title: 'Searching or jumping', html: `<ul>
        <li>To find something in an unsorted list, you check items one at a time. The longer the list, the longer it can take.</li>
        <li>A hash map turns the key into a slot number and goes to that slot, so there's no list to walk through.</li>
        <li>Looking up, adding and removing a key are all <code>O(1)</code> on average, so the size of the map barely matters.</li>
        <li>It's only an average because two keys can land in the same slot, called a collision. If that keeps happening, a lookup slows down to <code>O(n)</code>.</li>
      </ul>` },
      { title: 'What can be a key', html: `<ul>
        <li>Use values that can't change, such as numbers and strings. The slot comes from the key, so a key that changed would point to a different slot and its value would be lost.</li>
        <li>In Python, a tuple works if everything inside it can also be a key: <code>(1, 2)</code> is fine, but <code>(1, [2])</code> isn't.</li>
        <li>Python won't accept a list, dict or set as a key. You get <code>TypeError: unhashable type</code>.</li>
      </ul>` },
      { title: 'Two common patterns', html: `<ul>
        <li>Counting: save how many times each item has appeared.</li>
        <li>Remembering: save what you've seen, then check each new item against it.</li>
      </ul>` },
      { title: 'In Python', html: `<ul>
        <li><code>dict</code> is the hash map: each key has a value, as in <code>{"ana": 31}</code>.</li>
        <li>Since Python 3.7, looping over a dict gives the keys in the order they were first added. Changing a value keeps the key's place; deleting a key and adding it again moves it to the end.</li>
        <li>That's the order you added them, not sorted order. For sorted keys, use <code>sorted(d)</code>.</li>
        <li>A set makes no such promise: its items can come out in any order, and the order can change between runs. To drop repeats and keep the order, use <code>list(dict.fromkeys(items))</code>.</li>
        <li><code>set</code> is the version with keys and no values.</li>
      </ul>` },
      { title: 'Dict operations', html: `<div class="scroll"><table><thead><tr><th>Task</th><th>Python</th><th>Average cost</th></tr></thead><tbody>
        <tr><td>Save or replace a value</td><td>d[key] = value</td><td>O(1)</td></tr>
        <tr><td>Get a value, key must exist</td><td>d[key]</td><td>O(1)</td></tr>
        <tr><td>Get a value, or a fallback</td><td>d.get(key, default)</td><td>O(1)</td></tr>
        <tr><td>See if a key exists</td><td>key in d</td><td>O(1)</td></tr>
        <tr><td>Delete a key</td><td>del d[key]</td><td>O(1)</td></tr>
        <tr><td>Loop over all pairs</td><td>for k, v in d.items():</td><td>O(n)</td></tr>
      </tbody></table></div>
      <ul>
        <li><code>d[key]</code> and <code>del d[key]</code> raise a <code>KeyError</code> if the key is missing.</li>
        <li><code>d.get(key)</code> with no fallback gives <code>None</code> for a missing key. It never adds the key.</li>
      </ul>` },
      { title: 'Sets', html: `<ul>
        <li>Use a set when yes or no is enough, such as "has this come up already?"</li>
        <li>It's a hash map without the values: <code>{"ana", "raj"}</code>. Checking <code>"ana" in names</code> is <code>O(1)</code> on average, the same as a dict.</li>
        <li>Each item is kept once. <code>names.add("ana")</code> does nothing if it's already there, and <code>set([4, 4, 2])</code> leaves just 4 and 2.</li>
        <li>Items follow the same rules as keys, so a list can't go in a set.</li>
        <li>A set has no positions, so <code>names[0]</code> is an error. Don't rely on the order of its items.</li>
        <li>Write an empty set as <code>set()</code>, because <code>{}</code> makes an empty dict.</li>
      </ul>` },
      { title: 'List, set or hash map', html: `<div class="scroll"><table><thead><tr><th>Structure</th><th>Holds</th><th>Is it in there?</th></tr></thead><tbody>
        <tr><td>List</td><td>Items in order, repeats allowed</td><td>O(n), looks through the items</td></tr>
        <tr><td>Set</td><td>Each item once, no positions</td><td>O(1) on average</td></tr>
        <tr><td>Hash map</td><td>Each key once, with a value</td><td>Key: O(1) on average<br>Value: O(n)</td></tr>
      </tbody></table></div>
      <p>In a dict, <code>x in d</code> checks the keys. To check the values, write <code>x in d.values()</code>, which looks through them one at a time.</p>` },
      { title: 'Comparing two dicts', html: `<ul>
        <li><code>d1 == d2</code> is true when both have the same keys with the same values. The order they were added in doesn't matter.</li>
        <li>This is a common way to check for anagrams: count the letters in each word, then compare the two dicts.</li>
        <li><code>"listen"</code> and <code>"silent"</code> match. <code>"aab"</code> and <code>"abb"</code> don't: same letters, different counts.</li>
        <li>Counting and comparing takes <code>O(n)</code> on average, where n is the total number of letters.</li>
        <li>Capitals and spaces count as different characters, so clean the text first if they shouldn't matter.</li>
      </ul>` },
      { title: 'Remembering what you\'ve seen', html: `<ul>
        <li>Save each item as you pass it. Later items can then check against everything before them without a second loop.</li>
        <li>If you only need to know whether a value came up before, a set is enough. To know more, such as where it was, use a dict: <code>seen[value] = index</code>.</li>
        <li>Check first, then add. If you add first, every item finds itself and looks like a repeat.</li>
        <li>Finding a repeat this way takes <code>O(n)</code> time on average. Comparing every pair takes <code>O(n²)</code>.</li>
        <li>The cost is memory: the set can grow to hold all n items.</li>
      </ul>` },
      { title: 'Reading a missing key', html: `<p>An easy mistake when counting: the first time a letter turns up, it has no count to add to.</p>
      <ul>
        <li>Breaks: <code>counts[ch] = counts[ch] + 1</code></li>
        <li>Works: <code>counts[ch] = counts.get(ch, 0) + 1</code></li>
        <li>In Python, <code>Counter(word)</code> from <code>collections</code> does the whole count for you.</li>
      </ul>
      <p>What the broken line does in each language, with whole number counts:</p>
      <div class="scroll"><table><thead><tr><th>Language</th><th>On a missing key</th></tr></thead><tbody>
        <tr><td>Python</td><td>KeyError</td></tr>
        <tr><td>C#</td><td>KeyNotFoundException</td></tr>
        <tr><td>Java</td><td>null, then a NullPointerException when you add 1</td></tr>
        <tr><td>JavaScript</td><td>undefined, and adding 1 gives NaN</td></tr>
        <tr><td>C++ [ ]</td><td>Adds the key with 0 and carries on</td></tr>
      </tbody></table></div>` },
      { title: 'Common mistakes', html: `<div class="scroll"><table><thead><tr><th>Mistake</th><th>Result</th><th>Fix</th></tr></thead><tbody>
        <tr><td style="font-family:inherit">Reading a missing key</td><td style="font-family:inherit">An error or a wrong count, depending on the language (table above)</td><td style="font-family:inherit">Give a default, or check for the key first</td></tr>
        <tr><td style="font-family:inherit">Using a list as a key</td><td style="font-family:inherit">Python raises a <code>TypeError</code>; other languages may lose track of the entry</td><td style="font-family:inherit">Use a string, number or tuple</td></tr>
        <tr><td style="font-family:inherit">Saving before checking in <a href="#two-sum">Two Sum</a></td><td style="font-family:inherit">A number that is half the target pairs with itself</td><td style="font-family:inherit">Look for the partner, then save</td></tr>
        <tr><td style="font-family:inherit">Checking <code>x in some_list</code> inside a loop</td><td style="font-family:inherit">Up to <code>O(n²)</code> when the list grows with the input</td><td style="font-family:inherit">Turn the list into a set once, before the loop</td></tr>
      </tbody></table></div>
      <p>More on lists as keys:</p>
      <ul>
        <li>JavaScript: a <code>Map</code> treats two separate lists as different keys, even if their items match.</li>
        <li>Java: changing a list after using it as a key can make its entry impossible to find.</li>
      </ul>` },
      { title: 'Cost in interviews', html: `<ul>
        <li>Calling a lookup <code>O(1)</code> is normally accepted. Saying "on average" shows you know about collisions.</li>
        <li>A good hash function spreads keys across the slots, so the slow <code>O(n)</code> case is very unlikely with ordinary data.</li>
        <li>You pay for the speed with memory. <a href="#two-sum">Two Sum</a> can end up saving nearly every number, which is <code>O(n)</code> extra space, to get from <code>O(n²)</code> time down to <code>O(n)</code>.</li>
        <li>That's usually worth it, but mention the trade in case memory is tight.</li>
      </ul>` },
      { title: 'Recap', html: `<ul>
        <li>Finding a value in an unsorted list means looking through it: <code>O(n)</code>. A hash map works out the slot from the key: <code>O(1)</code> on average.</li>
        <li>Need a value for each key? Use a hash map. Only need to know if something is there? Use a set.</li>
        <li>To count: <code>counts[x] = counts.get(x, 0) + 1</code>.</li>
        <li>To spot repeats or pairs: check what you've saved first, then save the current item.</li>
        <li>Pick keys that can't change: numbers, strings, or tuples of those.</li>
      </ul>` },
    ],
    complexity: {
      columns: ['Operation', 'Average', 'Worst'],
      rows: [['Hash map: look up, add or remove a key', 'O(1)', 'O(n)'], ['Unsorted list: find an item', 'O(n)', 'O(n)']],
    },
    code: [{ title: 'Python: anagram check', src: String.raw`
def count_letters(word):
    counts = {}
    for letter in word:
        counts[letter] = counts.get(letter, 0) + 1
    return counts

def is_anagram(a, b):
    return count_letters(a) == count_letters(b)
` }, { title: 'Python: is there a repeat?', src: String.raw`
def has_repeat(items):
    seen = set()
    for item in items:
        if item in seen:
            return True
        seen.add(item)
    return False
` }],
  },
  {
    id: 'two-sum',
    group: 'algorithms',
    title: 'Two Sum',
    summary: 'Find the positions of two numbers in a list that add up to a target.',
    figure: `<svg viewBox="0 0 640 240" role="img" aria-label="The list 4, 1, 9, 7 with target 11. The numbers need 7, 10, 2 and 4. At 7, the needed 4 was already seen at index 0, so the answer is 0 and 3.">
      <text x="175" y="28">0</text><rect class="hot" x="120" y="50" width="110" height="60"/><text class="onhot" x="175" y="81">4</text><text x="175" y="138">7</text><text x="175" y="172">no</text>
      <text x="285" y="28">1</text><rect class="node" x="230" y="50" width="110" height="60"/><text x="285" y="81">1</text><text x="285" y="138">10</text><text x="285" y="172">no</text>
      <text x="395" y="28">2</text><rect class="node" x="340" y="50" width="110" height="60"/><text x="395" y="81">9</text><text x="395" y="138">2</text><text x="395" y="172">no</text>
      <text x="505" y="28">3</text><rect class="hot" x="450" y="50" width="110" height="60"/><text class="onhot" x="505" y="81">7</text><text x="505" y="138">4</text><text x="505" y="172">yes, at 0</text>
      <text x="60" y="28">index</text><text x="60" y="81">value</text><text x="60" y="138">needs</text><text x="60" y="172">seen?</text><text x="320" y="220">4 + 7 = 11, so the answer is [0, 3]</text>
    </svg>`,
    sections: [
      { title: 'The slow way', html: `<ul>
        <li>Test every pair with one loop inside another.</li>
        <li>It works, but with n numbers that's up to n × (n − 1) / 2 checks, which is <code>O(n²)</code>. <a href="#big-o">Big O</a> shows where that count comes from.</li>
      </ul>` },
      { title: 'The fast way', html: `<ul>
        <li>At each number, work out the one partner that would finish the sum: <code>target - value</code>.</li>
        <li>Then you only need to know if you've passed that partner, and at which index.</li>
        <li>Keep a <a href="#hash-map">hash map</a> from each number to its index, and one lookup gives you both.</li>
      </ul>` },
      { title: 'How many lookups', html: `<ul>
        <li>One per number, so the whole search is <code>O(n)</code>. Each single lookup is <code>O(1)</code> on average.</li>
        <li>With 1,000,000 numbers and no matching pair, that's 1,000,000 lookups. Testing every pair would take about 500 billion checks.</li>
        <li>If there is a match, the loop stops as soon as it reaches the second number of the pair.</li>
      </ul>` },
      { title: 'Watch out for', html: `<ul>
        <li>Look for the partner before saving the current number. Otherwise, with a target of 8, a single 4 would pair with itself.</li>
        <li>The two positions must be different, but the values can be equal: <code>[4, 4]</code> with a target of 8 gives <code>[0, 1]</code>.</li>
        <li>Decide what to return when no pair works. The code below returns an empty list.</li>
      </ul>` },
    ],
    complexity: {
      columns: ['Method', 'Time', 'Extra memory'],
      rows: [['Every pair', 'O(n²)', 'O(1)'], ['Hash map', 'O(n) on average', 'O(n)']],
    },
    code: [{ title: 'Python: hash map', src: String.raw`
def two_sum(nums, target):
    seen = {}
    for i, value in enumerate(nums):
        partner = target - value
        if partner in seen:
            return [seen[partner], i]
        seen[value] = i
    return []
` }],
  },
];
