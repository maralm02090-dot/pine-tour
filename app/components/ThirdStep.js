import { TOURS } from "./Data";

export default function ThirdStept({ info, back }) {
  const index = TOURS.findIndex((tour, index) => {
    if (tour.id === info.tourType) {
      return Number(index);
    }
  });
  const selectedTour = TOURS.find((tour) => tour.id === info.tourType);
  const total = info.count * selectedTour.price;
  return (
    <div className="bg-white w-[500px] h-[600px] rounded-lg p-5">
      <div className="flex gap-3">
        <div>
          <div className="bg-[#0283d1] w-[140px] h-[10px] rounded-full"></div>
          <p className="text-black text-[14px]">1. Аялал</p>
        </div>
        <div>
          <div className="bg-[#0283d1] w-[140px] h-[10px] rounded-full"></div>
          <p className="text-black text-[14px]">2. Аялагч</p>
        </div>
        <div>
          <div className="bg-[#0283d1] w-[140px] h-[10px] rounded-full"></div>
          <p className="text-black text-[14px]">3. Баталгаажуулах</p>
        </div>
      </div>
      <div className="pt-10 pl-2 flex flex-col gap-4">
        <div className="border-gray-300 border-solid border-1 rounded-lg w-[430px] h-[120px] flex flex-col gap-2 p-5">
          <p className="text-black font-bold">Аялал</p>
          <div className="flex gap-2">
            <p className="text-2xl">{selectedTour.emoji}</p>
            <p className="text-black text-[17px]">{selectedTour.name}</p>
          </div>
          <p className="text-gray-500 text-[14px]">Явах өдөр: {info.date}</p>
        </div>
        <div className="border-gray-300 border-solid border-1 rounded-lg w-[430px] h-[120px] flex flex-col gap-2  p-5">
          <p className="text-black font-bold">Аялагч</p>
          <p className="text-black">
            {info.fullName} · {info.phoneNumber}
          </p>
          <p className="text-gray-500 text-[14px]">{info.count} хүн</p>
        </div>
        <div className="bg-[#f0f9ff] rounded-lg w-[430px] h-[70px] flex justify-between items-center pl-5 pr-5 ">
          <p className="text-black">
            {selectedTour.price.toLocaleString("en-US")} × {info.count}
          </p>
          <p className="text-black text-[25px] font-black">
            {total.toLocaleString("en-US")}₮
          </p>
        </div>
      </div>
      <div className="w-full flex justify-between pt-10 pl-5 pr-5">
        <button onClick={back} className="text-gray-600">
          ← Буцах
        </button>
        <button type="submit" className="bg-[#0183d0] p-[10px] rounded-lg">
          Захиалах ✓
        </button>
      </div>
    </div>
  );
}
