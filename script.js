const escapeHtml = (str) => String(str).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function openfeature() {
    let allelems = document.querySelectorAll(".elem")
    let fullelempage = document.querySelectorAll(".fullelem")
    let allfullelemsBackbtn = document.querySelectorAll(".fullelem .back")

    allelems.forEach(function (elem) {
        elem.addEventListener("click", function () {
            fullelempage[elem.id].style.display = "block"
        })
    })
    allfullelemsBackbtn.forEach(function (back) {
        back.addEventListener("click", function () {
            fullelempage[back.id].style.display = "none"
        })
    })
}
openfeature();

function todo() {

    let currentTask = []
    if (localStorage.getItem("currentTask")) {
        currentTask = JSON.parse(localStorage.getItem("currentTask"))
    } else {

    }


    function renderTask() {
        let allTask = document.querySelector(".allTask")
        allTask.innerHTML = "";
        var sum = ""

        currentTask.forEach(function (r, idx) {

            sum = sum + `<div class="task">
                <h5>${escapeHtml(r.task)}<span class = ${r.imp}>IMP</span> </h5>
                <button id = ${idx}>Mark as completed</button>
            </div>`
            allTask.innerHTML = sum
            localStorage.setItem("currentTask", JSON.stringify(currentTask))
            document.querySelectorAll(".task button").forEach(function (btn) {
                btn.addEventListener("click", function () {
                    currentTask.splice(parseInt(btn.id), 1)
                    renderTask()
                })
            })
        })
    }
    renderTask();

    let formSumit = document.querySelector(".addTask form")
    let taskInput = document.querySelector(".addTask form #task-input")
    let taskDetailsInput = document.querySelector(".addTask form textarea")
    let taskcheck = document.querySelector(".addTask form .mark-imp #check")

    formSumit.addEventListener("submit", function (d) {
        d.preventDefault();
        currentTask.push({
            task: taskInput.value,
            details: taskDetailsInput.value,
            imp: taskcheck.checked
        })
        renderTask();
        taskInput.value = ""
        taskDetailsInput.value = ""
        taskcheck.checked = false

    })

}
todo()

function planner() {
    let dayPlanData = JSON.parse(localStorage.getItem("dayPlanData")) || {}

    let dayP = document.querySelector(".day-planner")



    let hours = Array.from({ length: 18 }, (elem, idx) => `${6 + idx}:00-${7 + idx}:00`)

    let wholeDaySum = ""
    hours.forEach(function (elem, idx) {
        let savee = dayPlanData[idx] || ""
        // console.log(savee);

        wholeDaySum = wholeDaySum + `<div class="day-planner-time">
                <p>${elem}</p>
                <input id=${idx} type="text" placeholder="..." value="${escapeHtml(savee)}">
            </div>`
    })

    dayP.innerHTML = wholeDaySum;


    var dayplanInp = document.querySelectorAll(".day-planner input")
    dayplanInp.forEach(function (elem) {

        elem.addEventListener("input", function () {
            dayPlanData[elem.id] = elem.value
            console.log(dayPlanData)
            localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData))
        })
    })
}

planner()





function motivationQuote() {
    const MQ = document.querySelector(".motivation-2 h1")
    const MA = document.querySelector(".motivation-3 h2")

    fetch("https://dummyjson.com/quotes/random")
        .then(res => res.json())
        .then(data => {
            MQ.innerText = data.quote
            MA.innerText = "— " + data.author
        })
        .catch(err => {
            MQ.innerText = "Stay focused. Keep moving forward."
            MA.innerText = ""
            console.error(err)
        })
}

motivationQuote()

function pomodoroTimer(){
    let timer = document.querySelector(".pomo-timer h1")
let startBtn = document.querySelector(".start-time")
let pauseBtn = document.querySelector(".pause-time")
let resetBtn = document.querySelector(".reset-time")
let session = document.querySelector(".pomodoro-fullpage .session")

let isWork = true
let timeInterval = null
let totalsec = 25 * 60

function updateTimer() {
    let minutes = Math.floor(totalsec / 60)
    let seconds = totalsec % 60
    timer.innerHTML = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

function startTimer() {
    if (timeInterval) return

    timeInterval = setInterval(() => {
        if (totalsec > 0) {
            totalsec--
            updateTimer()
        } else {
            clearInterval(timeInterval)
            timeInterval = null

            if (isWork) {
                session.innerHTML = "Take a Break"
                session.style.backgroundColor = "cadetblue"
                totalsec = 5 * 60
                isWork = false
            } else {
                session.innerHTML = "Work Session"
                session.style.backgroundColor = "#feba17"
                totalsec = 25 * 60
                isWork = true
            }
            updateTimer()
        }
    }, 1000)
}

function pauseTimer() {
    clearInterval(timeInterval)
    timeInterval = null
}

function resetTimer() {
    clearInterval(timeInterval)
    timeInterval = null
    isWork = true
    session.innerHTML = "Work Session"
    totalsec = 25 * 60
    updateTimer()
}

updateTimer()

startBtn.addEventListener("click", startTimer)
pauseBtn.addEventListener("click", pauseTimer)
resetBtn.addEventListener("click", resetTimer)

}

pomodoroTimer()

function dailyGoals() {
    const form = document.querySelector(".goal-form");
    const input = document.querySelector(".goal-input");
    const list = document.querySelector(".goals-list");

    let goals = JSON.parse(localStorage.getItem("dailyGoals")) || [];

    function renderGoals() {
        list.innerHTML = "";

        goals.forEach((goal, index) => {
            const div = document.createElement("div");
            div.className = `goal-item ${goal.completed ? "completed" : ""}`;

            div.innerHTML = `
                <h4>${escapeHtml(goal.text)}</h4>
                <div class="goal-actions">
                    <button class="done">✓</button>
                    <button class="delete">✕</button>
                </div>
            `;

            div.querySelector(".done").addEventListener("click", () => {
                goals[index].completed = !goals[index].completed;
                saveAndRender();
            });

            div.querySelector(".delete").addEventListener("click", () => {
                goals.splice(index, 1);
                saveAndRender();
            });

            list.appendChild(div);
        });
    }

    function saveAndRender() {
        localStorage.setItem("dailyGoals", JSON.stringify(goals));
        renderGoals();
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        if (input.value.trim() === "") return;

        goals.push({
            text: input.value,
            completed: false
        });

        input.value = "";
        saveAndRender();
    });

    renderGoals();
}

dailyGoals();

function updateDateTime() {
    const dateTimeEl = document.getElementById("dateTime");
  
    const now = new Date();
  
    const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const day = days[now.getDay()];
  
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? "PM" : "AM";
  
    hours = hours % 12 || 12;
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
  
    dateTimeEl.innerText = `${day}, ${hours}:${minutes}:${seconds} ${ampm}`;
  }
  
  setInterval(updateDateTime, 1000);
  updateDateTime();
  
  
  function getWeatherFast() {
    const lat = 23.2599;
    const lon = 77.4126;
  
    const url = `https://api.open-meteo.com/v1/forecast?
      latitude=${lat}
      &longitude=${lon}
      &current_weather=true
      &hourly=relativehumidity_2m,precipitation
      &timezone=auto`.replace(/\s+/g, "");
  
    fetch(url)
      .then(res => res.json())
      .then(data => {
        const weather = data.current_weather;
  
        document.getElementById("location").innerText = "Bhopal (MP)";
        document.getElementById("temp").innerText = weather.temperature + "°C";
        document.getElementById("condition").innerText = getWeatherText(weather.weathercode);
        document.getElementById("wind").innerText = "Wind: " + weather.windspeed + " km/h";
        document.getElementById("humidity").innerText =
          "Humidity: " + data.hourly.relativehumidity_2m[new Date().getHours()] + "%";
        document.getElementById("precip").innerText =
          "Precipitation: " + data.hourly.precipitation[0] + " mm";
      })
      .catch(err => console.error(err));
  }
  
  function getWeatherText(code) {
    const map = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Fog",
      61: "Rain",
      71: "Snow",
      95: "Thunderstorm"
    };
    return map[code] || "Weather update";
  }
  
  getWeatherFast();


  /* ===== THEME SWITCHER ===== */

const themes = ["theme-dark", "theme-ocean", "theme-forest", "theme-pink"];
let currentThemeIndex = 0;

const main = document.getElementById("main");
const themeBtn = document.getElementById("themeBtn");

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  main.classList.add(savedTheme);
  currentThemeIndex = themes.indexOf(savedTheme);
} else {
  main.classList.add(themes[0]);
}

themeBtn.addEventListener("click", () => {
  main.classList.remove(themes[currentThemeIndex]);

  currentThemeIndex = (currentThemeIndex + 1) % themes.length;

  main.classList.add(themes[currentThemeIndex]);
  localStorage.setItem("theme", themes[currentThemeIndex]);
});

themeBtn.innerText = themes[currentThemeIndex].replace("theme-", "").toUpperCase();
themeBtn.innerHTML = "Change Theme"
