const Loading = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-[#393E46] text-white">
      <div className="text-center space-y-4 animate-pulse">
        <div className="flex justify-center">
          <svg
            className="w-16 h-16 animate-bounce"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7 8h10M7 12h4m-2 9a9 9 0 100-18 9 9 0 000 18z"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-semibold">
          Connecting to RealTimeChat...
        </h1>
        <p className="text-gray-400">
          Please wait while your messages are loading
        </p>
      </div>
    </div>
  );
};

export default Loading;
