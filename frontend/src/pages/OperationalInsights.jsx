
import {
  Clock,
  TrendingUp,
  CloudRain,
  CalendarDays,
  Bike,
  Wrench,
  Users,
  Lightbulb,
  Activity,
  Database,
} from 'lucide-react'

// Reusable insight card
function InsightCard({ icon: Icon, title, value, description }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-gray-200">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <Icon size={21} className="text-[#159C83]" />
      </div>

      <h3 className="text-2xl font-bold text-[#111D2D] mt-3">
        {value}
      </h3>

      <p className="text-sm text-gray-500 mt-2 leading-5">
        {description}
      </p>
    </div>
  )
}

// Reusable recommendation card
function RecommendationCard({ icon: Icon, title, description }) {
  return (
    <div className="flex gap-4 bg-white p-5 rounded-xl border border-gray-200">
      <div className="w-11 h-11 rounded-lg bg-[#E8F5F1] flex items-center justify-center shrink-0">
        <Icon size={22} className="text-[#159C83]" />
      </div>

      <div>
        <h4 className="font-semibold text-[#111D2D]">
          {title}
        </h4>

        <p className="text-sm text-gray-500 mt-2 leading-6">
          {description}
        </p>
      </div>
    </div>
  )
}

// Reusable section heading
function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
        <Icon size={21} className="text-[#159C83]" />
      </div>

      <div>
        <h2 className="text-xl font-bold text-[#111D2D]">
          {title}
        </h2>

        {description && (
          <p className="text-sm text-gray-500 mt-1">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}

function OperationalInsights() {
  return (
    <div className="space-y-6">

      {/* Welcome Banner */}
      <div className="bg-[#111D2D] rounded-2xl p-7 text-white">

        <div className="flex items-center gap-2 text-teal-300 text-sm mb-2">
          <Activity size={16} />
          <span>OPERATIONAL INTELLIGENCE</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold">
          Understand demand. Plan smarter.
        </h2>

        <p className="text-sm text-gray-300 mt-3 max-w-2xl leading-relaxed">
          Turn historical bike rental patterns into practical
          operational insights and data-driven planning suggestions.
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
              Data-driven recommendations
            </span>
          </div>

        </div>
      </div>

      {/* Demand Overview */}
      <div>

        <SectionHeading
          icon={TrendingUp}
          title="Demand Overview"
          description="Important demand patterns identified from the historical dataset."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

          <InsightCard
            icon={TrendingUp}
            title="Peak Demand"
            value="6:00 PM"
            description="Approximately 1,503 average rentals per hour."
          />

          <InsightCard
            icon={Clock}
            title="Lowest Demand"
            value="4:00 AM"
            description="Approximately 133 average rentals per hour."
          />

          <InsightCard
            icon={CalendarDays}
            title="Highest-Demand Season"
            value="Summer"
            description="Approximately 1,034 average rentals per hour."
          />

          <InsightCard
            icon={CloudRain}
            title="Rainfall Pattern"
            value="Lower Demand"
            description="Average hourly rentals are lower in the higher rainfall groups."
          />

        </div>
      </div>

      {/* Peak and Low Demand */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        {/* High-Demand Periods */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">

          <div className="flex items-center gap-2">
            <TrendingUp className="text-[#159C83]" size={22} />

            <h3 className="text-lg font-semibold text-[#111D2D]">
              High-Demand Periods
            </h3>
          </div>

          <p className="text-sm text-gray-500 mt-3">
            The dataset shows higher average hourly rentals during
            the following hours.
          </p>

          <div className="mt-5 space-y-5">

            {/* 6 PM */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">6:00 PM</span>
                <span className="text-gray-500">1,503 rentals/hour</span>
              </div>

              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-[#159C83] h-2 rounded-full w-full" />
              </div>
            </div>

            {/* 7 PM */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">7:00 PM</span>
                <span className="text-gray-500">1,195 rentals/hour</span>
              </div>

              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-[#159C83] h-2 rounded-full w-[80%]" />
              </div>
            </div>

            {/* 5 PM */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">5:00 PM</span>
                <span className="text-gray-500">1,139 rentals/hour</span>
              </div>

              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-[#159C83] h-2 rounded-full w-[76%]" />
              </div>
            </div>

            {/* 8 PM */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">8:00 PM</span>
                <span className="text-gray-500">1,069 rentals/hour</span>
              </div>

              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-[#159C83] h-2 rounded-full w-[71%]" />
              </div>
            </div>

          </div>
        </div>

        {/* Low-Demand Periods */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">

          <div className="flex items-center gap-2">
            <Clock className="text-[#F0A64A]" size={22} />

            <h3 className="text-lg font-semibold text-[#111D2D]">
              Low-Demand Periods
            </h3>
          </div>

          <p className="text-sm text-gray-500 mt-3">
            Average hourly rentals are considerably lower during
            the early morning hours.
          </p>

          <div className="mt-5 space-y-4">

            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <span className="font-medium text-sm">4:00 AM</span>
              <span className="text-sm text-gray-500">133 rentals/hour</span>
            </div>

            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <span className="font-medium text-sm">5:00 AM</span>
              <span className="text-sm text-gray-500">139 rentals/hour</span>
            </div>

            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <span className="font-medium text-sm">3:00 AM</span>
              <span className="text-sm text-gray-500">203 rentals/hour</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-medium text-sm">2:00 AM</span>
              <span className="text-sm text-gray-500">302 rentals/hour</span>
            </div>

          </div>
        </div>

      </div>

      {/* Seasonal Demand Planning */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">

        <SectionHeading
          icon={CalendarDays}
          title="Seasonal Demand Planning"
          description="Average hourly rental demand across the four seasons."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

          <div className="bg-[#F3F6F8] rounded-xl p-5">
            <p className="text-sm text-gray-500">Summer</p>

            <h4 className="text-2xl font-bold text-[#159C83] mt-2">
              1,034
            </h4>

            <p className="text-xs text-gray-500 mt-2">
              Highest seasonal demand
            </p>
          </div>

          <div className="bg-[#F3F6F8] rounded-xl p-5">
            <p className="text-sm text-gray-500">Autumn</p>

            <h4 className="text-2xl font-bold text-[#111D2D] mt-2">
              820
            </h4>

            <p className="text-xs text-gray-500 mt-2">
              Second-highest demand
            </p>
          </div>

          <div className="bg-[#F3F6F8] rounded-xl p-5">
            <p className="text-sm text-gray-500">Spring</p>

            <h4 className="text-2xl font-bold text-[#111D2D] mt-2">
              730
            </h4>

            <p className="text-xs text-gray-500 mt-2">
              Moderate demand
            </p>
          </div>

          <div className="bg-[#F3F6F8] rounded-xl p-5">
            <p className="text-sm text-gray-500">Winter</p>

            <h4 className="text-2xl font-bold text-[#F0A64A] mt-2">
              226
            </h4>

            <p className="text-xs text-gray-500 mt-2">
              Lowest seasonal demand
            </p>
          </div>

        </div>

        <p className="text-xs text-gray-400 mt-4">
          All seasonal values represent average rentals per hour.
        </p>
      </div>

      {/* Weather-Based Insights */}
      <div>

        <SectionHeading
          icon={CloudRain}
          title="Weather-Based Insights"
          description="Explore how rainfall conditions are associated with bike rental demand."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div className="bg-white p-6 rounded-xl border border-gray-200">

            <p className="text-sm text-gray-500">
              No Rain
            </p>

            <h4 className="text-2xl font-bold text-[#159C83] mt-2">
              739 rentals/hour
            </h4>

            <p className="text-sm text-gray-500 mt-2">
              Average hourly rentals recorded when rainfall was zero.
            </p>

          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200">

            <p className="text-sm text-gray-500">
              Rainfall Above 5 mm
            </p>

            <h4 className="text-2xl font-bold text-[#F0A64A] mt-2">
              71 rentals/hour
            </h4>

            <p className="text-sm text-gray-500 mt-2">
              Average hourly rentals recorded in this rainfall group.
            </p>

          </div>

        </div>

        <p className="text-xs text-gray-400 mt-3">
          These values show an observed association in the historical
          dataset and do not establish a causal relationship.
        </p>
      </div>

      {/* Weekday vs Weekend */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">

        <SectionHeading
          icon={CalendarDays}
          title="Weekday vs Weekend"
          description="Compare average hourly bike rental demand across weekdays and weekends."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          <div className="bg-[#F3F6F8] rounded-xl p-5">
            <p className="text-sm text-gray-500">
              Weekday Average
            </p>

            <h4 className="text-3xl font-bold text-[#159C83] mt-2">
              719
            </h4>

            <p className="text-xs text-gray-500 mt-2">
              Monday to Friday · Rentals per hour
            </p>
          </div>

          <div className="bg-[#F3F6F8] rounded-xl p-5">
            <p className="text-sm text-gray-500">
              Weekend Average
            </p>

            <h4 className="text-3xl font-bold text-[#111D2D] mt-2">
              667
            </h4>

            <p className="text-xs text-gray-500 mt-2">
              Saturday and Sunday · Rentals per hour
            </p>
          </div>

        </div>
      </div>

      {/* Operational Recommendations */}
      <div>

        <SectionHeading
          icon={Lightbulb}
          title="Operational Recommendations"
          description="Practical planning suggestions based on the identified historical demand patterns."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <RecommendationCard
            icon={Bike}
            title="Prepare for Evening Demand"
            description="Consider planning sufficient overall bike capacity and operational support around the 5 PM to 8 PM period, when historical hourly demand is relatively high. These figures support general planning, not exact station-level capacity calculations."
          />

          <RecommendationCard
            icon={Wrench}
            title="Schedule Maintenance Carefully"
            description="Consider quieter early-morning periods when planning routine maintenance, while ensuring that bikes are ready before demand increases."
          />

          <RecommendationCard
            icon={CloudRain}
            title="Consider Weather Conditions"
            description="Include rainfall and other weather conditions when estimating expected demand, since the dataset shows lower average rentals in the heavier rainfall groups."
          />

          <RecommendationCard
            icon={Users}
            title="Plan for Seasonal Changes"
            description="Consider higher overall demand during summer and review operational requirements during the lower-demand winter period."
          />

        </div>
      </div>

      {/* Dataset Information */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">

        <div className="flex items-center gap-2">
          <Database size={20} className="text-[#159C83]" />

          <h3 className="font-semibold text-lg text-[#111D2D]">
            Dataset Information
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-5">

          <div>
            <p className="text-sm text-gray-500">Dataset</p>
            <p className="font-semibold text-[#111D2D] mt-1">
              Seoul Bike Sharing Demand
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Historical Coverage</p>
            <p className="font-semibold text-[#111D2D] mt-1">
              Dec 2017 – Nov 2018
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Records</p>
            <p className="font-semibold text-[#111D2D] mt-1">
              8,760 hourly records
            </p>
          </div>

        </div>
      </div>

      {/* Scope Limitation */}
      <div className="bg-[#111D2D] text-white p-6 rounded-xl">

        <div className="flex items-center gap-2">
          <Activity size={20} className="text-teal-300" />

          <h3 className="font-semibold text-lg">
            Important Planning Note
          </h3>
        </div>

        <p className="text-sm text-gray-300 mt-3 leading-6">
          These recommendations are based on historical hourly rental
          patterns from the Seoul Bike Sharing Demand dataset. The
          dataset contains total rental counts rather than individual
          station inventory or real-time bike availability.
        </p>

        <p className="text-sm text-gray-400 mt-3 leading-6">
          Therefore, SmartRide AI provides demand-based planning
          insights rather than exact station-level bike allocation
          or redistribution instructions.
        </p>

      </div>

    </div>
  )
}

export default OperationalInsights
