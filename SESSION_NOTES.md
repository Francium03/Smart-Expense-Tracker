# Session Notes

---

## Session 1 - 14 July 2026

### Time Spent

Approximately 2–2.5 hours

### Completed

- Installed Node.js
- Installed Git
- Installed required npm packages
- Installed Nodemon
- Installed VS Code extensions
- Initialized npm project
- Initialized Git repository
- Created project folder structure
- Created Express server
- Configured EJS
- Created first EJS page
- Successfully ran the application on localhost:3000

### Files Created

- server.js
- home.ejs

### Files Modified

- package.json

### Concepts Learned

- Express
- Routing
- app.listen()
- res.send()
- res.render()
- EJS
- Views Folder
- Nodemon

### Problems Faced

- PowerShell execution policy issue
- Git installation

### Solutions

- Switched terminal from PowerShell to Command Prompt
- Installed Git successfully

### Next Goal
Build the landing page using reusable EJS partials and CSS.

## Session 2 - 15 July 2026

### Time Spent
Approximately 2.5-3 hours

### Completed
- Created `views/partials` folder.
- Created `header.ejs`, `navbar.ejs`, and `footer.ejs`.
- Configured Express to serve static files using `express.static()`.
- Created `style.css`.
- Built a responsive navigation bar.
- Included navbar using EJS partials.
- Built the Hero Section.
- Added a "Get Started" button.
- Built the Features section with three cards.
- Used Flexbox for layout.
- Added hover effects to navbar links, button, and cards.

### Problems Faced
- Navbar CSS was not applied because the navbar styles were missing from `style.css`.
- Understood how to debug by checking HTML, CSS, and browser output.

### Outcome
The landing page now contains:
- Professional Navbar
- Hero Section
- Feature Cards
- Responsive Flexbox Layout

# Session 3 - MongoDB Integration & Signup

Date: 16 July 2026

## What I completed today

- Installed MongoDB Community Server
- Installed MongoDB Compass
- Added MongoDB to Windows PATH
- Verified MongoDB installation
- Connected Express application to MongoDB using Mongoose
- Created database connection file (config/db.js)
- Created User model (models/User.js)
- Designed User Schema
    - fullName
    - email
    - password
- Connected database in server.js
- Created Signup POST route
- Stored user information in MongoDB
- Verified inserted data using MongoDB Compass

## Problems Faced

- mongod command was not recognized
- PATH variable was missing
- MongoDB data folder issue
- Git commit failed because Git user.name and user.email are not configured yet

## Status

✔ MongoDB Connected
✔ Signup working
✔ User data successfully stored in database

Next Session:
- Configure Git
- Create GitHub repository
- Push project
- Build Login Authentication

# Session 4 - Authentication Using Express-Session

## Date
17 July 2026

## Goal
Implement complete user authentication using Express Sessions.

### 1. Installed Express Session
- Installed express-session package.
- Imported it into server.js.
- Configured session middleware.

### 2. Session Creation
- Created a session after successful login.
- Stored:
  - User ID
  - Full Name
  - Email

### 3. Protected Dashboard
- Restricted /dashboard access.
- Users who are not logged in are redirected to /login.

### 4. Logout
- Implemented logout route.
- Destroyed user session.
- Redirected user to login page.

### 5. Fixed Logout Button
Issue:
- Text logout link worked.
- Styled logout button did not.

Reason:
- HTML <button> does not navigate by itself.

Solution:
- Added onclick="window.location.href='/logout'" to the button.

## Problems Faced

- Session implementation was new.
- Initially confused between GET and POST routes.
- Logout button looked correct but had no navigation.
- Learned the difference between navigation links and buttons.

## Current Project Status

Authentication Module Completed Successfully.

Next Session:
# Session Notes - Day 5

## Date
18 July 2026

## Goal
Build the core functionality of the Smart Expense Tracker.

---

## Tasks Completed

### 1. Password Security (bcrypt)

- Installed bcrypt.
- Imported bcrypt into server.js.
- Hashed user passwords before saving them to MongoDB.
- Updated login to verify passwords using bcrypt.compare().

---

### 2. Transaction Model

Created Transaction.js model with:

- User
- Type
- Title
- Amount
- Category
- Date

Linked every transaction to the logged-in user.

---

### 3. Add Income

Implemented:

- Add Income page
- GET route
- POST route
- Save income to MongoDB
- Redirect to dashboard

Successfully created the transactions collection.

---

### 4. Dynamic Dashboard

Dashboard now:

- Fetches all user transactions.
- Displays recent transactions dynamically.
- Calculates:
  - Total Income
  - Total Expense
  - Current Balance

Removed hardcoded values.

---

### 5. Add Expense

Implemented:

- Add Expense page
- GET route
- POST route
- Save expense to MongoDB

Dashboard updates automatically after adding expenses.

---

## Problems Faced

### MongoDB Compass

Problem:
Transactions collection was not visible.

Reason:
Compass had not refreshed.

Solution:
Restarted/Refreshed MongoDB Compass.

---

### Dashboard Values

Problem:
Top cards were showing static values.

Reason:
Values were hardcoded.

Solution:
Calculated totals inside server.js and passed them to dashboard.ejs.

---

### Add Income Button

Problem:
Button did nothing.

Reason:
No onclick navigation.

Solution:
Added:

onclick="window.location.href='/add-income'"

---

### Server Restart

Problem:
Cannot GET /add-income

Reason:
Forgot to restart Node server after adding route.

Solution:
Restarted server.

---

## Current Project Status

Completed:

✔ Authentication
✔ bcrypt
✔ Sessions
✔ Add Income
✔ Add Expense
✔ Dynamic Dashboard
✔ Recent Transactions

Next Session:

- Edit Transaction
- Delete Transaction
- Improve Transaction UI
- Password Hashing using bcrypt.

# Session Notes - Day 6

## Date
19 July 2026

## Goal

Complete CRUD functionality and improve the application's user interface.

---

## Tasks Completed

### Delete Transaction

Implemented:

- Delete button on dashboard.
- Delete POST route.
- MongoDB deletion.
- Dashboard refresh after deletion.

Security Improvement:

Used:

findOneAndDelete()

instead of

findByIdAndDelete()

to ensure users can only delete their own transactions.

---

### Edit Transaction

Implemented:

- Edit button.
- GET route.
- Edit page.
- Pre-filled transaction data.
- POST update route.
- MongoDB update.

Security Improvement:

Used:

findOneAndUpdate()

with

- _id
- user

to prevent unauthorized updates.

---

### User Interface

Improved:

- Edit Transaction page
- Add Income page
- Add Expense page

Created a consistent design using:

- form-box
- login-container
- update-btn

Reused existing CSS instead of creating duplicate styles.

---

## Problems Faced

### Edit Button

Problem:

Cannot GET /edit-transaction/:id

Reason:

GET route was not created.

Solution:

Created GET route and fetched transaction using MongoDB.

---

### Form Layout

Problem:

Labels and inputs appeared on one line.

Reason:

Form was not using Flexbox.

Solution:

Added:

display: flex;
flex-direction: column;

---

### UI Consistency

Problem:

Add Income and Add Expense pages looked outdated.

Solution:

Reused the same form layout and CSS used for Edit Transaction.

---

## Current Status

CRUD Operations

✔ Create
✔ Read
✔ Update
✔ Delete

All CRUD operations tested successfully.

Application working correctly.

## Day 7:
Today's work:
- Fixed reports backend
- Fixed EJS rendering issues
- Added Chart.js
- Styled Reports page
- Redesigned chart layout
- Added expense breakdown card

Next session:
- Improve transaction cards
- Add icons
- Polish Reports page
- Begin Home page redesign