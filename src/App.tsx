import React, { useState, useEffect } from 'react';
import './App.css';

interface Transaction {
  id: number;
  type: 'income' | 'expense';
  amount: number;
  date: string;
  category: string;
  notes: string;
}

interface Categories {
  income: string[];
  expense: string[];
}

interface FormData {
  type: 'income' | 'expense';
  amount: string;
  date: string;
  category: string;
  notes: string;
}

interface Filter {
  type: string;
  category: string;
  sortBy: string;
}

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Categories>({
    income: ['Salary', 'Freelance', 'Investment', 'Gift'],
    expense: ['Food', 'Transportation', 'Entertainment', 'Bills', 'Shopping', 'Healthcare']
  });
  const [formData, setFormData] = useState<FormData>({
    type: 'expense',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    category: '',
    notes: ''
  });
  const [filter, setFilter] = useState<Filter>({ 
    type: 'all', 
    category: 'all', 
    sortBy: 'date' 
  });
  const [newCategory, setNewCategory] = useState({ 
    type: 'expense' as 'income' | 'expense', 
    name: '' 
  });
  const [showCategoryForm, setShowCategoryForm] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('financeData');
    if (stored) {
      const data = JSON.parse(stored);
      setTransactions(data.transactions || []);
      setCategories(data.categories || categories);
    }
  }, []);

  useEffect(() => {
    const data = { transactions, categories };
    localStorage.setItem('financeData', JSON.stringify(data));
  }, [transactions, categories]);

  const addTransaction = (): void => {
    if (!formData.amount || !formData.category) return;

    const transaction: Transaction = {
      id: Date.now(),
      type: formData.type,
      amount: parseFloat(formData.amount),
      date: formData.date,
      category: formData.category,
      notes: formData.notes
    };

    setTransactions([transaction, ...transactions]);
    setFormData({
      type: 'expense',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      category: '',
      notes: ''
    });
  };

  const deleteTransaction = (id: number): void => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const addCategory = (): void => {
    if (!newCategory.name.trim()) return;

    setCategories({
      ...categories,
      [newCategory.type]: [...categories[newCategory.type], newCategory.name]
    });
    setNewCategory({ type: 'expense', name: '' });
    setShowCategoryForm(false);
  };

  const getFilteredTransactions = (): Transaction[] => {
    let filtered = [...transactions];

    if (filter.type !== 'all') {
      filtered = filtered.filter(t => t.type === filter.type);
    }

    if (filter.category !== 'all') {
      filtered = filtered.filter(t => t.category === filter.category);
    }

    filtered.sort((a, b) => {
      if (filter.sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (filter.sortBy === 'amount') return b.amount - a.amount;
      return 0;
    });

    return filtered;
  };

  const exportToCSV = (): void => {
    const headers = ['Date', 'Type', 'Category', 'Amount', 'Notes'];
    const rows = transactions.map(t => [
      t.date,
      t.type,
      t.category,
      t.amount.toString(),
      t.notes || ''
    ]);

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finance-tracker-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const calculateSummary = () => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return { income, expense, balance: income - expense };
  };

  const summary = calculateSummary();
  const filteredTransactions = getFilteredTransactions();

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>Personal Finance Tracker</h1>
          <p>Track your income and expenses efficiently</p>
        </header>

        {/* Summary Cards */}
        <div className="summary-grid">
          <div className="summary-card">
            <div className="summary-content">
              <div>
                <p className="summary-label">Total Income</p>
                <p className="summary-amount income">${summary.income.toFixed(2)}</p>
              </div>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M23 6l-9.5 9.5-5-5L1 18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M17 6h6v6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <div className="summary-card">
            <div className="summary-content">
              <div>
                <p className="summary-label">Total Expenses</p>
                <p className="summary-amount expense">${summary.expense.toFixed(2)}</p>
              </div>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M23 18l-9.5-9.5-5 5L1 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M17 18h6v-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <div className="summary-card">
            <div className="summary-content">
              <div>
                <p className="summary-label">Balance</p>
                <p className={`summary-amount ${summary.balance >= 0 ? 'balance-positive' : 'balance-negative'}`}>
                  ${summary.balance.toFixed(2)}
                </p>
              </div>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                <path d="M12 6v6l4 2" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="main-grid">
          {/* Add Transaction Form */}
          <div className="form-section">
            <div className="card">
              <h2 className="card-title">
                <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                  <path d="M12 8v8M8 12h8" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Add Transaction
              </h2>
              <div className="form-group">
                <label>Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    type: e.target.value as 'income' | 'expense', 
                    category: '' 
                  })}
                  className="input"
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>
              <div className="form-group">
                <label>Amount ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="input"
                  placeholder="0.00"
                />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="input"
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="input"
                >
                  <option value="">Select category</option>
                  {categories[formData.type].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Notes (Optional)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="input textarea"
                  rows={2}
                  placeholder="Add notes..."
                />
              </div>
              <button onClick={addTransaction} className="btn btn-primary">
                Add Transaction
              </button>
            </div>

            {/* Category Management */}
            <div className="card">
              <h3 className="card-subtitle">Manage Categories</h3>
              {!showCategoryForm ? (
                <button
                  onClick={() => setShowCategoryForm(true)}
                  className="btn btn-secondary"
                >
                  Add New Category
                </button>
              ) : (
                <div className="form-group-compact">
                  <select
                    value={newCategory.type}
                    onChange={(e) => setNewCategory({ 
                      ...newCategory, 
                      type: e.target.value as 'income' | 'expense' 
                    })}
                    className="input"
                  >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                  <input
                    type="text"
                    value={newCategory.name}
                    onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                    placeholder="Category name"
                    className="input"
                  />
                  <div className="btn-group">
                    <button onClick={addCategory} className="btn btn-secondary">
                      Add
                    </button>
                    <button
                      onClick={() => setShowCategoryForm(false)}
                      className="btn btn-cancel"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Transactions List */}
          <div className="transactions-section">
            <div className="card">
              <div className="transactions-header">
                <h2 className="card-title">Transactions</h2>
                <button
                  onClick={exportToCSV}
                  className="btn btn-export"
                  disabled={transactions.length === 0}
                >
                  <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Export CSV
                </button>
              </div>

              {/* Filters */}
              <div className="filters">
                <select
                  value={filter.type}
                  onChange={(e) => setFilter({ ...filter, type: e.target.value })}
                  className="input filter-input"
                >
                  <option value="all">All Types</option>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
                <select
                  value={filter.category}
                  onChange={(e) => setFilter({ ...filter, category: e.target.value })}
                  className="input filter-input"
                >
                  <option value="all">All Categories</option>
                  {[...categories.income, ...categories.expense].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <select
                  value={filter.sortBy}
                  onChange={(e) => setFilter({ ...filter, sortBy: e.target.value })}
                  className="input filter-input"
                >
                  <option value="date">Sort by Date</option>
                  <option value="amount">Sort by Amount</option>
                </select>
              </div>

              {/* Transaction List */}
              <div className="transaction-list">
                {filteredTransactions.length === 0 ? (
                  <p className="empty-state">No transactions yet. Add your first transaction!</p>
                ) : (
                  filteredTransactions.map(transaction => (
                    <div key={transaction.id} className="transaction-item">
                      <div className="transaction-details">
                        <div className="transaction-header-row">
                          <span className={`badge badge-${transaction.type}`}>
                            {transaction.type}
                          </span>
                          <span className="transaction-category">{transaction.category}</span>
                        </div>
                        <p className="transaction-date">{transaction.date}</p>
                        {transaction.notes && (
                          <p className="transaction-notes">{transaction.notes}</p>
                        )}
                      </div>
                      <div className="transaction-actions">
                        <span className={`transaction-amount ${transaction.type}`}>
                          {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                        </span>
                        <button
                          onClick={() => deleteTransaction(transaction.id)}
                          className="btn-delete"
                          aria-label="Delete transaction"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;