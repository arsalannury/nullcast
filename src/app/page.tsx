import Hero from "@/components/ui/Hero";
import LatestEpisode from "@/components/ui/LatestEpisode";
import Navbar from "@/components/ui/Navbar";

const Home = () => {
  return (
    <>
      {/* <div className="w-full h-1 bg-blue" /> */}
      <Navbar />
      <Hero />
      <LatestEpisode />
    </>
  );
};

export default Home;
