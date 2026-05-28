import React from 'react'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { Box, Container, Typography } from '@mui/material'
import ContactForm from "../../components/contact_components/ContactForm";
import { contactExpertUtils } from "../../utils/text_utils/textUtils";
import { styled } from "@mui/material/styles";

const BoxWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        flexDirection:"column",
        width: "100%",
    },
    [theme.breakpoints.up("md")]: {
        width: "70%",
    },
    [theme.breakpoints.up("lg")]: {
        width: "50%"
    },
}));

const ContainerWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        flexDirection: "column",
    },
    [theme.breakpoints.up("md")]: {
        flexDirection: "row",
    },
    [theme.breakpoints.up("lg")]: {
        flexDirection: "row",
    },
}));

const ContactExpert = () => {
    return (
        <BoxWrapper sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "2rem 0" , margin:"auto"}}>
            <BoxWrapper sx={{ width: "50%", display: "flex", alignItems: "flex-start", justifyContent: "flex-start", flexDirection: "column", padding:"2rem" }}>
                <Typography sx={{
                    fontWeight: "500",
                    fontSize: "14px",
                    lineHeight: "30px",
                    letterSpacing: "1.5px",
                    color: "#7a838b",
                    textAlign: "left"
                }}>
                    {contactExpertUtils.contact_with_us}
                </Typography>
                <Typography sx={{
                    fontWeight: "700",
                    fontSize: "40px",
                    lineHeight: "48px",
                    letterSpacing: "1.5px",
                    textAlign: "left"
                }}>
                    {contactExpertUtils.contact_experts}

                </Typography>
                <Typography sx={{
                    fontWeight: "500",
                    fontSize: "18px",
                    lineHeight: "1.8em",
                    letterSpacing: "1.5px",
                    color: "#7a838b",
                    textAlign: "left",
                    padding: "2rem 0"
                }}>
                    {contactExpertUtils.it_is_a_long}

                </Typography>
                <ContainerWrapper sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", }}>
                    <BoxWrapper sx={{ width: "40%", height: "50%", padding:"1rem 0" }}>
                        <img src="https://omfinserv.com/wp-content/uploads/2022/11/4-600x388.jpg" alt="" style={{ width: "100%", height: "50%", paddingRight: "1rem" }} />
                    </BoxWrapper>
                    <Box sx={{ padding: "0", margin: "0" }}>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "4px 0" }}>
                            <CheckCircleRoundedIcon sx={{ fontSize: "18px", color: "#0787D9", width: "20%" }} />
                            <Typography sx={{
                                fontWeight: "400",
                                fontSize: "16px",
                                lineHeight: "1.8em",
                                letterSpacing: "1px",
                                color: "#7a838b",
                                textAlign: "left",
                                width: "90%"
                            }}>
                                {contactExpertUtils.nsectetur}

                            </Typography>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "4px 0" }}>
                            <CheckCircleRoundedIcon sx={{ fontSize: "18px", color: "#0787D9", width: "20%" }} />
                            <Typography sx={{
                                fontWeight: "400",
                                fontSize: "16px",
                                lineHeight: "1.8em",
                                letterSpacing: "1px",
                                color: "#7a838b",
                                textAlign: "left",
                                width: "90%"
                            }}>
                                {contactExpertUtils.suspe}

                            </Typography>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "4px 0" }}>
                            <CheckCircleRoundedIcon sx={{ fontSize: "18px", color: "#0787D9", width: "20%" }} />
                            <Typography sx={{
                                fontWeight: "400",
                                fontSize: "16px",
                                lineHeight: "1.8em",
                                letterSpacing: "1px",
                                color: "#7a838b",
                                textAlign: "left",
                                width: "90%"
                            }}>
                                {contactExpertUtils.entum}

                            </Typography>
                        </Box>
                    </Box>
                </ContainerWrapper>
            </BoxWrapper>

            <BoxWrapper sx={{ width: "50%", height: "50%" }}> <ContactForm /></BoxWrapper>
        </BoxWrapper>

    )
}

export default ContactExpert