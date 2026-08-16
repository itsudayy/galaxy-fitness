import HeroSlider from "../components/home/HeroSlider";
import BrandSection from "../components/home/BrandSection";
import MembershipHighlights from "../components/home/MembershipHighlights";
import PackagesPreview from "../components/home/PackagesPreview";
import BmiCta from "../components/home/BmiCta";
import TrainersPreview from "../components/home/TrainersPreview";
import TodaysWorkout from "../components/home/TodaysWorkout";
import CoursesPreview from "../components/home/CoursesPreview";
import Transformations from "../components/home/Transformations";
import NewsExplorePreview from "../components/home/NewsExplorePreview";
import StorePreview from "../components/home/StorePreview";
import FinalCta from "../components/home/FinalCta";

export default function Home() {
  return (
    <div>
      <HeroSlider />
      <BrandSection />
      <MembershipHighlights />
      <PackagesPreview />
      <BmiCta />
      <TrainersPreview />
      <TodaysWorkout />
      <CoursesPreview />
      <Transformations />
      <NewsExplorePreview />
      <StorePreview />
      <FinalCta />
    </div>
  );
}
