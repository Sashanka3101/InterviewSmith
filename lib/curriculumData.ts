export const CURRICULUM_DATA = [
    {
        name: "Phase 1: Arrays & Hashing",
        order: 1,
        topics: [
            {
                name: "Arrays",
                order: 1,
                description: "Fundamental data structures.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "Prefix Sum",
                        intuition: "Range queries in O(1).",
                        youtubeUrl: "https://www.youtube.com/watch?v=scD9GdwmKB0",
                        theory: "Precompute cumulative sums to calculate subarray sums instantly.",
                        questions: [
                            { title: "Range Sum Query - Immutable", slug: "range-sum-query-immutable", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/range-sum-query-immutable/", description: "Calculate sum of elements between indices i and j.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(1)", optimalSpaceComplexity: "O(n)", youtubeUrl: "https://www.youtube.com/watch?v=2pndAmo_NbQ" },
                            { title: "Subarray Sum Equals K", slug: "subarray-sum-equals-k", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/subarray-sum-equals-k/", description: "Find total number of continuous subarrays whose sum equals k.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)", youtubeUrl: "https://www.youtube.com/watch?v=fFVZt-6sgyo" },
                            { title: "Product of Array Except Self", slug: "product-of-array-except-self", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/product-of-array-except-self/", description: "Product of all elements except self without division.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)", youtubeUrl: "https://www.youtube.com/watch?v=bNvIQIAmx96" }
                        ]
                    },
                    {
                        name: "Hashing",
                        intuition: "O(1) lookups.",
                        youtubeUrl: "https://www.youtube.com/watch?v=KLlXCFG5TnA",
                        theory: "Use HashMaps (dicts) or HashSets for fast lookups and frequency counting.",
                        questions: [
                            { title: "Two Sum", slug: "two-sum", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/two-sum/", description: "Find two numbers adding to target.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)", youtubeUrl: "https://www.youtube.com/watch?v=KLlXCFG5TnA" },
                            { title: "Contains Duplicate", slug: "contains-duplicate", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/contains-duplicate/", description: "Check for duplicates.", examples: "", constraints: "", timeLimit: 10, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)", youtubeUrl: "https://www.youtube.com/watch?v=3OamzN90kPg" },
                            { title: "Group Anagrams", slug: "group-anagrams", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/group-anagrams/", description: "Group strings that are anagrams.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(nk)", optimalSpaceComplexity: "O(nk)", youtubeUrl: "https://www.youtube.com/watch?v=vzdNOK2oB2C" },
                            { title: "Top K Frequent Elements", slug: "top-k-frequent-elements", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/top-k-frequent-elements/", description: "Return k most frequent elements.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)", youtubeUrl: "https://www.youtube.com/watch?v=YPTqKIgVkJk" },
                            { title: "Longest Consecutive Sequence", slug: "longest-consecutive-sequence", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-consecutive-sequence/", description: "Length of longest consecutive elements sequence.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)", youtubeUrl: "https://www.youtube.com/watch?v=P6R7PkL9E-I" },
                            { title: "Valid Anagram", slug: "valid-anagram", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/valid-anagram/", description: "Check if t is an anagram of s.", examples: "", constraints: "", timeLimit: 10, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Valid Sudoku", slug: "valid-sudoku", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/valid-sudoku/", description: "Validate 9x9 Sudoku board.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(1)", optimalSpaceComplexity: "O(1)" }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: "Phase 2: Two Pointers & Sliding Window",
        order: 2,
        topics: [
            {
                name: "Two Pointers",
                order: 1,
                description: "Iterating with strategy.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "Shrink & Expand",
                        intuition: "Meeting in the middle.",
                        youtubeUrl: "https://www.youtube.com/watch?v=cQ18rnkKqGQ",
                        theory: "Use pointers at start and end for sorted arrays or palindrome checks.",
                        questions: [
                            { title: "Valid Palindrome", slug: "valid-palindrome", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/valid-palindrome/", description: "Check if string is palindrome.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)", youtubeUrl: "https://www.youtube.com/watch?v=0P8JeFt9159" },
                            { title: "Two Sum II", slug: "two-sum-ii", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", description: "Two Sum on sorted array.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)", youtubeUrl: "https://www.youtube.com/watch?v=cQ18rnkKqGQ" },
                            { title: "3Sum", slug: "3sum", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/3sum/", description: "Find unique triplets summing to zero.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(n^2)", optimalSpaceComplexity: "O(1)", youtubeUrl: "https://www.youtube.com/watch?v=jzZsG8n2R9A" },
                            { title: "Container With Most Water", slug: "container-with-most-water", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/container-with-most-water/", description: "Find lines forming max water container.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)", youtubeUrl: "https://www.youtube.com/watch?v=UuiTKBwPgAo" },
                            { title: "Trapping Rain Water", slug: "trapping-rain-water", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/trapping-rain-water/", description: "Compute how much water it can trap after raining.", examples: "", constraints: "", timeLimit: 35, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)", youtubeUrl: "https://www.youtube.com/watch?v=ZI2z5pq0TqA" }
                        ]
                    }
                ]
            },
            {
                name: "Sliding Window",
                order: 2,
                description: "Subarray optimization.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "Fixed & Dynamic Window",
                        intuition: "Maintain state in a range.",
                        youtubeUrl: "https://www.youtube.com/watch?v=GcW4mgmgSWA",
                        theory: "Expand window (r++) and shrink (l++) to satisfy conditions efficiently.",
                        questions: [
                            { title: "Best Time to Buy and Sell Stock", slug: "best-time-to-buy-and-sell-stock", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", description: "Maximize profit (one transaction).", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)", youtubeUrl: "https://www.youtube.com/watch?v=1pkOgXD63yU" },
                            { title: "Longest Substring Without Repeating Characters", slug: "longest-substring-without-repeating-characters", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", description: "Find length of longest unique substring.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)", youtubeUrl: "https://www.youtube.com/watch?v=wiGpQwVHdE0" },
                            { title: "Longest Repeating Character Replacement", slug: "longest-repeating-character-replacement", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-repeating-character-replacement/", description: "Longest substring after k replacements.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)", youtubeUrl: "https://www.youtube.com/watch?v=gqXU1UyA8pk" },
                            { title: "Minimum Window Substring", slug: "minimum-window-substring", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/minimum-window-substring/", description: "Smallest substring containing all chars of t.", examples: "", constraints: "", timeLimit: 35, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)", youtubeUrl: "https://www.youtube.com/watch?v=jSto0O4AJbM" },
                            { title: "Permutation in String", slug: "permutation-in-string", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/permutation-in-string/", description: "Check if s2 contains a permutation of s1.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Sliding Window Maximum", slug: "sliding-window-maximum", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/sliding-window-maximum/", description: "Max of each window.", examples: "", constraints: "", timeLimit: 30, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(k)" }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: "Phase 3: Stack",
        order: 3,
        topics: [
            {
                name: "Stack",
                order: 1,
                description: "LIFO Operations.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "Matching & History",
                        intuition: "Last In First Out.",
                        youtubeUrl: "https://www.youtube.com/watch?v=WTzjTskDFKQ",
                        theory: "Use for parsing, tracking previous significant elements.",
                        questions: [
                            { title: "Valid Parentheses", slug: "valid-parentheses", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/valid-parentheses/", description: "Check balanced brackets.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Min Stack", slug: "min-stack", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/min-stack/", description: "Stack with O(1) getMin.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(1)", optimalSpaceComplexity: "O(n)" },
                            { title: "Evaluate Reverse Polish Notation", slug: "evaluate-reverse-polish-notation", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/evaluate-reverse-polish-notation/", description: "Evaluate Postfix expression.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Daily Temperatures", slug: "daily-temperatures", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/daily-temperatures/", description: "Days until warmer temperature.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Generate Parentheses", slug: "generate-parentheses", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/generate-parentheses/", description: "Generate matching parens.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(4^n/sqrt(n))", optimalSpaceComplexity: "O(4^n/sqrt(n))" },
                            { title: "Car Fleet", slug: "car-fleet", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/car-fleet/", description: "Number of car fleets.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(nlogn)", optimalSpaceComplexity: "O(n)" },
                            { title: "Largest Rectangle in Histogram", slug: "largest-rectangle-in-histogram", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/largest-rectangle-in-histogram/", description: "Largest area rectangle.", examples: "", constraints: "", timeLimit: 35, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)" }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: "Phase 4: Binary Search",
        order: 4,
        topics: [
            {
                name: "Binary Search",
                order: 1,
                description: "Logarithmic Search.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "Divide & Conquer",
                        intuition: "Eliminate half.",
                        youtubeUrl: "https://www.youtube.com/watch?v=s4DPM8ct1pI",
                        theory: "Works on sorted data. Check mid, eliminate left or right half.",
                        questions: [
                            { title: "Binary Search", slug: "binary-search", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/binary-search/", description: "Standard binary search.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(log n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Search a 2D Matrix", slug: "search-a-2d-matrix", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/search-a-2d-matrix/", description: "Search in sorted matrix.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(log mn)", optimalSpaceComplexity: "O(1)" },
                            { title: "Find Minimum in Rotated Sorted Array", slug: "find-minimum-in-rotated-sorted-array", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", description: "Find pivot point.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(log n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Search in Rotated Sorted Array", slug: "search-in-rotated-sorted-array", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/search-in-rotated-sorted-array/", description: "Search with pivot.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(log n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Koko Eating Bananas", slug: "koko-eating-bananas", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/koko-eating-bananas/", description: "Min speed to eat all.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n log m)", optimalSpaceComplexity: "O(1)" },
                            { title: "Time Based Key-Value Store", slug: "time-based-key-value-store", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/time-based-key-value-store/", description: "Store with timestamps.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(log n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Median of Two Sorted Arrays", slug: "median-of-two-sorted-arrays", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/median-of-two-sorted-arrays/", description: "Find median in O(log(m+n)).", examples: "", constraints: "", timeLimit: 40, optimalTimeComplexity: "O(log(m+n))", optimalSpaceComplexity: "O(1)" }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: "Phase 5: Linked Lists",
        order: 5,
        topics: [
            {
                name: "Linked Lists",
                order: 1,
                description: "Node manipulation.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "Pointer Manipulation",
                        intuition: "Re-wiring nodes.",
                        youtubeUrl: "https://www.youtube.com/watch?v=G0_I-ZF0S38",
                        theory: "Careful handling of next/prev pointers specifically for reversals and merges.",
                        questions: [
                            { title: "Reverse Linked List", slug: "reverse-linked-list", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/reverse-linked-list/", description: "In-place reversal.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Merge Two Sorted Lists", slug: "merge-two-sorted-lists", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/merge-two-sorted-lists/", description: "Merge logic.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Reorder List", slug: "reorder-list", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/reorder-list/", description: "L0 -> Ln -> L1 -> Ln-1...", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Copy List with Random Pointer", slug: "copy-list-with-random-pointer", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/copy-list-with-random-pointer/", description: "Deep copy list with random pointers.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Add Two Numbers", slug: "add-two-numbers", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/add-two-numbers/", description: "Sum reversed lists.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "LRU Cache", slug: "lru-cache", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/lru-cache/", description: "Design LRU.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(1)", optimalSpaceComplexity: "O(n)" },
                            { title: "Merge k Sorted Lists", slug: "merge-k-sorted-lists", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/merge-k-sorted-lists/", description: "Merge k linked lists.", examples: "", constraints: "", timeLimit: 30, optimalTimeComplexity: "O(n log k)", optimalSpaceComplexity: "O(k)" }
                        ]
                    },
                    {
                        name: "Two Pointers (Fast/Slow)",
                        intuition: "Cycle / Middle.",
                        youtubeUrl: "https://www.youtube.com/watch?v=gBTe7lFR3vc",
                        theory: "Tortoise and Hare algorithm.",
                        questions: [
                            { title: "Linked List Cycle", slug: "linked-list-cycle", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/linked-list-cycle/", description: "Detect loop.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Remove Nth Node From End of List", slug: "remove-nth-node-from-end-of-list", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", description: "Remove kth from back.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Find the Duplicate Number", slug: "find-the-duplicate-number", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/find-the-duplicate-number/", description: "Find duplicate in n+1 integers.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: "Phase 6: Trees",
        order: 6,
        topics: [
            {
                name: "Trees",
                order: 1,
                description: "Recursive Structures.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "DFS & BFS",
                        intuition: "Traversal.",
                        youtubeUrl: "https://www.youtube.com/watch?v=OnSn2XEQ4MY",
                        theory: "Recursion for DFS, Queue for BFS.",
                        questions: [
                            { title: "Invert Binary Tree", slug: "invert-binary-tree", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/invert-binary-tree/", description: "Mirror Tree.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(h)" },
                            { title: "Maximum Depth of Binary Tree", slug: "maximum-depth-of-binary-tree", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", description: "Length of longest path.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(h)" },
                            { title: "Same Tree", slug: "same-tree", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/same-tree/", description: "Check structural equality.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(h)" },
                            { title: "Subtree of Another Tree", slug: "subtree-of-another-tree", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/subtree-of-another-tree/", description: "Pattern matching.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(mn)", optimalSpaceComplexity: "O(h)" },
                            { title: "Binary Tree Level Order Traversal", slug: "binary-tree-level-order-traversal", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/binary-tree-level-order-traversal/", description: "BFS Layer by layer.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Balanced Binary Tree", slug: "balanced-binary-tree", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/balanced-binary-tree/", description: "Check if height balanced.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(h)" },
                            { title: "Diameter of Binary Tree", slug: "diameter-of-binary-tree", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/diameter-of-binary-tree/", description: "Longest path between any nodes.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(h)" },
                            { title: "Binary Tree Right Side View", slug: "binary-tree-right-side-view", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/binary-tree-right-side-view/", description: "Visible nodes from right.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(h)" },
                            { title: "Serialize and Deserialize Binary Tree", slug: "serialize-and-deserialize-binary-tree", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", description: "Tree to String to Tree.", examples: "", constraints: "", timeLimit: 30, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Construct Binary Tree from Preorder and Inorder Traversal", slug: "construct-binary-tree-from-preorder-and-inorder-traversal", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", description: "Build tree from arrays.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Binary Tree Maximum Path Sum", slug: "binary-tree-maximum-path-sum", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/binary-tree-maximum-path-sum/", description: "Max path sum.", examples: "", constraints: "", timeLimit: 30, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(h)" }
                        ]
                    },
                    {
                        name: "BST Properties",
                        intuition: "Ordering.",
                        youtubeUrl: "https://www.youtube.com/watch?v=s488LkkqYG0",
                        theory: "Left < Node < Right.",
                        questions: [
                            { title: "Lowest Common Ancestor of a BST", slug: "lowest-common-ancestor-of-a-binary-search-tree", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", description: "Find split point.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(h)", optimalSpaceComplexity: "O(1)" },
                            { title: "Validate Binary Search Tree", slug: "validate-binary-search-tree", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/validate-binary-search-tree/", description: "Check validity.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(h)" },
                            { title: "Kth Smallest Element in a BST", slug: "kth-smallest-element-in-a-bst", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", description: "In-order traversal.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(h)" }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: "Phase 7: Tries & Heaps",
        order: 7,
        topics: [
            {
                name: "Tries",
                order: 1,
                description: "Prefix Trees.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "Prefix Search",
                        intuition: "Tree of characters.",
                        youtubeUrl: "https://www.youtube.com/watch?v=o6563NNbDTg",
                        theory: "Efficient prefix lookups.",
                        questions: [
                            { title: "Implement Trie (Prefix Tree)", slug: "implement-trie-prefix-tree", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/implement-trie-prefix-tree/", description: "Build the class.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(L)", optimalSpaceComplexity: "O(N*L)" },
                            { title: "Design Add and Search Words Data Structure", slug: "design-add-and-search-words-data-structure", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/design-add-and-search-words-data-structure/", description: "Trie with wildcard dot.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(L)", optimalSpaceComplexity: "O(N*L)" },
                            { title: "Word Search II", slug: "word-search-ii", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/word-search-ii/", description: "Find all words in grid using Trie.", examples: "", constraints: "", timeLimit: 40, optimalTimeComplexity: "O(M*N*4^L)", optimalSpaceComplexity: "O(N*L)" }
                        ]
                    }
                ]
            },
            {
                name: "Heaps / Priority Queues",
                order: 2,
                description: "Ordering elements.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "Top K Elements",
                        intuition: "Min/Max Heap.",
                        youtubeUrl: "https://www.youtube.com/watch?v=hOjcdrqMoQ8",
                        theory: "Keep top k elements accessible in O(1).",
                        questions: [
                            { title: "Kth Largest Element in a Stream", slug: "kth-largest-element-in-a-stream", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/kth-largest-element-in-a-stream/", description: "Maintain Kth largest.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(log k)", optimalSpaceComplexity: "O(k)" },
                            { title: "Last Stone Weight", slug: "last-stone-weight", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/last-stone-weight/", description: "Smash stones.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n log n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Find Median from Data Stream", slug: "find-median-from-data-stream", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/find-median-from-data-stream/", description: "Two Heaps pattern.", examples: "", constraints: "", timeLimit: 30, optimalTimeComplexity: "O(log n)", optimalSpaceComplexity: "O(n)" },
                            { title: "K Closest Points to Origin", slug: "k-closest-points-to-origin", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/k-closest-points-to-origin/", description: "Find nearest k points.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n log k)", optimalSpaceComplexity: "O(k)" },
                            { title: "Task Scheduler", slug: "task-scheduler", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/task-scheduler/", description: "CPU task scheduling.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: "Phase 8: Backtracking",
        order: 8,
        topics: [
            {
                name: "Backtracking",
                order: 1,
                description: "Brute force with style.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "Subsets & Combinations",
                        intuition: "Decision Tree.",
                        youtubeUrl: "https://www.youtube.com/watch?v=REOH22Xwdkk",
                        theory: "Explore all paths, backtrack on failure or completion.",
                        questions: [
                            { title: "Subsets", slug: "subsets", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/subsets/", description: "Power set.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(2^n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Combination Sum", slug: "combination-sum", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/combination-sum/", description: "Combinations summing to target.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(2^t)", optimalSpaceComplexity: "O(t)" },
                            { title: "Permutations", slug: "permutations", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/permutations/", description: "All orderings.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n!)", optimalSpaceComplexity: "O(n)" },
                            { title: "Palindrome Partitioning", slug: "palindrome-partitioning", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/palindrome-partitioning/", description: "Partition string into palindromes.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(2^n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Letter Combinations of a Phone Number", slug: "letter-combinations-of-a-phone-number", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/", description: "Phone keypad combinations.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(4^n)", optimalSpaceComplexity: "O(n)" },
                            { title: "N-Queens", slug: "n-queens", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/n-queens/", description: "Place N queens.", examples: "", constraints: "", timeLimit: 30, optimalTimeComplexity: "O(N!)", optimalSpaceComplexity: "O(N^2)" }
                        ]
                    },
                    {
                        name: "Grid Backtracking",
                        intuition: "Maze solving.",
                        youtubeUrl: "https://www.youtube.com/watch?v=4tAyBzr3jHE",
                        theory: "DFS on a grid with visited set.",
                        questions: [
                            { title: "Word Search", slug: "word-search", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/word-search/", description: "Find word in board.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(mn*4^L)", optimalSpaceComplexity: "O(L)" }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: "Phase 9: Graphs",
        order: 9,
        topics: [
            {
                name: "Graphs",
                order: 1,
                description: "Nodes and Edges.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "BFS / DFS",
                        intuition: "Connectivity.",
                        youtubeUrl: "https://www.youtube.com/watch?v=pV2kpPD66nE",
                        theory: "Traverse graphs.",
                        questions: [
                            { title: "Number of Islands", slug: "number-of-islands", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/number-of-islands/", description: "Count connected components.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(mn)", optimalSpaceComplexity: "O(mn)" },
                            { title: "Clone Graph", slug: "clone-graph", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/clone-graph/", description: "Deep copy graph.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(V+E)", optimalSpaceComplexity: "O(V)" },
                            { title: "Max Area of Island", slug: "max-area-of-island", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/max-area-of-island/", description: "Largest component.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(mn)", optimalSpaceComplexity: "O(mn)" },
                            { title: "Pacific Atlantic Water Flow", slug: "pacific-atlantic-water-flow", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/pacific-atlantic-water-flow/", description: "Water flow to both oceans.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(mn)", optimalSpaceComplexity: "O(mn)" },
                            { title: "Surrounded Regions", slug: "surrounded-regions", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/surrounded-regions/", description: "Capture regions.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(mn)", optimalSpaceComplexity: "O(mn)" },
                            { title: "Rotting Oranges", slug: "rotting-oranges", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/rotting-oranges/", description: "BFS time to rot.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(mn)", optimalSpaceComplexity: "O(mn)" },
                            { title: "Word Ladder", slug: "word-ladder", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/word-ladder/", description: "Shortest transformation sequence.", examples: "", constraints: "", timeLimit: 30, optimalTimeComplexity: "O(M^2 * N)", optimalSpaceComplexity: "O(M*N)" }
                        ]
                    },
                    {
                        name: "Topological Sort",
                        intuition: "Dependency resolution.",
                        youtubeUrl: "https://www.youtube.com/watch?v=EgI5nU9etnU",
                        theory: "Course Schedule logic. Detect cycles or order dependencies.",
                        questions: [
                            { title: "Course Schedule", slug: "course-schedule", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/course-schedule/", description: "Can finish courses?", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(V+E)", optimalSpaceComplexity: "O(V+E)" },
                            { title: "Course Schedule II", slug: "course-schedule-ii", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/course-schedule-ii/", description: "Order of courses.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(V+E)", optimalSpaceComplexity: "O(V+E)" },
                            { title: "Redundant Connection", slug: "redundant-connection", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/redundant-connection/", description: "Remove edge to make tree.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(N)", optimalSpaceComplexity: "O(N)" }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: "Phase 10: 1D Dynamic Programming",
        order: 10,
        topics: [
            {
                name: "1D DP",
                order: 1,
                description: "Memoization.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "Climbing Stairs",
                        intuition: "F(n) = F(n-1) + F(n-2).",
                        youtubeUrl: "https://www.youtube.com/watch?v=Y0lT9Fck7qI",
                        theory: "Bottom-up approach to recurrence relations.",
                        questions: [
                            { title: "Climbing Stairs", slug: "climbing-stairs", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/climbing-stairs/", description: "Ways to climb.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Min Cost Climbing Stairs", slug: "min-cost-climbing-stairs", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/min-cost-climbing-stairs/", description: "Cheapest path.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "House Robber", slug: "house-robber", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/house-robber/", description: "Max loot without alerting police.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "House Robber II", slug: "house-robber-ii", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/house-robber-ii/", description: "Circular houses.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Longest Palindromic Substring", slug: "longest-palindromic-substring", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-palindromic-substring/", description: "Find longest palindrome.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n^2)", optimalSpaceComplexity: "O(1)" },
                            { title: "Decode Ways", slug: "decode-ways", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/decode-ways/", description: "Number of ways to decode.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)" }
                        ]
                    },
                    {
                        name: "Unbounded Knapsack",
                        intuition: "Coin Change.",
                        youtubeUrl: "https://www.youtube.com/watch?v=H9bfqozjoqs",
                        theory: "Combinations to reach target.",
                        questions: [
                            { title: "Coin Change", slug: "coin-change", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/coin-change/", description: "Fewest coins to make amount.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(amount * len(coins))", optimalSpaceComplexity: "O(amount)" },
                            { title: "Maximum Product Subarray", slug: "maximum-product-subarray", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/maximum-product-subarray/", description: "Max product subarray.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Word Break", slug: "word-break", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/word-break/", description: "Segment string using dict.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(n^3)", optimalSpaceComplexity: "O(n)" },
                            { title: "Longest Increasing Subsequence", slug: "longest-increasing-subsequence", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-increasing-subsequence/", description: "Subsequence length.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(n log n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Partition Equal Subset Sum", slug: "partition-equal-subset-sum", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/partition-equal-subset-sum/", description: "Split array into equal sums.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(n*sum)", optimalSpaceComplexity: "O(sum)" }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: "Phase 11: 2D Dynamic Programming",
        order: 11,
        topics: [
            {
                name: "2D DP",
                order: 1,
                description: "Grid Memoization.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "Grid Paths",
                        intuition: "Sum of ways.",
                        youtubeUrl: "https://www.youtube.com/watch?v=IlEsdxhD4ks",
                        theory: "DP[r][c] depends on neighbors.",
                        questions: [
                            { title: "Unique Paths", slug: "unique-paths", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/unique-paths/", description: "Ways from top-left to bottom-right.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(mn)", optimalSpaceComplexity: "O(mn)" }
                        ]
                    },
                    {
                        name: "Common Subsequence",
                        intuition: "Matching strings.",
                        youtubeUrl: "https://www.youtube.com/watch?v=Ua0GhsJSlWM",
                        theory: "LCS Pattern.",
                        questions: [
                            { title: "Longest Common Subsequence", slug: "longest-common-subsequence", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-common-subsequence/", description: "Longest common subsequence of two strings.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(mn)", optimalSpaceComplexity: "O(mn)" },
                            { title: "Best Time to Buy and Sell Stock with Cooldown", slug: "best-time-to-buy-and-sell-stock-with-cooldown", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/", description: "Stock profit with cooldown.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Target Sum", slug: "target-sum", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/target-sum/", description: "Ways to assign +/-.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(n*sum)", optimalSpaceComplexity: "O(n*sum)" },
                            { title: "Interleaving String", slug: "interleaving-string", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/interleaving-string/", description: "Check if s3 is interleave.", examples: "", constraints: "", timeLimit: 25, optimalTimeComplexity: "O(mn)", optimalSpaceComplexity: "O(mn)" },
                            { title: "Edit Distance", slug: "edit-distance", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/edit-distance/", description: "Min ops to convert word.", examples: "", constraints: "", timeLimit: 30, optimalTimeComplexity: "O(mn)", optimalSpaceComplexity: "O(mn)" },
                            { title: "Burst Balloons", slug: "burst-balloons", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/burst-balloons/", description: "Max coins from balloons.", examples: "", constraints: "", timeLimit: 35, optimalTimeComplexity: "O(n^3)", optimalSpaceComplexity: "O(n^2)" }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: "Phase 12: Greedy & Intervals",
        order: 12,
        topics: [
            {
                name: "Greedy",
                order: 1,
                description: "Local optimum.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "Greedy Flow",
                        intuition: "Making best choice now.",
                        youtubeUrl: "https://www.youtube.com/watch?v=Yan0cv2cLy8",
                        theory: "Often involves sorting or iterating whilst maintaining a range.",
                        questions: [
                            { title: "Maximum Subarray", slug: "maximum-subarray", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/maximum-subarray/", description: "Kadane's Algo.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Jump Game", slug: "jump-game", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/jump-game/", description: "Can reach end?", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Jump Game II", slug: "jump-game-ii", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/jump-game-ii/", description: "Min jumps to reach end.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Gas Station", slug: "gas-station", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/gas-station/", description: "Circuit completion.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Hand of Straights", slug: "hand-of-straights", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/hand-of-straights/", description: "Group cards.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n log n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Partition Labels", slug: "partition-labels", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/partition-labels/", description: "Partition string.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" }
                        ]
                    }
                ]
            },
            {
                name: "Intervals",
                order: 2,
                description: "Overlapping ranges.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "Merge Intervals",
                        intuition: "Sorting by start time.",
                        youtubeUrl: "https://www.youtube.com/watch?v=44H3cEC2fFM",
                        theory: "Sort then iterate merging overlaps.",
                        questions: [
                            { title: "Merge Intervals", slug: "merge-intervals", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/merge-intervals/", description: "Merge overlapping.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n log n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Non-overlapping Intervals", slug: "non-overlapping-intervals", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/non-overlapping-intervals/", description: "Remove min intervals.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n log n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Insert Interval", slug: "insert-interval", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/insert-interval/", description: "Insert and merge.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(n)" },
                            { title: "Minimum Number of Arrows to Burst Balloons", slug: "minimum-number-of-arrows-to-burst-balloons", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/", description: "Find arrow shots.", examples: "", constraints: "", timeLimit: 20, optimalTimeComplexity: "O(n log n)", optimalSpaceComplexity: "O(1)" }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: "Phase 13: Advanced & System Design",
        order: 13,
        topics: [
            {
                name: "Bit Manipulation",
                order: 1,
                description: "Binary Wizardry.",
                masteryScore: 0,
                patterns: [
                    {
                        name: "XOR Tricks",
                        intuition: "Bitwise Ops.",
                        youtubeUrl: "https://www.youtube.com/watch?v=qMPX1h39D80",
                        theory: "XOR self is 0.",
                        questions: [
                            { title: "Single Number", slug: "single-number", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/single-number/", description: "Find the unique number.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Number of 1 Bits", slug: "number-of-1-bits", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/number-of-1-bits/", description: "Count set bits.", examples: "", constraints: "", timeLimit: 10, optimalTimeComplexity: "O(1)", optimalSpaceComplexity: "O(1)" },
                            { title: "Reverse Bits", slug: "reverse-bits", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/reverse-bits/", description: "Reverse bits of integer.", examples: "", constraints: "", timeLimit: 10, optimalTimeComplexity: "O(1)", optimalSpaceComplexity: "O(1)" },
                            { title: "Missing Number", slug: "missing-number", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/missing-number/", description: "Find missing in range.", examples: "", constraints: "", timeLimit: 10, optimalTimeComplexity: "O(n)", optimalSpaceComplexity: "O(1)" },
                            { title: "Sum of Two Integers", slug: "sum-of-two-integers", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/sum-of-two-integers/", description: "Sum without + or -.", examples: "", constraints: "", timeLimit: 15, optimalTimeComplexity: "O(1)", optimalSpaceComplexity: "O(1)" }
                        ]
                    }
                ]
            }
        ]
    }
];
