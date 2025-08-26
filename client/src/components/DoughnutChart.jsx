import React from 'react'
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJs, ArcElement,Tooltip, Legend } from 'chart.js'

ChartJs.register(ArcElement, Tooltip, Legend)

const DoughnutChart = () => {
    const data = {
  labels: ['Housing', 'Food', 'Transportation', 'Entertainment', 'Utilities', 'Other'],
  datasets:[
    {
      label: 'Expenses by Category',
      data: [3000, 2000, 1500, 1000, 800, 500],
      backgroundColor: ['#20c997', '#0d6efd', '#6f42c1', '#fd7e14', '#dc3545', '#adb5bd'],
      hoverOffset: 4,
    }
  ]
}

    const options = {
        responsive: true,
        plugins:{
            legend :{
                position: 'right',
                labels: {
                boxWidth: 20,
                padding: 10,
                }
            },

            tooltip :{
                callbacks:{
                    label: (tooltipItem) => {
                        const percentage = ((tooltipItem.raw / 10000) * 100).toFixed(2);
                            return `${tooltipItem.label}: $${tooltipItem.raw} (${percentage}%)`;
          },
        },
      },
    },
  };
  return (
    <>
      <div style={{ width: '250px', margin: '50px auto' }}>
          <Doughnut data={data} options={options} />
      </div>
    </>
  )
}

export default DoughnutChart
