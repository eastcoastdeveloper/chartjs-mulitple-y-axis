const ctx = document.getElementById('multiAxisChart').getContext('2d');

new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Revenue ($)',
        data: [1200, 1900, 3000, 2500, 3200, 4000, 4500],
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.3)',
        yAxisID: 'y', // Left axis
        tension: 0.3,
      },
      {
        label: 'Units Sold',
        data: [50, 65, 70, 80, 95, 100, 105],
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.3)',
        yAxisID: 'y1', // Right axis
        tension: 0.3,
      },
    ],
  },
  options: {
    responsive: true,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    stacked: false,
    plugins: {
      title: {
        display: true,
        text: 'Revenue vs Units Sold (Two Y-Axes)',
      },
    },
    scales: {
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        title: {
          display: true,
          text: 'Revenue ($)',
        },
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        grid: {
          drawOnChartArea: false, // keeps right axis grid separate
        },
        title: {
          display: true,
          text: 'Units Sold',
        },
      },
    },
  },
});
