// import Image from "next/image";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5 ">
    <div className="relative h-full w-full bg-white"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div></div>
      <div className="max-7xl w-full flex flex-col items-center justify-center">
        <Hero isDarkMode={false} />
        <Footer />
      </div>
    </main>
  );
}
