import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const JobListing = ({ job }) => {
  const [showFullDescription, setShowFullDescription] = useState(false)
  
  if (!job) return null
  
  // Truncate description to 90 characters if not showing full
  let description = job.description
  if (!showFullDescription && description.length > 90) {
    description = description.substring(0, 90) + '...'
  }
  
  return (
    <div className="bg-white rounded-xl shadow-md relative">
      <div className="p-4">
        <div className="mb-4">
          <div className="text-gray-600 my-2">{job.type}</div>
          <h3 className="text-xl font-bold">{job.title}</h3>
        </div>
        <div className="mb-5">
          {description}
          {job.description.length > 90 && (
            <button
              onClick={() => setShowFullDescription(!showFullDescription)}
              className="text-indigo-500 hover:text-indigo-600 ml-2 font-medium"
            >
              {showFullDescription ? 'View Less' : 'View More'}
            </button>
          )}
        </div>
        <h3 className="text-indigo-500 mb-2">{job.salary}</h3>
        <div className="border border-gray-200 mb-5"></div>
        <div className="flex justify-between items-center">
          <div className="text-orange-700">
            <i className="fa-solid fa-location-dot text-lg"></i> {job.location}
          </div>
          <Link
            to={`/jobs/${job.id}`}
            className="h-[36px] bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-md text-center text-sm"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  )
}

export default JobListing
