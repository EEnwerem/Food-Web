import CourseSlider from "./components/CourseSlider/CourseSlider";
import Explore from "./components/Explore/Explore";
import Features from "./components/Features/Features";
import Hero from "./components/Hero/Hero";
import Insight from "./components/Insights/Insight";
import Navbar from "./components/Navbar/Navbar";
import Partner from "./components/Partner/Partner";

export default function Home() {
  return (
    <div>
     <Navbar/>
     <Hero/>
     <Partner/>
     <Features/>
     <CourseSlider/>
     <Explore/>
     <Insight/>
    </div>
  );
}
