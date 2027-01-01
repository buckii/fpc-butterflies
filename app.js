// ===== GLOBAL STATE =====
let currentSlide = 1;

// Language chosen in the first pop-up: 'ne', 'es', 'fr', 'so' or 'en'.
// Languages without an entry in translations.js show English. Kept for the current visit only.
let selectedLanguage = null;

// Grade level chosen in the second pop-up: 'prek-k', '1-3', '4-6' or '7-8'.
// Kept for the current visit only.
let selectedGrade = null;

// Where each grade's wording lives: a data attribute in index.html and a key in plants[].
// Grades 4-6 are not listed because they use the default text.
const GRADE_TEXT = {
  'prek-k': { attr: 'data-prek', plantKey: 'descPreK' },
  '1-3': { attr: 'data-grade13', plantKey: 'desc13' },
  '7-8': { attr: 'data-grade78', plantKey: 'desc78' }
};

let currentPlantIndex = 0;
let plantRevealed = false;

// Camouflage wrong-click counters (for slides 21, 23, 25)
let wrongClicks21 = 0;
let wrongClicks23 = 0;
let wrongClicks25 = 0;

// Butterfly hub visited tracking (slide 29)
const visitedButterflies = new Set();

// Differences hub visited tracking (slide 40)
const visitedDifferences = new Set();

// Meadow activities finished so far, shown by the progress bar on slide 10
const MEADOW_SECTIONS = ['hostPlants', 'camouflage', 'moths', 'metamorphosis'];
const completedSections = new Set();

// Matching game correct answers
const matchAnswers = {
  monarch: false,    // NO — caterpillar is Blue Morpho, not Monarch
  tigerwing: false,  // NO — caterpillar doesn't match
  spicebush: false,  // NO — chrysalis is actually a cocoon
  bluemorpho: true   // YES — all match
};

// ===== PLANT DATA =====
const plants = [
  {
    plant: "Milkweed",
    butterfly: "Monarch",
    plantImage: "images/milkweed.jpg",
    butterflyImage: "images/monarch_milkweed.jpg",
    desc: "Monarch caterpillars feed exclusively on milkweed. The toxins in milkweed make Monarchs taste bad to predators!",
    descPreK: "Baby Monarchs eat only milkweed. It makes them taste yucky to birds!",
    desc13: "Monarch caterpillars eat only milkweed. Milkweed has a poison that makes Monarchs taste bad to birds!",
    desc78: "Monarch caterpillars feed on milkweed and store its toxins, called cardenolides, in their bodies. The toxins remain in the adult butterfly, so many predators learn to avoid it."
  },
  {
    plant: "Carrot",
    butterfly: "Black Swallowtail",
    plantImage: "images/carrot.jpg",
    butterflyImage: "images/swallowtail_carrot.jpg",
    desc: "Black Swallowtail caterpillars love plants in the carrot family, including parsley, dill, and fennel.",
    descPreK: "These caterpillars love to munch on carrot leaves!",
    desc13: "Black Swallowtail caterpillars eat plants in the carrot family. They like parsley and dill, too!",
    desc78: "Black Swallowtail caterpillars eat plants in the carrot family, including parsley, dill, and fennel. Special enzymes let them break down chemicals in these plants that harm many other insects."
  },
  {
    plant: "Pawpaw",
    butterfly: "Zebra Swallowtail",
    plantImage: "images/pawpaw.jpg",
    butterflyImage: "images/zebra_pawpaw.jpg",
    desc: "The Zebra Swallowtail depends on pawpaw trees. Its striking black and white stripes make it easy to identify!",
    descPreK: "It has black and white stripes, just like a zebra!",
    desc13: "Zebra Swallowtails need pawpaw trees. Their black and white stripes make them easy to spot!",
    desc78: "Zebra Swallowtail caterpillars feed only on pawpaw. They absorb its defensive chemicals, which help protect them from predators. Where pawpaw doesn't grow, the species can't reproduce."
  },
  {
    plant: "Nettle",
    butterfly: "Red Admiral",
    plantImage: "images/nettle.jpg",
    butterflyImage: "images/admiral_nettle.jpg",
    desc: "Red Admiral caterpillars feed on stinging nettles. Despite the plant's sting, these tough caterpillars thrive on it!",
    descPreK: "Nettles are prickly. Ouch! But these caterpillars love to eat them.",
    desc13: "Nettles have tiny hairs that sting. That doesn't stop Red Admiral caterpillars from eating them!",
    desc78: "Nettles defend themselves with hollow hairs that inject irritating chemicals. Red Admiral caterpillars eat them anyway, and fold the leaves into shelters held together with silk."
  },
  {
    plant: "Clover",
    butterfly: "Orange Sulphur",
    plantImage: "images/clover.jpg",
    butterflyImage: "images/slide15_orange_sulphur_on_clover.png",
    desc: "Orange Sulphur butterflies are common in meadows and fields where clover grows abundantly.",
    descPreK: "Look for this butterfly in grassy places with lots of clover.",
    desc13: "Orange Sulphur butterflies live in fields and meadows where lots of clover grows.",
    desc78: "Orange Sulphur caterpillars eat legumes such as clover and alfalfa. The species thrives around farmland, where large numbers can damage alfalfa crops."
  },
  {
    plant: "Cabbage",
    butterfly: "Cabbage White",
    plantImage: "images/cabbage.jpg",
    butterflyImage: "images/cabbage_white.jpg",
    desc: "Cabbage White butterflies lay eggs on cabbage and related plants. Gardeners often see their green caterpillars!",
    descPreK: "Its caterpillars are green, just like the cabbage they eat!",
    desc13: "Cabbage White butterflies lay their eggs on cabbage plants. Gardeners often find the green caterpillars on the leaves!",
    desc78: "Cabbage plants produce mustard oils that repel most insects. Cabbage White caterpillars can disarm this defense during digestion, which helps make them a common garden pest."
  },
  {
    plant: "Violet",
    butterfly: "Fritillary",
    plantImage: "images/violet.jpg",
    butterflyImage: "images/fritillary_violet.jpg",
    desc: "Fritillary butterflies depend on violets. Their orange wings with silver spots shimmer in the sunlight!",
    descPreK: "It has orange wings with shiny silver spots!",
    desc13: "Fritillary caterpillars eat violets. The butterflies have orange wings with silver spots that shine in the sun!",
    desc78: "Many fritillaries lay their eggs near violets rather than on them. The tiny caterpillars hatch in fall, wait out the winter, and begin feeding when violets sprout in spring."
  },
  {
    plant: "Sunflower",
    butterfly: "Silvery Checkerspot",
    plantImage: "images/sunflower.jpg",
    plantPosition: "50% 8%", // tall photo: keep the flower heads in frame, not the stems
    butterflyImage: "images/checkerspot_sunflower.jpg",
    desc: "Silvery Checkerspots use sunflowers and related plants. Their checkered wing pattern is a beautiful sight!",
    descPreK: "Look at its wings! They have a pattern like a checkerboard.",
    desc13: "Silvery Checkerspots lay their eggs on sunflowers and plants like them. Their wings have a checkered pattern!",
    desc78: "Silvery Checkerspots lay clusters of eggs on sunflowers and other plants in the aster family. The young caterpillars feed together in groups, sometimes stripping a leaf down to its veins."
  }
];

// ===== NAVIGATION =====
function goToSlide(num) {
  var prev = document.getElementById('slide-' + currentSlide);
  var next = document.getElementById('slide-' + num);
  if (!next) return;

  if (prev) {
    prev.classList.remove('active');
    prev.style.display = 'none';
    prev.style.opacity = '0';
  }

  currentSlide = num;
  next.style.display = 'flex';
  void next.offsetWidth;
  next.classList.add('active');
  next.style.opacity = '1';

  // Reaching a section's final slide counts that section as finished
  if (num === 15) completeSection('hostPlants');
  if (num === 19 || num === 27) completeSection('camouflage');
  if (num === 44) completeSection('moths');
  if (num === 57) completeSection('metamorphosis');
  if (num === 10) updateMeadowProgress();

  if (num === 12) {
    renderPlant();
  }
  if (num === 29) {
    updateHubVisited();
  }
  if (num === 40) {
    updateDiffVisited();
  }
}

// ===== MEADOW PROGRESS BAR =====
function completeSection(name) {
  completedSections.add(name);
  updateMeadowProgress();
}

// Stars already shown on the hub, so only newly earned ones get the pop animation
var meadowStarsShown = 0;

function updateMeadowProgress() {
  // Only draw while the hub is on screen, so the fill and star pop play when the student returns
  if (currentSlide !== 10) return;
  var done = MEADOW_SECTIONS.filter(function(name) { return completedSections.has(name); }).length;
  var total = MEADOW_SECTIONS.length;
  var fill = document.getElementById('meadow-progress-fill');
  var label = document.getElementById('meadow-progress-label');
  var bar = document.getElementById('meadow-progress');
  if (!fill || !label || !bar) return;
  fill.style.width = (done / total * 100) + '%';
  bar.querySelectorAll('.meadow-star').forEach(function(star, i) {
    var earned = i < done;
    var isNew = earned && i >= meadowStarsShown;
    if (!isNew) star.classList.toggle('earned', earned);
    if (isNew) {
      // light up and pop each new star once the growing fill reaches it
      setTimeout(function() {
        star.classList.add('earned', 'just-earned');
        setTimeout(function() { star.classList.remove('just-earned'); }, 900);
      }, 500 + (i - meadowStarsShown) * 250);
    }
  });
  meadowStarsShown = done;
  label.textContent = done === total
    ? '\u2605 ' + t('All 4 stars earned! Click the net to finish.') + ' \u2605'
    : '\u2605 ' + t('{done} / {total} stars earned').replace('{done}', done).replace('{total}', total);
  bar.setAttribute('aria-valuenow', done);
  bar.setAttribute('aria-valuetext', t('{done} of {total} stars earned').replace('{done}', done).replace('{total}', total));
}

// ===== HOST PLANTS LOGIC =====
function startHostPlants() {
  currentPlantIndex = 0;
  plantRevealed = false;
  goToSlide(12);
}

function renderPlant() {
  var plant = plants[currentPlantIndex];
  if (!plant) return;

  document.getElementById('plant-title').textContent = t(plant.plant);
  document.getElementById('plant-image').style.background = '#f5f5f5';
  document.getElementById('plant-image').innerHTML =
    '<img src="' + plant.plantImage + '" alt="' + t(plant.plant) + '" style="width: 100%; height: 100%; object-fit: cover; object-position: ' + (plant.plantPosition || 'center') + '; display: block;">' +
    '<span style="position:absolute;bottom:0.6rem;font-size:0.85rem;color:#935D3C;background:rgba(255,255,255,0.9);padding:0.25rem 0.75rem;border-radius:50px;font-weight:600;">' + t('Click the plant!') + '</span>';
  document.getElementById('plant-reveal').classList.remove('show');
  document.getElementById('plant-next-btn').style.display = 'none';
  document.getElementById('butterfly-name').textContent = '';
  document.getElementById('butterfly-desc').textContent = '';
  document.getElementById('butterfly-emoji').textContent = '';
  plantRevealed = false;

  var dotsHTML = '';
  for (var i = 0; i < plants.length; i++) {
    var cls = 'progress-dot';
    if (i < currentPlantIndex) cls += ' done';
    if (i === currentPlantIndex) cls += ' active';
    dotsHTML += '<div class="' + cls + '"></div>';
  }
  document.getElementById('plant-progress').innerHTML = dotsHTML;
}

function revealButterfly() {
  if (plantRevealed) return;
  plantRevealed = true;
  var plant = plants[currentPlantIndex];

  // Switch to butterfly+plant image
  document.getElementById('plant-image').innerHTML =
    '<img src="' + plant.butterflyImage + '" alt="' + t(plant.butterfly + ' on ' + plant.plant) + '" style="max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 12px;">';

  document.getElementById('butterfly-name').textContent = t(plant.butterfly + ' Butterfly');
  document.getElementById('butterfly-desc').textContent = t(plant[(GRADE_TEXT[selectedGrade] || {}).plantKey] || plant.desc);
  document.getElementById('butterfly-emoji').textContent = '';
  document.getElementById('plant-reveal').classList.add('show');
  document.getElementById('plant-next-btn').style.display = 'flex';
}

function nextPlant() {
  currentPlantIndex++;
  if (currentPlantIndex >= plants.length) {
    completeSection('hostPlants');
    goToSlide(10);
    currentPlantIndex = 0;
  } else {
    renderPlant();
  }
}

// ===== CAMOUFLAGE LOGIC (Original - Slide 17) =====
function camoCorrectClick(event) {
  event.stopPropagation();
  goToSlide(18);
}

function camoWrongClick(event) {
  if (event.target.closest('.camo-hidden-butterfly')) return;
  showError("Sorry, that's not the butterfly. Try again!", true);
}

// ===== CAMOUFLAGE LOGIC (Slide 21) =====
function camoCorrectClick21(event) {
  event.stopPropagation();
  wrongClicks21 = 0;
  goToSlide(22);
}

function camoWrongClick21(event) {
  if (event.target.closest('.camo-hidden-butterfly')) return;
  wrongClicks21++;
  if (wrongClicks21 >= 3) {
    document.getElementById('hidden-butterfly-21').classList.add('hint-outline');
  }
  showError("Sorry, that's not the butterfly. Try again!", true);
}

// ===== CAMOUFLAGE LOGIC (Slide 23) =====
function camoCorrectClick23(event) {
  event.stopPropagation();
  wrongClicks23 = 0;
  goToSlide(24);
}

function camoWrongClick23(event) {
  if (event.target.closest('.camo-hidden-butterfly')) return;
  wrongClicks23++;
  if (wrongClicks23 >= 3) {
    document.getElementById('hidden-butterfly-23').classList.add('hint-outline');
  }
  showError("Sorry, that's not the butterfly. Try again!", true);
}

// ===== CAMOUFLAGE LOGIC (Slide 25) =====
function camoCorrectClick25(event) {
  event.stopPropagation();
  wrongClicks25 = 0;
  goToSlide(26);
}

function camoWrongClick25(event) {
  if (event.target.closest('.camo-hidden-butterfly')) return;
  wrongClicks25++;
  if (wrongClicks25 >= 3) {
    document.getElementById('hidden-butterfly-25').classList.add('hint-outline');
  }
  showError("Sorry, that's not the butterfly. Try again!", true);
}

// ===== BUTTERFLY HUB LOGIC (Slide 29) =====
function visitButterfly(slideNum) {
  visitedButterflies.add(slideNum);
  goToSlide(slideNum);
}

function returnToHub(slideNum) {
  visitedButterflies.add(slideNum);
  if (visitedButterflies.size >= 6) {
    goToSlide(37);
  } else {
    goToSlide(29);
  }
}

function updateHubVisited() {
  [31, 32, 33, 34, 35, 36].forEach(function(num) {
    var btn = document.getElementById('hub-btn-' + num);
    if (btn && visitedButterflies.has(num)) {
      btn.classList.add('visited');
    }
  });
}

// ===== DIFFERENCES HUB LOGIC (Slide 40) =====
function visitDifference(slideNum) {
  visitedDifferences.add(slideNum);
  goToSlide(slideNum);
}

function returnToDiffHub(slideNum) {
  visitedDifferences.add(slideNum);
  goToSlide(40);
  updateDiffVisited();
}

function updateDiffVisited() {
  var map = { 41: 'antennae', 42: 'body', 43: 'wings' };
  [41, 42, 43].forEach(function(num) {
    var btn = document.getElementById('diff-btn-' + map[num]);
    if (btn && visitedDifferences.has(num)) {
      btn.classList.add('visited');
    }
  });
  if (visitedDifferences.size >= 3) {
    completeSection('moths');
    var completeBtn = document.getElementById('moth-complete-btn');
    if (completeBtn) completeBtn.style.display = 'inline-block';
  }
}

// ===== MATCHING GAME LOGIC (Slides 46-57) =====
function checkMatch(species, answer) {
  var correct = matchAnswers[species];
  var slideMap = {
    monarch:    { wrong: 47, right: 48 },
    tigerwing:  { wrong: 50, right: 51 },
    spicebush:  { wrong: 53, right: 54 },
    bluemorpho: { wrong: 56, right: 57 }
  };
  if (answer === correct) {
    goToSlide(slideMap[species].right);
  } else {
    goToSlide(slideMap[species].wrong);
  }
}

// ===== TRANSLATION =====
// Returns the text in the chosen language, or the English text if there is no translation.
function t(english) {
  var table = TRANSLATIONS[selectedLanguage];
  if (!table) return english;
  var key = english.replace(/\s+/g, ' ').trim().replace(/&amp;/g, '&');
  return Object.prototype.hasOwnProperty.call(table, key) ? table[key] : english;
}

// Translates an element and everything inside it. A sentence containing <strong> is
// translated as one piece so the word order can change.
function translateElement(el) {
  if (/^(script|style|svg)$/i.test(el.tagName)) return;
  ['alt', 'title', 'aria-label'].forEach(function(name) {
    if (el.hasAttribute(name)) el.setAttribute(name, t(el.getAttribute(name)));
  });
  var nodes = Array.from(el.childNodes);
  var hasText = nodes.some(function(n) { return n.nodeType === Node.TEXT_NODE && n.data.trim(); });
  var onlyStrong = Array.from(el.children).every(function(c) { return c.tagName === 'STRONG'; });
  if (hasText && onlyStrong) {
    var translated = t(el.innerHTML);
    if (translated !== el.innerHTML) el.innerHTML = translated;
    return;
  }
  nodes.forEach(function(n) {
    if (n.nodeType === Node.ELEMENT_NODE) translateElement(n);
    else if (n.nodeType === Node.TEXT_NODE && n.data.trim()) n.data = n.data.replace(n.data.trim(), function(s) { return t(s); });
  });
}

// ===== LANGUAGE POP-UP =====
function selectLanguage(language) {
  selectedLanguage = language;
  if (TRANSLATIONS[language]) {
    document.documentElement.lang = language;
    document.title = t(document.title);
    translateElement(document.body);
  }
  document.getElementById('language-modal').classList.remove('show');
  document.getElementById('grade-modal').classList.add('show');
  document.getElementById('grade-title').focus();
}

// ===== GRADE LEVEL POP-UP =====
// The main menu is inert (not clickable or focusable) until a grade is chosen.
function selectGrade(grade) {
  selectedGrade = grade;
  applyGradeText(grade);
  document.getElementById('grade-modal').classList.remove('show');
  var menu = document.getElementById('slide-1');
  menu.inert = false;
  menu.querySelector('.menu-buttons .btn').focus({ focusVisible: false });
}

// Swaps in the wording written for the chosen grade; grades without an entry keep the default.
// One-way: the grade can only be chosen once per page load.
function applyGradeText(grade) {
  var version = GRADE_TEXT[grade];
  if (!version) return;
  document.querySelectorAll('[' + version.attr + ']').forEach(function(el) {
    el.innerHTML = t(el.getAttribute(version.attr));
    if (grade === 'prek-k') el.classList.add('prek-text');
  });
  if (grade === 'prek-k') document.getElementById('butterfly-desc').classList.add('prek-text');
}

// ===== ERROR HANDLING =====
var errorStayOnScreen = false;

function showError(message, stayOnScreen) {
  errorStayOnScreen = !!stayOnScreen;
  document.getElementById('error-message').textContent = t(message || "It looks like you flew too far!");
  document.getElementById('error-modal').classList.add('show');
}

function closeError() {
  document.getElementById('error-modal').classList.remove('show');
  if (!errorStayOnScreen) {
    goToSlide(10);
  }
}

// ===== DISABLE ARROW KEYS =====
document.addEventListener('keydown', function(e) {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault();
  }
});

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('language-title').focus();
  document.querySelectorAll('.screen').forEach(function(el) {
    if (el.id !== 'slide-1') {
      el.classList.remove('active');
      el.style.display = 'none';
    }
  });
});

// ===== MEADOW BUTTERFLY FLIGHT =====
// Each butterfly on the meadow hub wanders to a new random offset and angle,
// with a random travel time and pause, so the motion never forms a pattern.
document.addEventListener('DOMContentLoaded', function() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var icons = document.querySelectorAll('#slide-10 .meadow-area:not(.area-net) .area-icon');
  function rand(min, max) { return min + Math.random() * (max - min); }
  icons.forEach(function(icon) {
    var tilt = parseFloat(getComputedStyle(icon.parentElement).getPropertyValue('--tilt')) || 0;
    function wander() {
      var travel = rand(1.6, 4.2);
      icon.style.transitionDuration = travel + 's';
      icon.style.transform = 'translate(' + rand(-22, 22).toFixed(1) + 'px, ' + rand(-18, 14).toFixed(1) + 'px) ' +
        'rotate(' + (tilt + rand(-12, 12)).toFixed(1) + 'deg)';
      setTimeout(wander, (travel + rand(0, 1.2)) * 1000);
    }
    setTimeout(wander, rand(0, 1500));
  });
});
