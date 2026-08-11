const btnDaily = document.getElementById("btn-daily");
const btnWeekly = document.getElementById("btn-weekly");
const btnMonthly = document.getElementById("btn-monthly");

let dataArray = [];

fetch("./data.json")
  .then((response) => {
    if (!response.ok) return console.log("Oops! Something went wrong.");
    return response.json();
  })

  .then((data) => {
    dataArray = data;
    updateTime(dataArray, "daily", "Day");
    btnDaily.classList.add("active-color");
  });

function updateTime(array, elecction, lastime) {
  array.forEach((activity) => {
    const card = document.querySelector(
      `.card[data-activity="${activity.title}"]`,
    );
    const btn = document.getElementById(`btn-${elecction}`);
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.classList.remove("active-color");
    });
    btn.classList.add("active-color");
    if (card) {
      const currentVal = activity["timeframes"][elecction].current;
      const previousVal = activity["timeframes"][elecction].previous;
      card.querySelector(".current-time").textContent = `${currentVal}hrs`;
      card.querySelector(".previus-time").textContent =
        `Last ${lastime} - ${previousVal}hrs`;
    }
  });
}

btnDaily.addEventListener("click", () => updateTime(dataArray, "daily", "Day"));

btnWeekly.addEventListener("click", () =>
  updateTime(dataArray, "weekly", "Week"),
);

btnMonthly.addEventListener("click", () =>
  updateTime(dataArray, "monthly", "Month"),
);
