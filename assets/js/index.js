var html = document.getElementById("html");
var themeToggle = document.getElementById("theme-toggle-button");
var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");
var collFonts = document.querySelectorAll("#collFonts > button");
var body = document.querySelector("body");
var resetSettings = document.querySelector("#reset-settings");
var navActive = document.querySelectorAll("nav a");
var sections = document.querySelectorAll("section");
var scrollToTop = document.querySelector("#scroll-to-top");
var mainSection = document.querySelector("#main-content");
var portfolioFilters = document.querySelectorAll(".portfolio-filter");
var portfolioItem = document.querySelectorAll(".portfolio-item");
var carouselContent = document.getElementById('testimonials-carousel')
var indicators = document.querySelectorAll('.carousel-indicator')
var prevCarousel = document.getElementById('prev-testimonial')
var nextCarousel = document.getElementById('next-testimonial')
var carouselCards = document.querySelectorAll('.testimonial-card')
var themeColorsGrid = document.querySelector("#theme-colors-grid");

// scrollSpy
window.addEventListener("scroll", function () {
  for (var i = 0; i < sections.length; i++) {
    if (
      window.scrollY >= sections[i].offsetTop &&
      window.scrollY < sections[i].offsetTop + sections[i].offsetHeight
    ) {
      for (var j = 0; j < navActive.length; j++) {
        navActive[j].classList.remove("active");
      }
      navActive[i].classList.add("active");
    }
  }
});

// toggle theeme
themeToggle.addEventListener("click", function () {
  html.classList.toggle("dark");

  if (html.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

if (localStorage.getItem("theme") === "dark") {
  html.classList.add("dark");
} else {
  html.classList.remove("dark");
}

// toggle gear
settingsToggle.addEventListener("click", function () {
  settingsSidebar.classList.remove("translate-x-full");
  settingsToggle.style.right = "20rem";
});

// close sidebar
closeSettings.addEventListener("click", function (e) {
  settingsSidebar.classList.add("translate-x-full");
  settingsToggle.style.right = "0";
});
document.addEventListener("click", function (e) {
  if (
    !settingsSidebar.contains(e.target) &&
    !settingsToggle.contains(e.target)
  ) {
    settingsSidebar.classList.add("translate-x-full");
    settingsToggle.style.right = "0";
  }
});

// get Local storage
var savedFont = localStorage.getItem("fonts");
if (savedFont !== null) {
  body.style.fontFamily = savedFont;
  for (let i = 0; i < collFonts.length; i++) {
    if (collFonts[i].dataset.font === savedFont) {
      collFonts[i].classList.add("active");
    }
  }
}

// choose the font and set local storage
for (let i = 0; i < collFonts.length; i++) {
  collFonts[i].addEventListener("click", function (e) {
    for (let j = 0; j < collFonts.length; j++) {
      collFonts[j].classList.remove("active");
    }
    e.currentTarget.classList.add("active");
    body.style.fontFamily = e.currentTarget.dataset.font;
    localStorage.setItem("fonts", e.currentTarget.dataset.font);
  });
}

// reset settings
resetSettings.addEventListener("click", function () {
  body.style.fontFamily = document.querySelector("#tajawal").dataset.font;
  for (let j = 0; j < collFonts.length; j++) {
    collFonts[j].classList.remove("active");
  }
  document.querySelector("#tajawal").classList.add("active");

  document.documentElement.style.setProperty("--color-primary", colors[0]);
  localStorage.setItem("themeColor", colors[0]);

  var allColors = document.querySelectorAll(".color-item");
  for (let j = 0; j < allColors.length; j++) {
    allColors[j].classList.remove("active");
  }
  allColors[0].classList.add("active");

  settingsSidebar.classList.add("translate-x-full");
  settingsToggle.style.right = "0";
});

// scroll to top show
window.addEventListener("scroll", function () {
  if (window.scrollY >= mainSection.offsetTop + 500) {
    scrollToTop.classList.remove("opacity-0");
    scrollToTop.classList.remove("invisible");
  } else if (window.scrollY >= mainSection.offsetTop) {
    scrollToTop.classList.add("opacity-0");
    scrollToTop.classList.add("invisible");
  }
});

// scroll to top function
scrollToTop.addEventListener("click", function (e) {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
// Active BTN
for (let i = 0; i < portfolioFilters.length; i++) {
  portfolioFilters[i].addEventListener("click", function () {
    for (let j = 0; j < portfolioFilters.length; j++) {
      portfolioFilters[j].classList.remove(
        "active",
        "bg-linear-to-r",
        "hover:shadow-lg",
        "hover:shadow-primary/50",
        "text-white"
      );
      portfolioFilters[j].classList.add(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700",
        "text-slate-600",
        "dark:text-slate-300",
        "hover:bg-slate-100",
        "dark:hover:bg-slate-700"
      );
    }

    portfolioFilters[i].classList.add(
      "active",
      "bg-linear-to-r",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
      "from-primary",
      "to-secondary",
      "text-white"
    );
  });
}

// Display every Active BTN
for (let i = 0; i < portfolioFilters.length; i++) {
  portfolioFilters[i].addEventListener("click", function () {
    var filterValue = this.getAttribute("data-filter");

    for (let j = 0; j < portfolioItem.length; j++) {
      portfolioItem[j].classList.add("hidden");

      if (
        filterValue === "all" ||
        portfolioItem[j].getAttribute("data-category") === filterValue
      ) {
        portfolioItem[j].classList.remove("hidden");
      }
    }
  });
}

// theme color

var colors = ["#7B6CFF", "#1DA1F2", "#10B981", "#FB7185", "#F97316", "#EF4444"];
var ThemeColors = "themeColor";
var savedColor = localStorage.getItem(ThemeColors);
if (savedColor) {
  document.documentElement.style.setProperty("--color-primary", savedColor);
}
for (let i = 0; i < colors.length; i++) {
  var color = document.createElement("span");

  color.classList.add("color-item");
  color.style.width = "42px";
  color.style.height = "42px";
  color.style.borderRadius = "50%";
  color.style.backgroundColor = colors[i];
  color.style.cursor = "pointer";

  if (colors[i] === savedColor || (!savedColor && i === 0)) {
    color.classList.add("active");
  }

  color.addEventListener("click", function () {
    document.documentElement.style.setProperty("--color-primary", colors[i]);

    localStorage.setItem(ThemeColors, colors[i]);

    var allColors = document.querySelectorAll(".color-item");
    for (let j = 0; j < allColors.length; j++) {
      allColors[j].classList.remove("active");
    }
    this.classList.add("active");
  });

  themeColorsGrid.appendChild(color);
}
if (!savedColor) {
  document.documentElement.style.setProperty("--color-primary", colors[0]);
}


// next carousel button
nextCarousel.addEventListener('click', function () {
    carouselTransition += 33.333
    activeIndicator += 1

    
    if (activeIndicator == indicators.length) {
        activeIndicator = 0
    }

    
    if (carouselTransition > (carouselCards.length - 3) * 33.333) {
        carouselTransition = 0
    }

    
    deleteActiveIndicator()

    carouselContent.style.transform = `translateX(${carouselTransition}%)`
    indicators[activeIndicator].classList.add('active', 'bg-accent')
    indicators[activeIndicator].classList.remove('dark:bg-slate-600', 'bg-slate-400')
})


// prev carousel button
prevCarousel.addEventListener('click', function () {
    carouselTransition += -33.333
    activeIndicator -= 1

    
    if (activeIndicator == -1) {
        activeIndicator = indicators.length - 1
    }

    
    if (carouselTransition < 0) {
        carouselTransition = (carouselCards.length - 3) * 33.333
    }

    
    deleteActiveIndicator()

    carouselContent.style.transform = `translateX(${carouselTransition}%)`
    indicators[activeIndicator].classList.add('active', 'bg-accent')
    indicators[activeIndicator].classList.remove('dark:bg-slate-600', 'bg-slate-400')
})


// loop for carousel
var carouselTransition = 0
var activeIndicator = 0

for (let i = 0; i < indicators.length; i++) {
    indicators[i].addEventListener('click', function () {
        var transition = i * 33.333

        
        deleteActiveIndicator()

        
        indicators[i].classList.add('active', 'bg-accent')
        indicators[i].classList.remove('dark:bg-slate-600', 'bg-slate-400')

        
        carouselContent.style.transform = `translateX(${transition}%)`
    })
}



// function for delete active in carousel
function deleteActiveIndicator() {
    for (let j = 0; j < indicators.length; j++) {
        indicators[j].classList.remove('active', 'bg-accent')
        indicators[j].classList.add('dark:bg-slate-600', 'bg-slate-400')
    }
}