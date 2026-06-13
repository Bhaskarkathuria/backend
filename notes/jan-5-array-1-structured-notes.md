# Jan 5 - Array 1: Structured Notes

## Video Metadata

- Source file: `Jan 5 - Array 1.mp4`
- Duration: `03:19:21`
- Main topic: Arrays, two pointers, index manipulation, and interview preparation
- Notes generated from: Google Drive video transcription and review

## Table of Contents

1. [Array Basics](#1-array-basics)
2. [Memory Concepts](#2-memory-concepts)
3. [Sorted Arrays](#3-sorted-arrays)
4. [Two Pointer Technique](#4-two-pointer-technique)
5. [Pair Sum in Sorted Array](#5-pair-sum-in-sorted-array)
6. [Triplet Sum Equal to Zero](#6-triplet-sum-equal-to-zero)
7. [Index Manipulation Technique](#7-index-manipulation-technique)
8. [Remove Duplicates from Sorted Array](#8-remove-duplicates-from-sorted-array)
9. [Move Zeroes to End](#9-move-zeroes-to-end)
10. [Find Three Numbers Where Two Sum to the Third](#10-find-three-numbers-where-two-sum-to-the-third)
11. [Interview Preparation Observations](#11-interview-preparation-observations)
12. [Key Takeaways](#12-key-takeaways)

---

## 1. Array Basics

### Definition

An array is a collection of elements stored in contiguous memory locations.

### Important properties

- Array indexing starts from `0`.
- If an array has size `n`, valid indexes are `0` to `n - 1`.
- `arr[i]` means the value stored at index `i`.
- Array elements usually belong to the same data type.

### Example

```text
Index:  0   1   2   3   4   5
Array: 10  20  30  40  50  60
```

Examples:

- `arr[0] = 10`
- `arr[1] = 20`
- `arr[5] = 60`

---

## 2. Memory Concepts

### Contiguous memory

Array elements are stored one after another in memory.

If an integer takes `4 bytes` and `arr[0]` starts at address `2000`:

```text
arr[0] -> 2000
arr[1] -> 2004
arr[2] -> 2008
arr[3] -> 2012
```

If each element takes `8 bytes`, addresses may look like:

```text
arr[0] -> 2000
arr[1] -> 2008
arr[2] -> 2016
arr[3] -> 2024
```

### Program memory sections

Common memory sections:

- Text segment: program instructions/code
- Data segment: global or static variables
- Stack: local variables
- Heap: dynamically allocated memory

Examples:

- Local variables usually go to the stack.
- Dynamically created nodes in linked lists usually go to the heap.
- Global variables usually go to the data segment.

---

## 3. Sorted Arrays

### Definition

A sorted array is arranged in ascending or descending order.

```text
Unsorted: 20, 5, 7, 18, 21, 19
Sorted:   5, 7, 18, 19, 20, 21
```

### Sorting complexity observations

| Sorting Algorithm | Worst-case Time Complexity |
| --- | --- |
| Merge Sort | `O(n log n)` |
| Heap Sort | `O(n log n)` |
| Bubble Sort | `O(n^2)` |
| Selection Sort | `O(n^2)` |
| Quick Sort | `O(n^2)` worst case |

### Interview note

For guaranteed better worst-case sorting performance, Merge Sort and Heap Sort are strong choices because they have `O(n log n)` worst-case time complexity.

---

## 4. Two Pointer Technique

### Core idea

Use two indexes or pointers to scan an array from different positions.

Common initialization:

```java
int i = 0;
int j = n - 1;
```

Common loop:

```java
while (i < j) {
    // process arr[i] and arr[j]
}
```

### When it works well

Two pointers are useful when the input has a clear order or correlation.

For a sorted array:

- Moving the left pointer right usually increases the value.
- Moving the right pointer left usually decreases the value.

This lets us decide which pointer to move based on the current result.

### Complexity benefit

Two pointers often reduce brute-force nested-loop solutions from `O(n^2)` to `O(n)`, if the array is already sorted or otherwise correlated.

---

## 5. Pair Sum in Sorted Array

### Problem

Given a sorted array and a target `x`, check whether two elements sum to `x`.

Example:

```text
arr = [10, 20, 35, 50, 75, 80]
x = 110
```

### Approach

Use two pointers:

- `i = 0`
- `j = n - 1`

At each step:

- If `arr[i] + arr[j] == x`, pair found.
- If the sum is smaller than `x`, increase the sum by moving `i` right.
- If the sum is greater than `x`, decrease the sum by moving `j` left.

### Code pattern

```java
boolean hasPairSum(int[] arr, int x) {
    int i = 0;
    int j = arr.length - 1;

    while (i < j) {
        int sum = arr[i] + arr[j];

        if (sum == x) {
            return true;
        } else if (sum < x) {
            i++;
        } else {
            j--;
        }
    }

    return false;
}
```

### Complexity

- Time: `O(n)`
- Space: `O(1)`

### If the array is unsorted

Sort first, then apply two pointers.

- Sorting: `O(n log n)`
- Two-pointer scan: `O(n)`
- Overall: `O(n log n)`

---

## 6. Triplet Sum Equal to Zero

### Problem

Find triplets where:

```text
a + b + c = 0
```

Example:

```text
arr = [0, -1, 2, -3, 1]
Possible triplets: [0, -1, 1], [2, -3, 1]
```

### Approach

1. Sort the array.
2. Fix one element with an outer loop.
3. Use two pointers to find the other two elements.

Mathematical idea:

```text
arr[i] + arr[l] + arr[r] = 0
```

Equivalent:

```text
arr[l] + arr[r] = -arr[i]
```

### Code pattern

```java
void findTriplets(int[] arr) {
    Arrays.sort(arr);
    int n = arr.length;

    for (int i = 0; i < n - 2; i++) {
        int l = i + 1;
        int r = n - 1;

        while (l < r) {
            int sum = arr[i] + arr[l] + arr[r];

            if (sum == 0) {
                System.out.println(arr[i] + " " + arr[l] + " " + arr[r]);
                l++;
                r--;
            } else if (sum < 0) {
                l++;
            } else {
                r--;
            }
        }
    }
}
```

### Complexity

- Brute force with three nested loops: `O(n^3)`
- Sorting plus outer loop plus two pointers: `O(n^2)`

---

## 7. Index Manipulation Technique

### Definition

Index manipulation is an in-place array technique where an extra index variable tracks where the next valid or required element should be written.

### Useful for

- Removing duplicates
- Moving zeroes
- Rearranging elements
- Reordering values in-place
- Modifying the input array without extra data structures

### Main observation

If the problem asks to restructure the array in-place, index manipulation is often a good candidate technique.

---

## 8. Remove Duplicates from Sorted Array

### Problem

Given a sorted array, remove duplicates in-place and return the length of the unique prefix.

Example:

```text
Input:  [1, 1, 2, 2, 3, 4, 4]
Output length: 4
Modified prefix: [1, 2, 3, 4]
```

Values after the returned length do not matter.

### Key idea

Because the array is sorted, duplicates are adjacent. So it is enough to compare:

```java
arr[i] != arr[i - 1]
```

### Code pattern

```java
int removeDuplicates(int[] arr) {
    if (arr == null || arr.length == 0) {
        return 0;
    }

    int len = 1;

    for (int i = 1; i < arr.length; i++) {
        if (arr[i] != arr[i - 1]) {
            arr[len] = arr[i];
            len++;
        }
    }

    return len;
}
```

### Why `len = 1`?

The first element at index `0` is always part of the unique result, so writing starts from index `1`.

### Complexity

- Time: `O(n)`
- Auxiliary space: `O(1)`

---

## 9. Move Zeroes to End

### Problem

Move all zeroes to the end while maintaining the relative order of non-zero elements.

Example:

```text
Input:  [10, 23, 0, 53, 0, 21, 0]
Output: [10, 23, 53, 21, 0, 0, 0]
```

### Important warning

Do not sort the array. Sorting would destroy the required relative order of non-zero elements.

### Approach

1. Use an index `i` for the next non-zero position.
2. Traverse the array.
3. Copy every non-zero value to `nums[i]`.
4. Fill the remaining positions with zeroes.

### Code pattern

```java
void moveZeroes(int[] nums) {
    int i = 0;

    for (int num : nums) {
        if (num != 0) {
            nums[i] = num;
            i++;
        }
    }

    while (i < nums.length) {
        nums[i] = 0;
        i++;
    }
}
```

### Post-increment observation

This:

```java
nums[i++] = num;
```

is equivalent to:

```java
nums[i] = num;
i++;
```

### Complexity

- Time: `O(n)`
- Space: `O(1)`

Two sequential loops are still `O(n)` because they are not nested.

---

## 10. Find Three Numbers Where Two Sum to the Third

### Problem

Find three numbers `a`, `b`, and `c` such that:

```text
a + b = c
```

Example:

```text
2 + 19 = 21
```

### Approach

1. Sort the array.
2. Fix one element as the target `c`, usually from the end because it is likely the largest.
3. Use two pointers before that fixed element to find two numbers whose sum equals `c`.

### Code pattern

```java
boolean hasTriplet(int[] arr) {
    Arrays.sort(arr);
    int n = arr.length;

    for (int i = n - 1; i >= 2; i--) {
        int left = 0;
        int right = i - 1;

        while (left < right) {
            int sum = arr[left] + arr[right];

            if (sum == arr[i]) {
                return true;
            } else if (sum < arr[i]) {
                left++;
            } else {
                right--;
            }
        }
    }

    return false;
}
```

### Boundary observation

When fixing `arr[i]` from the right:

- Left pointer starts at `0`.
- Right pointer starts at `i - 1`.
- The outer loop should leave at least two elements before `i`, so `i >= 2` is a clean condition.

### Complexity

- Time: `O(n^2)`
- Auxiliary space: `O(1)` if sorting is in-place.

---

## 11. Interview Preparation Observations

### Learn patterns, not only problems

The instructor emphasized that memorizing exact questions is not enough. Instead, learn the underlying techniques:

- Two pointers
- Index manipulation
- Sorting plus two pointers
- Array rearrangement patterns

### Practice advice

- Practice on platforms like LeetCode.
- Start with easy problems.
- Move to medium problems after building confidence.
- Use tags like:
  - Array
  - Two Pointers
  - Rearrangement
  - Reorder

### Curated lists

Lists such as Blind 75 or Striver Sheet are useful, but relying only on exact memorized questions is risky. Interviewers may ask variations.

### Interview process

The instructor described job search as three broad stages:

1. Landing the interview
2. Cracking the interview
3. HR negotiation

The course mainly focuses on cracking interviews through problem-solving techniques.

### Language choice

Python is acceptable in many interviews unless a company explicitly restricts language choice. The main focus is usually problem-solving ability, not language syntax.

### Senior roles

For senior roles, candidates often need both:

- DSA/problem solving
- System design, including HLD and LLD

---

## 12. Key Takeaways

- Arrays use zero-based indexing.
- Array elements are stored in contiguous memory.
- Sorted arrays enable optimized pointer movement.
- Two pointers can reduce many pair-based problems from `O(n^2)` to `O(n)`.
- Triplet problems often combine an outer loop with two pointers.
- Index manipulation is useful for in-place array modification.
- For remove-duplicate problems, sorted order makes adjacent comparison sufficient.
- For move-zeroes problems, preserve relative order and avoid sorting.
- Focus on reusable techniques rather than memorizing exact questions.
