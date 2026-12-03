export default function SecondStep({ back, handleOnChange, errors }) {
  return (
    <div className="bg-white w-[500px] h-[500px] rounded-lg p-5">
      <div className="flex gap-3">
        <div>
          <div className="bg-[#0283d1] w-[140px] h-[10px] rounded-full"></div>
          <p className="text-black font-bold text-[14px]">1. Аялал</p>
        </div>
        <div>
          <div className="bg-[#0283d1] w-[140px] h-[10px] rounded-full"></div>
          <p className="text-black font-bold text-[14px]">2. Аялагч</p>
        </div>
        <div>
          <div className="bg-[#e1e7f0] w-[140px] h-[10px] rounded-full"></div>
          <p className="text-[#e1e7f0] font-bold text-[14px]">
            3. Баталгаажуулах
          </p>
        </div>
      </div>
      <div>
        <div className="gap-8 flex flex-col">
          <div className="flex flex-col mt-5">
            <p className="text-gray-600 font-bold text-[14px]">Овог нэр</p>
            <input
              onChange={handleOnChange}
              name="fullName"
              className="w-[450px] text-black p-[10px] border-gray-300 border-solid border-2 rounded-lg"
              type="text"
            ></input>
            {errors.fullName && (
              <p className="text-red-400 text-[14px]">{errors.fullName}</p>
            )}
          </div>

          <div className="flex flex-col">
            <p className="text-gray-600 font-bold text-[14px]">Утас</p>
            <input
              onChange={handleOnChange}
              name="phoneNumber"
              className="w-[450px] text-black p-[10px] border-gray-300 border-solid border-2 rounded-lg"
              type="text"
            ></input>
            {errors.phoneNumber && (
              <p className="text-red-400 text-[14px]">{errors.phoneNumber}</p>
            )}
          </div>

          <div className="flex flex-col">
            <p className="text-gray-600 font-bold text-[14px]">Хүний тоо</p>
            <input
              onChange={handleOnChange}
              name="count"
              className="w-[450px] text-black p-[10px] border-gray-300 border-solid border-2 rounded-lg"
              type="text"
            ></input>
            {errors.count && (
              <p className="text-red-400 text-[14px]">{errors.count}</p>
            )}
          </div>
        </div>
      </div>
      <div className="w-full flex justify-between pt-10 pl-5 pr-5">
        <button onClick={back} className="text-gray-600">
          ← Буцах
        </button>
        <button type="submit" className="bg-[#0183d0] p-[10px] rounded-lg">
          Дараах ➞
        </button>
      </div>
    </div>
  );
}
