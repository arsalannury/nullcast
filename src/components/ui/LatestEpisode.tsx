import CtaButton from "../shared/CtaButton";
import Podmic from "../../../public/images/podmic.png";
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
        className="p-10 mx-auto my-20 bg-linear-to-b from-blue to-white/60 backdrop-blur-3xl"
      >
        <p className="text-center text-3xl w-full font-bold mb-10 text-white flex items-center justify-center">
                  جدیدترین اپیزود منتشر شده
                  <Image alt="podmic" src={Podmic} className="w-14" />
        </p>
        <iframe
          className="w-[50%] mx-auto"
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
