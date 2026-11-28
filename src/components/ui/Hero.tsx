import localFont from "next/font/local";
import CurlyLeft from "../../../public/images/curly-left.png";
import CurlyRight from "../../../public/images/curly-right.png";
import Minimal from "../../../public/images/minimal.webp";
import Image from "next/image";

const vazirBold = localFont({
  src: "../../../public/fonts/Digi Hamishe Bold.ttf",
});

const Hero = () => {
  return (
    <>
      <div
        style={{
                  backgroundRepeat: "no-repeat",
                  backgroundImage: 'url(/images/pattern2.webp)',
                  backgroundSize: "contain",
                  backgroundPosition:"bottom center"
        }}
        className={`w-full h-[80vh] flex items-center justify-center flex-col gap-18 ${vazirBold.className}`}
      >
        <p className="text-8xl font-bold">
          <span className="bg-blue text-white px-2 rounded-[3px]">
            {" "}
            داستان هایی که
          </span>{" "}
          هرگز نباید
        </p>
        <p className="text-8xl font-bold">از شنیدن آنها دست کشید</p>
        <p className="flex items-center justify-center">
          <Image src={CurlyLeft} className="w-10" alt="curly-one" />
          تو نال کست قراره راجع به همه چی حرف بزنیم
          <Image src={CurlyRight} className="w-10" alt="curly-two" />
        </p>
          </div>
          {/* <Image alt="tes" src={Minimal} /> */}
    </>
  );
};

export default Hero;
