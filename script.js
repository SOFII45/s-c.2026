/* ===== AYARLAR ===== */
const DOGRU_SIFRE = "cemre2025";
const TANISMA_TARIHI = new Date("2024-01-14T14:00:00");

const muzikler = [
  "muzik1.mp3",
  "muzik2.mp3",
  "muzik3.mp3"
];

let muzikIndex = 0;

/* ===== ELEMENTLER ===== */
const lockScreen = document.getElementById("lockScreen");
const passwordInput = document.getElementById("password");
const hint = document.getElementById("lockHint");
const audio = document.getElementById("bgMusic");
const gallery = document.getElementById("gallery");
const counterEl = document.getElementById("timeCounter");
const finalModal = document.getElementById("finalModal");

/* ===== MÜZİK SİSTEMİ ===== */
audio.src = muzikler[muzikIndex];
audio.volume = 0.4;

audio.addEventListener("ended", () => {
  muzikIndex = (muzikIndex + 1) % muzikler.length;
  audio.src = muzikler[muzikIndex];
  audio.play();
});

/* ===== ŞİFRE ===== */
passwordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    if (passwordInput.value === DOGRU_SIFRE) {

      lockScreen.style.opacity = "0";
      setTimeout(() => lockScreen.remove(), 800);

      audio.play();

    } else {
      passwordInput.classList.add("shake");
      hint.innerHTML = "İpucu: <br> Adımı kalbinin attığı yerde ara.";
      hint.style.color = "var(--gold)";
      passwordInput.value = "";

      setTimeout(() => {
        passwordInput.classList.remove("shake");
      }, 500);
    }
  }
});

/* ===== SAYAÇ ===== */
function updateCounter() {
  const now = new Date();
  const diff = now - TANISMA_TARIHI;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  counterEl.textContent =
    `${days} gün ${hours} saat ${minutes} dakika`;

  counterEl.classList.remove("heartbeat");
  void counterEl.offsetWidth;
  counterEl.classList.add("heartbeat");
}

setInterval(updateCounter, 1000);
updateCounter();

/* ===== TARİHLİ GALERİ ===== */
const today = new Date().toISOString().split("T")[0];

const openDates = [
  "2024-01-01","2024-02-01","2024-03-01","2024-04-01","2024-05-01",
  "2024-06-01","2024-07-01","2024-08-01","2024-09-01","2024-10-01",
  "2024-11-01","2024-12-01","2025-01-01","2025-02-01","2025-03-01",
  "2025-04-01","2025-05-01","2025-06-01","2025-12-31"
];

const notlar = [
    "Cemre, bir bakışın düştü kalbime, her şey o an başladı sessizce.",
    "Gülüşün değdi zamanıma, dünya durdu, içim sana geçti.",
    "Bir kahve içtik, Cemre, meğer ömür böyle başlarmış gizlice.",
    "Yanında sıradan günler bile anıya dönüştü kendiliğince.",
    "Adını andım, kalbim kendine güvenli bir yer seçti.",
    "Sessizlik bile seninle anlamlıydı, yalnızlık bizi hiç bilmedi.",
    "Gözlerine baktıkça hayat daha doğru görünmeye başladı.",
    "Cemre, sen güldün, içimde bütün ihtimaller aydınlandı.",
    "Zaman yanımızdayken acele etmeyi unuttu.",
    "Elini tuttum, dünya olması gerektiği yere oturdu.",
    "Yorulsak da yan yana durmak her şeye yetti.",
    "Küçük anlar büyüdü, biz fark etmeden kalbimize yerleşti.",
    "Kalbim seni seçti Cemre, aklım susup kabullendi.",
    "Eksikler bile sen varken tamam gibi hissettirdi.",
    "Her anı seninle biriktirmek alışkanlıktan öteye geçti.",
    "Geçmiş güzeldi ama seninle anlamını buldu.",
    "Bugün dediğimiz şey, yarına umut bırakmayı öğrendi.",
    "Ne yaşandıysa yaşandı, hepsi bizi biz yaptı sessizce.",
    "Bu bir son değil Cemre, kalbimin sana verdiği söz işte."
];
for (let i = 1; i <= 19; i++) {
  const box = document.createElement("div");
  box.className = "moment-box";

  const locked = today < openDates[i - 1];

  let countdownHTML = "";

  if (locked) {
  const targetDate = new Date(openDates[i - 1] + "T00:00:00");

  countdownHTML = `
    <div class="countdown" data-date="${targetDate.toISOString()}">
      Açılmasına kalan süre hesaplanıyor...
    </div>
  `;
}


  box.innerHTML = `
  <div class="overlay">
    <span>${locked ? "KİLİTLİ" : "ANI " + (i < 10 ? "0"+i : i)}</span>
  </div>
  <img src="${i}.jpg">
  <div class="caption">${notlar[i-1]}</div>
  ${countdownHTML}
`;


  if (!locked) {
    box.addEventListener("click", () => {
      box.classList.toggle("reveal");

      if (i === 19) {
        setTimeout(() => {
          finalModal.style.display = "flex";
        }, 1500);
      }
    });
  }

  gallery.appendChild(box);
}

function updateCountdowns() {
  const countdowns = document.querySelectorAll(".countdown");

  countdowns.forEach(el => {
    const target = new Date(el.dataset.date);
    const now = new Date();
    const diff = target - now;

    if (diff <= 0) {
      el.textContent = "Artık açılabilir.";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    el.textContent = `⏳ ${days} gün ${hours} saat ${minutes} dakika`;
  });
}

setInterval(updateCountdowns, 1000);
updateCountdowns();
