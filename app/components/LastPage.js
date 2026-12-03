import { TOURS } from "./Data";

TOURS;
export default function LastPage({ info, flick }) {
  const index = TOURS.findIndex((tour, index) => {
    if (tour.id === info.tourType) {
      return Number(index);
    }
  });
  const selectedTour = TOURS.find((tour) => tour.id === info.tourType);

  return (
    <div className="w-[600px] h-[300px] bg-white rounded-lg flex flex-col justify-center items-center">
      <p className="text-7xl">{selectedTour.emoji}</p>
      <p className="text-black font-black text-[25px]">
        Захиалга баталгаажлаа!
      </p>
      <p className="text-gray-500 mb-2">
        {info.fullName}, {info.date}-нд {selectedTour.name} руу аялана.
      </p>

      <button
        onClick={flick}
        className="mt-5 text-black flex justify-center items-center text-[18px] border-gray-300 border-solid border-1 rounded-xl w-[200px] h-[50px] font-semibold"
      >
        Шинэ захиалга
      </button>
    </div>
  );
}
