import React from 'react'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

const BarChart = ({ darkMode }) => {
  const textColor = darkMode ? "#ffffff" : "#111111"

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Income",
        data: [3500, 4000, 3200, 3700, 3800, 4200],
        backgroundColor: darkMode
          ? "linear-gradient(90deg, #00ffe0, #00b3ff)"
          : "#007bff",
        borderRadius: 12
      },
      {
        label: "Expenses",
        data: [2000, 2100, 2300, 2500, 1800, 2000],
        backgroundColor: darkMode
          ? "linear-gradient(90deg, #ff4dff, #ff00d4)"
          : "#dc3545",
        borderRadius: 12
      }
    ]
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: { color: textColor, font: { weight: "bold" } }
      },
      title: {
        display: true,
        text: "Monthly Income vs Expenses",
        color: textColor,
        font: { size: 20, weight: "bold" }
      },
      tooltip: {
        enabled: true,
        titleColor: textColor,
        bodyColor: textColor,
        backgroundColor: darkMode ? "rgba(20,20,40,0.9)" : "#ffffff"
      }
    },
    scales: {
      x: {
        ticks: { color: textColor, font: { weight: "bold" } },
        grid: { color: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)" }
      },
      y: {
        ticks: { color: textColor, font: { weight: "bold" } },
        grid: { color: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)" }
      }
    }
  }

  return <Bar data={data} options={options} />
}

export default BarChart
