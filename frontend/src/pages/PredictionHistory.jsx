
import { useCallback, useEffect, useState } from 'react'
import {
  Activity,
  Database,
  TrendingUp,
  History,
  RefreshCw,
  Clock,
  Sparkles,
  AlertCircle,
} from 'lucide-react'

function PredictionHistory() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch prediction history from Spring Boot
  const fetchHistory = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('http://localhost:8080/api/history')

      // Handle unsuccessful API responses
      if (!response.ok) {
        throw new Error(
          `Unable to load prediction history. Server returned status ${response.status}.`
        )
      }

      // Read API response
      const data = await response.json()

      // Validate API response
      if (!Array.isArray(data)) {
        throw new Error(
          'Unexpected response received from the server. Please try again.'
        )
      }

      setHistory(data)

    } catch (err) {
      console.error('Prediction history error:', err)

      // Distinguish network errors from other errors
      if (err instanceof TypeError) {
        setError(
          'Unable to connect to the backend. Please make sure the Spring Boot server is running.'
        )
      } else {
        setError(err.message || 'Something went wrong while loading history.')
      }

    } finally {
      setLoading(false)
    }
  }, [])

  // Load history when the page opens
  useEffect(() => {
    fetchHistory()
  }, [fetchHistory])

  // Calculate summary values
  const totalPredictions = history.length

  const validPredictions = history
    .map((item) => Number(item.predictedRentals))
    .filter((value) => Number.isFinite(value))

  const averageRentals =
    validPredictions.length > 0
      ? validPredictions.reduce((total, value) => total + value, 0) /
        validPredictions.length
      : 0

  // Format prediction timestamps safely
  function formatDate(dateValue) {
    if (!dateValue) {
      return 'Date unavailable'
    }

    const date = new Date(dateValue)

    if (Number.isNaN(date.getTime())) {
      return 'Invalid date'
    }

    return date.toLocaleString()
  }

  // Format predicted rental values safely
  function formatRentals(value) {
    const number = Number(value)

    if (!Number.isFinite(number)) {
      return 'Unavailable'
    }

    return number.toFixed(2)
  }

  return (
    <div className="space-y-6">

      {/* Welcome Banner */}
      <div className="bg-[#111D2D] rounded-2xl p-7 text-white">

        <div className="flex items-center gap-2 text-teal-300 text-sm mb-2">
          <Activity size={16} />
          <span>PREDICTION RECORDS</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold">
          Track predictions. Review results.
        </h2>

        <p className="text-sm text-gray-300 mt-3 max-w-2xl leading-relaxed">
          Access previously generated bike rental demand predictions
          and review the results stored in your SmartRide AI database.
        </p>

        <div className="flex flex-wrap items-center gap-5 mt-6">

          <div className="flex items-center gap-2">
            <Database size={17} className="text-[#49C5A5]" />
            <span className="text-sm text-gray-200">
              Database-connected records
            </span>
          </div>

          <div className="flex items-center gap-2">
            <History size={17} className="text-[#49C5A5]" />
            <span className="text-sm text-gray-200">
              Prediction history
            </span>
          </div>

        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Total Predictions */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">

          <div className="flex items-center justify-between">

            <p className="text-sm text-gray-500">
              Total Predictions
            </p>

            <div className="p-3 bg-teal-50 rounded-xl">
              <History size={22} className="text-[#159C83]" />
            </div>

          </div>

          <h3 className="text-3xl font-bold text-[#111D2D] mt-3">
            {loading ? (
              <span className="text-gray-300">---</span>
            ) : error ? (
              <span className="text-gray-300">---</span>
            ) : (
              totalPredictions
            )}
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            Total predictions stored in the database.
          </p>

        </div>

        {/* Average Predicted Rentals */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">

          <div className="flex items-center justify-between">

            <p className="text-sm text-gray-500">
              Average Predicted Rentals
            </p>

            <div className="p-3 bg-teal-50 rounded-xl">
              <TrendingUp size={22} className="text-[#159C83]" />
            </div>

          </div>

          <h3 className="text-3xl font-bold text-[#159C83] mt-3">
            {loading || error ? (
              <span className="text-gray-300">---</span>
            ) : (
              averageRentals.toFixed(2)
            )}
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            Average of valid predicted rental values across all records.
          </p>

        </div>

      </div>

      {/* Prediction History Table */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">

        {/* Table Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

          <div className="flex items-center gap-3">

            <div className="p-3 bg-teal-50 rounded-xl">
              <Database size={22} className="text-[#159C83]" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-[#111D2D]">
                Previous Predictions
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Records retrieved from PostgreSQL.
              </p>
            </div>

          </div>

          {/* Refresh Button */}
          <button
            type="button"
            onClick={fetchHistory}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-[#111D2D] hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <RefreshCw
              size={16}
              className={loading ? 'animate-spin' : ''}
            />

            {loading ? 'Refreshing...' : 'Refresh'}
          </button>

        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">

            <RefreshCw
              size={30}
              className="mx-auto text-[#159C83] animate-spin"
            />

            <p className="text-sm text-gray-500 mt-4">
              Loading prediction history...
            </p>

            <p className="text-xs text-gray-400 mt-2">
              Retrieving records from the database.
            </p>

          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-5">

            <div className="flex items-start gap-3">

              <AlertCircle
                size={20}
                className="text-red-600 shrink-0 mt-0.5"
              />

              <div>
                <p className="text-sm font-semibold text-red-700">
                  Unable to load prediction history
                </p>

                <p className="text-sm text-red-600 mt-2">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={fetchHistory}
                  className="text-sm font-semibold text-red-700 mt-3 hover:underline"
                >
                  Try again
                </button>
              </div>

            </div>

          </div>
        )}

        {/* History Table */}
        {!loading && !error && (

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead>
                <tr className="border-b border-gray-200 text-gray-500 text-sm bg-gray-50">

                  <th className="py-4 px-4 font-medium">
                    ID
                  </th>

                  <th className="py-4 px-4 font-medium">
                    Date & Time
                  </th>

                  <th className="py-4 px-4 font-medium">
                    Predicted Rentals
                  </th>

                  <th className="py-4 px-4 font-medium">
                    Status
                  </th>

                </tr>
              </thead>

              <tbody>

                {history.map((item, index) => (

                  <tr
                    key={item.id ?? index}
                    className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors"
                  >

                    <td className="py-4 px-4 text-sm font-medium text-[#111D2D]">
                      {item.id != null ? `#${item.id}` : 'Unavailable'}
                    </td>

                    <td className="py-4 px-4 text-sm text-gray-600 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Clock size={15} className="text-gray-400" />
                        {formatDate(item.createdAt)}
                      </div>
                    </td>

                    <td className="py-4 px-4 text-sm font-semibold text-[#159C83]">
                      {formatRentals(item.predictedRentals)}
                    </td>

                    <td className="py-4 px-4">

                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#159C83]" />
                        Completed
                      </span>

                    </td>

                  </tr>

                ))}

                {/* Empty State */}
                {history.length === 0 && (

                  <tr>
                    <td
                      colSpan="4"
                      className="text-center py-12"
                    >

                      <History
                        size={40}
                        className="mx-auto text-gray-300"
                      />

                      <p className="text-gray-600 font-medium mt-4">
                        No predictions found
                      </p>

                      <p className="text-sm text-gray-400 mt-2">
                        Generate your first prediction using the AI Forecasting page.
                      </p>

                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>
        )}

      </div>

      {/* Information Note */}
      <div className="bg-[#111D2D] rounded-xl p-6 text-white">

        <div className="flex items-center gap-2">
          <Sparkles size={20} className="text-teal-300" />

          <h3 className="text-lg font-semibold">
            Prediction History Management
          </h3>
        </div>

        <p className="text-sm text-gray-300 mt-3 leading-6">
          Every successful prediction is sent through the Spring Boot
          backend and stored in the PostgreSQL database. This page
          retrieves those saved records through the prediction history API.
        </p>

      </div>

    </div>
  )
}

export default PredictionHistory
