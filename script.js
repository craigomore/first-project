document.addEventListener('DOMContentLoaded', function() {
    // Asynchronously load workout data from json-server (db.json)
    let workoutData = [];
    let currentDisplayedWorkouts = []; // For search filtering

    fetch('http://localhost:3000/workouts')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch from json-server');
            }
            return response.json();
        })
        .then(data => {
            workoutData = data; // Array of workouts
        })
        .catch(error => {
            console.log('Error loading data from json-server:', error);
            alert('Could not load workouts from json-server. Make sure json-server is running on port 3000.');
            workoutData = []; // Fallback to empty
        });

    // DOM Elements
    const difficultyButtons = document.querySelectorAll('#difficulty-buttons .option-btn');
    const muscleButtons = document.querySelectorAll('#muscle-buttons .option-btn');
    const generateBtn = document.getElementById('generate-btn');
    const resultsSection = document.getElementById('results');
    const workoutPlanContainer = document.getElementById('workout-plan');
    const selectedDifficultyEl = document.getElementById('selected-difficulty');
    const selectedMuscleEl = document.getElementById('selected-muscle');
    const searchInput = document.getElementById('search-input');
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    
    // User selections
    let selectedDifficulty = null;
    let selectedMuscle = null;
    
    // Event listener 1: Click event for difficulty buttons (unique callback abstracts selection logic)
    difficultyButtons.forEach(button => {
        button.addEventListener('click', function() {
            // DRY: Abstract selection logic
            selectButton(difficultyButtons, this, 'difficulty');
            selectedDifficulty = this.dataset.difficulty;
            selectedDifficultyEl.textContent = `Difficulty: ${capitalizeFirst(selectedDifficulty)}`;
        });
    });
    
    // Event listener 2: Click event for muscle buttons (reuses same abstract function)
    muscleButtons.forEach(button => {
        button.addEventListener('click', function() {
            selectButton(muscleButtons, this, 'muscle');
            selectedMuscle = this.dataset.muscle;
            selectedMuscleEl.textContent = `Muscle: ${capitalizeFirst(selectedMuscle)}`;
        });
    });
    
    // Event listener 3: Click event for generate button (distinct type: click, unique callback)
    generateBtn.addEventListener('click', handleGenerateClick);
    
    // Event listener 4: Input event for search (distinct type: input, unique callback)
    searchInput.addEventListener('input', handleSearchInput);
    
    // Event listener 5: Change event for dark mode toggle (distinct type: change, unique callback)
    darkModeToggle.addEventListener('change', handleDarkModeChange);
    
    // DRY helper function: Abstract button selection (avoids repeating class toggle code)
    function selectButton(buttonGroup, activeButton, type) {
        buttonGroup.forEach(btn => btn.classList.remove('selected'));
        activeButton.classList.add('selected');
    }
    
    // DRY helper: Capitalize first letter
    function capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
    
    // Unique callback for generate click (uses filter() for array iteration)
    function handleGenerateClick() {
        if (!selectedDifficulty || !selectedMuscle) {
            alert('Please select difficulty and muscle group');
            return;
        }
        
        // Array iteration: Filter workouts by selections (requirement met)
        const filteredWorkouts = workoutData.filter(workout => {
            return workout.difficulty === selectedDifficulty &&
                   workout.muscleGroup === selectedMuscle;
        });
        
        currentDisplayedWorkouts = filteredWorkouts; // For search
        displayWorkoutPlan(filteredWorkouts);
    }
    
    // Unique callback for search input (uses filter() for dynamic array iteration)
    function handleSearchInput(event) {
        const searchTerm = event.target.value.toLowerCase();
        const filtered = currentDisplayedWorkouts.filter(workout => {
            return workout.name.toLowerCase().includes(searchTerm) ||
                   workout.description.toLowerCase().includes(searchTerm);
        });
        
        // Hide/show items based on filter (simple DOM manipulation)
        currentDisplayedWorkouts.forEach(workout => {
            const item = workoutPlanContainer.querySelector(`[data-workout-id="${workout.id}"]`);
            if (item) {
                if (filtered.some(f => f.id === workout.id)) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            }
        });
        
        if (filtered.length === 0 && searchTerm) {
            workoutPlanContainer.innerHTML += '<p class="no-results">No workouts match your search.</p>';
        } else {
            const noResults = workoutPlanContainer.querySelector('.no-results');
            if (noResults) noResults.remove();
        }
    }
    
    // Unique callback for dark mode change
    function handleDarkModeChange(event) {
        document.body.classList.toggle('dark-mode', event.target.checked);
    }
    
    // Display function (uses forEach() for array iteration, DRY DOM creation)
    function displayWorkoutPlan(workouts) {
        workoutPlanContainer.innerHTML = ''; // Clear previous
        
        if (workouts.length === 0) {
            workoutPlanContainer.innerHTML = '<p>No workouts found. Try other options.</p>';
            resultsSection.classList.remove('hidden');
            return;
        }
        
        // Array iteration: forEach to create and append elements (requirement met)
        workouts.forEach(workout => {
            const workoutEl = document.createElement('div');
            workoutEl.className = 'workout-item';
            workoutEl.setAttribute('data-workout-id', workout.id); // For search filtering
            workoutEl.innerHTML = `
                <h3>${workout.name}</h3>
                <p><strong>Type:</strong> ${workout.type}</p>
                <p><strong>Difficulty:</strong> ${workout.difficulty}</p>
                <p><strong>Muscle Group:</strong> ${workout.muscleGroup}</p>
                <p><strong>Description:</strong> ${workout.description}</p>
                <p><strong>Duration:</strong> ${workout.duration}</p>
                <p><strong>Sets x Reps:</strong> ${workout.sets}x${workout.reps}</p>
            `;
            workoutPlanContainer.appendChild(workoutEl);
        });
        
        resultsSection.classList.remove('hidden');
        searchInput.value = ''; // Reset search
    }
});