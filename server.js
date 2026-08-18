require("dotenv").config();

// Import the Express framework
const express = require("express");

//Database Connectivity
const connectDB = require("./config/db");

//Make Signup actually Save Users & Make Traansaction connects to User
const User = require("./models/User");
const Transaction = require("./models/Transaction");

//Budget 
const Budget = require("./models/Budget");

//Session created for letting the browser know if logged in user comes
const session = require("express-session");

//Password Secure
const bcrypt = require("bcrypt");

// Create an Express application
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.use(
    session({
        secret: "expenseTrackerSecret",
        resave: false,
        saveUninitialized: false
    })
);

// Port number where our server will run
const PORT = process.env.PORT || 3000;

connectDB();

// Home Route
app.get("/", (req, res) => {
    res.render("home");
});



// Signup Route
app.get("/signup", (req, res) => {
    res.render("signup");
});
app.post("/signup", async (req, res) => {

    const { fullName, email, password, confirmPassword } = req.body;

    if (password !== confirmPassword) {
        return res.send("Passwords do not match!");
    }

    try {

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.send("User already exists!");
        }
        
        //Hashed Password
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            fullName,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.redirect("/login");

    } catch (error) {

        console.log(error);
        res.send("Something went wrong");

    }

});

// Login Route
app.get("/login", (req, res) => {
    res.render("login");
});
app.post("/login", async (req, res) => {
    console.log("POST /login route hit");
    const { email, password } = req.body;

    try {

        const user = await User.findOne({ email });

        if (!user) {
            return res.send("User does not exist!");
        }

        // Compare entered password with hashed password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.send("Incorrect password!");
        }

        // Create Session
        req.session.user = {
            id: user._id,
            fullName: user.fullName,
            email: user.email
        };

        res.redirect("/dashboard");

    } catch (error) {

        console.log(error);
        res.send("Something went wrong");

    }

});

//Dashboard Route
app.get("/dashboard", async (req, res) => {

    if (!req.session.user) {
        return res.redirect("/login");
    }

    try {
        const transactions = await Transaction.find({
            user: req.session.user.id
        }).sort({ date: -1 });
        
        let totalIncome = 0;
        let totalExpense = 0;
        transactions.forEach(transaction => {
            if (transaction.type === "Income") {
               totalIncome += transaction.amount;
            } else {
                totalExpense += transaction.amount;
            }
        });
        const currentBalance = totalIncome - totalExpense;
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth() + 1;
        const currentYear = currentDate.getFullYear();

        const budgets = await Budget.find({
            user: req.session.user.id,
            month: currentMonth,
            year: currentYear
        });

        let currentMonthExpense = 0;

        transactions.forEach(transaction => {
            const transactionDate = new Date(transaction.date);
            const transactionMonth = transactionDate.getMonth() + 1;
            const transactionYear = transactionDate.getFullYear();
            if(
                transaction.type === "Expense" &&
                transactionMonth === currentMonth &&
                transactionYear === currentYear
            ){
                currentMonthExpense += transaction.amount;
            }
        });

        let totalBudget = 0;

        budgets.forEach(budget => {
            totalBudget += budget.amount;
        });

        const budgetLeft = totalBudget - currentMonthExpense;

        res.render("dashboard", {
            transactions,
            totalIncome,
            totalExpense,
            currentBalance,
            totalBudget,
            budgetLeft
        });
    } 
    catch (error) {
        console.log(error);
        res.send("Error loading dashboard");
    }
});

//Reports Route
app.get("/reports", async (req, res) => {
    try {
        const search = req.query.search || "";
        const type = req.query.type || "All";
        const query = {
            user: req.session.user.id
        };
        if (search) {
            query.title = {
                $regex: search,
                $options: "i"
            };
        }
        if (type !== "All") {
            query.type = type;
        }
        const transactions = await Transaction.find(query);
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

        let totalIncome = 0;
        let totalExpense = 0;

        transactions.forEach(transaction => {

            if (transaction.type === "Income") {
                totalIncome += transaction.amount;
            } else {
                totalExpense += transaction.amount;
            }

        });
        const netSavings = totalIncome - totalExpense;
        console.log(expenseData);
        res.render("reports", {
            transactions,
            totalIncome,
            totalExpense,
            netSavings,
            expenseData,
            search,
            type
        });

    } catch (error) {

        console.log(error);

        res.send("Error loading reports.");

    }

});

//Budget Route
app.get("/budget", async (req, res) => {
    if (!req.session.user) {
        return res.redirect("/login");
    }
    try {
        const budgets = await Budget.find({
            user: req.session.user.id
        });
        const transactions = await Transaction.find({
            user: req.session.user.id,
            type: "Expense"
        });
        const updatedBudgets = budgets.map(budget => {
            let spent = 0;
            transactions.forEach(transaction => {
                const transactionDate = new Date(transaction.date);
                const transactionMonth = transactionDate.getMonth() + 1;
                const transactionYear = transactionDate.getFullYear();
                if (
                    transaction.category === budget.category &&
                    transactionMonth === budget.month &&
                    transactionYear === budget.year
                ) {
                    spent += transaction.amount;
                }
            });
        const remaining = budget.amount - spent;
        let percentage = (spent / budget.amount) * 100;
        if (percentage > 100) {
            percentage = 100;
        }
        return {
            ...budget.toObject(),
            spent,
            remaining,
            percentage: Math.round(percentage)
        };
    });
    res.render("budget", {
        budgets: updatedBudgets
    });
    } catch (error) {
        console.log(error);
        res.send("Error loading budgets.");
    }
});
app.get("/budget/edit/:id", async (req, res) => {
    if (!req.session.user) {
        return res.redirect("/login");
    }
    try {
        const budget = await Budget.findById(req.params.id);
        res.render("editBudget", { budget });
    } catch (error) {
        console.log(error);
        res.send("Error loading budget.");
    }
});
app.post("/budget", async (req, res) => {
    if (!req.session.user) {
        return res.redirect("/login");
    }
    try {
        const { category, amount } = req.body;
        const currentDate = new Date();
        const month = currentDate.getMonth() + 1;
        const year = currentDate.getFullYear();
        const existingBudget = await Budget.findOne({
            user: req.session.user.id,
            category,
            month,
            year
        });
        if (existingBudget) {
            existingBudget.amount = amount;
            await existingBudget.save();
        } else {
            const budget = new Budget({
                user: req.session.user.id,
                category,
                amount,
                month,
                year
            });
            await budget.save();
        }
        res.redirect("/budget");
    } catch (error) {
        console.log(error);
        res.send("Error saving budget.");
    }
});
app.post("/budget/edit/:id", async (req, res) => {
    if (!req.session.user) {
        return res.redirect("/login");
    }
    try {
        const { amount } = req.body;
        await Budget.findByIdAndUpdate(
            req.params.id,
            {
                amount: amount
            }
        );
        res.redirect("/budget");
    } catch (error) {
        console.log(error);
        res.send("Error updating budget.");
    }
});
app.post("/budget/delete/:id", async (req, res) => {
    if (!req.session.user) {
        return res.redirect("/login");
    }
    try {
        await Budget.findByIdAndDelete(req.params.id);
        res.redirect("/budget");
    } catch (error) {
        console.log(error);
        res.send("Error deleting budget.");
    }
});

//Add Income Route
app.get("/add-income", (req, res) => {

    if (!req.session.user) {
        return res.redirect("/login");
    }

    res.render("addIncome");

});
app.post("/add-income", async (req, res) => {

    console.log("POST /add-income route hit");
    console.log(req.body);

    const { title, amount, category } = req.body;

    try {

        const newTransaction = new Transaction({

            user: req.session.user.id,
            type: "Income",
            title,
            amount,
            category

        });

        console.log(newTransaction);

        await newTransaction.save();

        console.log("Transaction Saved Successfully");

        res.redirect("/dashboard");

    } catch (error) {

        console.log(error);
        res.send("Error adding income");

    }

});


//Add Expense Route
app.get("/add-expense", (req, res) => {

    if (!req.session.user) {
        return res.redirect("/login");
    }

    res.render("addExpense");

});
app.post("/add-expense", async (req, res) => {

    const { title, amount, category } = req.body;

    try {

        const newTransaction = new Transaction({

            user: req.session.user.id,
            type: "Expense",
            title,
            amount,
            category

        });

        await newTransaction.save();

        res.redirect("/dashboard");

    } catch (error) {

        console.log(error);
        res.send("Error adding expense");

    }

});

//Delete Transaction Route
app.post("/delete-transaction/:id", async (req, res) => {

    try {

        await Transaction.findOneAndDelete({
            _id: req.params.id,
            user: req.session.user.id
        });

        res.redirect("/dashboard");

    } catch (error) {

        console.log(error);

        res.send("Error deleting transaction.");

    }

});

//Edit Transacion Route
app.get("/edit-transaction/:id", async (req, res) => {

    try {

        const transaction = await Transaction.findOne({
            _id: req.params.id,
            user: req.session.user.id
        });

        if (!transaction) {
            return res.send("Transaction not found.");
        }

        res.render("editTransaction", { transaction });

    } catch (error) {

        console.log(error);

        res.send("Error loading transaction.");

    }

});
app.post("/edit-transaction/:id", async (req, res) => {

    try {

        const { title, amount, category } = req.body;

        await Transaction.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.session.user.id
            },
            {
                title,
                amount,
                category
            }
        );

        res.redirect("/dashboard");

    } catch (error) {

        console.log(error);

        res.send("Error updating transaction.");

    }

});

//Logout Route
app.get("/logout", (req, res) => {

    req.session.destroy((err) => {

        if (err) {
            return res.send("Error logging out");
        }

        res.redirect("/login");

    });

});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});