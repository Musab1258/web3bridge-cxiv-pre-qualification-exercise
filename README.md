# Personal Finance Tracker

A comprehensive web application for tracking personal finances, enabling users to monitor and analyze their income and expenses with detailed categorization and filtering options. Built with modern JavaScript technologies for a seamless user experience.

## 🚀 Features

### Core Functionality
- **Income & Expense Tracking**: Record all financial transactions with detailed information
- **Custom Categories**: Create and manage personalized categories for both income and expenses
- **Transaction Management**: 
  - Sort transactions by date, category, or amount
  - Filter transactions to find specific entries quickly
  - View detailed transaction history
- **Persistent Data Storage**: All records are saved using browser storage, ensuring data retention across sessions
- **Detailed Transaction Fields**:
  - Amount (required)
  - Date (required)
  - Category (required)
  - Optional notes for additional context

### Optional Features
- **Visual Analytics**: Charts displaying income vs. expense data for better financial insights
- **CSV Export**: Download your transaction history for external analysis
- **Financial Summary**: Quick overview of total income, expenses, and balance
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (version 16.x or higher) - if using a framework
- [npm](https://www.npmjs.com/) (comes with Node.js) - if using a framework
- [Git](https://git-scm.com/)
- A modern web browser (Chrome, Firefox, Safari, or Edge)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/personal-finance-tracker.git
   cd personal-finance-tracker
   ```

2. **Install dependencies** (if using a framework like React)
   ```bash
   npm install
   ```

3. **Install additional packages** (if applicable)
   ```bash
   # For chart visualization (if using Chart.js)
   npm install chart.js
   
   # For CSV export functionality
   npm install papaparse
   ```

## 🎮 Usage

### Development Mode (Framework-based)

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173` (or your configured port).


### Production Build (Framework-based)

Build the application for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📖 How to Use the Finance Tracker

### Adding Transactions

1. **Record Income**
   - Click the "Add Income" button
   - Enter the amount received
   - Select or create a category (e.g., Salary, Freelance, Investment)
   - Choose the transaction date
   - Add optional notes for reference
   - Click "Save" to record the income

2. **Record Expense**
   - Click the "Add Expense" button
   - Enter the amount spent
   - Select or create a category (e.g., Food, Transport, Bills, Entertainment)
   - Choose the transaction date
   - Add optional notes for context
   - Click "Save" to record the expense

### Managing Categories

1. **Create Custom Categories**
   - Navigate to the "Categories" section
   - Click "Add Category"
   - Enter the category name
   - Choose whether it's for income or expenses
   - Save your new category

2. **Edit/Delete Categories**
   - Click on any existing category
   - Choose to edit the name or delete it
   - Note: Deleting a category won't delete associated transactions

### Viewing & Filtering Transactions

1. **View All Transactions**
   - Navigate to the "Transactions" section
   - See a complete list of all your financial records

2. **Sort Transactions**
   - Click column headers to sort by:
     - Date (newest/oldest first)
     - Amount (highest/lowest)
     - Category (alphabetical)

3. **Filter Transactions**
   - Use the filter panel to narrow results:
     - Filter by date range
     - Filter by specific category
     - Filter by amount range
     - Filter by transaction type (income/expense)

### Analytics & Reports

1. **View Financial Summary**
   - See your total income
   - See your total expenses
   - View current balance
   - Track spending by category

2. **Visual Charts** (if implemented)
   - Income vs. Expense comparison
   - Category breakdown pie charts
   - Monthly spending trends

3. **Export Data**
   - Click "Export to CSV" to download your transaction history
   - Open in Excel or Google Sheets for further analysis


## 🔧 Technologies Used

- **JavaScript (ES6+)**: Core application logic
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with flexbox/grid
- **LocalStorage API**: Client-side data persistence
- **Chart.js** (optional): Data visualization
- **PapaParse** (optional): CSV export functionality
- **React.js** (optional): Component-based UI architecture
- **TypeScript** (optional): Type-safe JavaScript

## 💾 Data Storage

The application uses browser's LocalStorage for data persistence:

### Storage Structure
```javascript
{
  "transactions": [
    {
      "id": "unique-id",
      "type": "income|expense",
      "amount": 1000,
      "category": "Salary",
      "date": "2025-11-07",
      "notes": "Monthly salary payment"
    }
  ],
  "categories": {
    "income": ["Salary", "Freelance", "Investment"],
    "expense": ["Food", "Transport", "Bills", "Entertainment"]
  }
}
```

### Data Management
- **Automatic Save**: All changes are saved automatically
- **Data Export**: Download your data as backup
- **Clear Data**: Option to reset all transactions
- **Import Data**: Restore from CSV backup (if implemented)

## 🚢 Deployment

### Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts** to complete deployment

## 🧪 Testing

### Manual Testing Checklist
- [ ] Add income transaction
- [ ] Add expense transaction
- [ ] Create custom category
- [ ] Edit transaction
- [ ] Delete transaction
- [ ] Filter by date range
- [ ] Filter by category
- [ ] Sort by amount
- [ ] Export to CSV
- [ ] Test on mobile device
- [ ] Test data persistence (refresh page)

### Automated Testing (if implemented)

```bash
# Install testing dependencies
npm install -D jest @testing-library/dom @testing-library/jest-dom

# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 🎨 Design Principles

- **User-Friendly**: Intuitive interface with clear navigation
- **Responsive**: Works seamlessly across all devices
- **Accessible**: WCAG compliant with proper ARIA labels
- **Fast**: Optimized performance with efficient data handling
- **Reliable**: Robust error handling and data validation

## 📊 Feature Highlights

### Transaction Categories
**Default Income Categories:**
- Salary
- Freelance
- Business
- Investment Returns
- Gifts
- Other Income

**Default Expense Categories:**
- Food & Dining
- Transportation
- Bills & Utilities
- Entertainment
- Shopping
- Healthcare
- Education
- Other Expenses

### Calculation Logic
```javascript
Total Balance = Total Income - Total Expenses
Category Total = Sum of all transactions in category
Monthly Average = Total Amount / Number of Months
```

## 🤝 Contributing

This project was created as part of the **Web3Bridge Cohort XIII Pre-Qualification Exercise**. 

### How to Contribute
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🐛 Known Issues & Roadmap

### Known Issues
- None at this time

### Future Enhancements
- [ ] Multi-currency support
- [ ] Recurring transactions
- [ ] Budget planning and alerts
- [ ] Receipt image uploads
- [ ] Mobile app version
- [ ] Data encryption
- [ ] Cloud sync across devices


**Built with ❤️ for Web3Bridge Cohort XIv**