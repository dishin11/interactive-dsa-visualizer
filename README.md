# DSA Visualizer

An interactive, browser-based playground for exploring data structures and bubble sort. Experiment with operations and see how values move, change, and get organized.

## Features

- Interactive visualizers for arrays, stacks, queues, and bubble sort.
- Sample values are ready to explore in each visualizer.
- Feedback messages explain the result of each operation.
- Animated comparisons and swaps make bubble sort easier to follow.
- Responsive layout for desktop and mobile screens.
- Built with vanilla HTML, CSS, and JavaScript; no external packages are required.

## Visualizers

### Array

An array stores values in an indexed sequence. Indices start at **0**.

- **Insert:** Enter a value and optionally an index. Leave the index empty to append the value.
- **Delete:** Enter the index of the value to remove.
- **Search:** Enter a value to find its first matching index.

Starting values: `10, 20, 30, 40`.

### Stack

A stack follows **last in, first out (LIFO)**: the most recently added value is removed first.

- **Push:** Add a value to the top.
- **Pop:** Remove the top value.
- **Peek:** Inspect the top value without removing it.

Starting values: `10, 20`, with `20` at the top.

### Queue

A queue follows **first in, first out (FIFO)**: the earliest value added is removed first.

- **Enqueue:** Add a value to the rear.
- **Dequeue:** Remove the value at the front.
- **Front:** Inspect the front value without removing it.

Starting values: `10, 20, 30`, with `10` at the front.

### Bubble Sort

Bubble sort compares adjacent values and swaps them when they are out of order. The visualization highlights comparisons and marks sorted values.

1. Enter up to 15 comma-separated numbers, such as `40, 10, 30, 20`.
2. Select **Create Array**, then **Start Sorting**.
3. Watch the comparisons and swaps; the final message reports their totals.
4. Select **Reset** to stop an active sort and restore the sample array.

You can also sort the starting sample without creating a new array. This implementation skips the already-sorted tail; its best-case time complexity is O(n) and its worst-case time complexity is O(n²).

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and visualizer controls |
| `styles.css` | Layout, responsive styling, and visual states |
| `script.js` | Data structure operations, rendering, and sorting animation |
| `README.md` | Project documentation |

## Technology

- HTML5
- CSS3
- Vanilla JavaScript

The visualizer runs in the browser and does not require a backend or package installation.
