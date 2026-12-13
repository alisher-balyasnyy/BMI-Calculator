# BMI Calculator
- **Student:** Balyasnyy Alisher
- **Group:** Se-2510

## 1. Introduction

The BMI Calculator is a web application created using Node.js and Express.js.

The main purpose of this project is to calculate Body Mass Index (BMI) based on the user's weight and height.

The user enters their weight in kilograms and height in centimeters. The application calculates BMI, determines the user's weight category, and displays the result on a separate page.

## 2. Technologies Used

The following technologies were used in this project:

- **Node.js** – JavaScript runtime environment.
- **Express.js** – framework used to create the server and handle HTTP requests.
- **HTML** – used to create the web pages and input form.
- **CSS** – used to style the application and make it responsive.
- **JavaScript** – used for BMI calculation, validation, and displaying results.

## 3. Requirements

To run this project, you need:

- Node.js installed on your computer.
- npm (Node Package Manager).
- A web browser.
- A code editor (for example, Visual Studio Code).

## 4. Project Structure

The project has the following structure:

```text
BMI-Calculator/
│
├── public/
│   ├── index.html
│   ├── result.html
│   └── style.css
│
├── server.js
├── package.json
└── package-lock.json
```

**File descriptions:**

- `server.js` – contains the Express server, input validation, BMI calculation, and category logic.
- `index.html` – contains the form where users enter their weight and height.
- `result.html` – displays the calculated BMI and category.
- `style.css` – contains the styles for the application.
- `package.json` – contains project information and dependencies.

## Project Features

The application includes the following features:

- Weight and height input form.
- BMI calculation.
- Server-side input validation.
- Four BMI categories.
- Separate result page.
- Different colors for each BMI category.
- Responsive design for different screen sizes.

## 5. Project Development

### Step 1. Project Initialization

First, I created a Node.js project using the following command:

```bash
npm init -y
```

This command created the `package.json` file.

After that, I installed Express.js:

```bash
npm install express
```

Express.js is used to create and manage the web server.

**Screenshot: Project Initialization**

![alt text](screenshots/image.png)

### Step 2. Creating the Express Server

I created the `server.js` file and imported Express.js.

Then, I created an Express application and defined port 3000.

```javascript
const express = require('express');
const app = express();
const PORT = 3000;
```

I also added middleware to serve static files and read form data:

```javascript
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
```

The static middleware allows the server to serve HTML and CSS files from the `public` folder.

The `express.urlencoded()` middleware allows the server to read data submitted through the HTML form.

**Screenshot: Express Server Setup**

![Screenshot](screenshots/image-1.png)
![Screenshot](screenshots/image-2.png)

### Step 3. Creating the HTML Form

I created `index.html` inside the `public` folder.

The page contains two input fields:

- Weight (kg)
- Height (cm)

The form uses the POST method and sends data to `/calculate-bmi`.

```html
<form action="/calculate-bmi" method="POST">
```

I also added the `required` attribute to the input fields to prevent users from submitting an empty form.

**Screenshot: BMI Calculator Form**

![Screenshot](screenshots/image-3.png)
![Screenshot](screenshots/image-4.png)

### Step 4. CSS Styling

I created `style.css` to improve the appearance of the application.

I used CSS to:

- Center the calculator on the page.
- Create a simple card layout.
- Style input fields and buttons.
- Add colors and spacing.
- Make the page responsive.

**Screenshot: CSS Styling**

![Screenshot](screenshots/image-5.png)
![Screenshot](screenshots/image-6.png)
![Screenshot](screenshots/image-7.png)

### Step 5. Handling Form Submission

In `server.js`, I created a POST route:

```javascript
app.post('/calculate-bmi', (req, res) => {
```

This route receives the user's weight and height from the HTML form.

I used `req.body` to access the submitted values.

```javascript
const weight = Number(req.body.weight);
const height = Number(req.body.height);
```

The `Number()` function converts the form values into numbers.

The GET request is used to open the main page of the application.

The POST request is used to send the user's weight and height to the server for BMI calculation.

### Step 6. Input Validation

Before calculating BMI, I added server-side validation.

The application checks:

- Both fields are filled in.
- Values are finite numbers.
- Weight and height are greater than zero.

Example:

```javascript
if (req.body.weight === '' || req.body.height === '') {
    return res.send('Please enter both weight and height.');
}

if (!Number.isFinite(weight) || !Number.isFinite(height)) {
    return res.send('Values must be finite numbers.');
}

if (weight <= 0 || height <= 0) {
    return res.send('Weight and height must be positive numbers.');
}
```

These checks help prevent invalid input from being used in the calculation.

**Screenshot: Input Validation**

![Screenshot](screenshots/image-8.png)
![Screenshot](screenshots/image-9.png)

### Step 7. BMI Calculation

After validation, the application calculates BMI.

The formula is:

```text
BMI = weight / (height * height)
```

Because the user enters height in centimeters, I first convert it into meters.

```javascript
const heightInMeters = height / 100;
const bmi = weight / (heightInMeters * heightInMeters);
```

The result is displayed with two decimal places using `toFixed(2)`.

**Screenshot: BMI Calculation**

![Screenshot](screenshots/image-10.png)

### Step 8. Determining BMI Category

After calculating BMI, the application determines the user's weight category.

I used conditional statements (`if`, `else if`, and `else`).

```javascript
let category;

if (bmi < 18.5) {
    category = 'Underweight';
}
else if (bmi < 25) {
    category = 'Normal weight';
}
else if (bmi < 30) {
    category = 'Overweight';
}
else {
    category = 'Obesity';
}
```

The application uses four categories:

| BMI | Category |
|---|---|
| Below 18.5 | Underweight |
| 18.5 to below 25 | Normal weight |
| 25 to below 30 | Overweight |
| 30 and above | Obesity |

**Screenshot: BMI Categories**

![Screenshot](screenshots/image-11.png)
![Screenshot](screenshots/image-12.png)
![Screenshot](screenshots/image-13.png)

### Step 9. Displaying the Result

After the calculation, the server redirects the user to `result.html`.

I used `res.redirect()` to send the BMI and category through URL query parameters.

```javascript
res.redirect(`/result.html?bmi=${bmi.toFixed(2)}&category=${encodeURIComponent(category)}`);
```

In `result.html`, I used `URLSearchParams` to get the values from the URL.

```javascript
const params = new URLSearchParams(window.location.search);

const bmi = params.get('bmi');
const category = params.get('category');
```

Then, I displayed the BMI and category on the page.

**Screenshot: BMI Result Page**

![Screenshot](screenshots/image-14.png)
![Screenshot](screenshots/image-15.png)
### Step 10. Color-Coded Results

I added different colors for each BMI category using CSS classes.

- Underweight – Blue
- Normal weight – Green
- Overweight – Yellow
- Obesity – Red

JavaScript checks the category and adds the corresponding CSS class.

This makes the result easier to understand.

**Screenshot: Color-Coded BMI Results**

![Screenshot](screenshots/image-16.png)
![Screenshot](screenshots/image-17.png)
### Step 11. Responsive Design

I tested the application on different screen sizes using the browser's responsive design mode.

I checked the following devices:

- iPhone 16 Pro Max
- Samsung Galaxy A55
- iPhone 16

The form and result page fit the screen sizes correctly. The input fields and buttons were visible, and there was no horizontal scrolling.

**Screenshots: Responsive Design Testing**

![Screenshot](screenshots/image-21.png)

## 6. Testing

I tested the application with different input values to check the calculation and validation.

| Test | Weight (kg) | Height (cm) | Expected result |
|---|---:|---:|---|
| 1 | 73 | 178 | Normal weight |
| 2 | 50 | 180 | Underweight |
| 3 | 85 | 170 | Overweight |
| 4 | 100 | 170 | Obesity |
| 5 | Empty | 170 | Validation error |
| 6 | 70 | Empty | Validation error |
| 7 | 0 | 170 | Validation error |
| 8 | 70 | -170 | Validation error |

The tests helped me check that the BMI calculation, category selection, and input validation work correctly.

**Screenshot: Testing Results**

![alt text](<screenshots/Снимок экрана 2026-12-13 213023.png>)

![alt text](<screenshots/Снимок экрана 2026-12-13 213029.png>)

## 7. How to Run the Project

To run the application locally, follow these steps.

**Step 1.** Clone the repository:

```bash
git clone https://github.com/alisher-balyasnyy/BMI-Calculator.git
```

**Step 2.** Open the project folder:

```bash
cd BMI-Calculator
```

**Step 3.** Install dependencies:

```bash
npm install
```

**Step 4.** Start the server:

```bash
node server.js
```

**Step 5.** Open the following address in your browser:

```text
http://localhost:3000
```

## 8. Conclusion

During this project, I learned how to create a simple web application using Node.js and Express.js.

I practiced creating an Express server, working with GET and POST requests, using middleware, receiving form data, validating user input, and calculating BMI.

I also learned how to display results on a separate HTML page and use JavaScript with CSS to change the appearance of the result.

Finally, I tested the application on different screen sizes and checked different input scenarios.

The project helped me understand how the frontend and backend work together in a web application.

## GitHub Repository

Source code and project files are available here:

## GitHub Repository

[GitHub Repository](https://github.com/alisher-balyasnyy/BMI-Calculator.git)

## 10. Author

**Project:** BMI Calculator  
**Technology:** Node.js, Express.js, HTML, CSS, JavaScript
