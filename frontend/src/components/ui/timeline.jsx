import React from "react";

export const Timeline = ({ data }) => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="space-y-12">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col md:flex-row gap-6">
            {/* Timeline line */}
            <div className="hidden md:flex flex-col items-center">
              <div className="w-4 h-4 bg-blue-500 rounded-full border-4 border-white shadow-lg"></div>
              {index < data.length - 1 && (
                <div className="w-0.5 h-24 bg-gray-300 mt-2"></div>
              )}
            </div>
            
            {/* Content */}
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <div className="text-gray-600 mb-4">
                {item.content}
              </div>
              
              {/* Image Gallery Grid */}
              {item.images && item.images.length > 0 && (
                <div className="grid grid-cols-2 gap-2 max-w-md">
                  {/* Always render 4 slots */}
                  {[0, 1, 2, 3].map((slotIndex) => (
                    <div
                      key={slotIndex}
                      className="aspect-square bg-gray-100 rounded-lg overflow-hidden border"
                    >
                      {item.images[slotIndex] ? (
                        <img
                          src={item.images[slotIndex]}
                          alt={`Memory ${slotIndex + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-50 flex items-center justify-center">
                          <div className="w-8 h-8 bg-gray-200 rounded opacity-50"></div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
              
              {/* Single image fallback for backward compatibility */}
              {item.image && !item.images && (
                <div className="grid grid-cols-2 gap-2 max-w-md">
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden border">
                    <img
                      src={item.image}
                      alt="Memory"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  {[1, 2, 3].map((slotIndex) => (
                    <div
                      key={slotIndex}
                      className="aspect-square bg-gray-50 rounded-lg border flex items-center justify-center"
                    >
                      <div className="w-8 h-8 bg-gray-200 rounded opacity-50"></div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};