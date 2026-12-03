"use client";
import { use, useState } from "react";
import FirstStep from "./FirstStep";
import SecondStep from "./SecondStep";
import ThirdStep from "./ThirdStep";
import LastPage from "./LastPage";
const validate = (step, info) => {
  const errors = {};
  if (step === 2) {
    if (!info.fullName.trim()) errors.fullName = "Овог нэрээ бичээрэй";
    if (info.phoneNumber.length !== 8)
      errors.phoneNumber = "Утасны дугаар 8 оронтой шүү";
    if (!info.count.trim()) errors.count = "Хүний тоогоо оруулаарай";
  }
  if (step === 1) {
    if (!info.date.trim()) errors.date = "Өдрөө сонгоорой";
    if (!info.tourType.trim()) errors.tourType = "Аялалаа сонгоорой";
  }
  return errors;
};
export default function Order() {
  const INITIAL_INFO = {
    fullName: "",
    phoneNumber: "",
    count: "",
    tourType: "",
    date: "",
    tourIcon: "",
    tourPrice: 0,
  };
  const [step, setStep] = useState(1);
  const [info, setInfo] = useState(INITIAL_INFO);
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();

    const newError = validate(step, info);
    setErrors(newError);
    if (Object.keys(newError).length > 0) return;
    setStep((prev) => prev + 1);
  };
  const back = () => {
    setStep((prev) => prev - 1);
  };

  const flick = () => {
    setStep((prev) => prev - 3);
  };

  const handleOnChange = (event) => {
    const { value, name } = event.target;

    const newInfo = {
      ...info,
      [name]: value,
    };

    setInfo(newInfo);
  };
  return (
    <form onSubmit={handleSubmit}>
      <div className="w-full h-[100vw] bg-[#f2f4fa] p-30">
        <div className="felx felx-col bg-[#f2f4fa] pb-5">
          <h1 className="text-black text-[30px] font-black">
            ✈️ PineTour захиалга
          </h1>
          <p className="text-gray-500 text-[15px] ">
            Аялалаа сонгоод 3 алхамаар захиал
          </p>
        </div>

        {step === 1 && (
          <FirstStep
            handleOnChange={handleOnChange}
            info={info}
            errors={errors}
          />
        )}
        {step === 2 && (
          <SecondStep
            handleOnChange={handleOnChange}
            back={back}
            errors={errors}
          />
        )}
        {step == 3 && (
          <ThirdStep handleOnChange={handleOnChange} back={back} info={info} />
        )}
        {step === 4 && <LastPage info={info} flick={flick} />}
      </div>
    </form>
  );
}
