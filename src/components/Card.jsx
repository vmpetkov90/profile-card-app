import React from 'react'

// Displays a single profile card
export const Card = ({
  name,
  imgUrl,
  age,
  residence,
  followers,
  likes,
  photos
}) => {

  // Converts large numbers to "K" format (e.g., 1500 → 1.5K)
  function handleStatsDisplay(stat) {
    if (stat > 1000) {
      return Math.round((stat / 1000) * 10) / 10 + 'K'
    } else {
      return stat
    }
  }

  return (
    <div className="w-80 overflow-hidden rounded-3xl bg-blue-50 text-center">
        
      {/* Profile image section */}
      <header className="mb-20 flex h-35 justify-center bg-cover">
        <div className="relative top-22 flex size-28 items-center justify-center overflow-hidden rounded-full border-4 border-blue-50">
          <img className="max-w-40" src={imgUrl} alt={`${name}'s profile photo`} />
        </div>
      </header>

      {/* Name, age, residence */}
      <div>
        <p className="mb-2 text-xl">
          <span className="mr-3 font-semibold">{name}</span>
          <span className="text-gray-600">{age}</span>
        </p>
        <p className="text-sm text-gray-500">{residence}</p>
      </div>

      {/* Stats section */}
      <footer className="mt-7 flex justify-evenly border-t-1 border-gray-200 py-5">
        <div>
          <span className="text-xl font-bold">{handleStatsDisplay(followers)}</span>
          <p className="text-xs text-gray-500">Followers</p>
        </div>

        <div>
          <span className="text-xl font-bold">{handleStatsDisplay(likes)}</span>
          <p className="text-xs text-gray-500">Likes</p>
        </div>

        <div>
          <span className="text-xl font-bold">{handleStatsDisplay(photos)}</span>
          <p className="text-xs text-gray-500">Photos</p>
        </div>
      </footer>
    </div>
  )
}
