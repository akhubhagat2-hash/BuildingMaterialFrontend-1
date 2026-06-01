import React, { useEffect, useState } from "react";
import Chart from "react-apexcharts";

export default function AdvancedCharts() {

    const [stats, setStats] = useState(null);

     useEffect(() => {
    
        fetch("/data/dashboardData.json")
          .then((res) => res.json())
    
          .then((data) => {
    
            const statsData = {
    
              products: data.products.length,
    
              orders: data.orders.length,
    
              users: data.users.length,
    
              revenue: data.orders.reduce(
                (total, item) => total + item.amount, 0 ),
    
              categories: data.categories.length,
    
              vendors: data.vendors.length,
    
              pendingOrders: data.orders.filter(
                (item) => item.status === "Pending"
              ).length,
            };
    
            setStats(statsData);
    
          })
    
          .catch((error) => {
            console.log(error);
          });
    
      }, []);
    
      if (!stats) {
        return (
          <h1 className="text-center mt-10 text-2xl font-bold">
            Loading...
          </h1>
        );
      }

  // LIVE BAR CHART
  const barChart = {
    series: [
      {
        name: "stats",
        data: [
            stats.products,
            stats.orders,
            stats.users,
            stats.categories,
            stats.vendors,
            stats.pendingOrders,
        ],
      },
    ],

    options: {
      chart: {
        type: "bar",
        toolbar: {
          show: false,
        },
      },

      plotOptions: {
        bar: {
          borderRadius: 10,
          columnWidth: "30%",
        },
      },

      dataLabels: {
        enabled: false,
      },

      colors: ["#2563eb"],

      xaxis: {
        categories: [
          "Products",
          "Orders",
          "Users",
          "Categories",
          "Vendors",
          "Pending",
        ],
      },

      grid: {
        borderColor: "#e5e7eb",
      },
    },
  };

  // LINE CHART
  const lineChart = {
    series: [
      {
        name: "Users",
        data: [
            stats.users,
            stats.orders,
            stats.products,
            stats.categories,
            stats.vendors,
            stats.pendingOrders,
            stats.revenue / 1000,],
      },
    ],

    options: {
      chart: {
        type: "line",
        toolbar: {
          show: false,
        },
      },

      stroke: {
        curve: "smooth",
        width: 4,
      },

      colors: ["#16a34a"],

      dataLabels: {
        enabled: false,
      },

      grid: {
        borderColor: "#e5e7eb",
      },

      xaxis: {
        categories: [
          "Users",
          "Orders",
          "Products",
          "Categories",
          "Vendors",
          "Pending",
          "Revenue",
        ],
      },
    },
  };

  // DONUT CHART
  const donutChart = {
    series: [
        stats.products,
        stats.orders,
        stats.users,
        stats.categories,
        stats.pendingOrders
    ],

    options: {
      chart: {
        type: "donut",
      },

      labels: [
        "Products",
        "Orders",
        "Users",
        "Revenue",
        "Pending"
      ],

      colors: [
        "#2563eb",
        "#16a34a",
        "#9333ea",
        "#f59e0b",
      ],

      legend: {
        position: "bottom",
      },
    },
  };

  // RADIAL CHART
  const radialChart = {
    series: [
        Math.min(
        Math.round((stats.orders / stats.products) * 100),
        100
  ),],

    options: {
      chart: {
        type: "radialBar",
      },

      plotOptions: {
        radialBar: {
          hollow: {
            size: "65%",
          },

          dataLabels: {
            value: {
              fontSize: "28px",
            },
          },
        },
      },

      colors: ["#dc2626"],

      labels: ["Performance"],
    },
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-8">
        Performance Dashboard Charts
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* BAR CHART */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-bold mb-4">
            Sales Analytics
          </h2>

          <Chart
            options={barChart.options}
            series={barChart.series}
            type="bar"
            height={320}
          />
        </div>

        {/* LINE CHART */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-bold mb-4">
            Weekly Users
          </h2>

          <Chart
            options={lineChart.options}
            series={lineChart.series}
            type="line"
            height={320}
          />
        </div>

        {/* DONUT CHART */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-bold mb-4">
            System Overview
          </h2>

          <Chart
            options={donutChart.options}
            series={donutChart.series}
            type="donut"
            height={320}
          />
        </div>

        {/* RADIAL CHART */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-bold mb-4">
            Server Performance
          </h2>

          <Chart
            options={radialChart.options}
            series={radialChart.series}
            type="radialBar"
            height={320}
          />
        </div>

      </div>
    </div>
  );
}