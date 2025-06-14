import React from 'react'
import Banner from './Banner/Banner'
import FeatureSection from './FeatureSection'
import FAQSection from './FaqSection'
import EducationWorld from './EducationWorld'
import PeopleAboutUs from './PeopleAboutUs'
function Home() {
    return (
        <div>
            <Banner></Banner>
             <EducationWorld></EducationWorld>
            <FeatureSection></FeatureSection>
            <PeopleAboutUs></PeopleAboutUs>
            <FAQSection></FAQSection>
          
        </div>

    )
}

export default Home