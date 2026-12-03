import { TOURS } from "./Data";

export default function FirstStep({ handleOnChange, info }) {
  return (
    <div className="bg-white w-[500px] h-[600px] rounded-lg p-5">
      <div className="flex gap-3">
        <div>
          <div className="bg-[#0283d1] w-[140px] h-[10px] rounded-full"></div>
          <p className="text-black font-bold text-[14px]">1. Аялал</p>
        </div>
        <div>
          <div className="bg-[#e1e7f0] w-[140px] h-[10px] rounded-full"></div>
          <p className="text-[#e1e7f0] font-bold text-[14px]">2. Аялагч</p>
        </div>
        <div>
          <div className="bg-[#e1e7f0] w-[140px] h-[10px] rounded-full"></div>
          <p className="text-[#e1e7f0] font-bold text-[14px]">
            3. Баталгаажуулах
          </p>
        </div>
      </div>

      <div>
        <p className="text-gray-600 font-black pt-8 pb-4">Аялал</p>
        {TOURS.map((tour) => {
          const isSelected = info.tourType === tour.title;
          return (
            <label
              key={tour.id}
              className={`${isSelected ? "bg-[#0183d0]" : "bg-white"} text-black flex `}
            >
              <input
                className="text-black"
                type="radio"
                value={tour.id}
                name="tourType"
                onChange={handleOnChange}
                checked={info.tourType === tour.id}
              />
              {tour.emoji} {tour.name} {tour.price}
            </label>
          );
        })}
      </div>

      <div>
        <p className="text-gray-600 font-black pt-8 pb-5">Явах өдөр</p>
        <label className="flex items-center gap-3 border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-emerald-500">
          <input
            onChange={handleOnChange}
            type="date"
            name="date"
            className="accent-emerald-500 text-black"
          />
        </label>
      </div>
      <div className="w-full flex justify-end p-5">
        <button type="submit" className="bg-[#0183d0] p-[10px] rounded-lg">
          Дараах ➞
        </button>
      </div>
    </div>
  );
}
