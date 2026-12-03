import { useState } from 'react'

export default function EyeTrackingPanel({ gazeData, isTracking, onToggleTracking }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-700">Aria Eye Tracking</h2>
        <button
          onClick={onToggleTracking}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
            isTracking
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-gray-900 hover:bg-gray-800 text-white'
          }`}
        >
          👁 {isTracking ? 'Stop Tracking' : 'Start Tracking'}
        </button>
      </div>

      {/* Status indicator */}
      <div className="flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${isTracking ? 'bg-green-400 animate-pulse' : 'bg-gray-300'}`} />
        <span className="text-xs text-gray-500">{isTracking ? 'Tracking active' : 'Not tracking'}</span>
      </div>
    </div>
  )
}
