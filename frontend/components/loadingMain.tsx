const LoadingMain = () => {
  return (
    <div className="relative top-[125px] w-[95%] mx-[2.5%] pb-20">
      <div className="flex bg-white flex-col gap-y-3 w-full py-10 justify-center items-center shadow-2xl rounded-2xl mb-12">
        <div className="text-red-400 w-full px-10 animate-pulse">
          <div className="py-3 w-[45%] bg-gray-300 rounded-2xl"></div>
        </div>
        <div className="flex flex-wrap gap-x-2 gap-y-6 justify-center items-center">
          {Array.from({ length: 10 }).map((_, idx) => (
            <div key={idx} className="inline-block px-3">
              <div className="w-64 h-64 flex flex-col cursor-pointer justify-between animate-pulse max-w-xs overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out">
                <div className="h-48 w-full rounded-b-3xl bg-gray-300"></div>
                <div className="h-3 rounded mx-3 bg-gray-300"></div>
                <div className="grid mx-3 mb-2 grid-cols-3 gap-4">
                  <div className="col-span-2 h-2 rounded bg-gray-200"></div>
                  <div className="col-span-1 h-2 rounded bg-gray-200"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="relative w-full shadow-2xl rounded-2xl overflow-hidden">
        <div className="flex flex-col items-center bg-white">
          <div className="relative w-full px-10 animate-pulse py-5">
            <div className="py-2 w-[35%] bg-gray-300 rounded-lg"></div>
          </div>
          <div className="relative w-full">
            <div className="flex overflow-x-scroll pb-8 hide-scroll-bar mx-4 ">
              <div className="flex flex-nowrap justify-center items-center">
                {Array.from({ length: 10 }).map((_, idx) => (
                  <div key={idx} className="inline-block px-3">
                    <div className="w-64 h-64 flex flex-col cursor-pointer justify-between animate-pulse max-w-xs overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 ease-in-out">
                      <div className="h-48 w-full rounded-b-3xl bg-gray-300"></div>
                      <div className="h-3 rounded mx-3 bg-gray-300"></div>
                      <div className="grid mx-3 mb-2 grid-cols-3 gap-4">
                        <div className="col-span-2 h-2 rounded bg-gray-200"></div>
                        <div className="col-span-1 h-2 rounded bg-gray-200"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingMain;
