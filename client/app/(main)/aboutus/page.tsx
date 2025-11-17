import AboutHero from "@/components/pages/aboutPage/aboutHero";
import TeamSection from "@/components/pages/aboutPage/teamSection";
import WhyChooseUs from "@/components/pages/aboutPage/whyChooseUs";
import { Fragment } from "react";

export default function AboutUsPage () {
    return(
        <Fragment>
            <AboutHero />
            <WhyChooseUs />
            <TeamSection />
        </Fragment>
    )
}