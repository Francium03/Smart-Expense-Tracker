# Node.js & Express Learning Note
---
## Express
Express is a framework built on top of Node.js.

### Why do we use Express?
- Makes server creation easy.
- Handles routing.
- Supports middleware.
- Can render dynamic pages.
---

## Route
A route tells Express what to do when a user visits a URL.
Example:
```javascript
app.get("/", (req, res) => {
    res.render("home");
});
```
---

## app.listen()
Starts the server.
Example:
```javascript
app.listen(PORT);
```
---

## res.send()
Sends data directly to the browser.
---

## res.render()
Renders an EJS file from the views folder.

## Partials
Partial folder is created inside which footer, header and navbar files are present.
Bacause of this folder, we do not have to write the codes of navbar, header and footer for every web pages(since all web pages have these 3 sections).

## Partials/navbar
<%- include("partials/navbar") %> This line of the code is used to EJS code that basically means 'go to the partials folder and then go to navbar and paste the content of the navbar here'.

## Work flow so far
   Browser
       │
       ▼
   server.js
       │
       ▼
   home.ejs
       │
       ▼
   include navbar.ejs
       │
       ▼
   Browser receives HTML
       │
       ▼
   Browser asks for style.css
       │
       ▼
   Express sends style.css
       │
       ▼
   Beautiful webpage

# MongoDB & Mongoose

## MongoDB

MongoDB is a NoSQL database.

It stores data in:
- Database
- Collections
- Documents

Example:

Database
    expenseTracker

Collection
    users

Document

{
    fullName: "Shraddha Singh",
    email: "abc@gmail.com",
    password: "12345"
}

## Mongoose

Mongoose is an ODM (Object Data Modeling) library.

It connects Node.js with MongoDB.

Installation

npm install mongoose

Import

const mongoose = require("mongoose");

## Schema

Schema defines how documents will look.

Example

const userSchema = new mongoose.Schema({
    fullName: String,
    email: String,
    password: String
});

## Model

Model is used to interact with the database.

Example

const User = mongoose.model("User", userSchema);

## Saving Data

const user = new User({
    fullName,
    email,
    password
});

await user.save();

## Connection

mongoose.connect(MONGO_URI)

## Project Flow

   Signup Form
         ↓
   POST /signup
         ↓
   Express Route
         ↓
   User Model
         ↓
   MongoDB

# Learning Notes - Day 4

## 1. What is a Session?

A session allows the server to remember a user after they log in.

Without sessions:

Login
→ Dashboard
→ Refresh
→ Server forgets the user

With sessions:

Login
→ Session Created
→ Browser stores Session ID
→ Every request sends Session ID
→ Server recognizes the logged-in user

----------------------------------------------------

## 2. express-session

Package:

npm install express-session

Import:

const session = require("express-session");

Configuration:

app.use(
    session({
        secret: "expenseTrackerSecret",
        resave: false,
        saveUninitialized: false
    })
);

----------------------------------------------------

## 3. Session Configuration

secret
- Used to sign the session cookie.
- Prevents session tampering.

resave: false
- Don't save the session again if nothing changed.

saveUninitialized: false
- Don't create an empty session until needed.

----------------------------------------------------

## 4. Creating a Session

After successful login:

req.session.user = {
    id: user._id,
    fullName: user.fullName,
    email: user.email
};

This stores user information in the session.

----------------------------------------------------

## 5. Accessing Session Data

Session data can be accessed anywhere using:

req.session.user

Example:

console.log(req.session.user);

----------------------------------------------------

## 6. Route Protection

Checking if user is logged in:

if (!req.session.user) {
    return res.redirect("/login");
}

Only authenticated users can access protected routes.

----------------------------------------------------

## 7. Logout

Destroy session:

req.session.destroy((err) => {

    if (err) {
        return res.send("Error logging out");
    }

    res.redirect("/login");

});

After logout:
- Session is deleted.
- User is redirected to login page.
- Protected pages cannot be accessed.

----------------------------------------------------

## 8. Button vs Link

This does NOT navigate:

<button>Logout</button>

Because buttons don't have a destination.

Navigation should be done using:

<a href="/logout">Logout</a>

OR

<button onclick="window.location.href='/logout'">
    Logout
</button>

----------------------------------------------------


# Learning Notes - Day 5

--------------------------------------------------
1. What is bcrypt?
--------------------------------------------------

bcrypt is a password hashing library.

Purpose:
- Encrypt passwords before storing them.
- Protect user credentials.

Install:

npm install bcrypt

Import:

const bcrypt = require("bcrypt");

--------------------------------------------------
2. Hashing Passwords
--------------------------------------------------

Hash Password:

const hashedPassword = await bcrypt.hash(password, 10);

10 = Salt Rounds

Higher value:
- More secure
- Slightly slower

Store:

password: hashedPassword

instead of

password: "123456"

--------------------------------------------------
3. Comparing Passwords
--------------------------------------------------

During Login:

const isMatch = await bcrypt.compare(
    password,
    user.password
);

Returns:

true

or

false

Never compare hashed passwords using == or ===.

--------------------------------------------------
4. Transaction Model
--------------------------------------------------

Transaction Schema:

- user
- type
- title
- amount
- category
- date

Purpose:

One user can own many transactions.

Relationship:

User
│
├── Salary
├── Shopping
├── Food

--------------------------------------------------
5. Finding User Transactions
--------------------------------------------------

Transaction.find({

    user: req.session.user.id

})

Meaning:

Fetch only the logged-in user's transactions.

--------------------------------------------------
6. Calculating Dashboard Values
--------------------------------------------------

Variables:

let totalIncome = 0;

let totalExpense = 0;

Loop:

transactions.forEach(transaction => {

    if(transaction.type==="Income")
        totalIncome += transaction.amount;

    else
        totalExpense += transaction.amount;

});

Balance:

const currentBalance =
totalIncome - totalExpense;

--------------------------------------------------
7. Passing Data to EJS
--------------------------------------------------

res.render("dashboard",{

    transactions,

    totalIncome,

    totalExpense,

    currentBalance

});

EJS receives all variables.

--------------------------------------------------
8. Displaying Dynamic Data
--------------------------------------------------

EJS Loop:

<% transactions.forEach(transaction=>{ %>

...

<% }) %>

Display Value:

<%= transaction.title %>

Difference:

<% %>

Runs JavaScript

<%= %>

Displays JavaScript value.

--------------------------------------------------
9. Dynamic Dashboard
--------------------------------------------------

Before:

₹25000

Static

After:

Current Balance

↓

Calculated from MongoDB

↓

Automatically updates after every transaction.

--------------------------------------------------
10. Data Flow

User

↓

Income/Expense Form

↓

POST Request

↓

Express Server

↓

MongoDB

↓

Dashboard Route

↓

Calculations

↓

EJS

↓

Browser
--------------------------------------------------
Key Takeaways
--------------------------------------------------

✔ Learned bcrypt authentication.

✔ Learned password hashing.

✔ Built Transaction model.

✔ Learned MongoDB relationships.

✔ Learned to fetch user-specific data.

✔ Learned dashboard calculations.

✔ Learned EJS loops.

✔ Replaced static data with dynamic MongoDB data.

✔ Built the foundation of a real Expense Tracker.

## Key Takeaways

✔ Learned session-based authentication.
✔ Understood how Express remembers logged-in users.
✔ Implemented protected routes.
✔ Learned logout using session destruction.
✔ Understood the difference between buttons and links.
✔ Completed a complete authentication system.

# Learning Notes - Day 6

--------------------------------------------------
1. CRUD Operations
--------------------------------------------------

CRUD stands for:

C → Create

R → Read

U → Update

D → Delete

Expense Tracker now supports all four operations.

--------------------------------------------------
2. Route Parameters
--------------------------------------------------

Example:

/edit-transaction/:id

The value after :id is stored in:

req.params.id

Example:

URL

/edit-transaction/6878abc123

Then

req.params.id

contains

6878abc123

--------------------------------------------------
3. GET Route
--------------------------------------------------

Purpose:

Fetch existing transaction details.

Example:

app.get("/edit-transaction/:id")

Loads the data before displaying the form.

--------------------------------------------------
4. POST Route
--------------------------------------------------

Purpose:

Save updated data.

Example:

app.post("/edit-transaction/:id")

Receives data from the form and updates MongoDB.

--------------------------------------------------
5. findOneAndUpdate()
--------------------------------------------------

Updates one document.

Example:

await Transaction.findOneAndUpdate(
{
    _id: req.params.id,
    user: req.session.user.id
},
{
    title,
    amount,
    category
});

Why use findOneAndUpdate?

Allows us to verify:

✔ Transaction ID
✔ Logged-in user

before updating.

--------------------------------------------------
6. findOneAndDelete()
--------------------------------------------------

Deletes one document.

Example:

await Transaction.findOneAndDelete({
    _id: req.params.id,
    user: req.session.user.id
});

Safer than:

findByIdAndDelete()

because ownership is verified.

--------------------------------------------------
7. Security
--------------------------------------------------

Never trust IDs sent by users.

Always verify ownership.

Good Example:

{
    _id: req.params.id,
    user: req.session.user.id
}

This prevents users from editing or deleting someone else's data.

--------------------------------------------------
8. Reusing CSS
--------------------------------------------------

Instead of writing new CSS,

reuse existing classes.

Benefits:

- Less code
- Easier maintenance
- Consistent UI

Example:

login-container

form-box

update-btn

--------------------------------------------------
9. Flexbox Forms
--------------------------------------------------

To stack elements vertically:

display: flex;

flex-direction: column;

Without Flexbox,

labels and inputs may appear on the same line.

--------------------------------------------------
10. Professional UI

Good forms include:

✔ Labels

✔ Placeholders

✔ Proper spacing

✔ Consistent colors

✔ Full-width inputs

✔ Rounded buttons

Professional UI improves user experience.

--------------------------------------------------
Key Takeaways
--------------------------------------------------

✔ Completed CRUD.

✔ Learned Edit workflow.

✔ Learned Delete workflow.

✔ Learned secure update/delete.

✔ Learned route parameters.

✔ Learned MongoDB update methods.

✔ Learned MongoDB delete methods.

✔ Improved UI consistency.

✔ Reused CSS effectively.

✔ Built a production-style CRUD application.

# Learning Notes - Day 7 (Reports Module)

## Overview

Today I completed the Reports module of my Smart Expense Tracker project. I learned how to fetch transaction data from MongoDB, calculate expense totals category-wise, pass data from Express to EJS, create interactive charts using Chart.js, and redesign the UI using Flexbox and reusable card components.

---

# 1. Chart.js Basics

Chart.js is a JavaScript library used to create interactive charts.

To include Chart.js:

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
```

Creating a pie chart:

```javascript
const ctx = document.getElementById("expenseChart");

new Chart(ctx, {
    type: "pie",
    data: {
        labels: labels,
        datasets: [{
            label: "Expenses",
            data: amounts
        }]
    }
});
```

### Learned

- Chart.js creates beautiful charts with very little code.
- The canvas element is required.
- The chart automatically updates based on the data passed.

---

# 2. Passing Data from Express to EJS

Backend:

```javascript
res.render("reports", {
    expenseData
});
```

Frontend:

```javascript
const expenseData = <%- JSON.stringify(expenseData || {}) %>;
```

### Why JSON.stringify()?

- Converts JavaScript objects into JSON.
- Makes backend data available inside browser JavaScript.
- `<%- %>` outputs raw JavaScript without escaping.

---

# 3. Category-wise Expense Calculation

Instead of storing category totals manually, they are calculated dynamically.

```javascript
const expenseData = {};

transactions.forEach(transaction => {

    if (transaction.type === "Expense") {

        if (expenseData[transaction.category]) {

            expenseData[transaction.category] += transaction.amount;

        } else {

            expenseData[transaction.category] = transaction.amount;

        }

    }

});
```

Example Output:

```javascript
{
    "Fees": 20000,
    "Food": 5000,
    "Travel": 3000
}
```

This object is directly used by Chart.js.

---

# 4. Dashboard Calculations

Income, Expense and Net Savings are calculated dynamically.

```javascript
let totalIncome = 0;
let totalExpense = 0;

transactions.forEach(transaction => {

    if(transaction.type === "Income"){
        totalIncome += transaction.amount;
    }else{
        totalExpense += transaction.amount;
    }

});

const netSavings = totalIncome - totalExpense;
```

### Learned

- Never hardcode totals.
- Calculate values from database records.
- Makes dashboard automatically update whenever new transactions are added.

---

# 5. Flexbox Layout

Used Flexbox for arranging the chart and summary card.

```css
display: flex;
justify-content: center;
align-items: center;
gap: 40px;
flex-wrap: wrap;
```

### Learned

- justify-content controls horizontal alignment.
- align-items controls vertical alignment.
- gap creates spacing.
- flex-wrap makes the layout responsive.

---

# 6. Card-Based UI Design

Instead of placing the chart directly on the page, it was placed inside a card.

Benefits:

- Better visual appearance
- Consistent design
- Professional dashboard layout
- Easier responsiveness

---

# 7. Hover Effects

```css
transition: .3s;
transform: translateY(-5px);
```

### Learned

Hover effects improve user experience and make the interface feel more interactive.

---

# 8. Box Shadow

```css
box-shadow: 0 5px 15px rgba(0,0,0,.08);
```

Purpose:

- Creates depth.
- Separates cards from the background.
- Makes the interface cleaner.

---

# 9. Responsive Design

Used:

```css
flex-wrap: wrap;
```

This allows cards to automatically move to the next line on smaller screens instead of overflowing.

---

# 10. Separation of Concerns

Backend Responsibilities

- Fetch data from MongoDB.
- Calculate totals.
- Generate expense categories.
- Send data to EJS.

Frontend Responsibilities

- Display dashboard.
- Render charts.
- Apply CSS.
- Handle navigation.

Keeping backend and frontend responsibilities separate makes the project easier to maintain.

---

# 11. Expense Breakdown Card

Instead of only showing a pie chart, an Expense Breakdown card was added.

Benefits:

- Users can see exact amounts.
- Easier to understand than only looking at chart colors.
- Improves dashboard readability.

---

# 12. Chart.js Configuration

```javascript
options: {
    responsive: true,
    maintainAspectRatio: false
}
```

### Learned

- responsive makes charts adjust according to container size.
- maintainAspectRatio allows custom width and height using CSS.

---

# 13. UI Improvements

Today's UI improvements included:

- Redesigned Reports page.
- Added Expense Breakdown card.
- Improved card spacing.
- Added hover animations.
- Improved typography.
- Better dashboard alignment.
- Cleaner responsive layout.

---

# 14. Debugging Lessons

Problems encountered:

- EJS syntax errors.
- Chart not rendering.
- Canvas sizing issues.
- CSS alignment problems.
- Reports route errors.

Solutions:

- Used browser Developer Tools.
- Used console.log() to inspect backend data.
- Verified data passed to EJS.
- Fixed HTML structure.
- Redesigned layout instead of forcing the chart to fit.
- Tested after every small change.

---

# 15. Key Takeaways

- Build backend logic before designing frontend.
- Use console.log() to verify data while debugging.
- Browser Developer Tools are essential for finding UI issues.
- Small UI improvements often create a much better user experience.
- Flexbox greatly simplifies responsive layouts.
- Card-based designs make dashboards look more professional.
- Separate backend and frontend responsibilities for cleaner code.
- Always test after each small change instead of making many changes at once.

---

## Summary

Today I successfully completed the Reports module by integrating Chart.js, generating category-wise expense data from MongoDB, calculating dashboard statistics dynamically, improving the page layout using Flexbox, and redesigning the UI into a clean, responsive dashboard with modern card components. I also strengthened my understanding of debugging techniques, responsive design, and the separation of backend and frontend responsibilities.