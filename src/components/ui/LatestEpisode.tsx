import Podmic from "../../../public/images/podmic.png";
import Left from "../../../public/images/left_white.png";
import Right from "../../../public/images/right_white.png";
import Image from "next/image";
import { Clock8, CpuAi, FileStack } from "lucide-react";

const LatestEpisode = () => {
  return (
    <>
      <div
        // style={{
        //   backgroundRepeat: "no-repeat",
        //   backgroundImage: "url(/images/podmic.png)",
        //   backgroundSize: "cover",
        //   backgroundPosition: "top center",
        // }}
        className="w-6xl p-10 mx-auto my-20 bg-blue backdrop-blur-3xl rounded-xl"
      >
        <p className="text-center text-3xl w-full font-bold mb-10 text-white flex items-center justify-center font-secondary">
          <Image alt="left" src={Left} className="w-14" />
          جدیدترین اپیزود منتشر شده
          <Image alt="right" src={Right} className="w-14" />
        </p>
        <div className="flex items-end flex-col">
          <p className="text-4xl text-white font-bold font-primary flex items-center">
            هوش مصنوعی؛ قاتل مشاغل یا سازنده آینده؟
            <Image alt="podmic" src={Podmic} className="w-14" />
          </p>
          <p className="text-white text-right text-md font-primary mt-5">
            تو قسمت اول سری زدیم به دنیای هوش مصنوعی و تأثیری که روی زندگی
            امروزمون گذاشته و چه تاثیری در زندگی شخصی و شغلی ایندمون خواهد گذاشت
            . یه تاریخچه کوتاه هم از مسیری که هوش مصنوعی طی کرده گفتیم و سعی
            کردیم همه چیز رو به ساده‌ترین شکل ممکن توضیح بدیم
          </p>
          <div className="mt-5 mb-10 flex items-center gap-5">
            <p className="bg-white/60 text-white font-primary rounded-full px-5 py-2 border border-white/50 flex items-center gap-2">
              هوش مصنوعی
              <CpuAi />
            </p>
            <p className="bg-white/60 text-white font-primary rounded-full px-5 py-2 border border-white/50 flex items-center gap-2">
              فصل اول
              <FileStack />
            </p>
            <p className="bg-white/60 text-white font-primary rounded-full px-5 py-2 border border-white/50 flex items-center gap-2">
              <span>دقیقه</span>
              <span>۳۱</span>
              <Clock8 />
            </p>
          </div>
        </div>
        <iframe
          className="w-full mx-auto"
          src="https://embed.acast.com/6a5e7d6c19fcc7b0d03ede54/6a5e7d7b8327d8bdc760c3ef"
          frameBorder="0"
          height="190px"
        ></iframe>
      </div>
    </>
  );
};

export default LatestEpisode;
