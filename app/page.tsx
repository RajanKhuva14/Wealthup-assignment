import { Header } from "./Layout/header";
import { UserScore } from "./components/UserScore";
import { UserRoadmap } from "./components/UserRoadmap";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#ECF4FB] to-[#F8FAFC]">
      <main className="mx-auto max-w-[1320px] mt-6 mb-6 mx-6">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col items-center justify-center flex-none">
            <Image
              src="/assets/logo.svg"
              width={100}
              height={100}
              alt="Picture of the author"
            />
          </div>
          <Header />
          <UserScore />
          <UserRoadmap />
        </div>
      </main>
    </div>
  );
}
