function enter() {
  let n = document.getElementById("name").value;
  if (n === "") return;
  localStorage.setItem("user", n);
  document.getElementById("login").style.display = "none";
  document.getElementById("title").innerText = "Welcome " + n;
}

function church() {
  window.open("https://www.google.com/maps/search/catholic+church+near+me");
}

window.onload = () => {
  let saved = localStorage.getItem("user");
  if (saved) {
    document.getElementById("login").style.display = "none";
    document.getElementById("title").innerText = "Welcome " + saved;
  }
};
