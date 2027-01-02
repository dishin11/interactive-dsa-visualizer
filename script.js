
// ==========================================
// ALGOVISTA - INTERACTIVE DSA VISUALIZER
// ==========================================


// 1. NAVIGATION

const navButtons = document.querySelectorAll(".nav-btn");
const views = document.querySelectorAll(".view");

const pageTitles = {
    dashboard: "Welcome to AlgoVista",
    array: "Array Visualizer",
    stack: "Stack Visualizer",
    queue: "Queue Visualizer",
    sorting: "Bubble Sort Visualizer"
};

function openView(viewName) {
    views.forEach(view => view.classList.remove("active"));
    navButtons.forEach(button => button.classList.remove("active"));

    document.getElementById(viewName).classList.add("active");

    navButtons.forEach(button => {
        if (button.dataset.view === viewName) {
            button.classList.add("active");
        }
    });

    document.getElementById("pageTitle").textContent =
        pageTitles[viewName];

    window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach(button => {
    button.addEventListener("click", function() {
        openView(this.dataset.view);
    });
});


// 2. ARRAY VISUALIZER

let array = [10, 20, 30, 40];

function displayArray() {
    const display = document.getElementById("arrayDisplay");
    display.innerHTML = "";

    if (array.length === 0) {
        display.textContent = "Your array is empty.";
        return;
    }

    array.forEach((value, index) => {
        const item = document.createElement("div");
        item.className = "array-item";

        const box = document.createElement("div");
        box.className = "array-box";
        box.textContent = value;

        const label = document.createElement("div");
        label.className = "index";
        label.textContent = "Index " + index;

        item.appendChild(box);
        item.appendChild(label);
        display.appendChild(item);
    });
}

function insertArray() {
    const valueInput = document.getElementById("arrayValue");
    const indexInput = document.getElementById("arrayIndex");

    if (valueInput.value === "") {
        showMessage("arrayMessage", "Please enter a value.");
        return;
    }

    const value = Number(valueInput.value);
    const index = indexInput.value === ""
        ? array.length
        : Number(indexInput.value);

    if (!Number.isFinite(value)) {
        showMessage("arrayMessage", "Enter a valid number.");
        return;
    }

    if (!Number.isInteger(index) || index < 0 || index > array.length) {
        showMessage("arrayMessage", "Invalid index.");
        return;
    }

    if (array.length >= 15) {
        showMessage("arrayMessage", "Maximum 15 elements allowed.");
        return;
    }

    array.splice(index, 0, value);

    displayArray();
    showMessage("arrayMessage",
        value + " inserted at index " + index + ".");

    valueInput.value = "";
    indexInput.value = "";
}

function deleteArray() {
    const indexInput = document.getElementById("arrayIndex");

    if (indexInput.value === "") {
        showMessage("arrayMessage", "Enter the index to delete.");
        return;
    }

    const index = Number(indexInput.value);

    if (!Number.isInteger(index) || index < 0 || index >= array.length) {
        showMessage("arrayMessage", "Invalid index.");
        return;
    }

    const removed = array.splice(index, 1)[0];

    displayArray();
    showMessage("arrayMessage",
        removed + " deleted from index " + index + ".");

    indexInput.value = "";
}

function searchArray() {
    const input = document.getElementById("arrayValue");

    if (input.value === "") {
        showMessage("arrayMessage", "Enter a value to search.");
        return;
    }

    const value = Number(input.value);
    const index = array.indexOf(value);

    if (index !== -1) {
        showMessage("arrayMessage",
            value + " found at index " + index + ".");
    } else {
        showMessage("arrayMessage", value + " not found.");
    }
}

function resetArray() {
    array = [10, 20, 30, 40];

    document.getElementById("arrayValue").value = "";
    document.getElementById("arrayIndex").value = "";

    displayArray();
    showMessage("arrayMessage", "Array reset successfully.");
}


// 3. STACK VISUALIZER

let stack = [10, 20];

function displayStack() {
    const display = document.getElementById("stackDisplay");
    display.innerHTML = "";

    stack.forEach(value => {
        const item = document.createElement("div");
        item.className = "stack-item";
        item.textContent = value;
        display.appendChild(item);
    });
}

function pushStack() {
    const input = document.getElementById("stackValue");

    if (input.value === "") {
        showMessage("stackMessage", "Enter a value to push.");
        return;
    }

    const value = Number(input.value);

    if (!Number.isFinite(value)) {
        showMessage("stackMessage", "Enter a valid number.");
        return;
    }

    if (stack.length >= 10) {
        showMessage("stackMessage", "Stack is full.");
        return;
    }

    stack.push(value);

    displayStack();
    showMessage("stackMessage", value + " pushed onto the stack.");

    input.value = "";
}

function popStack() {
    if (stack.length === 0) {
        showMessage("stackMessage", "Stack is empty!");
        return;
    }

    const removed = stack.pop();

    displayStack();
    showMessage("stackMessage", removed + " popped from the stack.");
}

function peekStack() {
    if (stack.length === 0) {
        showMessage("stackMessage", "Stack is empty!");
        return;
    }

    showMessage("stackMessage",
        "Top element is " + stack[stack.length - 1] + ".");
}

function resetStack() {
    stack = [10, 20];

    document.getElementById("stackValue").value = "";

    displayStack();
    showMessage("stackMessage", "Stack reset successfully.");
}


// 4. QUEUE VISUALIZER

let queue = [10, 20, 30];

function displayQueue() {
    const display = document.getElementById("queueDisplay");
    display.innerHTML = "";

    if (queue.length === 0) {
        display.textContent = "Your queue is empty.";
        return;
    }

    queue.forEach(value => {
        const item = document.createElement("div");
        item.className = "queue-item";
        item.textContent = value;
        display.appendChild(item);
    });
}

function enqueue() {
    const input = document.getElementById("queueValue");

    if (input.value === "") {
        showMessage("queueMessage", "Enter a value to enqueue.");
        return;
    }

    const value = Number(input.value);

    if (!Number.isFinite(value)) {
        showMessage("queueMessage", "Enter a valid number.");
        return;
    }

    if (queue.length >= 10) {
        showMessage("queueMessage", "Queue is full.");
        return;
    }

    queue.push(value);

    displayQueue();
    showMessage("queueMessage", value + " added at the rear.");

    input.value = "";
}

function dequeue() {
    if (queue.length === 0) {
        showMessage("queueMessage", "Queue is empty!");
        return;
    }

    const removed = queue.shift();

    displayQueue();
    showMessage("queueMessage", removed + " removed from the front.");
}

function frontQueue() {
    if (queue.length === 0) {
        showMessage("queueMessage", "Queue is empty!");
        return;
    }

    showMessage("queueMessage",
        "Front element is " + queue[0] + ".");
}

function resetQueue() {
    queue = [10, 20, 30];

    document.getElementById("queueValue").value = "";

    displayQueue();
    showMessage("queueMessage", "Queue reset successfully.");
}


// 5. BUBBLE SORT VISUALIZER

let sortArray = [40, 10, 30, 20];
let isSorting = false;
let sortRunId = 0;

function displaySort(first = -1, second = -1, sortedFrom = Infinity) {
    const display = document.getElementById("sortDisplay");
    display.innerHTML = "";

    const maxValue = Math.max(1, ...sortArray);
    const minValue = Math.min(0, ...sortArray);

    sortArray.forEach((value, index) => {
        const bar = document.createElement("div");
        bar.className = "bar";

        const height = 35 + ((value - minValue) /
            (maxValue - minValue || 1)) * 160;

        bar.style.height = height + "px";
        bar.textContent = value;

        if (index === first || index === second) {
            bar.classList.add("compare");
        } else if (index >= sortedFrom) {
            bar.classList.add("sorted");
        }

        display.appendChild(bar);
    });
}

function createSortArray() {
    if (isSorting) {
        showMessage("sortMessage", "Wait for sorting to finish.");
        return;
    }

    const input = document.getElementById("sortInput").value;

    if (input.trim() === "") {
        showMessage("sortMessage", "Please enter some numbers.");
        return;
    }

    const parts = input.split(",").map(item => item.trim());

    if (parts.some(item => item === "")) {
        showMessage("sortMessage", "Separate numbers using commas.");
        return;
    }

    const numbers = parts.map(Number);

    if (numbers.some(value => !Number.isFinite(value))) {
        showMessage("sortMessage", "Please enter valid numbers.");
        return;
    }

    if (numbers.length < 2 || numbers.length > 15) {
        showMessage("sortMessage", "Enter between 2 and 15 numbers.");
        return;
    }

    sortArray = numbers;

    displaySort();
    showMessage("sortMessage", "New array created successfully.");
}

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function startSort() {
    if (isSorting) return;

    if (sortArray.length < 2) {
        showMessage("sortMessage", "Create an array first.");
        return;
    }

    isSorting = true;

    const currentRun = ++sortRunId;
    document.getElementById("sortButton").disabled = true;

    let comparisons = 0;
    let swaps = 0;

    for (let i = 0; i < sortArray.length - 1; i++) {
        let swapped = false;

        for (let j = 0; j < sortArray.length - i - 1; j++) {

            if (currentRun !== sortRunId) return;

            comparisons++;

            displaySort(j, j + 1, sortArray.length - i);

            showMessage("sortMessage",
                "Comparing " + sortArray[j] +
                " and " + sortArray[j + 1] + "...");

            await wait(650);

            if (currentRun !== sortRunId) return;

            if (sortArray[j] > sortArray[j + 1]) {
                const temp = sortArray[j];

                sortArray[j] = sortArray[j + 1];
                sortArray[j + 1] = temp;

                swaps++;
                swapped = true;

                displaySort(j, j + 1, sortArray.length - i);

                showMessage("sortMessage", "Swapping elements...");

                await wait(650);
            }
        }

        if (!swapped) break;
    }

    if (currentRun !== sortRunId) return;

    displaySort(-1, -1, 0);

    showMessage("sortMessage",
        "Sorting complete! Comparisons: " + comparisons +
        " | Swaps: " + swaps);

    isSorting = false;
    document.getElementById("sortButton").disabled = false;
}

function resetSort() {
    sortRunId++;
    isSorting = false;

    sortArray = [40, 10, 30, 20];

    document.getElementById("sortInput").value = "";
    document.getElementById("sortButton").disabled = false;

    displaySort();
    showMessage("sortMessage", "Array reset successfully.");
}


// 6. COMMON MESSAGE FUNCTION

function showMessage(elementId, message) {
    document.getElementById(elementId).textContent = message;
}


// 7. INITIALIZE ALL VISUALIZERS

displayArray();
displayStack();
displayQueue();
displaySort();
