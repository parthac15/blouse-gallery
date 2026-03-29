const BlouseCardSkeleton = () => {
  return (
    <div className="bg-gradient-to-br from-pink-100 via-purple-50 to-pink-200 rounded-3xl shadow-2xl overflow-hidden animate-pulse border-2 border-pink-100 animate-fade-in">
      <div className="w-full h-56 bg-gradient-to-br from-pink-200 via-purple-100 to-pink-100 animate-pulse"></div>
      <div className="p-6 bg-gradient-to-b from-white/90 to-pink-50/60">
        <div className="h-6 bg-pink-200 rounded-lg mb-4 w-3/4 animate-pulse"></div>
        <div className="h-4 bg-purple-200 rounded-full mb-4 w-1/2 animate-pulse"></div>
        <div className="flex items-center justify-between mt-2">
          <div className="h-6 bg-pink-200 rounded-lg w-20 animate-pulse"></div>
          <div className="h-10 bg-gradient-to-r from-purple-200 to-pink-200 rounded-xl w-24 animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}

export default BlouseCardSkeleton