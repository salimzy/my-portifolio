'use client';

import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import Sidebar from '../_components/sidebar';
// npm install chart.js
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/get-session';
import "./dashboard.module.css"





export default function DashboardPage() {
  //  const session = await getSession();

  // if (!session?.user) {
  //   redirect('/login');
  // }
  const revenueChartRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!revenueChartRef.current) return;

    const chart = new Chart(revenueChartRef.current, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            label: 'Revenue',
            data: [1200, 1900, 1600, 2400, 2200, 2800, 3500],
            borderColor: '#a78bfa',
            backgroundColor: 'rgba(167, 139, 250, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#a78bfa',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(148, 163, 184, 0.1)',
            },
            ticks: { color: '#94a3b8' },
          },
          x: {
            grid: { display: false },
            ticks: { color: '#94a3b8' },
          },
        },
      },
    });

    return () => chart.destroy();
  }, []);

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200">
      {/* Sidebar */}
     <Sidebar/>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="px-8 py-4 border-b border-slate-700/50 glass">
          <input
            placeholder="Search digital products..."
            className="w-full max-w-md px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
          />
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {/* Stats */}
         <p> Welcome {/*session?.user.email*/}
        
          </p>  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { title: 'Total Sales', value: '$12,450', note: '↑ 12% from last week' },
              { title: 'Total Purchases', value: '248', note: '↑ 8% from last week' },
              { title: 'Wallet Balance', value: '$8,920', note: 'Ready to withdraw' },
              { title: 'Active Listings', value: '24', note: '3 pending review' },
            ].map((stat) => (
              <div key={stat.title} className="glass p-6 rounded-xl card-glow">
                <p className="text-slate-400 text-sm">{stat.title}</p>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-green-400 mt-2">{stat.note}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 glass p-6 rounded-xl">
              <h3 className="text-lg font-semibold mb-4">Revenue Trends</h3>
              <canvas ref={revenueChartRef} />
            </div>

            <div className="glass p-6 rounded-xl">
              <h3 className="text-lg font-semibold mb-4">Top Products</h3>
              {[
                ['UI Kit Pro', '45 sales', '$2,250'],
                ['Web Template', '38 sales', '$1,900'],
                ['Design System', '32 sales', '$1,600'],
                ['Plugins Bundle', '28 sales', '$1,400'],
              ].map(([name, sales, price]) => (
                <div key={name} className="flex justify-between border-b border-slate-700/50 py-3">
                  <div>
                    <p className="text-white text-sm">{name}</p>
                    <p className="text-xs text-slate-400">{sales}</p>
                  </div>
                  <span className="text-green-400 text-sm">{price}</span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
