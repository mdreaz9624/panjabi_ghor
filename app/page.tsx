import Image from "next/image";
import Banner from "../app/components/Banner/Banner"


export default function Home() {
  return (
    <div className=" bg-zinc-50 font-sans dark:bg-black">
      <Banner></Banner>
    </div>
  );
}
