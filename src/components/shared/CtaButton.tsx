import Link from "next/link";

interface IProps {
  title: string;
}

const CtaButton = ({ title }: IProps) => {
  return (
    <>
      <Link
        className="group inline-flex items-center gap-4 rounded-full border border-white/90 bg-white/60 px-5 
        py-3 text-sm font-semibold text-black shadow-sm transition-colors hover:border-white/30
         hover:text-white hover:bg-white/30 focus-visible:ring-4 focus-visible:ring-white/30 focus-visible:outline-hidden"
        href="/epidodes"
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 transition-transform group-hover:translate-x-0.5">
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-4 rtl:rotate-180"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
            />
          </svg>
        </span>
        <span>{title}</span>
      </Link>
    </>
  );
};

export default CtaButton;
