# AI Expense Tracker with AI Insights

A comprehensive full-stack web application for tracking expenses, viewing analytics dashboards, and receiving AI-powered spending insights. Built with React, Node.js, Express, and MongoDB.

## 🎯 Project Overview

This AI Expense Tracker allows users to:
- Register and login with secure JWT authentication
- Add, edit, and delete expenses with categorization
- View comprehensive analytics dashboards with interactive charts
- Receive AI-powered insights and recommendations based on spending patterns
- Track spending against monthly income with budget warnings

## 🛠️ Tech Stack

### Frontend
- **HTML** - Semantic markup
- **CSS** - Custom styles (no Tailwind)
- **JavaScript (ES6+)** - Modern JavaScript features
- **React JS** - Component-based UI framework
- **Chart.js / react-chartjs-2** - Data visualization
- **React Router** - Client-side routing

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **JWT (jsonwebtoken)** - Authentication tokens
- **bcrypt** - Password hashing
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB

### AI Logic
- Rule-based analysis
- Statistical comparisons
- Pattern detection
- Budget warnings

## ✨ Features

### Authentication
- User registration with email validation
- Secure login with JWT tokens
- Password hashing using bcrypt
- Protected routes with middleware

### Expense Management
- Add expenses with title, amount, category, date, and description
- Edit existing expenses
- Delete expenses
- Filter expenses by category
- View all expenses in a grid layout

### Analytics Dashboard
- Total expenses overview
- Transaction count
- Monthly income tracking
- Income spent percentage
- Category-wise expense breakdown (Doughnut chart)
- Monthly expense trends (Line chart)

### AI Insights
- Category overspending detection (e.g., Food > 35% of expenses)
- Monthly spending comparison with previous month
- Budget warnings when >70% of income is spent
- Recurring expense detection
- Travel spending spike alerts
- Top 3 spending categories identification

## 📁 Project Structure

```
ai-expense-tracker/
│
├── backend/
│   ├── server.js                 # Express server entry point
│   ├── .env.example              # Environment variables template
│   ├── package.json              # Backend dependencies
│   ├── config/
│   │   └── db.js                 # MongoDB connection configuration
│   ├── models/
│   │   ├── User.js               # User model schema
│   │   └── Expense.js            # Expense model schema
│   ├── routes/
│   │   ├── authRoutes.js         # Authentication routes
│   │   ├── expenseRoutes.js      # Expense CRUD routes
│   │   └── insightRoutes.js      # AI insights route
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── expenseController.js  # Expense CRUD logic
│   │   └── insightController.js  # Insights generation logic
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT authentication middleware
│   └── ai/
│       └── insightEngine.js      # Rule-based AI insight engine
│
├── frontend/
│   ├── public/
│   │   ├── images/               # Image assets (SVG placeholders)
│   │   └── index.html            # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js         # Navigation component
│   │   │   ├── ExpenseCard.js    # Expense display card
│   │   │   ├── ChartCard.js      # Chart wrapper component
│   │   │   └── InsightCard.js    # Insight display card
│   │   ├── pages/
│   │   │   ├── Login.js          # Login page
│   │   │   ├── Register.js       # Registration page
│   │   │   ├── Dashboard.js      # Main dashboard
│   │   │   ├── AddExpense.js     # Add expense form
│   │   │   ├── ExpenseList.js    # Expense list view
│   │   │   └── Insights.js       # AI insights page
│   │   ├── services/
│   │   │   └── api.js            # API service layer
│   │   ├── styles/
│   │   │   ├── main.css          # Global styles
│   │   │   ├── auth.css          # Authentication page styles
│   │   │   └── dashboard.css     # Dashboard and app styles
│   │   ├── App.js                # Main App component
│   │   └── index.js              # React entry point
│   └── package.json              # Frontend dependencies
│
├── scripts/
│   └── generate-images.js        # Script to generate placeholder images
│
└── README.md                     # This file
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   Edit `.env` file and set:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ai-expense-tracker
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   NODE_ENV=development
   ```
   
   **For MongoDB Atlas (Cloud):**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-expense-tracker
   ```

5. **Start MongoDB** (if using local MongoDB)
   - On Windows: Start MongoDB service
   - On macOS: `brew services start mongodb-community`
   - On Linux: `sudo systemctl start mongod`

6. **Run the backend server**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   The backend server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Generate placeholder images** (optional)
   ```bash
   node ../scripts/generate-images.js
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000`

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 📝 Usage

1. **Register a new account**
   - Click "Register" on the login page
   - Fill in your name, email, password, and optional monthly income
   - Click "Register" to create your account

2. **Login**
   - Enter your email and password
   - Click "Login" to access the dashboard

3. **Add Expenses**
   - Navigate to "Add Expense" from the navbar
   - Fill in expense details (title, amount, category, date, description)
   - Click "Add Expense" to save

4. **View Dashboard**
   - See overview statistics and charts
   - Monitor total expenses and income percentage
   - View category breakdown and monthly trends

5. **View Expenses**
   - Navigate to "Expenses" to see all your expenses
   - Filter by category
   - Edit or delete expenses as needed

6. **Get AI Insights**
   - Navigate to "Insights" page
   - View AI-generated recommendations and warnings
   - See spending patterns and budget alerts

## 🧠 AI Insight Engine Explanation

The AI Insight Engine uses rule-based logic and statistical analysis to generate insights:

### Rules Implemented:

1. **Budget Warning**
   - If monthly expenses > 70% of income → High priority warning
   - Helps users stay within budget

2. **Category Overspending**
   - If Food expenses > 35% of total → Suggests reducing outside food
   - Applies to other categories as needed

3. **Monthly Comparison**
   - Compares current month with previous month
   - Alerts if spending increased by >20%
   - Congratulates if spending decreased by >20%

4. **Recurring Expenses Detection**
   - Identifies categories with 5+ transactions in a month
   - Suggests setting up monthly budgets for these

5. **Travel Spike Detection**
   - Alerts if travel expenses increased by >50% compared to last month

6. **Top Categories**
   - Lists top 3 spending categories
   - Helps users understand spending patterns

### Statistical Analysis:
- Calculates category-wise spending percentages
- Computes month-over-month changes
- Tracks income utilization percentage
- Identifies spending trends

## 💡 Interview Explanation Points

### Architecture Decisions:

1. **JWT Authentication**
   - Stateless authentication for scalability
   - Secure token-based session management
   - Middleware protection for routes

2. **MongoDB with Mongoose**
   - NoSQL database for flexible schema
   - Easy to add new expense fields
   - Efficient querying with indexes

3. **Component-Based React Architecture**
   - Reusable components (ExpenseCard, ChartCard, etc.)
   - Separation of concerns (pages, components, services)
   - Clean code organization

4. **RESTful API Design**
   - Standard HTTP methods (GET, POST, PUT, DELETE)
   - Clear endpoint structure
   - Proper status codes and error handling

5. **AI Insight Engine**
   - Rule-based system (no heavy ML required)
   - Easy to extend with new rules
   - Statistical analysis for patterns
   - Scalable design

### Code Quality Features:

- **Error Handling**: Comprehensive try-catch blocks
- **Input Validation**: Server-side validation for all inputs
- **Security**: Password hashing, JWT tokens, protected routes
- **Clean Code**: Comments, meaningful variable names
- **Responsive Design**: Works on desktop and mobile
- **Dark Theme**: Modern, professional UI

### Scalability Considerations:

- MongoDB indexes for efficient queries
- JWT tokens for stateless authentication
- Component reusability
- Modular code structure
- Environment variables for configuration

## 🔒 Security Features

- Password hashing with bcrypt (salt rounds: 10)
- JWT token authentication
- Protected API routes
- Input validation and sanitization
- CORS configuration
- No sensitive data in frontend code

## 🎨 UI/UX Features

- Dark professional theme
- Card-based layout
- Smooth hover effects
- Responsive design (mobile-friendly)
- Interactive charts
- Clear error messages
- Loading states
- Empty states with helpful messages

## 📊 Chart Types

- **Doughnut Chart**: Category-wise expense breakdown
- **Line Chart**: Monthly expense trends
- **Bar Chart**: Available for future use

## 🔧 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-expense-tracker
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

## 📦 Dependencies

### Backend
- express: Web framework
- mongoose: MongoDB ODM
- jsonwebtoken: JWT authentication
- bcrypt: Password hashing
- cors: Cross-origin resource sharing
- dotenv: Environment variables

### Frontend
- react: UI library
- react-dom: React DOM rendering
- react-router-dom: Routing
- chart.js: Chart library
- react-chartjs-2: React wrapper for Chart.js

## 🐛 Troubleshooting

### Backend Issues:

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check MONGODB_URI in .env file
   - Verify MongoDB connection string format

2. **Port Already in Use**
   - Change PORT in .env file
   - Or stop the process using port 5000

3. **JWT Error**
   - Ensure JWT_SECRET is set in .env
   - Restart server after changing .env

### Frontend Issues:

1. **Cannot Connect to Backend**
   - Ensure backend is running on port 5000
   - Check API_BASE_URL in services/api.js
   - Verify CORS is enabled in backend

2. **Charts Not Displaying**
   - Clear browser cache
   - Check browser console for errors
   - Ensure Chart.js dependencies are installed

## 🚀 Future Enhancements

- User profile management
- Export expenses to CSV/PDF
- Recurring expense setup
- Budget setting per category
- Expense search and advanced filtering
- Multi-currency support
- Receipt image upload
- Email notifications for budget alerts
- Mobile app version

## 📄 License

This project is created for educational and interview purposes.

## 👤 Author

Created as an interview-grade project for fresher targeting top-tier companies (Infosys SP level).

---

**Note**: This is a full-stack application demonstrating modern web development practices, clean code architecture, and AI-powered insights using rule-based analysis.

