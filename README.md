
# Trademark Deadline Tracker

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat&logo=github&logoColor=white)

## 1. Project Overview

A web-based application designed to manage international
trademark deadlines efficiently.

This project was inspired by my professional experience
in international trademark management.

## 2. Project Objectives

- Simplify trademark deadline management.
- Automatically calculate remaining days.
- Highlight urgent deadlines.
- Improve data accessibility through a web interface.

## 3. Live Demo

[Launch Trademark Deadline Tracker](https://lee-jooyun.github.io/trademark-deadline-tracker/)

## 4. Key Features

- Add and delete trademark records
- Automatic D-Day calculation
- Color-coded deadline status
- Automatic deadline sorting
- Persistent data storage using LocalStorage
- Responsive web design

## 5. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic |
| LocalStorage | Browser-based data storage |
| GitHub Pages | Web deployment |

## 6. Key Functions

### Deadline Status

```javascript
function getStatus(days) {
    if (days <= 7) {
        return "urgent";
    } else if (days <= 30) {
        return "warning";
    } else {
        return "normal";
    }
}
```

This function classifies deadlines according to urgency.

### Data Storage

```javascript
function saveTrademarks() {
    localStorage.setItem(
        "trademarks",
        JSON.stringify(trademarks)
    );
}
```

This function saves trademark records in the browser.

### Automatic Sorting

```javascript
trademarks.sort(function(a, b) {
    return a.deadline.localeCompare(b.deadline);
});
```

This code sorts trademark records by deadline.

## 7. Code Improvements

- Separated application logic into reusable functions.
- Added persistent data storage.
- Implemented automatic deadline sorting.
- Improved code readability through comments.
- Used textContent to display user input safely.

## 8. Design Principles

- Visual hierarchy
- Consistent typography and colors
- Responsive layout
- Color-coded deadline indicators

## 9. My Role

- Project planning
- Web interface design
- JavaScript implementation
- Code improvement and documentation
- GitHub Pages deployment

## 10. Project Results

Developed and deployed a functional trademark deadline
tracking application with automatic deadline calculation,
sorting, and browser-based data storage.

## 11. Limitations

- Data is stored locally in the user's browser.
- Data is not synchronized across devices.
- The application tracks user-entered deadlines and does
  not independently determine statutory deadlines.
- This project is intended for educational purposes.

## 12. Author

Jooyun Lee

Law and Artificial Intelligence
