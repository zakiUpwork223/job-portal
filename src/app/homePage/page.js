import React from "react";

// import styles from "./HomePage.module.css";
import NavBar from "../_components/navBar/NavBar";
import Hero from "./_components/hero/Hero";
// import QuickGuide from "./_components/processSteper/QuickGuide";
// import JobCategory from "./_components/jobCategory/JobCategory";
// import JobPackages from "./_components/jobPackages/JobPackages";
// import BrowsingJobs from "./_components/browsingJobs/BrowsingJobs";
// import NewJourney from "./_components/newJourney/NewJourney";
// import OurServices from "./_components/ourService/OurServices";
// import BestTallent from "./_components/bestTallent/BestTallent";
// import AboutUs from "./_components/aboutUs/AboutUs";
// import Footer from "./_components/footer/Footer";

const HomePage = () => {
  return (
    <div>
      <NavBar />
      <Hero />
      {/* <QuickGuide />
      <JobCategory />
      <JobPackages />
      <OurServices />
      <BrowsingJobs />
      <BestTallent />
      <AboutUs />
      <NewJourney />
      <Footer /> */}
    </div>
  )
};

export default HomePage;