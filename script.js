// Character limits
const LIMITS = {
  title: { optimal: 60, max: 70 },
  url: { optimal: 60, max: 80 },
  description: { optimal: 160, max: 200 },
};

// Get DOM elements
const pageTitle = document.getElementById("pageTitle");
const pageUrl = document.getElementById("pageUrl");
const metaDescription = document.getElementById("metaDescription");
const showDate = document.getElementById("showDate");
const customDate = document.getElementById("customDate");
const showRating = document.getElementById("showRating");
const ratingValue = document.getElementById("ratingValue");
const reviewCount = document.getElementById("reviewCount");

// Preview elements
const serpTitle = document.getElementById("serpTitle");
const serpBreadcrumb = document.getElementById("serpBreadcrumb");
const serpDescription = document.getElementById("serpDescription");
const serpDate = document.getElementById("serpDate");
const serpRating = document.getElementById("serpRating");
const serpFavicon = document.getElementById("serpFavicon");
const serpPreview = document.getElementById("serpPreview");

// Update character counter
function updateCounter(input, counterId, limit) {
  const counter = document.getElementById(counterId);
  const length = input.value.length;

  counter.textContent = `${length} / ${limit.optimal}`;

  if (length === 0) {
    counter.className = "char-counter good";
  } else if (length <= limit.optimal) {
    counter.className = "char-counter good";
  } else if (length <= limit.max) {
    counter.className = "char-counter warning";
  } else {
    counter.className = "char-counter danger";
  }
}

// Truncate text with ellipsis
function truncateText(text, limit) {
  if (text.length <= limit) return text;
  return text.substring(0, limit) + "...";
}

// Update SERP preview
function updatePreview() {
  // Update title
  if (pageTitle.value) {
    serpTitle.textContent = truncateText(pageTitle.value, LIMITS.title.max);
  } else {
    serpTitle.textContent =
      "Your Awesome Page Title Will Appear Here | Brand Name";
  }

  // Update URL breadcrumb
  if (pageUrl.value) {
    try {
      const url = new URL(pageUrl.value);
      serpBreadcrumb.textContent = url.hostname;
    } catch (e) {
      serpBreadcrumb.textContent = pageUrl.value;
    }
  } else {
    serpBreadcrumb.textContent = "www.example.com";
  }

  // Always show globe favicon
  serpFavicon.src = "favicon.jpg";

  // Update description
  if (metaDescription.value) {
    serpDescription.textContent = truncateText(
      metaDescription.value,
      LIMITS.description.max,
    );
  } else {
    serpDescription.textContent =
      "This is where your compelling meta description will appear. Make it engaging and relevant to encourage users to click through to your website. Include your target keywords naturally.";
  }

  // Update date
  if (showDate.value === "none") {
    serpDate.style.display = "none";
  } else {
    serpDate.style.display = "block";
    if (showDate.value === "today") {
      const today = new Date();
      serpDate.textContent = today.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } else if (showDate.value === "custom" && customDate.value) {
      const selected = new Date(customDate.value);
      serpDate.textContent = selected.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }
  }

  // Update rating
  if (showRating.value === "yes") {
    serpRating.style.display = "flex";
    document.getElementById("ratingDisplay").textContent = ratingValue.value;
    document.getElementById("reviewCountDisplay").textContent =
      reviewCount.value;

    // Update stars
    const rating = parseFloat(ratingValue.value);
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = "★".repeat(fullStars);
    if (hasHalfStar && fullStars < 5) stars += "☆";
    stars += "☆".repeat(5 - stars.length);

    document.querySelector(".star-rating span").textContent = stars.substring(
      0,
      5,
    );
  } else {
    serpRating.style.display = "none";
  }
}

// Toggle device view
function toggleDevice(device) {
  const buttons = document.querySelectorAll(".device-toggle button");
  buttons.forEach((btn) => btn.classList.remove("active"));
  event.target.closest("button").classList.add("active");

  if (device === "mobile") {
    serpPreview.classList.add("mobile-preview");
  } else {
    serpPreview.classList.remove("mobile-preview");
  }
}

// Show/hide conditional fields
showDate.addEventListener("change", function () {
  const customDateContainer = document.getElementById("customDateContainer");
  if (this.value === "custom") {
    customDateContainer.style.display = "block";
  } else {
    customDateContainer.style.display = "none";
  }
  updatePreview();
});

showRating.addEventListener("change", function () {
  const ratingValueContainer = document.getElementById("ratingValueContainer");
  const reviewCountContainer = document.getElementById("reviewCountContainer");

  if (this.value === "yes") {
    ratingValueContainer.style.display = "block";
    reviewCountContainer.style.display = "block";
  } else {
    ratingValueContainer.style.display = "none";
    reviewCountContainer.style.display = "none";
  }
  updatePreview();
});

// Event listeners
pageTitle.addEventListener("input", function () {
  updateCounter(this, "titleCounter", LIMITS.title);
  updatePreview();
});

pageUrl.addEventListener("input", function () {
  updateCounter(this, "urlCounter", LIMITS.url);
  updatePreview();
});

metaDescription.addEventListener("input", function () {
  updateCounter(this, "descCounter", LIMITS.description);
  updatePreview();
});

customDate.addEventListener("change", updatePreview);
ratingValue.addEventListener("input", updatePreview);
reviewCount.addEventListener("input", updatePreview);

// Initialize
updatePreview();

// Code generation variables
let currentCodeTab = "meta";

// Generate HTML code
function generateCode() {
  const title = pageTitle.value || "Your Page Title Here";
  const description = metaDescription.value || "Your meta description here.";
  const url = pageUrl.value || "https://www.example.com";

  let code = "";

  if (currentCodeTab === "meta") {
    code = `<title>${title}</title>\n<meta name="description" content="${description}">`;

    // Add Open Graph tags
    code += `\n\n<!-- Open Graph / Facebook -->\n`;
    code += `<meta property="og:title" content="${title}">\n`;
    code += `<meta property="og:description" content="${description}">\n`;
    code += `<meta property="og:url" content="${url}">`;

    // Add Twitter tags
    code += `\n\n<!-- Twitter -->\n`;
    code += `<meta name="twitter:title" content="${title}">\n`;
    code += `<meta name="twitter:description" content="${description}">`;
  } else {
    code = `<!DOCTYPE html>\n<html lang="en">\n<head>\n`;
    code += `  <meta charset="UTF-8">\n`;
    code += `  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n`;
    code += `  <title>${title}</title>\n`;
    code += `  <meta name="description" content="${description}">\n`;
    code += `  \n`;
    code += `  <!-- Open Graph / Facebook -->\n`;
    code += `  <meta property="og:type" content="website">\n`;
    code += `  <meta property="og:url" content="${url}">\n`;
    code += `  <meta property="og:title" content="${title}">\n`;
    code += `  <meta property="og:description" content="${description}">\n`;
    code += `  \n`;
    code += `  <!-- Twitter -->\n`;
    code += `  <meta name="twitter:card" content="summary_large_image">\n`;
    code += `  <meta name="twitter:url" content="${url}">\n`;
    code += `  <meta name="twitter:title" content="${title}">\n`;
    code += `  <meta name="twitter:description" content="${description}">\n`;
    code += `</head>\n<body>\n  \n</body>\n</html>`;
  }

  document.getElementById("generatedCode").textContent = code;
}

// Escape HTML
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

// Switch code tab
function switchCodeTab(tab) {
  currentCodeTab = tab;

  // Update active tab
  document.querySelectorAll(".code-tab").forEach((btn) => {
    btn.classList.remove("active");
  });
  event.target.closest(".code-tab").classList.add("active");

  // Regenerate code
  generateCode();
}

// Copy code to clipboard
function copyCode() {
  const code = document.getElementById("generatedCode").textContent;
  const copyBtn = document.getElementById("copyBtn");

  navigator.clipboard.writeText(code).then(() => {
    // Change button text
    copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    copyBtn.classList.add("copied");

    // Reset after 2 seconds
    setTimeout(() => {
      copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy Code';
      copyBtn.classList.remove("copied");
    }, 2000);
  });
}

// Update generated code
generateCode();
