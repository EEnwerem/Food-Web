// import ContactPage from "./components/ContactPage/ContactPage";
import CoursePage from "./components/CoursePage/CoursePage";
import CourseSlider from "./components/CourseSlider/CourseSlider";
import Explore from "./components/Explore/Explore";
import Features from "./components/Features/Features";
import Hero from "./components/Hero/Hero";
import Insight from "./components/Insights/Insight";
import LandLogos from "./components/LandLogospage/LandLogos";
import Navbar from "./components/Navbar/Navbar";
import Newsletter from "./components/Newsletter/Newsletter";
import Partner from "./components/Partner/Partner";
import ScrollingImage from "./components/ScrollingImage/ScrollingImage";
import StudentReview from "./components/StudentReview/StudentReview";

export default function Home() {
  return (
    <div>
     <Navbar/>
     <Hero/>
     <ScrollingImage/>
     {/* <Partner/> */}
     <Features/>
     <CourseSlider/>
     <Explore/>
     <Insight/>
     <StudentReview/>
     <Newsletter/>  
    <CoursePage/>
    </div>
  );
}
