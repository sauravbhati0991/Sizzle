const LoadingResMain = () => {
  return (
    <div className=" relative animate-pulse  top-[130px] rounded-3xl mx-4">
      <div className="flex flex-col  md:flex-row gap-10 pb-10 justify-evenly items-center rounded-3xl ">
        <div className="bg-gray-300 py-[250px] px-[250] rounded-2xl shadow-lg overflow-hidden"></div>
        <div className=" flex flex-col sm:flex-row gap-10 md:flex-col justify-evenly items-center sm:items-start">
          <div className=" flex flex-col gap-4 shadow-lg rounded-2xl p-4 bg-white">
            <div className="h-6 bg-gray-300 w-52 rounded-2xl"></div>
            <p className="h-4 bg-gray-300 w-36 rounded-2xl"></p>
            <div className=" flex gap-4">
              <p className="h-4 bg-gray-300 w-18 rounded-2xl"></p>
              <p className="h-4 bg-gray-300 w-18 rounded-2xl"></p>
            </div>
          </div>
          <div className=" flex flex-col gap-4 hadow-lg rounded-2xl p-4 md:max-w-[400px] bg-white">
            <p className="h-6 bg-gray-300 w-36 rounded-2xl"></p>
            {Array.from({ length: 5 }).map((_, index) => (
              <p key={index} className="h-4 bg-gray-300 w-80 rounded-2xl"></p>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1100px] pb-[80px]">
        <div className="py-4 bg-white shadow-lg rounded-4xl">
          <p className="flex justify-center items-center font-bold text-2xl smd:text-3xl lg:text-4xl text-gray-400">
            𝓜𝓮𝓷𝓾
          </p>
          <hr className="mx-6 my-2" />
          <div className="flex flex-col gap-4 mx-4 mb-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="h-12 bg-gray-300 rounded-2xl"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default LoadingResMain;
