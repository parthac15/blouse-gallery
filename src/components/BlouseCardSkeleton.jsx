const BlouseCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse border border-pink-100">
      <div className="w-full h-48 bg-gradient-to-br from-pink-100 to-purple-100"></div>
      <div className="p-4 bg-gradient-to-b from-white to-pink-50/30">
        <div className="h-5 bg-pink-200 rounded-lg mb-3"></div>
        <div className="h-4 bg-purple-200 rounded-full mb-3 w-2/3"></div>
        <div className="flex items-center justify-between">
          <div className="h-6 bg-pink-200 rounded-lg w-20"></div>
          <div className="h-10 bg-gradient-to-r from-purple-200 to-pink-200 rounded-xl w-24"></div>
        </div>
      </div>
    </div>
  )
}

export default BlouseCardSkeleton