function initBuddyButton() {
  var btn = document.getElementById("btnBuddy2");

  if (!btn) {
    setTimeout(initBuddyButton, 500);
    return;
  }

  // żeby nie dodać eventu kilka razy
  if (btn.dataset.bound === "true") return;
  btn.dataset.bound = "true";

  btn.addEventListener("click", btn2Click);

  console.log("Event podpięty ✅");
}

function btn2Click() {
  console.log("klik działa 🔥");

  var iframe2 = document.getElementById("iframe-content2");
  var arrow = document.getElementById("donar2");

  if (!iframe2) return;

  if (iframe2.style.display === "none" || iframe2.style.display === "") {
    iframe2.style.display = "block";
    arrow.classList.remove("fa-angle-down");
    arrow.classList.add("fa-angle-up");
  } else {
    iframe2.style.display = "none";
    arrow.classList.remove("fa-angle-up");
    arrow.classList.add("fa-angle-down");
  }
}

// 🔥 to MUSI być na końcu pliku
initBuddyButton();