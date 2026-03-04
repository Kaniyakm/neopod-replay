import React, { useState } from 'react';
import { Keyboard, X } from 'lucide-react';

export function KeyboardHints() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all z-50 text-gray-800 hover:scale-110"
        aria-label="Keyboard shortcuts"
      >
        <Keyboard className="w-5 h-5" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Keyboard Shortcuts</h2>
              <p className="text-sm text-gray-600">Control Replay™ with your keyboard</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-700">Scroll Up</span>
                <kbd className="px-3 py-1 bg-white border border-gray-300 rounded text-xs font-mono shadow-sm">↑</kbd>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-700">Scroll Down</span>
                <kbd className="px-3 py-1 bg-white border border-gray-300 rounded text-xs font-mono shadow-sm">↓</kbd>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-700">Select / Play</span>
                <kbd className="px-3 py-1 bg-white border border-gray-300 rounded text-xs font-mono shadow-sm">Enter</kbd>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-700">Menu / Back</span>
                <kbd className="px-3 py-1 bg-white border border-gray-300 rounded text-xs font-mono shadow-sm">Esc</kbd>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-xs text-blue-800">
                <strong>Tip:</strong> Use your mouse or finger to rotate the scroll wheel for an authentic iPod experience!
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
