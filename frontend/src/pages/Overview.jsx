
import { useCallback, useEffect, useState } from 'react'

import {
  Activity,
  Bike,
  Database,
  BrainCircuit,
  TrendingUp,
  Clock,
  CloudRain,
  Sun,
  RefreshCw,
  AlertCircle,
} from 'lucide-react'

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

// Hourly rental demand (24-hour average)
const hourlyData = [
  { hour: '12 AM', rentals: 541.46 },
  { hour: '1 AM', rentals: 426.18 },
  { hour: '2 AM', rentals: 301.63 },
  { hour: '3 AM', rentals: 203.33 },
  { hour: '4 AM', rentals: 132.59 },
  { hour: '5 AM', rentals: 139.08 },
  { hour: '6 AM', rentals: 287.56 },
  { hour: '7 AM', rentals: 606.01 },
  { hour: '8 AM', rentals: 1015.70 },
  { hour: '9 AM', rentals: 645.98 },
  { hour: '10 AM', rentals: 527.82 },
  { hour: '11 AM', rentals: 600.85 },
  { hour: '12 PM', rentals: 699.44 },
  { hour: '1 PM', rentals: 733.25 },
  { hour: '2 PM', rentals: 758.82 },
  { hour: '3 PM', rentals: 829.19 },
  { hour: '4 PM', rentals: 930.62 },
  { hour: '5 PM', rentals: 1138.51 },
  { hour: '6 PM', rentals: 1502.93 },
  { hour: '7 PM', rentals: 1195.15 },
  { hour: '8 PM', rentals: 1068.96 },
  { hour: '9 PM', rentals: 1031.45 },
  { hour: '10 PM', rentals: 922.80 },
  { hour: '11 PM', rentals: 671.13 },
]

// Seasonal rental demand
const seasonalData = [
  { season: 'Spring', rentals: 730.0 },
  { season: 'Summer', rentals: 1034.1 },
  { season: 'Autumn', rentals: 819.6 },
  { season: 'Winter', rentals: 225.5 },
]

// Model performance data
const modelPerformance = [
  { model: 'Moving Average', MAE: 451.01, RMSE: 585.36 },
  { model: 'Random Forest', MAE: 221.45, RMSE: 320.36 },
  { model: 'Hybrid Model', MAE: 206.22, RMSE: 313.18 },
]

// Reusable metric card
function MetricCard({ title, value, description, icon: Icon }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>

        <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center">
          <Icon size={20} className="text-[#159C83]" />
        </div>
      </div>

      <h2 className="text-2xl font-bold text-[#111D2D] mt-3">
        {value}
      </h2>

      <p className="text-xs text-gray-500 mt-2">
        {description}
      </p>
    </div>
  )
}

// Reusable section heading
function SectionHeading({ title, description }) {
  return (
    <div className="mb-4">
      <h2 className="text-lg font-bold text-[#111D2D]">
        {title}
      </h2>

      <p className="text-sm text-gray-500 mt-1">
        {description}
      </p>
    </div>
  )
}

function Overview() {
  const [latestPrediction, setLatestPrediction] = useState(null)
  const [loadingPrediction, setLoadingPrediction] = useState(true)
  const [predictionError, setPredictionError] = useState('')

  // Fetch the latest prediction from Spring Boot
  const fetchLatestPrediction = useCallback(async () => {
    try {
      setLoadingPrediction(true)
      setPredictionError('')

      const response = await fetch(
        'http://localhost:8080/api/history'
      )

      if (!response.ok) {
        throw new Error('Unable to retrieve prediction history.')
      }

      const data = await response.json()

      if (!Array.isArray(data)) {
        throw new Error('Invalid prediction history response.')
      }

      setLatestPrediction(data.length > 0 ? data[0] : null)

    } catch (error) {
      console.error('Error fetching latest prediction:', error)
      setPredictionError(
        'Unable to load the latest prediction. Please try again.'
      )
    } finally {
      setLoadingPrediction(false)
    }
  }, [])

  useEffect(() => {
    fetchLatestPrediction()
  }, [fetchLatestPrediction])

  return (
    <div className="space-y-6">

      {/* Welcome Banner */}
      <div className="bg-[#111D2D] rounded-2xl p-7 text-white">

        <div className="flex items-center gap-2 text-teal-300 text-sm mb-2">
          <Activity size={16} />
          <span>BIKE-SHARING ANALYTICS</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold">
          Understand demand. Plan smarter.
        </h2>

        <p className="text-sm text-gray-300 mt-3 max-w-2xl leading-relaxed">
          Explore bike rental patterns, monitor demand trends, and use
          AI-powered forecasts to support better operational decisions.
        </p>

        <div className="flex flex-wrap items-center gap-5 mt-6">

          <div className="flex items-center gap-2">
            <Database size={17} className="text-[#49C5A5]" />
            <span className="text-sm text-gray-200">
              8,760 hourly records
            </span>
          </div>

          <div className="flex items-center gap-2">
            <BrainCircuit size={17} className="text-[#49C5A5]" />
            <span className="text-sm text-gray-200">
              AI-powered insights
            </span>
          </div>

        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        <MetricCard
          title="Average Hourly Rentals"
          value="705"
          description="Average rentals across the dataset"
          icon={Bike}
        />

        <MetricCard
          title="Dataset Records"
          value="8,760"
          description="Hourly bike rental observations"
          icon={Database}
        />

        <MetricCard
          title="Random Forest MAE"
          value="221.45"
          description="Mean Absolute Error (rentals)"
          icon={BrainCircuit}
        />

        <MetricCard
          title="Hybrid Model MAE"
          value="206.22"
          description="Lowest MAE among evaluated models"
          icon={TrendingUp}
        />

      </div>

      {/* Demand Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Hourly Demand Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">

          <SectionHeading
            title="Hourly Rental Demand"
            description="Average bike rentals across all 24 hours"
          />

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5E7EB"
                />

                <XAxis
                  dataKey="hour"
                  interval={2}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  label={{
                    value: 'Average Bike Rentals',
                    angle: -90,
                    position: 'insideLeft',
                    style: { textAnchor: 'middle', fill: '#6B7280', fontSize: 11 },
                  }}
                />

                <Tooltip
                  formatter={(value) => [
                    Number(value).toFixed(2),
                    'Average Rentals',
                  ]}
                />

                <Line
                  type="monotone"
                  dataKey="rentals"
                  name="Average Rentals"
                  stroke="#159C83"
                  strokeWidth={3}
                  dot={{ r: 3, fill: '#159C83' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* Seasonal Demand Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">

          <SectionHeading
            title="Seasonal Rental Demand"
            description="Average bike rentals across different seasons"
          />

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={seasonalData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5E7EB"
                />

                <XAxis
                  dataKey="season"
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  label={{
                    value: 'Average Bike Rentals',
                    angle: -90,
                    position: 'insideLeft',
                    style: { textAnchor: 'middle', fill: '#6B7280', fontSize: 11 },
                  }}
                />

                <Tooltip
                  formatter={(value) => [
                    Number(value).toFixed(2),
                    'Average Rentals',
                  ]}
                />

                <Bar
                  dataKey="rentals"
                  name="Average Rentals"
                  fill="#159C83"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

      </div>

      {/* Model Performance */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* MAE Comparison */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">

          <SectionHeading
            title="MAE Comparison"
            description="Mean Absolute Error across the three models"
          />

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={modelPerformance}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5E7EB"
                />

                <XAxis
                  dataKey="model"
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                />

                <YAxis
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  label={{
                    value: 'Prediction Error (rentals)',
                    angle: -90,
                    position: 'insideLeft',
                    style: { textAnchor: 'middle', fill: '#6B7280', fontSize: 11 },
                  }}
                />

                <Tooltip
                  formatter={(value) => [
                    Number(value).toFixed(2),
                    'MAE',
                  ]}
                />

                <Bar
                  dataKey="MAE"
                  name="MAE"
                  fill="#159C83"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="text-xs text-gray-500 mt-2">
            Lower MAE indicates smaller average prediction errors.
          </p>

        </div>

        {/* RMSE Comparison */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">

          <SectionHeading
            title="RMSE Comparison"
            description="Root Mean Squared Error across the three models"
          />

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={modelPerformance}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5E7EB"
                />

                <XAxis
                  dataKey="model"
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                />

                <YAxis
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  label={{
                    value: 'Prediction Error (rentals)',
                    angle: -90,
                    position: 'insideLeft',
                    style: { textAnchor: 'middle', fill: '#6B7280', fontSize: 11 },
                  }}
                />

                <Tooltip
                  formatter={(value) => [
                    Number(value).toFixed(2),
                    'RMSE',
                  ]}
                />

                <Bar
                  dataKey="RMSE"
                  name="RMSE"
                  fill="#159C83"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="text-xs text-gray-500 mt-2">
            Lower RMSE indicates smaller prediction errors, with larger errors penalized more heavily.
          </p>

        </div>

      </div>

      {/* Model Evaluation Note */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <AlertCircle size={19} className="text-blue-600 mt-0.5 shrink-0" />

          <div>
            <h3 className="text-sm font-semibold text-[#111D2D]">
              Model Evaluation Note
            </h3>

            <p className="text-sm text-gray-600 mt-1 leading-relaxed">
              The Moving Average baseline uses actual previous test observations
              for rolling one-step-ahead predictions, while the Random Forest
              and Hybrid models use input features. Therefore, the performance
              comparison should be interpreted with this evaluation difference
              in mind.
            </p>
          </div>
        </div>
      </div>

      {/* Latest Prediction */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">

        <div className="flex flex-wrap items-center justify-between gap-6">

          {/* Left Side */}
          <div className="flex items-center gap-4">

            <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center">
              <BrainCircuit size={23} className="text-[#159C83]" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#111D2D]">
                Latest AI Prediction
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Most recent prediction generated by the system
              </p>
            </div>

          </div>

          {/* Right Side */}
          <div className="flex flex-wrap items-center gap-6">

            {loadingPrediction ? (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <RefreshCw size={16} className="animate-spin" />
                Loading latest prediction...
              </div>
            ) : predictionError ? (
              <div className="flex flex-wrap items-center gap-3">

                <p className="text-sm text-red-600">
                  {predictionError}
                </p>

                <button
                  onClick={fetchLatestPrediction}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-50 text-[#159C83] text-sm font-medium hover:bg-teal-100 transition"
                >
                  <RefreshCw size={15} />
                  Retry
                </button>

              </div>
            ) : latestPrediction ? (
              <>
                <div>
                  <p className="text-xs text-gray-500">
                    Predicted Bike Rentals
                  </p>

                  <h3 className="text-3xl font-bold text-[#159C83] mt-1">
                    {Number(latestPrediction.predictedRentals).toFixed(2)}
                  </h3>
                </div>

                <div className="text-sm text-gray-500">
                  <p>Prediction ID: #{latestPrediction.id}</p>

                  <p className="mt-1">
                    {new Date(latestPrediction.createdAt).toLocaleString()}
                  </p>
                </div>
              </>
            ) : (
              <p className="text-sm text-gray-500">
                No predictions available yet. Generate your first prediction
                from the AI Forecasting page.
              </p>
            )}

          </div>

        </div>

      </div>

      {/* Key Insights */}
      <div>

        <SectionHeading
          title="Key Demand Insights"
          description="Important patterns identified from the dataset"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Peak Demand */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">

            <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center mb-4">
              <Clock size={20} className="text-[#159C83]" />
            </div>

            <h3 className="font-semibold text-[#111D2D]">
              Peak Demand Hour
            </h3>

            <p className="text-2xl font-bold text-[#159C83] mt-2">
              6 PM
            </p>

            <p className="text-sm text-gray-500 mt-2">
              The highest average rental demand occurs during the evening
              peak.
            </p>

          </div>

          {/* Seasonal Demand */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">

            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center mb-4">
              <Sun size={20} className="text-amber-500" />
            </div>

            <h3 className="font-semibold text-[#111D2D]">
              Highest Seasonal Demand
            </h3>

            <p className="text-2xl font-bold text-[#159C83] mt-2">
              Summer
            </p>

            <p className="text-sm text-gray-500 mt-2">
              Summer records the highest average bike rental demand among
              the four seasons.
            </p>

          </div>

          {/* Rainfall Impact */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">

            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center mb-4">
              <CloudRain size={20} className="text-blue-500" />
            </div>

            <h3 className="font-semibold text-[#111D2D]">
              Rainfall Impact
            </h3>

            <p className="text-2xl font-bold text-[#159C83] mt-2">
              Lower Demand
            </p>

            <p className="text-sm text-gray-500 mt-2">
              Bike rentals are generally lower during periods of rainfall.
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Overview
