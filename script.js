let userName = "";
let birthDate;

function startApp() {
  userName = document.getElementById("name").value.trim();
  birthDate = new Date(document.getElementById("dob").value);

  if (userName === "" || isNaN(birthDate.getTime())) {
    alert("Please enter valid details");
    return;
  }

  document.getElementById("formBox").classList.add("hidden");
  document.getElementById("countdownBox").classList.remove("hidden");

  setTimeout(() => {
    document.getElementById("countdownBox").classList.add("hidden");
    document.getElementById("mainBox").classList.remove("hidden");
    document.getElementById("welcomeText").innerText =
      "Welcome, " + userName;

    updateAge();
    setInterval(updateAge, 1000);
  }, 3000);
}

function updateAge() {
  const now = new Date();
  const diff = now - birthDate;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const years = Math.floor(days / 365);

  document.getElementById("age").innerHTML =
    `${years} Years<br>
     ${days % 365} Days<br>
     ${hours % 24} Hours<br>
     ${minutes % 60} Minutes<br>
     ${seconds % 60} Seconds`;
}

/* Calculator */
function add(v) {
  document.getElementById("display").value += v;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function calculate() {
  try {
    document.getElementById("display").value =
      eval(document.getElementById("display").value);
  } catch {
    alert("Invalid expression");
  }
}
