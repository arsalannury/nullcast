"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoNullcast from "../../../public/images/null-logo.png";
import { Search } from "lucide-react";

const Navbar = () => {
  const pathname = usePathname();
  return (
    <>
      <div
        className="w-[80%] min-h-20 bg-white/60 backdrop-blur-md border font-primary
             border-white/90 border-solid rounded-xl my-10 mx-auto flex items-center justify-between"
      >
        <Search size={25} className="cursor-pointer ml-3" />
        <nav className="flex items-center justify-around gap-10">
          <Link
            transitionTypes={["slide-in"]}
            className={pathname === "episodes" ? "text-blue" : "text-black/90"}
            href="/episodes"
          >
            اپیزود ها
          </Link>

          <Link
            transitionTypes={["slide-in"]}
            className={pathname === "aboutUs" ? "text-blue" : "text-black/90"}
            href="/aboutUs"
          >
            درباره ما
          </Link>

          <Link
            transitionTypes={["slide-in"]}
            className={pathname === "support" ? "text-blue" : "text-black/90"}
            href="/support"
          >
            حمایت از پادکست
          </Link>
        </nav>
        <Image alt="Logo Nullcast" src={LogoNullcast} className="w-36 h-12" />
      </div>
    </>
  );
};

export default Navbar;
