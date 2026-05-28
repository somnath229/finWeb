import React from 'react'
import AboutUs from "../../components/about_components/AboutUs";
import AddressMap from "../../components/contact_components/AddressMap";
import ContactForm from "../../components/contact_components/ContactForm";
import { contactCarouseUtils } from "../../utils/text_utils/textUtils";


const index = () => {
  return (
    <>
      <AboutUs name={contactCarouseUtils.contact_us} description={contactCarouseUtils.best_finance} />
      <AddressMap />
      <ContactForm />
    </>
  )
}

export default index