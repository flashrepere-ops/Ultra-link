const $ = (selector) => document.querySelector(selector);

const mainView = $("#mainView");
const aiView = $("#linkAiView");
const openAiButton = $("#openAi");
const backFromAi = $("#backFromAi");
const installBanner = $("#installBanner");
const installButton = $("#installButton");
const dismissInstall = $("#dismissInstall");
const iosHint = $("#iosHint");

function showAi(show) {
  aiView.classList.toggle("hidden", !show);
  mainView.classList.toggle("hidden", show);
  openAiButton.classList.toggle("hidden", show);
  document.querySelector(".bottom-nav").classList.toggle("hidden", show);
}
openAiButton.addEventListener("click", () => showAi(true));
backFromAi.addEventListener("click", () => showAi(false));

$("#searchButton").addEventListener("click", () => {
  $("#searchField").classList.toggle("hidden");
  if (!$("#searchField").classList.contains("hidden")) $("#searchInput").focus();
});

document.querySelectorAll(".filter-tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-tab").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    // Les filtres seront reliés aux conversations Firestore/Realtime Database.
  });
});

$("#filterButton").addEventListener("click", () => {
  const tabs = document.querySelector(".filter-tabs");
  tabs.scrollIntoView({behavior:"smooth", block:"nearest"});
});

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const tab = button.dataset.tab;
    if (tab !== "discussions") {
      alert("Le module « " + button.innerText.trim() + " » sera activé dans son étape de développement.");
    }
  });
});

document.querySelectorAll("[data-ai-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    $("#aiInput").value = button.dataset.aiPrompt;
    $("#aiInput").focus();
  });
});
document.querySelectorAll("[data-ai-action]").forEach(button => {
  button.addEventListener("click", () => {
    const prompts = {
      question:"J'aimerais poser une question : ",
      write:"Aide-moi à rédiger un message : ",
      translate:"Aide-moi à traduire ce texte : ",
      summarize:"Aide-moi à résumer ce texte : "
    };
    $("#aiInput").value = prompts[button.dataset.aiAction] || "";
    $("#aiInput").focus();
  });
});
$("#aiForm").addEventListener("submit", event => {
  event.preventDefault();
  // Pas de fausse réponse : le formulaire sera relié au backend Link AI sécurisé.
  const value = $("#aiInput").value.trim();
  if (!value) return;
  alert("Link AI n'est pas encore connecté à son moteur. Le branchement sera effectué après configuration du service IA.");
});

// Installation PWA : le navigateur garde le contrôle et demande confirmation à l'utilisateur.
let deferredInstallPrompt = null;
const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(error => {
      console.error("Échec de l'enregistrement du service worker :", error);
    });
  });
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (!isStandalone && !sessionStorage.getItem("link-install-dismissed")) {
    installBanner.classList.remove("hidden");
  }
});

installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installBanner.classList.add("hidden");
});

dismissInstall.addEventListener("click", () => {
  installBanner.classList.add("hidden");
  sessionStorage.setItem("link-install-dismissed", "1");
});

window.addEventListener("appinstalled", () => {
  installBanner.classList.add("hidden");
  deferredInstallPrompt = null;
});

if (isIos && !isStandalone && !sessionStorage.getItem("link-ios-hint-dismissed")) {
  setTimeout(() => iosHint.classList.remove("hidden"), 1800);
}
$("#closeIosHint").addEventListener("click", () => {
  iosHint.classList.add("hidden");
  sessionStorage.setItem("link-ios-hint-dismissed", "1");
});

// Vérification de disponibilité des modules de base.
console.info("Link Messenger PWA shell chargé. En attente de la configuration Firebase et du schéma de données.");
