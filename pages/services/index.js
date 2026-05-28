import React from 'react'
import AboutUs from "../../components/about_components/AboutUs";
import Welcome from "../../components/service_components/Welcome";
import Support from "../../components/service_components/Support";
import CardSupport from "../../components/service_components/CardSupport";
import WhyRely from "../../components/service_components/WhyRely";
import ContactExpert from "../../components/service_components/ContactExpert";
import { serviceCarouseUtils } from "../../utils/text_utils/textUtils";

const index = () => {
    return (
        <>
            <AboutUs name={serviceCarouseUtils.services} description={serviceCarouseUtils.best_finance} />
            <Welcome />
            <Support />
            <CardSupport />
            <WhyRely />
            <ContactExpert />
        </>
    )
}

export default index