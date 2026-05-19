import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler
} from "chart.js";

import { Line } from "react-chartjs-2";
import { ChartContainer, ChartTitle } from "../../styles/WeatherChart.styled";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler
);

export default function WeatherChart({ forecast }) {
  if (!forecast) return null;

  const hourlyData = forecast.list.slice(0, 8);

  const labels = hourlyData.map(item =>
    item.dt_txt.split(" ")[1].slice(0, 5)
  );

  const temps = hourlyData.map(item => item.main.temp);
  console.log(temps)

  const data = {
    labels,
    datasets: [
      {
        data: temps,
        borderColor: "#F2994A",
        borderWidth: 3,
        tension: 0.4,
        pointRadius: 0
      }
    ]
  };

  const options = {
    layout: {
      padding: {
        top: 20,
        right: 20,
        bottom: 10,
        left: 30
      }
    },
    scales: {
      x: {
        position: "top",
        ticks: {
          padding: 15,
          color: "#000000",
          font: {
            family: "Montserrat",
            weight: 500,
            size: 11
          }
        },
        grid: {
          drawBorder: false,
          color: "#B5B5B5"
        }
      },
      y: {
        min: Math.floor(Math.min(...temps)) - 2,
        max: Math.ceil(Math.max(...temps)) + 2,
        ticks: {
          padding: 10,
          stepSize: 5,
          callback: (value) => value + "°C",
          color: "#000000",
          font: {
            family: "Montserrat",
            weight: 500,
            size: 11
          }
        },
        grid: {
          drawBorder: false,
          color: "#B5B5B5"
        }
      }
    }
  };

  return (
    <ChartContainer>
      <ChartTitle>Hourly forecast</ChartTitle>
      <Line data={data} options={options} />
    </ChartContainer>
  );
}