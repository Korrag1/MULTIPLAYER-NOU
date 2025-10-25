// Game data
const gameData = {
  "moduri_joc": [
    {
      "id": "rapid",
      "nume": "Joc Rapid",
      "descriere": "50 secunde per întrebare",
      "icon": "⚡"
    },
    {
      "id": "normal", 
      "nume": "Joc Normal",
      "descriere": "80 secunde per întrebare",
      "icon": "⏰"
    }
  ],
  "materii": [
    {
      "categorie": "Drept Civil",
      "icon": "⚖️",
      "subcategorii": [
        "Obligații",
        "Succesiuni", 
        "Contracte Speciale",
        "Teoria Generală",
        "Drepturi Reale",
        "Persoanele",
        "Dreptul Familiei"
      ]
    },
    {
      "categorie": "Procedură Civilă",
      "icon": "📋",
      "subcategorii": [
        "Partea Generală",
        "Partea Specială"
      ]
    },
    {
      "categorie": "Drept Penal", 
      "icon": "🏛️",
      "subcategorii": [
        "Partea Generală",
        "Partea Specială"
      ]
    },
    {
      "categorie": "Procedură Penală",
      "icon": "⚖️",
      "subcategorii": [
        "Partea Generală", 
        "Partea Specială"
      ]
    },
    {
      "categorie": "Materii Speciale",
      "icon": "🎓",
      "subcategorii": [
        "Legislație Notarială",
        "OEPA", 
        "Drept Constituțional",
        "Drept Administrativ"
      ]
    },
    {
      "categorie": "Materii Avansate",
      "icon": "🚀",
      "subcategorii": [
        "Teoria Smecheriei",
        "Teoria Golăniei"
      ]
    }
  ]
};

// Application state
let selectedSubjects = new Set();
let selectedGameMode = 'rapid';

// DOM elements
const categoriesContainer = document.getElementById('categoriesContainer');
const selectedCountElement = document.getElementById('selectedCount');
const selectAllBtn = document.getElementById('selectAllBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const startGameBtn = document.getElementById('startGameBtn');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeCategories();
    initializeEventListeners();
    updateUI();
});

// Initialize categories
function initializeCategories() {
    categoriesContainer.innerHTML = '';
    
    gameData.materii.forEach((category, index) => {
        const categoryCard = createCategoryCard(category, index);
        categoriesContainer.appendChild(categoryCard);
    });
}

// Create category card
function createCategoryCard(category, index) {
    const card = document.createElement('div');
    card.className = 'category-card';
    card.setAttribute('data-category', category.categorie);
    
    // Create unique ID for each category
    const categoryId = `category-${index}`;
    
    card.innerHTML = `
        <div class="category-header" onclick="toggleCategory('${categoryId}')" tabindex="0" role="button" aria-expanded="false">
            <div class="category-info">
                <span class="icon">${category.icon}</span>
                <h3>${category.categorie}</h3>
            </div>
            <span class="category-toggle">▼</span>
        </div>
        <div class="category-subjects" id="${categoryId}">
            <div class="subjects-grid">
                ${category.subcategorii.map(subject => createSubjectChip(subject, category.categorie)).join('')}
            </div>
        </div>
    `;
    
    return card;
}

// Create subject chip
function createSubjectChip(subject, category) {
    const subjectId = `${category}-${subject}`.replace(/\s+/g, '-').toLowerCase();
    return `
        <div class="subject-chip" data-subject="${subjectId}" onclick="toggleSubject('${subjectId}', '${subject}')">
            <span class="checkmark">✓</span>
            <span class="subject-name">${subject}</span>
        </div>
    `;
}

// Initialize event listeners
function initializeEventListeners() {
    // Game mode selection
    const gameModeInputs = document.querySelectorAll('input[name="gameMode"]');
    gameModeInputs.forEach(input => {
        input.addEventListener('change', function() {
            selectedGameMode = this.value;
            console.log('Selected game mode:', selectedGameMode);
        });
    });
    
    // Select all button
    selectAllBtn.addEventListener('click', selectAllSubjects);
    
    // Clear all button
    clearAllBtn.addEventListener('click', clearAllSubjects);
    
    // Start game button
    startGameBtn.addEventListener('click', startGame);
    
    // Keyboard navigation for category headers
    document.addEventListener('keydown', function(e) {
        if (e.target.classList.contains('category-header') && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            e.target.click();
        }
    });
}

// Toggle category expansion
function toggleCategory(categoryId) {
    const categoryElement = document.getElementById(categoryId);
    const categoryCard = categoryElement.closest('.category-card');
    const header = categoryCard.querySelector('.category-header');
    
    categoryCard.classList.toggle('expanded');
    
    const isExpanded = categoryCard.classList.contains('expanded');
    header.setAttribute('aria-expanded', isExpanded);
    
    // Add slight delay for smoother animation
    if (isExpanded) {
        setTimeout(() => {
            categoryElement.style.maxHeight = categoryElement.scrollHeight + 'px';
        }, 10);
    }
}

// Toggle subject selection
function toggleSubject(subjectId, subjectName) {
    const subjectChip = document.querySelector(`[data-subject="${subjectId}"]`);
    
    if (selectedSubjects.has(subjectId)) {
        selectedSubjects.delete(subjectId);
        subjectChip.classList.remove('selected');
    } else {
        selectedSubjects.add(subjectId);
        subjectChip.classList.add('selected');
    }
    
    updateUI();
    
    // Add haptic feedback simulation
    subjectChip.style.transform = 'scale(0.95)';
    setTimeout(() => {
        subjectChip.style.transform = '';
    }, 150);
}

// Select all subjects
function selectAllSubjects() {
    const allSubjectChips = document.querySelectorAll('.subject-chip');
    
    // Expand all categories first
    const allCategories = document.querySelectorAll('.category-card');
    allCategories.forEach(category => {
        if (!category.classList.contains('expanded')) {
            category.classList.add('expanded');
            const header = category.querySelector('.category-header');
            header.setAttribute('aria-expanded', 'true');
            const categorySubjects = category.querySelector('.category-subjects');
            categorySubjects.style.maxHeight = categorySubjects.scrollHeight + 'px';
        }
    });
    
    // Select all subjects
    allSubjectChips.forEach(chip => {
        const subjectId = chip.getAttribute('data-subject');
        selectedSubjects.add(subjectId);
        chip.classList.add('selected');
    });
    
    updateUI();
    
    // Visual feedback
    selectAllBtn.textContent = 'Toate selectate ✓';
    setTimeout(() => {
        selectAllBtn.textContent = 'Toate materiile';
    }, 1500);
}

// Clear all subjects
function clearAllSubjects() {
    selectedSubjects.clear();
    
    const allSubjectChips = document.querySelectorAll('.subject-chip');
    allSubjectChips.forEach(chip => {
        chip.classList.remove('selected');
    });
    
    updateUI();
    
    // Visual feedback
    clearAllBtn.textContent = 'Șters ✓';
    setTimeout(() => {
        clearAllBtn.textContent = 'Șterge tot';
    }, 1500);
}

// Update UI elements
function updateUI() {
    updateSelectedCount();
    updateStartButton();
    updateControlButtons();
}

// Update selected count
function updateSelectedCount() {
    const count = selectedSubjects.size;
    selectedCountElement.textContent = count;
    
    // Add animation to counter
    selectedCountElement.style.transform = 'scale(1.1)';
    selectedCountElement.style.transition = 'transform 0.2s ease';
    setTimeout(() => {
        selectedCountElement.style.transform = 'scale(1)';
    }, 200);
}

// Update start button state
function updateStartButton() {
    const hasSelection = selectedSubjects.size > 0;
    startGameBtn.disabled = !hasSelection;
    
    if (hasSelection) {
        startGameBtn.textContent = `🚀 Începe Jocul (${selectedSubjects.size} materii)`;
        startGameBtn.classList.remove('btn--primary');
        startGameBtn.classList.add('btn--success');
    } else {
        startGameBtn.textContent = '🚀 Începe Jocul';
        startGameBtn.classList.add('btn--primary');
        startGameBtn.classList.remove('btn--success');
    }
}

// Update control buttons
function updateControlButtons() {
    const totalSubjects = document.querySelectorAll('.subject-chip').length;
    const allSelected = selectedSubjects.size === totalSubjects;
    const noneSelected = selectedSubjects.size === 0;
    
    selectAllBtn.style.opacity = allSelected ? '0.6' : '1';
    clearAllBtn.style.opacity = noneSelected ? '0.6' : '1';
}

// Start game
function startGame() {
    if (selectedSubjects.size === 0) {
        return;
    }
    
    // Get selected subjects as array
    const selectedSubjectsArray = Array.from(selectedSubjects);
    
    // Prepare game configuration
    const gameConfig = {
        gameMode: selectedGameMode,
        subjects: selectedSubjectsArray,
        totalSubjects: selectedSubjects.size
    };
    
    // Show loading state
    startGameBtn.textContent = '🎮 Se încarcă...';
    startGameBtn.disabled = true;
    document.body.classList.add('loading');
    
    // Simulate game start
    setTimeout(() => {
        console.log('Starting game with configuration:', gameConfig);
        
        // Show success message
        startGameBtn.textContent = '✅ Joc pornit!';
        startGameBtn.style.backgroundColor = 'var(--color-success)';
        
        // In a real app, this would redirect to the game
        alert(`Joc pornit!\n\nMod: ${selectedGameMode === 'rapid' ? 'Rapid (50s)' : 'Normal (80s)'}\nMaterii: ${selectedSubjects.size}\n\nÎn aplicația reală, ai fi redirectat către joc.`);
        
        // Reset UI
        setTimeout(() => {
            document.body.classList.remove('loading');
            updateStartButton();
        }, 2000);
        
    }, 1500);
}

// Add smooth scrolling for better UX
function smoothScrollToElement(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
    });
}

// Add touch feedback for mobile
document.addEventListener('touchstart', function(e) {
    if (e.target.classList.contains('subject-chip') || 
        e.target.classList.contains('category-header') ||
        e.target.classList.contains('btn')) {
        e.target.style.opacity = '0.7';
    }
});

document.addEventListener('touchend', function(e) {
    if (e.target.classList.contains('subject-chip') || 
        e.target.classList.contains('category-header') ||
        e.target.classList.contains('btn')) {
        setTimeout(() => {
            e.target.style.opacity = '';
        }, 150);
    }
});

// Performance optimization: debounce rapid selections
let updateTimeout;
function debouncedUpdate() {
    clearTimeout(updateTimeout);
    updateTimeout = setTimeout(updateUI, 100);
}

// Add some easter eggs for the special subjects
document.addEventListener('click', function(e) {
    if (e.target.closest('.subject-chip')) {
        const subjectName = e.target.closest('.subject-chip').querySelector('.subject-name').textContent;
        
        if (subjectName === 'Teoria Smecheriei' && selectedSubjects.has(e.target.closest('.subject-chip').getAttribute('data-subject'))) {
            console.log('🕴️ Smecher level activated!');
        }
        
        if (subjectName === 'Teoria Golăniei' && selectedSubjects.has(e.target.closest('.subject-chip').getAttribute('data-subject'))) {
            console.log('😎 Golănache mode on!');
        }
    }
});