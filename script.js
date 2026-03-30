const roles = ["Software Engineer", "IoT Enthusiast"];
let i = 0;

setInterval(() => {
  document.getElementById("typing").innerText = roles[i];
  i = (i + 1) % roles.length;
}, 2000);