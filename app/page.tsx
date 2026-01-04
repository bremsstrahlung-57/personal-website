import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative flex min-h-full justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-[#111] bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:6rem_4rem]"></div>
      <div className="max-w-4xl w-full flex flex-col items-center justify-center">
        <Hero />
        <Footer />
      </div>
    </main>
  );
}
