
import {
  Activity,
  CloudRain,
  Database,
  TrendingUp,
  FileBarChart,
} from 'lucide-react'

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

// Reusable chart container
function ChartCard({ title, description, children }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-[#111D2D]">
          {title}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          {description}
        </p>
      </div>

      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </div>
  )
}

// Reusable bar chart
function DemandBarChart({
  data,
  dataKey,
  fill = '#159C83',
  interval = 0,
  angle = -15,
}) {
  return (
    <BarChart
      data={data}
      margin={{
        top: 10,
        right: 10,
        left: 15,
        bottom: angle === 0 ? 10 : 20,
      }}
    >
      <CartesianGrid
        strokeDasharray="3 3"
        vertical={false}
        stroke="#E5E7EB"
      />

      <XAxis
        dataKey="label"
        tick={{ fontSize: 11 }}
        interval={interval}
        angle={angle}
        textAnchor={angle === 0 ? 'middle' : 'end'}
        height={angle === 0 ? 35 : 65}
        axisLine={false}
        tickLine={false}
      />

      <YAxis
        tick={{ fontSize: 11 }}
        axisLine={false}
        tickLine={false}
        width={55}
        label={{
          value: 'Average Bike Rentals',
          angle: -90,
          position: 'insideLeft',
          style: {
            textAnchor: 'middle',
            fill: '#6B7280',
            fontSize: 11,
          },
        }}
      />

      <Tooltip
        formatter={(value) => [
          Number(value).toFixed(1),
          'Average rentals',
        ]}
      />

      <Bar
        dataKey={dataKey}
        name="Average rentals"
        fill={fill}
        radius={[5, 5, 0, 0]}
      />
    </BarChart>
  )
}

// Reusable section heading
function SectionHeading({ title, description }) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-bold text-[#111D2D]">
        {title}
      </h2>

      <p className="text-sm text-gray-500 mt-1">
        {description}
      </p>
    </div>
  )
}

function DemandAnalysis() {

  // 1. Hourly average rental demand
  const hourlyData = [
    { label: '12 AM', rentals: 541.5 },
    { label: '1 AM', rentals: 426.2 },
    { label: '2 AM', rentals: 301.6 },
    { label: '3 AM', rentals: 203.3 },
    { label: '4 AM', rentals: 132.6 },
    { label: '5 AM', rentals: 139.1 },
    { label: '6 AM', rentals: 287.6 },
    { label: '7 AM', rentals: 606.0 },
    { label: '8 AM', rentals: 1015.7 },
    { label: '9 AM', rentals: 646.0 },
    { label: '10 AM', rentals: 527.8 },
    { label: '11 AM', rentals: 600.9 },
    { label: '12 PM', rentals: 699.4 },
    { label: '1 PM', rentals: 733.2 },
    { label: '2 PM', rentals: 758.8 },
    { label: '3 PM', rentals: 829.2 },
    { label: '4 PM', rentals: 930.6 },
    { label: '5 PM', rentals: 1138.5 },
    { label: '6 PM', rentals: 1502.9 },
    { label: '7 PM', rentals: 1195.1 },
    { label: '8 PM', rentals: 1069.0 },
    { label: '9 PM', rentals: 1031.4 },
    { label: '10 PM', rentals: 922.8 },
    { label: '11 PM', rentals: 671.1 },
  ]

  // 2. Seasonal average rental demand
  const seasonalData = [
    { label: 'Spring', rentals: 730.0 },
    { label: 'Summer', rentals: 1034.1 },
    { label: 'Autumn', rentals: 819.6 },
    { label: 'Winter', rentals: 225.5 },
  ]

  // 3. Average rentals by day of the week
  const dailyData = [
    { label: 'Monday', rentals: 730.6 },
    { label: 'Tuesday', rentals: 688.0 },
    { label: 'Wednesday', rentals: 740.3 },
    { label: 'Thursday', rentals: 690.7 },
    { label: 'Friday', rentals: 747.1 },
    { label: 'Saturday', rentals: 709.5 },
    { label: 'Sunday', rentals: 625.2 },
  ]

  // 4. Rainfall and average rental demand
  const rainfallData = [
    { label: 'No rain', rentals: 739.3 },
    { label: '0–1 mm', rentals: 219.2 },
    { label: '1–5 mm', rentals: 111.2 },
    { label: 'Above 5 mm', rentals: 71.1 },
  ]

  // 5. Temperature ranges and average rentals
  const temperatureData = [
    { label: '≤ -10°C', rentals: 141.4 },
    { label: '-10 to -5°C', rentals: 177.2 },
    { label: '-5 to 0°C', rentals: 231.8 },
    { label: '0 to 5°C', rentals: 330.3 },
    { label: '5 to 10°C', rentals: 517.8 },
    { label: '10 to 15°C', rentals: 677.8 },
    { label: '15 to 20°C', rentals: 839.5 },
    { label: '20 to 25°C', rentals: 1048.5 },
    { label: '25 to 30°C', rentals: 1220.8 },
    { label: '> 30°C', rentals: 1106.4 },
  ]

  // 6. Humidity ranges and average rentals
  const humidityData = [
    { label: '0–20%', rentals: 667.7 },
    { label: '20–30%', rentals: 718.0 },
    { label: '30–40%', rentals: 780.1 },
    { label: '40–50%', rentals: 862.3 },
    { label: '50–60%', rentals: 824.2 },
    { label: '60–70%', rentals: 746.2 },
    { label: '70–80%', rentals: 700.9 },
    { label: '80–90%', rentals: 442.6 },
    { label: '90–100%', rentals: 181.2 },
  ]

  // 7. Wind speed ranges and average rentals
  const windData = [
    { label: '0–1 m/s', rentals: 527.6 },
    { label: '1–2 m/s', rentals: 752.2 },
    { label: '2–3 m/s', rentals: 858.7 },
    { label: '3–4 m/s', rentals: 785.6 },
    { label: '4–5 m/s', rentals: 556.7 },
    { label: '5–6 m/s', rentals: 597.2 },
    { label: '6–8 m/s', rentals: 563.7 },
  ]

  // 8. Weekday vs weekend demand
  const dayTypeData = [
    { label: 'Weekday', rentals: 719.4 },
    { label: 'Weekend', rentals: 667.3 },
  ]

  return (
    <div className="space-y-6">

      {/* Welcome Banner */}
      <div className="bg-[#111D2D] rounded-2xl p-7 text-white">

        <div className="flex items-center gap-2 text-teal-300 text-sm mb-2">
          <Activity size={16} />
          <span>DEMAND ANALYTICS</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold">
          Discover patterns. Understand demand.
        </h2>

        <p className="text-sm text-gray-300 mt-3 max-w-2xl leading-relaxed">
          Explore historical bike rental patterns and examine how
          time, seasons, and weather conditions relate to demand.
        </p>

        <div className="flex flex-wrap items-center gap-5 mt-6">

          <div className="flex items-center gap-2">
            <Database size={17} className="text-[#49C5A5]" />
            <span className="text-sm text-gray-200">
              8,760 hourly records analyzed
            </span>
          </div>

          <div className="flex items-center gap-2">
            <TrendingUp size={17} className="text-[#49C5A5]" />
            <span className="text-sm text-gray-200">
              8 demand analysis views
            </span>
          </div>

        </div>
      </div>

      {/* Time-Based Demand Analysis */}
      <div>
        <SectionHeading
          title="Time-Based Demand Analysis"
          description="Understand how rental demand changes throughout the day, across seasons, and between weekdays and weekends."
        />

        {/* Hourly Demand */}
        <div className="mb-5">
          <ChartCard
            title="Hourly Bike Rental Demand"
            description="Average bike rentals during each hour of the day."
          >
            <BarChart
              data={hourlyData}
              margin={{
                top: 10,
                right: 10,
                left: 15,
                bottom: 20,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E5E7EB"
              />

              <XAxis
                dataKey="label"
                tick={{ fontSize: 11 }}
                interval={2}
                angle={-45}
                textAnchor="end"
                height={65}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={55}
                label={{
                  value: 'Average Bike Rentals',
                  angle: -90,
                  position: 'insideLeft',
                  style: {
                    textAnchor: 'middle',
                    fill: '#6B7280',
                    fontSize: 11,
                  },
                }}
              />

              <Tooltip
                formatter={(value) => [
                  Number(value).toFixed(1),
                  'Average rentals',
                ]}
              />

              <Bar
                dataKey="rentals"
                name="Average rentals"
                fill="#159C83"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ChartCard>
        </div>

        {/* Seasonal, Daily and Weekday/Weekend Demand */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

          <ChartCard
            title="Seasonal Demand"
            description="Average hourly rentals across the four seasons."
          >
            <DemandBarChart
              data={seasonalData}
              dataKey="rentals"
              angle={0}
            />
          </ChartCard>

          <ChartCard
            title="Daily Demand"
            description="Average rentals for each day of the week."
          >
            <DemandBarChart
              data={dailyData}
              dataKey="rentals"
              interval={0}
              angle={-25}
            />
          </ChartCard>

          <ChartCard
            title="Weekday vs Weekend Demand"
            description="Average rentals on weekdays compared with Saturdays and Sundays."
          >
            <DemandBarChart
              data={dayTypeData}
              dataKey="rentals"
              angle={0}
            />
          </ChartCard>

        </div>
      </div>

      {/* Weather Analysis */}
      <div>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center">
            <CloudRain size={22} className="text-[#159C83]" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111D2D]">
              Weather Impact Analysis
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Explore how different weather conditions are associated with changes in bike rental demand.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

          {/* Rainfall */}
          <ChartCard
            title="Rainfall vs Bike Rental Demand"
            description="Average rentals across different rainfall ranges."
          >
            <DemandBarChart
              data={rainfallData}
              dataKey="rentals"
              fill="#159C83"
              angle={0}
            />
          </ChartCard>

          {/* Temperature */}
          <ChartCard
            title="Temperature vs Bike Rental Demand"
            description="Average rentals grouped by temperature range."
          >
            <DemandBarChart
              data={temperatureData}
              dataKey="rentals"
              fill="#159C83"
              interval={1}
              angle={-25}
            />
          </ChartCard>

          {/* Humidity */}
          <ChartCard
            title="Humidity vs Bike Rental Demand"
            description="Average rentals grouped by humidity percentage."
          >
            <DemandBarChart
              data={humidityData}
              dataKey="rentals"
              fill="#159C83"
              interval={1}
              angle={-25}
            />
          </ChartCard>

          {/* Wind Speed */}
          <ChartCard
            title="Wind Speed vs Bike Rental Demand"
            description="Average rentals grouped by wind speed."
          >
            <DemandBarChart
              data={windData}
              dataKey="rentals"
              fill="#159C83"
              angle={-15}
            />
          </ChartCard>

        </div>
      </div>

      {/* Key Findings */}
      <div className="bg-[#111D2D] text-white p-6 rounded-2xl">

        <div className="flex items-center gap-2">
          <Activity size={19} className="text-teal-300" />

          <h3 className="text-lg font-semibold">
            Key Findings
          </h3>
        </div>

        <p className="text-sm text-gray-400 mt-1">
          Important patterns identified from the historical dataset.
        </p>

        <ul className="mt-5 space-y-3 text-sm text-gray-300 leading-6">

          <li>
            • Demand reaches its highest hourly average at 6 PM,
            with approximately 1,503 rentals.
          </li>

          <li>
            • Summer has the highest seasonal average,
            at approximately 1,034 rentals.
          </li>

          <li>
            • The 25–30°C temperature range has the highest
            average demand among the temperature groups.
          </li>

          <li>
            • Average rentals are substantially lower in the
            highest humidity ranges.
          </li>

          <li>
            • The no-rain group has a higher average rental count
            than the rainfall groups.
          </li>

          <li>
            • Weekday average demand is approximately 719 rentals,
            compared with 667 on weekends.
          </li>

        </ul>

        <p className="text-xs text-gray-400 mt-5 pt-4 border-t border-gray-700">
          Note: These findings describe associations and patterns in
          the historical dataset. They do not establish causal relationships.
        </p>

      </div>

      {/* Dataset Information */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">

        <div className="flex items-center gap-2 mb-4">
          <FileBarChart size={20} className="text-[#159C83]" />

          <h3 className="text-base font-bold text-[#111D2D]">
            Dataset Information
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          <div>
            <p className="text-xs text-gray-500">
              Dataset
            </p>

            <p className="text-sm font-semibold text-[#111D2D] mt-1">
              Seoul Bike Sharing Demand
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">
              Records Analyzed
            </p>

            <p className="text-sm font-semibold text-[#111D2D] mt-1">
              8,760 hourly records
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">
              Analysis Type
            </p>

            <p className="text-sm font-semibold text-[#111D2D] mt-1">
              Historical hourly rental data
            </p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default DemandAnalysis
