import React, { useState, useEffect } from 'react';

const Home = () => {
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({ type: 'Income', description: '', amount: '', date: '' });
  const [filters, setFilters] = useState({ type: '', startDate: '', endDate: '', minAmount: '', maxAmount: '', sortBy: 'date', order: 'desc' });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // Dashboard Aggregates
  const [totals, setTotals] = useState({ balance: 0, income: 0, expense: 0 });

  const token = localStorage.getItem('token');

  const fetchTransactions = async () => {
    const query = new URLSearchParams({ ...filters, page, limit: 5 }).toString();
    const res = await fetch(`http://localhost:5000/api/transactions?${query}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (res.ok) {
      setTransactions(data.transactions);
      setTotalPages(data.totalPages);
      
      // Compute snapshot aggregates purely for the UI layer based on fetched page items
      const inc = data.transactions.filter(t => t.type === 'Income').reduce((acc, c) => acc + c.amount, 0);
      const exp = data.transactions.filter(t => t.type === 'Expense').reduce((acc, c) => acc + c.amount, 0);
      setTotals({ income: inc, expense: exp, balance: inc - exp });
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [filters, page]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/transactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      setForm({ type: 'Income', description: '', amount: '', date: '' });
      fetchTransactions();
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-10 space-y-8">
      
      {/* Dynamic Header Metrics Deck */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Net Flow Monitor</p>
          <h3 className={`text-3xl font-black mt-2 ${totals.balance >= 0 ? 'text-indigo-600' : 'text-rose-600'}`}>
            ${totals.balance.toLocaleString()}
          </h3>
        </div>
        <div className="bg-emerald-50/60 border border-emerald-100 p-6 rounded-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">Total Income</p>
          <h3 className="text-3xl font-black text-emerald-700 mt-2">${totals.income.toLocaleString()}</h3>
        </div>
        <div className="bg-rose-50/60 border border-rose-100 p-6 rounded-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-600">Total Expenses</p>
          <h3 className="text-3xl font-black text-rose-700 mt-2">${totals.expense.toLocaleString()}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Input Control Block */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
          <h2 className="text-lg font-black text-slate-900 mb-6">New Transaction</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 tracking-wide">Flow Direction</label>
              <select className="mt-1 block w-full border border-slate-200 bg-slate-50 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                <option value="Income">🟢 Income</option>
                <option value="Expense">🔴 Expense</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 tracking-wide">Description</label>
              <input type="text" placeholder="e.g. AWS Cloud Invoice" required className="mt-1 block w-full border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 tracking-wide">Amount ($)</label>
              <input type="number" placeholder="0.00" required className="mt-1 block w-full border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 tracking-wide">Execution Date</label>
              <input type="date" className="mt-1 block w-full border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
            </div>
            <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-md hover:bg-indigo-700 transition-all pt-3">
              Log Transaction
            </button>
          </form>
        </div>

        {/* Dynamic List Ledger Component */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Advanced Search Deck */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm grid grid-cols-2 md:grid-cols-4 gap-4">
            <select className="border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-600 outline-none" onChange={e => setFilters({...filters, type: e.target.value})}>
              <option value="">All Streams</option>
              <option value="Income">Incomes Only</option>
              <option value="Expense">Expenses Only</option>
            </select>
            <input type="date" className="border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-600 outline-none" onChange={e => setFilters({...filters, startDate: e.target.value})} />
            <input type="date" className="border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-600 outline-none" onChange={e => setFilters({...filters, endDate: e.target.value})} />
            <input type="number" placeholder="Min Value" className="border border-slate-200 rounded-xl p-2.5 text-xs outline-none" onChange={e => setFilters({...filters, minAmount: e.target.value})} />
            <input type="number" placeholder="Max Value" className="border border-slate-200 rounded-xl p-2.5 text-xs outline-none" onChange={e => setFilters({...filters, maxAmount: e.target.value})} />
            <select className="border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-600 outline-none" onChange={e => setFilters({...filters, sortBy: e.target.value})}>
              <option value="date">Sort by Date</option>
              <option value="amount">Sort by Metric</option>
            </select>
            <select className="border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-600 outline-none" onChange={e => setFilters({...filters, order: e.target.value})}>
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </div>

          {/* Core Table List */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-lg font-black text-slate-900">Ledger Records</h2>
              <span className="text-xs font-bold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full">Real-time Sync</span>
            </div>
            <div className="divide-y divide-slate-100">
              {transactions.map(t => (
                <div key={t._id} className="p-5 flex justify-between items-center hover:bg-slate-50/80 transition duration-150">
                  <div className="space-y-1">
                    <p className="font-bold text-slate-800 text-sm">{t.description}</p>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-extrabold tracking-wide uppercase px-2 py-0.5 rounded-md ${t.type === 'Income' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                        {t.type}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">{new Date(t.date).toLocaleDateString(undefined, { dateStyle: 'medium' })}</span>
                    </div>
                  </div>
                  <span className={`font-black text-lg tracking-tight ${t.type === 'Income' ? 'text-emerald-600' : 'text-slate-900'}`}>
                    {t.type === 'Income' ? '+' : '-'}${t.amount.toLocaleString()}
                  </span>
                </div>
              ))}
              {transactions.length === 0 && (
                <div className="p-12 text-center text-slate-400 font-medium text-sm">
                  No account history meets specified metrics.
                </div>
              )}
            </div>

            {/* Pagination UI Controls */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
              <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl shadow-sm text-xs font-bold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition">
                Prev
              </button>
              <span className="text-xs font-bold text-slate-500">Page {page} of {totalPages}</span>
              <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl shadow-sm text-xs font-bold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition">
                Next
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;