import Approach from "@/components/Approach";
import Footer from "@/components/Footer";
import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import { Services } from "@/components/Services";

export default function Home() {
  return (
      <main className="relative flex justify-center items-center flex-col mx-auto sm:px-10 px-5 overflow-clip">
         <div className="max-w-6xl w-full">
           <Hero />
           <Services />
           <Grid />
           {/* <Approach />  */}
           <Footer />
         </div>
      </main>
     
  );
}
