import React from 'react'
import FootOne from '../components/foot_components/FootOne'
import FootTwo from '../components/foot_components/FootTwo'
import FootThree from '../components/foot_components/FootThree'
import { Box, Container } from '@mui/material';
import { footerUtils } from "../utils/text_utils/textUtils";
import { styled } from "@mui/material/styles";

const ContainerWrapper = styled("Container")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        flexDirection: "column",
        width: "100%",
    },
    [theme.breakpoints.up("md")]: {
        flexDirection: "row",
        width: "80%",
    },
    [theme.breakpoints.up("lg")]: {
        flexDirection: "row",
        width: "60%"
    },
}));

const Footer = () => {
    return (
        <Box sx={{ height: "100%", background: "#00294B", color: "white" }}>
            <ContainerWrapper maxWidth="lg" sx={{ display: "flex", alignItems: "flex-start", flexWrap:"wrap", justifyContent: "flex-start", borderBottom: "2px solid", padding: "4rem 0", borderColor: "#FFFFFF26", margin:"auto" }}>
                <FootOne />
                <FootTwo />
                <FootThree />
            </ContainerWrapper>
            <Container sx={{ textAlign: "center", padding: "2rem 0", fontSize: "16px", color: "#c5d2dd" }}>
                {footerUtils.copyright}
            </Container>
        </Box>
    );
};

export default Footer