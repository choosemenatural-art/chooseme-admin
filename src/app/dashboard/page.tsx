'use client';

import { API_URL } from '@/lib/api';
import { useState, useEffect } from 'react';
import axios from 'axios';

interface RecentOrder {
  _id: string;
  user?: { name: string; email: string };
  total: number;
  orderStatus: string;
  createdAt: string;
}

interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalCategories: number;
  totalBanners: number;
  totalCustomers: number;
  recentOrders: RecentOrder[];
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        const res = await axios.get(`${API_URL}/v1/dashboard/stats`, {
          withCredentials: true,
          headers: token ? { Authorization: `Bearer ${token}` } : {}
        });
        if (res.data.success) {
          setStats(res.data.data);
        }
      } catch (err) {
        console.error('Failed to fetch dashboard stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const getStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered': return 'bg-brand-100 text-brand-800';
      case 'processing': return 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200';
      case 'shipped': return 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-ink-100 text-ink-600';
    }
  };
  console.log("stats : ", stats)
  console.log("recentOrders : ", stats?.recentOrders)
  console.log("total revenue : ", stats?.totalRevenue)
  console.log("total orders : ", stats?.totalOrders)
  console.log("total products : ", stats?.totalProducts)
  console.log("total categories : ", stats?.totalCategories)
  console.log("total banners : ", stats?.totalBanners)
  console.log("total customers : ", stats?.totalCustomers)
  const cards = [
    {
      label: 'Total Revenue',
      value: stats ? `₹${(stats?.totalRevenue || 0).toLocaleString()}` : '...',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
      ),
      iconBg: 'bg-brand-50 ring-1 ring-inset ring-brand-100',
      iconColor: 'text-brand-700'
    },
    {
      label: 'Total Orders',
      value: stats ? String(stats.totalOrders) : '...',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
      ),
      iconBg: 'bg-brand-50 ring-1 ring-inset ring-brand-100',
      iconColor: 'text-brand-700'
    },
    {
      label: 'Products',
      value: stats ? String(stats.totalProducts) : '...',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
      ),
      iconBg: 'bg-brand-50 ring-1 ring-inset ring-brand-100',
      iconColor: 'text-brand-700'
    },
    {
      label: 'Categories',
      value: stats ? String(stats.totalCategories) : '...',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
      ),
      iconBg: 'bg-brand-50 ring-1 ring-inset ring-brand-100',
      iconColor: 'text-brand-700'
    },
    {
      label: 'Banners',
      value: stats ? String(stats.totalBanners) : '...',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
      ),
      iconBg: 'bg-brand-50 ring-1 ring-inset ring-brand-100',
      iconColor: 'text-brand-700'
    },
    {
      label: 'Customers',
      value: stats ? String(stats.totalCustomers) : '...',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
      ),
      iconBg: 'bg-brand-50 ring-1 ring-inset ring-brand-100',
      iconColor: 'text-brand-700'
    }
  ];

  if (loading) {
    return (
      <div className="max-w-[1200px] mx-auto mt-2 pb-12 flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto mt-2 pb-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {cards.map((card, idx) => (
          <div key={idx} className="bg-white rounded-[20px] p-5 sm:p-7 shadow-[0_2px_10px_-4px_rgb(5_36_19/0.06)] flex items-center gap-4 sm:gap-5 border border-ink-200/70 min-w-0">
            <div className={`w-12 h-12 sm:w-[56px] sm:h-[56px] rounded-2xl ${card.iconBg} ${card.iconColor} flex items-center justify-center shrink-0`}>
              {card.icon}
            </div>
            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-wide text-ink-500">{card.label}</span>
              <span className="text-[26px] sm:text-[30px] font-bold text-ink-900 leading-none tabular-nums truncate">{card.value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 sm:mt-8 bg-white rounded-[20px] p-4 sm:p-8 shadow-[0_2px_10px_-4px_rgb(5_36_19/0.06)] border border-ink-200/70">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-[20px] sm:text-[22px] font-medium text-ink-900">Recent Transactions</h2>
          <a href="/dashboard/orders" className="text-[15px] font-bold text-brand-600 hover:text-brand-700">View All</a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-ink-50">
                <th className="py-4 px-6 text-[14px] font-bold text-ink-500 rounded-l-[12px] w-[15%]">Order ID</th>
                <th className="py-4 px-6 text-[14px] font-bold text-ink-500 w-[25%]">Customer</th>
                <th className="py-4 px-6 text-[14px] font-bold text-ink-500 w-[20%]">Amount</th>
                <th className="py-4 px-6 text-[14px] font-bold text-ink-500 w-[20%]">Status</th>
                <th className="py-4 px-6 text-[14px] font-bold text-ink-500 rounded-r-[12px] w-[20%]">Date</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentOrders && stats.recentOrders.length > 0 ? (
                stats.recentOrders.map((order) => (
                  <tr key={order._id} className="border-b border-ink-100 last:border-0 hover:bg-ink-50/50 transition-colors">
                    <td className="py-5 px-6 text-[15px] font-bold text-ink-900">#{order._id.substring(0, 8)}</td>
                    <td className="py-5 px-6 text-[15px] font-medium text-ink-600">{order.user?.name || 'Unknown'}</td>
                    <td className="py-5 px-6 text-[15px] font-bold text-ink-900">₹{order.total.toLocaleString()}</td>
                    <td className="py-5 px-6">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[12px] font-bold uppercase ${getStatusStyle(order.orderStatus)}`}>
                        {order.orderStatus}
                      </span>
                    </td>
                    <td className="py-5 px-6 text-[15px] font-medium text-ink-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-ink-500">No recent transactions</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
