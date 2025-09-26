# Omore's Workout Plan Generator

A simple web application that generates a custom workout plan based on user-selected difficulty level and muscle group. The app fetches workout data from a local json-server and supports dark mode and search filtering.

# Features

Select difficulty level (Beginner / Intermediate)

Choose target muscle group (Chest, Back, Legs, Arms, Core)

Fetch workouts dynamically from json-server

Search workouts by name or description

Toggle dark mode for better user experience

Responsive and clean UI built with HTML + CSS + JavaScript

# Tech Stack

Frontend: HTML, CSS, JavaScript

Backend (mock API): json-server

Data Source: db.json

📂 File Structure
├── index.html        # Main HTML file
├── styles.css        # Styling (light & dark mode)
├── script.js         # App logic (fetch, filter, search, dark mode)
├── db.json           # Workout dataset (used by json-server)

# Installation & Setup

Clone the repository

git clone https://github.com/craigomore/first-project
cd workout-plan-generator


Install json-server (if not already installed)

npm install -g json-server


Start the JSON server

json-server --watch db.json --port 3000


The workouts will be served at:
http://localhost:3000/workouts

Open the app
Simply open index.html in your browser.

# Usage

Select a difficulty level (Beginner / Intermediate)

Choose a muscle group

Click "Generate Workout Plan"

Browse the generated workouts

Use the search bar to filter workouts by name or description

Toggle dark mode using the checkbox at the top


# Future Improvements

Add Advanced difficulty level

Include timer functionality for exercises

Save user workout history

Add support for custom workout creation

# Author

Created by Omore ✨