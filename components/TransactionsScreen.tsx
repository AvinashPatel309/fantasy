import { useState } from 'react';
import { ArrowLeft, ArrowUpCircle, ArrowDownCircle, Calendar, Download, TrendingUp, TrendingDown, CheckCircle, Clock, XCircle } from 'lucide-react';
import type { Screen } from '../App'; 

interface TransactionsScreenProps {
  onNavigate: (screen: Screen) => void;
}

type TransactionType = 'all' | 'deposit' | 'withdrawal' | 'winnings' | 'entry';

interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'winnings' | 'entry';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
  description: string;
  method?: string;
  transactionId?: string;
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'deposit',
    amount: 500,
    status: 'completed',
    date: '2025-10-06T14:30:00',
    description: 'Deposit via UPI',
    method: 'UPI',
    transactionId: 'TXN1234567890'
  },
  {
    id: '2',
    type: 'entry',
    amount: -50,
    status: 'completed',
    date: '2025-10-06T13:15:00',
    description: 'Mega Contest Entry',
    transactionId: 'TXN0987654321'
  },
  {
    id: '3',
    type: 'winnings',
    amount: 250,
    status: 'completed',
    date: '2025-10-05T19:45:00',
    description: 'Contest Winnings - Australia vs England',
    transactionId: 'TXN1122334455'
  },
  {
    id: '4',
    type: 'withdrawal',
    amount: -200,
    status: 'pending',
    date: '2025-10-05T16:20:00',
    description: 'Withdrawal to Bank Account',
    method: 'Bank Transfer',
    transactionId: 'TXN5544332211'
  },
  {
    id: '5',
    type: 'entry',
    amount: -100,
    status: 'completed',
    date: '2025-10-05T10:00:00',
    description: 'Practice Contest Entry',
    transactionId: 'TXN9988776655'
  },
  {
    id: '6',
    type: 'deposit',
    amount: 1000,
    status: 'completed',
    date: '2025-10-04T11:30:00',
    description: 'Deposit via Credit Card',
    method: 'Credit Card',
    transactionId: 'TXN6677889900'
  },
  {
    id: '7',
    type: 'winnings',
    amount: 500,
    status: 'completed',
    date: '2025-10-03T20:15:00',
    description: 'Contest Winnings - England vs Pakistan',
    transactionId: 'TXN4455667788'
  },
  {
    id: '8',
    type: 'entry',
    amount: -75,
    status: 'completed',
    date: '2025-10-03T14:00:00',
    description: 'Head to Head Entry',
    transactionId: 'TXN3344556677'
  }
];

export function TransactionsScreen({ onNavigate }: TransactionsScreenProps) {
  const [selectedType, setSelectedType] = useState<TransactionType>('all');

  const filteredTransactions = mockTransactions.filter(transaction => {
    const matchesType = selectedType === 'all' || transaction.type === selectedType;
    return matchesType;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return null;
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownCircle className="w-5 h-5 text-green-400" />;
      case 'withdrawal':
        return <ArrowUpCircle className="w-5 h-5 text-blue-400" />;
      case 'winnings':
        return <TrendingUp className="w-5 h-5 text-[#fcbf49]" />;
      case 'entry':
        return <TrendingDown className="w-5 h-5 text-gray-400" />;
      default:
        return null;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const isToday = date.toDateString() === today.toDateString();
    const isYesterday = date.toDateString() === yesterday.toDateString();

    if (isToday) {
      return `Today, ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (isYesterday) {
      return `Yesterday, ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e]">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] px-6 pt-8 pb-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-[#e63946]/15 to-[#f77f00]/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-[#fcbf49]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>
        
        <div className="relative flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('home')}
              className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center border border-green-500/30 backdrop-blur-xl">
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <h1 className="text-white mb-0 text-lg">Transactions</h1>
                <p className="text-white/60 mb-0 text-xs">Your complete transaction history</p>
              </div>
            </div>
          </div>
          <button className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95">
            <Download className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-6 py-4 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2">
          {[
            { id: 'all', label: 'All' },
            { id: 'deposit', label: 'Deposits' },
            { id: 'withdrawal', label: 'Withdrawals' },
            { id: 'winnings', label: 'Winnings' },
            { id: 'entry', label: 'Entries' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedType(tab.id as TransactionType)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                selectedType === tab.id
                  ? 'bg-gradient-to-r from-[#e63946] to-[#f77f00] text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions List */}
      <div className="px-6 pb-6 space-y-3">
        {filteredTransactions.length === 0 ? (
          <div className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 p-12 text-center">
            <Calendar className="w-12 h-12 text-white/30 mx-auto mb-4" />
            <p className="text-white/60">No transactions found</p>
          </div>
        ) : (
          filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 p-4 hover:border-white/20 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                    {getTransactionIcon(transaction.type)}
                  </div>
                  <div>
                    <p className="text-white mb-1">{transaction.description}</p>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(transaction.status)}
                      <span className="text-white/50 capitalize">{transaction.status}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`mb-1 ${transaction.amount > 0 ? 'text-green-400' : 'text-white'}`}>
                    {transaction.amount > 0 ? '+' : ''}{Math.floor(transaction.amount)} USDT
                  </p>
                  <p className="text-white/50">{formatDate(transaction.date)}</p>
                </div>
              </div>

              {/* Additional Details */}
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <div className="flex items-center gap-2">
                  {transaction.method && (
                    <span className="px-2 py-1 bg-white/5 rounded text-white/60">{transaction.method}</span>
                  )}
                </div>
                {transaction.transactionId && (
                  <span className="text-white/40">ID: {transaction.transactionId}</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}