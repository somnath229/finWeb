import React from 'react'
import AboutUs from "../../components/about_components/AboutUs";
import FinancialDecision from "../../components/about_components/FinancialDecision";
import Advice from "../../components/main_components/Advice";
import FreeConsulting from "../../components/main_components/FreeConsulting";
import { aboutCarouseUtils, aboutAdviceUtils  } from "../../utils/text_utils/textUtils";


const index = () => {
  return (
    <>
      <AboutUs name={aboutCarouseUtils.About_Us} description={aboutCarouseUtils.best_finance} />
      <FinancialDecision />
      <Advice description={aboutAdviceUtils.advices} imgSrc={aboutAdviceUtils.imgSrc}  />
      <FreeConsulting />


    </>
  )
}

export default index