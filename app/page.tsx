// import Image from "next/image";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="crt relative justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5 ">
      <div className="max-7xl w-full flex flex-col items-center justify-center">
        <Hero />
        <Footer />
      </div>
    </main>
  );
}
