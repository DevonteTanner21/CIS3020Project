const PLAYERS = [
  {
    id: 1,
    name: "Virtual Point God",
    team: "Sun City Guards",
    overall: 96,
    price: 25,
    growthFactor: 1.18, // This simulates price changes - higher rated players grow more
  },
  {
    id: 2,
    name: "Clutch Wing",
    team: "Metro Shooters",
    overall: 92,
    price: 20,
    growthFactor: 1.12,
  },
  {
    id: 3,
    name: "Rim Protector",
    team: "Paint Dominators",
    overall: 89,
    price: 16,
    growthFactor: 1.08,
  },
  {
    id: 4,
    name: "Sixth Man Spark",
    team: "Bench Mob",
    overall: 84,
    price: 12,
    growthFactor: 1.05,
  },
  // Could add more players here but 4 is enough for a demo
];

// LocalStorage key - keeping it simple
const STORAGE_KEY = "nba2kInvestments";

/**
 * Load investments from LocalStorage
 * Returns an array of investment objects
 */
function loadInvestments() {
  const raw = localStorage.getItem(STORAGE_KEY);
  // If nothing saved yet, return empty array
  return raw ? JSON.parse(raw) : [];
}

/**
 * Save investments to LocalStorage
 * Had to use JSON.stringify because LocalStorage only stores strings
 */
function saveInvestments(arr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}

// Wait for page to load before running anything
document.addEventListener("DOMContentLoaded", () => {
  // Check which page we're on using the data-page attribute
  const page = document.body.dataset.page;

  if (page === "invest") {
    initInvestPage();
  } else if (page === "portfolio") {
    initPortfolioPage();
  } else {
    // Home page doesn't need any JavaScript right now
    // Might add some animations later if I have time
  }
});

/* ========================================
   INVEST PAGE LOGIC
   ======================================== */

function initInvestPage() {
  // Get all the DOM elements we need
  const playersTableBody = document.querySelector("#playersTable tbody");
  const playerSelect = document.querySelector("#playerSelect");
  const form = document.querySelector("#investForm");
  const message = document.querySelector("#investMessage");

  // Fill the players table
  PLAYERS.forEach((p) => {
    const tr = document.createElement("tr");
    // Using template literals makes this way easier than concatenating strings
    tr.innerHTML = `
      <td>${p.name}</td>
      <td>${p.team}</td>
      <td>${p.overall}</td>
      <td>$${p.price.toFixed(2)}</td>
    `;
    playersTableBody.appendChild(tr);
  });

  // Fill the dropdown with player options
  PLAYERS.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = `${p.name} (${p.team}) - $${p.price.toFixed(2)}`;
    playerSelect.appendChild(opt);
  });

  // Handle form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Stop the form from actually submitting

    // Get the form values
    // Had to use parseInt and parseFloat because form values are always strings
    const selectedId = parseInt(playerSelect.value, 10);
    const shares = parseInt(
      document.querySelector("#sharesInput").value,
      10
    );
    const budget = parseFloat(
      document.querySelector("#budgetInput").value
    );

    // Find the selected player
    const player = PLAYERS.find((p) => p.id === selectedId);
    if (!player) {
      message.textContent = "Please select a valid player.";
      return;
    }

    // Validate shares input
    if (isNaN(shares) || shares <= 0) {
      message.textContent = "Enter a valid number of shares.";
      return;
    }

    // Calculate total cost
    const cost = shares * player.price;

    // Validate budget
    if (isNaN(budget) || budget <= 0) {
      message.textContent = "Enter a valid budget.";
      return;
    }

    // Check if they can afford it
    if (cost > budget) {
      message.textContent =
        `This purchase costs $${cost.toFixed(2)}, which is above ` +
        `your budget of $${budget.toFixed(2)}. Lower your shares or raise your budget.`;
      return;
    }

    // Everything looks good - save the investment
    const investments = loadInvestments();
    investments.push({
      playerId: player.id,
      shares,
      priceAtPurchase: player.price, // Save the price they bought at
      timestamp: Date.now(), // Not using this yet but might be useful later
    });
    saveInvestments(investments);

    // Show success message
    message.textContent =
      `Success! You bought ${shares} share(s) of ${player.name} ` +
      `for $${cost.toFixed(2)}.`;
    
    // Clear the form so they can make another investment
    form.reset();
  });
}

/* ========================================
   PORTFOLIO PAGE LOGIC
   ======================================== */

function initPortfolioPage() {
  // Get all the DOM elements
  const tbody = document.querySelector("#portfolioTable tbody");
  const emptyMsg = document.querySelector("#portfolioEmpty");

  const totalInvestedEl = document.querySelector("#totalInvested");
  const totalValueEl = document.querySelector("#totalValue");
  const totalRoiEl = document.querySelector("#totalRoi");

  // Load all investments from LocalStorage
  const investments = loadInvestments();

  // If no investments yet, show the empty message
  if (investments.length === 0) {
    emptyMsg.classList.remove("hidden");
    return;
  } else {
    emptyMsg.classList.add("hidden");
  }

  // Group investments by player
  // This was tricky - had to figure out how to combine multiple investments in the same player
  const grouped = {};
  investments.forEach((inv) => {
    if (!grouped[inv.playerId]) {
      grouped[inv.playerId] = { shares: 0, invested: 0 };
    }
    grouped[inv.playerId].shares += inv.shares;
    grouped[inv.playerId].invested += inv.shares * inv.priceAtPurchase;
  });

  // Track totals for the summary section
  let totalInvested = 0;
  let totalValue = 0;

  // Create a table row for each player
  Object.entries(grouped).forEach(([playerId, data]) => {
    const player = PLAYERS.find((p) => p.id === parseInt(playerId, 10));
    if (!player) return; // Skip if player not found (shouldn't happen but just in case)

    const invested = data.invested;
    
    // Calculate current value using the growth factor
    // This is a simplified simulation - real version would use actual stat changes
    const currentPrice = player.price * player.growthFactor;
    const currentValue = currentPrice * data.shares;
    
    // Calculate ROI percentage
    // This formula took me a while to get right - kept getting weird numbers
    const roiPercent =
      invested === 0 ? 0 : ((currentValue - invested) / invested) * 100;

    totalInvested += invested;
    totalValue += currentValue;

    // Add row to table
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${player.name}</td>
      <td>${data.shares}</td>
      <td>$${invested.toFixed(2)}</td>
      <td>$${currentValue.toFixed(2)}</td>
      <td>${roiPercent.toFixed(1)}%</td>
    `;
    tbody.appendChild(tr);
  });

  // Calculate overall ROI
  // Same formula as individual ROI but for all investments combined
  const totalRoi =
    totalInvested === 0 ? 0 : ((totalValue - totalInvested) / totalInvested) * 100;

  // Update the summary section
  totalInvestedEl.textContent = `$${totalInvested.toFixed(2)}`;
  totalValueEl.textContent = `$${totalValue.toFixed(2)}`;
  totalRoiEl.textContent = `${totalRoi.toFixed(1)}%`;
}