// Tab switching
const tabs = document.querySelectorAll(".tab");
const forms = document.querySelectorAll(".form-container");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // Remove active from all tabs
    tabs.forEach(t => t.classList.remove("active"));
    forms.forEach(f => f.style.display = "none");

    // Set active on clicked
    tab.classList.add("active");
    const id = tab.getAttribute("data-tab");
    document.getElementById(id).style.display = "block";
  });
});

// QR Ticket fare calculation
let ticketCount = 1;
const farePerTicket = 30;

const countDisplay = document.getElementById("ticketCount");
const totalFareDisplay = document.getElementById("totalFare");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");

function updateFare() {
  countDisplay.textContent = ticketCount;
  totalFareDisplay.textContent = ticketCount * farePerTicket;
}

increaseBtn.addEventListener("click", () => {
  ticketCount++;
  updateFare();
});

decreaseBtn.addEventListener("click", () => {
  if (ticketCount > 1) {
    ticketCount--;
    updateFare();
  }
});

updateFare();

const originSelect = document.getElementById("origin");
const destinationSelect = document.getElementById("destination");
const sourceLabel = document.getElementById("source-label");
const destinationLabel = document.getElementById("destination-label");

originSelect.addEventListener("change", () => {
  sourceLabel.textContent = originSelect.value || "Source";
});

destinationSelect.addEventListener("change", () => {
  destinationLabel.textContent = destinationSelect.value || "Destination";
});

document.querySelector("#qr form").addEventListener("submit", function (e) {
  e.preventDefault();

  const origin = document.getElementById("origin").value;
  const destination = document.getElementById("destination").value;
  const mobile = this.querySelector('input[type="tel"]').value;
  const ticketQty = ticketCount;
  const fare = ticketQty * farePerTicket;

  // 🔄 Send to PHP using fetch
  fetch("bookticket.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      origin,
      destination,
      mobile,
      ticket_count: ticketQty,
      total_fare: fare,
    }),
  })
    .then((res) => res.text())
    .then((response) => {
      console.log("Server:", response);

      // Show confirmation
      document.getElementById("conf-origin").textContent = origin;
      document.getElementById("conf-destination").textContent = destination;
      document.getElementById("conf-mobile").textContent = mobile;
      document.getElementById("conf-count").textContent = ticketQty;
      document.getElementById("conf-fare").textContent = fare;

      document.querySelector(".tab-container").style.display = "none";
      document.getElementById("ticket-confirmation").style.display = "flex";
    })
    .catch((err) => {
      alert("❌ Error saving booking. Check console for details.");
      console.error(err);
    });
});


document.querySelector("#recharge form").addEventListener("submit", function (e) {
  e.preventDefault();

  // Get values
  const cardNumber = this.querySelector('input[type="text"]').value;
  const mobile = this.querySelector('input[type="tel"]').value;
  const amount = this.querySelector('input[type="number"]').value;

  // Fill confirmation
  document.getElementById("recharge-cardno").textContent = cardNumber;
  document.getElementById("recharge-mobile").textContent = mobile;
  document.getElementById("recharge-amount").textContent = amount;

  // Hide main form, show confirmation
  document.querySelector(".tab-container").style.display = "none";
  document.getElementById("recharge-confirmation").style.display = "flex";
});

function showTab(tabId) {
  // Show the tab container (in case it was hidden after confirmation)
  document.querySelector(".tab-container").style.display = "block";

  // Hide confirmation screens if they were shown
  document.getElementById("ticket-confirmation").style.display = "none";
  document.getElementById("recharge-confirmation").style.display = "none";

  // Hide all form containers
  document.querySelectorAll(".form-container").forEach(f => f.style.display = "none");

  // Remove active class from tabs
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));

  // Show the correct form container
  const targetForm = document.getElementById(tabId);
  if (targetForm) {
    targetForm.style.display = "block";

    // Activate corresponding tab (if exists)
    const matchingTab = document.querySelector(`.tab[data-tab="${tabId}"]`);
    if (matchingTab) {
      matchingTab.classList.add("active");
    }

    // Scroll into view
    targetForm.scrollIntoView({ behavior: "smooth" });
  }
}

