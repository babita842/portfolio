let array = [];

function generateArray(size = 30) {
  array = [];
  const container = document.getElementById("array-container");
  container.innerHTML = "";

  for (let i = 0; i < size; i++) {
    const value = Math.floor(Math.random() * 200) + 20;
    array.push(value);

    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value}px`;
    container.appendChild(bar);
  }
}

async function bubbleSort() {
  const bars = document.getElementsByClassName("bar");
  let len = array.length;

  for (let i = 0; i < len - 1; i++) {
    for (let j = 0; j < len - i - 1; j++) {
      bars[j].style.background = "red";
      bars[j + 1].style.background = "red";

      await new Promise(resolve => setTimeout(resolve, 100));

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];

        bars[j].style.height = `${array[j]}px`;
        bars[j + 1].style.height = `${array[j + 1]}px`;
      }

      bars[j].style.background = "cyan";
      bars[j + 1].style.background = "cyan";
    }

    bars[len - i - 1].style.background = "lime"; // Sorted
  }

  bars[0].style.background = "lime"; // Final bar
}

// Initial load
generateArray();
