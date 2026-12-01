
import { useState } from 'react'

import {
  BrainCircuit,
  Sparkles,
  Activity,
  Database,
  TrendingUp,
  CalendarDays,
  CloudSun,
  Settings2,
  AlertTriangle,
  CheckCircle2,
  LoaderCircle,
} from 'lucide-react'

const DATASET_START = '2017-12-01'
const DATASET_END = '2018-11-30'

// Determine the season using the Seoul dataset's seasonal calendar.
function getSeasonFromMonth(month) {
  if ([3, 4, 5].includes(month)) return 'Spring'
  if ([6, 7, 8].includes(month)) return 'Summer'
  if ([9, 10, 11].includes(month)) return 'Autumn'

  return 'Winter'
}

function AIForecasting() {

  // Store the user's prediction inputs.
  const [formData, setFormData] = useState({
    date: '2018-11-30',
    hour: '18',
    temperature: '12',
    humidity: '58',
    windSpeed: '1.7',
    visibility: '1500',
    dewPoint: '4',
    solarRadiation: '0.5',
    rainfall: '0',
    snowfall: '0',
    season: 'Autumn',
    holiday: 'No Holiday',
    functioningDay: 'Yes',
  })

  // Store the prediction result and request status.
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [predictionDate, setPredictionDate] = useState('')

  // Check whether the selected date is within the dataset period.
  const isOutsideDataset =
    formData.date !== '' &&
    (formData.date < DATASET_START || formData.date > DATASET_END)

  // Update form inputs.
  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => {
      const updated = {
        ...previous,
        [name]: value,
      }

      // Automatically update the season when the date changes.
      if (name === 'date' && value) {
        const month = Number(value.split('-')[1])
        updated.season = getSeasonFromMonth(month)
      }

      return updated
    })

    // Clear an old prediction when the user changes an input.
    setPrediction(null)
    setPredictionDate('')
    setError('')
  }

  // Validate the input values before sending a request.
  function validateInputs() {
    if (!formData.date) {
      return 'Please select a date.'
    }

    const dateParts = formData.date.split('-').map(Number)

    if (dateParts.length !== 3 || dateParts.some(Number.isNaN)) {
      return 'Please enter a valid date.'
    }

    const [year, month, day] = dateParts

    const selectedDate = new Date(Date.UTC(year, month - 1, day))

    if (
      selectedDate.getUTCFullYear() !== year ||
      selectedDate.getUTCMonth() !== month - 1 ||
      selectedDate.getUTCDate() !== day
    ) {
      return 'Please select a valid calendar date.'
    }

    const numericFields = [
      ['Hour', formData.hour],
      ['Temperature', formData.temperature],
      ['Humidity', formData.humidity],
      ['Wind speed', formData.windSpeed],
      ['Visibility', formData.visibility],
      ['Dew point temperature', formData.dewPoint],
      ['Solar radiation', formData.solarRadiation],
      ['Rainfall', formData.rainfall],
      ['Snowfall', formData.snowfall],
    ]

    for (const [fieldName, value] of numericFields) {
      if (value.trim() === '' || !Number.isFinite(Number(value))) {
        return `Please enter a valid value for ${fieldName}.`
      }
    }

    const hour = Number(formData.hour)
    const humidity = Number(formData.humidity)

    if (hour < 0 || hour > 23 || !Number.isInteger(hour)) {
      return 'Hour must be between 0 and 23.'
    }

    if (humidity < 0 || humidity > 100) {
      return 'Humidity must be between 0 and 100%.'
    }

    const nonNegativeFields = [
      ['Wind speed', formData.windSpeed],
      ['Visibility', formData.visibility],
      ['Solar radiation', formData.solarRadiation],
      ['Rainfall', formData.rainfall],
      ['Snowfall', formData.snowfall],
    ]

    for (const [fieldName, value] of nonNegativeFields) {
      if (Number(value) < 0) {
        return `${fieldName} cannot be negative.`
      }
    }

    return ''
  }

  // Generate the prediction.
  async function handleSubmit(event) {
    event.preventDefault()

    setPrediction(null)
    setPredictionDate('')
    setError('')

    const validationError = validateInputs()

    if (validationError) {
      setError(validationError)
      return
    }

    setLoading(true)

    try {
      // Extract date information.
      const [year, month, day] = formData.date.split('-').map(Number)

      // UTC avoids local timezone affecting the weekday calculation.
      const selectedDate = new Date(
        Date.UTC(year, month - 1, day)
      )

      // Convert JavaScript weekday to Monday = 0.
      const dayOfWeek = (selectedDate.getUTCDay() + 6) % 7

      // Prepare the 21 features expected by the ML model.
      const inputData = {
        Hour: Number(formData.hour),

        'Temperature(°C)': Number(formData.temperature),
        'Humidity(%)': Number(formData.humidity),
        'Wind speed (m/s)': Number(formData.windSpeed),
        'Visibility (10m)': Number(formData.visibility),
        'Dew point temperature(°C)': Number(formData.dewPoint),
        'Solar Radiation (MJ/m2)': Number(formData.solarRadiation),
        'Rainfall(mm)': Number(formData.rainfall),
        'Snowfall (cm)': Number(formData.snowfall),

        Year: year,
        Month: month,
        Day: day,
        DayOfWeek: dayOfWeek,

        Seasons_Autumn: Number(formData.season === 'Autumn'),
        Seasons_Spring: Number(formData.season === 'Spring'),
        Seasons_Summer: Number(formData.season === 'Summer'),
        Seasons_Winter: Number(formData.season === 'Winter'),

        Holiday_Holiday: Number(formData.holiday === 'Holiday'),
        'Holiday_No Holiday': Number(formData.holiday === 'No Holiday'),

        'Functioning Day_No': Number(formData.functioningDay === 'No'),
        'Functioning Day_Yes': Number(formData.functioningDay === 'Yes'),
      }

      // Send the request through Spring Boot.
      const response = await fetch(
        'http://localhost:8080/api/predict',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(inputData),
        }
      )

      // Handle unsuccessful backend responses.
      if (!response.ok) {
        let errorMessage =
          'Prediction request failed. Please check your backend services.'

        try {
          const errorData = await response.json()

          if (errorData.detail) {
            errorMessage = errorData.detail
          } else if (errorData.message) {
            errorMessage = errorData.message
          }
        } catch {
          // Keep the default error message if the response is not JSON.
        }

        throw new Error(errorMessage)
      }

      const result = await response.json()

      // Ensure the backend returned a valid prediction.
      if (
        typeof result.predicted_rentals !== 'number' ||
        !Number.isFinite(result.predicted_rentals)
      ) {
        throw new Error(
          'The server returned an invalid prediction. Please try again.'
        )
      }

      setPrediction(result.predicted_rentals)
      setPredictionDate(formData.date)

    } catch (err) {
      if (err instanceof TypeError) {
        setError(
          'Unable to connect to the backend. Make sure Spring Boot and FastAPI are running.'
        )
      } else {
        setError(err.message || 'Something went wrong. Please try again.')
      }

    } finally {
      setLoading(false)
    }
  }

  // Reusable input styling.
  const inputStyle =
    'w-full mt-2 px-4 py-3 border border-gray-200 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition'

  const labelStyle = 'text-sm font-medium text-gray-700'

  const sectionTitleStyle =
    'font-semibold text-[#111D2D] flex items-center gap-2 mb-4'

  return (
    <div className="space-y-6">

      {/* Welcome Banner */}
      <div className="bg-[#111D2D] rounded-2xl p-7 text-white">

        <div className="flex items-center gap-2 text-teal-300 text-sm mb-2">
          <Activity size={16} />
          <span>AI DEMAND FORECASTING</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold">
          Predict demand. Plan smarter.
        </h2>

        <p className="text-sm text-gray-300 mt-3 max-w-2xl leading-relaxed">
          Generate bike rental demand predictions using historical
          patterns, weather conditions, and the SmartRide AI forecasting model.
        </p>

        <div className="flex flex-wrap items-center gap-5 mt-6">

          <div className="flex items-center gap-2">
            <Database size={17} className="text-[#49C5A5]" />
            <span className="text-sm text-gray-200">
              Random Forest model
            </span>
          </div>

          <div className="flex items-center gap-2">
            <TrendingUp size={17} className="text-[#49C5A5]" />
            <span className="text-sm text-gray-200">
              Hybrid prediction logic
            </span>
          </div>

        </div>
      </div>

      {/* Dataset Period Warning */}
      {isOutsideDataset && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">

          <AlertTriangle
            size={21}
            className="text-amber-600 shrink-0 mt-0.5"
          />

          <div>
            <h3 className="font-semibold text-amber-900 text-sm">
              Date outside the training dataset period
            </h3>

            <p className="text-sm text-amber-800 mt-1 leading-relaxed">
              Your selected date is outside 1 December 2017 to
              30 November 2018. SmartRide AI can still generate a
              prediction, but the model has not been validated on
              dates from this period. Treat the result as experimental.
            </p>
          </div>

        </div>
      )}

      {/* Main Forecasting Area */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Prediction Form */}
        <form
          onSubmit={handleSubmit}
          className="xl:col-span-2 bg-white rounded-xl border border-gray-200 p-6"
        >

          {/* Form Heading */}
          <div className="flex items-center gap-3 mb-7">

            <div className="p-3 bg-teal-50 text-[#159C83] rounded-xl">
              <BrainCircuit size={24} />
            </div>

            <div>
              <h3 className="font-semibold text-[#111D2D]">
                Prediction Inputs
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Provide the conditions for your forecast.
              </p>
            </div>

          </div>

          {/* Date and Time */}
          <h4 className={sectionTitleStyle}>
            <CalendarDays size={18} className="text-[#159C83]" />
            Date and Time
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

            <label className={labelStyle}>
              Date

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className={inputStyle}
              />

              <span className="block text-xs text-gray-400 mt-2">
                Dates outside the training period are also accepted.
              </span>
            </label>

            <label className={labelStyle}>
              Hour

              <select
                name="hour"
                value={formData.hour}
                onChange={handleChange}
                className={inputStyle}
              >
                {Array.from({ length: 24 }, (_, hour) => (
                  <option key={hour} value={hour}>
                    {String(hour).padStart(2, '0')}:00
                  </option>
                ))}
              </select>
            </label>

          </div>

          {/* Weather Conditions */}
          <h4 className={sectionTitleStyle}>
            <CloudSun size={18} className="text-[#159C83]" />
            Weather Conditions
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

            <label className={labelStyle}>
              Temperature (°C)

              <input
                type="number"
                step="any"
                name="temperature"
                value={formData.temperature}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </label>

            <label className={labelStyle}>
              Humidity (%)

              <input
                type="number"
                step="any"
                min="0"
                max="100"
                name="humidity"
                value={formData.humidity}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </label>

            <label className={labelStyle}>
              Wind Speed (m/s)

              <input
                type="number"
                step="any"
                min="0"
                name="windSpeed"
                value={formData.windSpeed}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </label>

            <label className={labelStyle}>
              Visibility (10m)

              <input
                type="number"
                step="any"
                min="0"
                name="visibility"
                value={formData.visibility}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </label>

            <label className={labelStyle}>
              Dew Point Temperature (°C)

              <input
                type="number"
                step="any"
                name="dewPoint"
                value={formData.dewPoint}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </label>

            <label className={labelStyle}>
              Solar Radiation (MJ/m²)

              <input
                type="number"
                step="any"
                min="0"
                name="solarRadiation"
                value={formData.solarRadiation}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </label>

            <label className={labelStyle}>
              Rainfall (mm)

              <input
                type="number"
                step="any"
                min="0"
                name="rainfall"
                value={formData.rainfall}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </label>

            <label className={labelStyle}>
              Snowfall (cm)

              <input
                type="number"
                step="any"
                min="0"
                name="snowfall"
                value={formData.snowfall}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </label>

          </div>

          {/* Additional Conditions */}
          <h4 className={sectionTitleStyle}>
            <Settings2 size={18} className="text-[#159C83]" />
            Additional Conditions
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

            <label className={labelStyle}>
              Season

              <input
                type="text"
                value={formData.season}
                readOnly
                className={`${inputStyle} bg-gray-50 cursor-not-allowed`}
              />

              <span className="block text-xs text-gray-400 mt-2">
                Automatically determined from the selected date.
              </span>
            </label>

            <label className={labelStyle}>
              Holiday

              <select
                name="holiday"
                value={formData.holiday}
                onChange={handleChange}
                className={inputStyle}
              >
                <option>No Holiday</option>
                <option>Holiday</option>
              </select>
            </label>

            <label className={labelStyle}>
              Functioning Day

              <select
                name="functioningDay"
                value={formData.functioningDay}
                onChange={handleChange}
                className={inputStyle}
              >
                <option>Yes</option>
                <option>No</option>
              </select>
            </label>

          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#159C83] hover:bg-teal-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            {loading ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Generating Prediction...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Generate Prediction
              </>
            )}
          </button>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">

              <AlertTriangle
                size={18}
                className="text-red-600 shrink-0 mt-0.5"
              />

              <p className="text-sm text-red-600">
                {error}
              </p>

            </div>
          )}

        </form>

        {/* Prediction Result */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 h-fit">

          <div className="flex items-center gap-3 mb-6">

            <div className="p-3 bg-teal-50 text-[#159C83] rounded-xl">
              <Sparkles size={24} />
            </div>

            <div>
              <h3 className="font-semibold text-[#111D2D]">
                Prediction Result
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                AI-generated demand estimate
              </p>
            </div>

          </div>

          {loading ? (

            <div className="text-center py-10">

              <LoaderCircle
                size={42}
                className="mx-auto text-[#159C83] animate-spin"
              />

              <p className="text-sm font-medium text-gray-700 mt-4">
                Generating your prediction...
              </p>

              <p className="text-xs text-gray-400 mt-2">
                Please wait while the model processes your inputs.
              </p>

            </div>

          ) : prediction !== null ? (

            <div className="text-center py-8">

              <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2
                  size={30}
                  className="text-[#159C83]"
                />
              </div>

              <p className="text-sm text-gray-500">
                Predicted Bike Rentals
              </p>

              <h2 className="text-5xl font-bold text-[#159C83] mt-4">
                {Math.round(prediction).toLocaleString()}
              </h2>

              <p className="text-sm text-gray-500 mt-3">
                Estimated total rentals for the selected hour
              </p>

              <div className="mt-5 p-4 bg-gray-50 rounded-lg text-left">

                <p className="text-xs text-gray-500">
                  Selected date
                </p>

                <p className="text-sm font-semibold text-[#111D2D] mt-1">
                  {predictionDate}
                </p>

                <p className="text-xs text-gray-500 mt-3">
                  Selected hour
                </p>

                <p className="text-sm font-semibold text-[#111D2D] mt-1">
                  {formData.hour.padStart(2, '0')}:00
                </p>

              </div>

              <div className="mt-4 p-4 bg-teal-50 rounded-lg">
                <p className="text-xs text-teal-800">
                  Prediction generated successfully using the SmartRide AI model.
                </p>
              </div>

              {(
                predictionDate < DATASET_START ||
                predictionDate > DATASET_END
              ) && (
                <p className="text-xs text-amber-700 mt-4 leading-relaxed">
                  This prediction is outside the model's training
                  period and has not been validated for this date.
                </p>
              )}

            </div>

          ) : (

            <div className="text-center py-10">

              <BrainCircuit
                size={42}
                className="mx-auto text-gray-300"
              />

              <p className="text-sm text-gray-500 mt-4 leading-relaxed">
                Your prediction will appear here after you submit the form.
              </p>

            </div>

          )}

        </div>

      </div>

      {/* How SmartRide AI Works */}
      <div className="bg-white border border-gray-200 rounded-xl p-5">

        <div className="flex items-start gap-3">

          <div className="p-2 bg-teal-50 text-[#159C83] rounded-lg">
            <BrainCircuit size={20} />
          </div>

          <div>
            <h3 className="font-semibold text-[#111D2D]">
              How SmartRide AI Works
            </h3>

            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              The system uses a Random Forest model to estimate hourly
              bike rental demand based on the selected date, time, and
              weather conditions.
            </p>

            <div className="mt-4 space-y-2">

              <div className="flex items-start gap-2 text-sm text-gray-600">
                <CheckCircle2
                  size={17}
                  className="text-[#159C83] shrink-0 mt-0.5"
                />

                <p>
                  <strong>Functioning day:</strong> Random Forest prediction.
                </p>
              </div>

              <div className="flex items-start gap-2 text-sm text-gray-600">
                <CheckCircle2
                  size={17}
                  className="text-[#159C83] shrink-0 mt-0.5"
                />

                <p>
                  <strong>Non-functioning day:</strong> Hybrid rule returns zero rentals.
                </p>
              </div>

            </div>

            <p className="text-xs text-gray-400 mt-4 leading-relaxed">
              Predictions outside the historical training period can be
              generated, but their accuracy is not established by the
              current model evaluation.
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default AIForecasting
