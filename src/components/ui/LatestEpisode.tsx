import CtaButton from "../shared/CtaButton";
import Podmic from "../../../public/images/podmic.png";
import Left from "../../../public/images/left_white.png";
import Right from "../../../public/images/right_white.png";
import Image from "next/image";

const LatestEpisode = () => {
  return (
    <>
      <div
        // style={{
        //   backgroundRepeat: "no-repeat",
        //   backgroundImage: "url(/images/podmic.png)",
        //   backgroundSize: "contain",
        //   backgroundPosition: "bottom right",
        // }}
        className="w-6xl p-10 mx-auto my-20 bg-blue backdrop-blur-3xl rounded-xl"
      >
        <p className="text-center text-3xl w-full font-bold mb-10 text-white flex items-center justify-center">
          <Image alt="left" src={Left} className="w-14" />
          جدیدترین اپیزود منتشر شده
          <Image alt="right" src={Right} className="w-14" />
        </p>
        <div className="flex items-center justify-end">
          <p className="text-4xl text-white font-bold ">هوش مصنوعی؛ قاتل مشاغل یا سازنده آینده؟</p>
        </div>
        <iframe
          className="w-full mx-auto"
          src="https://embed.acast.com/6a5e7d6c19fcc7b0d03ede54/6a5e7d7b8327d8bdc760c3ef"
          frameBorder="0"
          height="190px"
        ></iframe>
        <div className="flex items-center justify-center py-10">
          <CtaButton title="اپیزود ها" />
        </div>
      </div>
    </>
  );
};

export default LatestEpisode;
