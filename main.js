const hours = document.querySelector(".hours");
const minutes = document.querySelector(".minutes");
const seconds = document.querySelector(".seconds");

function updateTime() {
  const now = new Date();
  hours.innerHTML = now.getHours();
  minutes.innerHTML = now.getMinutes();
  seconds.innerHTML = now.getSeconds();
}
setInterval(updateTime, 1000);