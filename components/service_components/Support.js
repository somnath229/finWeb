import * as React from "react";
import Box from "@mui/material/Box";
import { supportUtils } from "../../utils/text_utils/textUtils";
import Typography from "@mui/material/Typography";
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { styled } from "@mui/material/styles";

const BoxWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        width: "100%",
    },
    [theme.breakpoints.up("md")]: {
        width: "70%",
    },
    [theme.breakpoints.up("lg")]: {
        width: "50%"
    },
}));
const BoxImageWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        width: "100%",
    },
    [theme.breakpoints.up("md")]: {
        width: "50%",
    },
    [theme.breakpoints.up("lg")]: {
        width: "30%"
    },
}));
const ContainerWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        flexDirection: "column",
    },
    [theme.breakpoints.up("md")]: {
        flexDirection: "row",
    },
}));
const Support = () => {
    return (
        <ContainerWrapper sx={{ backgroundColor: "rgba(0 , 41, 75, 1)", height: "100%", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", margin: "2rem 0" }}>
            <BoxWrapper sx={{ width: "50%", height: "100%" }}>
                <img src="https://omfinserv.com/wp-content/uploads/2022/11/cropped-colleagues-generating-business-ideas-scaled.jpg" style={{
                    height: "100%",
                    width: "100%",
                    backgroundColor: "rgba(0 , 41, 75, 1)",
                    opacity: ".5",
                }} />
            </BoxWrapper>
            <BoxWrapper sx={{height: "100%", background: "rgba(0 , 41, 75, 1)", color: "white", padding: "1rem" }}>
                <Box sx={{
                    borderBottom: "10px",
                    borderStyle: "solid",
                    borderWidth: "0 0 2px 0",
                    borderColor: "#7a838b",
                    transition: "0.25s linear",
                }}>
                    <Typography sx={{
                        fontWeight: "500",
                        fontSize: "14px",
                        lineHeight: "30px",
                        letterSpacing: "1.5px",
                        color: "#D2DCE5",
                        textAlign: "left"
                    }}>
                        {supportUtils.expert_on_loans}
                    </Typography>
                    <Typography sx={{
                        fontWeight: "700",
                        fontSize: "40px",
                        lineHeight: "48px",
                        letterSpacing: "1.5px",
                        textAlign: "left"
                    }}>
                        {supportUtils.we_support}

                    </Typography>
                    <Typography sx={{
                        fontWeight: "500",
                        fontSize: "18px",
                        lineHeight: "1.8em",
                        letterSpacing: "1.5px",
                        color: "#D2DCE5",
                        textAlign: "left",
                        padding: "2rem 0"
                    }}>
                        {supportUtils.fulfil_all_your_dreams}

                    </Typography>
                </Box>
                <ContainerWrapper sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    padding: "2rem 0",
                    borderBottom: "10px",
                    borderStyle: "solid",
                    borderWidth: "0 0 2px 0",
                    borderColor: "#7a838b",
                    transition: "0.25s linear",
                }}>
                    <BoxImageWrapper sx={{ width: "30%" }}>
                        <img src="https://omfinserv.com/wp-content/uploads/2022/11/6-600x388.jpg" alt="" style={{
                            width: "100%",
                        }} />
                    </BoxImageWrapper>
                    <Box>
                        <Typography sx={{
                            fontWeight: "500",
                            fontSize: "18px",
                            lineHeight: "1.8em",
                            letterSpacing: "1.5px",
                            textAlign: "left",
                            padding: "2rem"
                        }}>
                            {supportUtils.our_consultation}
                        </Typography>
                        <Typography sx={{
                            fontWeight: "500",
                            fontSize: "18px",
                            lineHeight: "1.8em",
                            letterSpacing: "1.5px",
                            textAlign: "left",
                            padding: "0 2rem"
                        }}>
                            {supportUtils.we_know_the}
                        </Typography>
                    </Box>
                </ContainerWrapper>
                <ContainerWrapper sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "2rem" }}>
                    <BoxWrapper sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "4px 0"}}>
                        <CheckCircleRoundedIcon sx={{ fontSize: "18px", color: "#0787D9", width: "10%", }} />
                        <Typography sx={{
                            fontWeight: "400",
                            fontSize: "18px",
                            lineHeight: "1.8em",
                            letterSpacing: "1px",
                            color: "#7a838b",
                            textAlign: "left",
                            width: "90%"
                        }}>
                            {supportUtils.trusted_service}

                        </Typography>
                    </BoxWrapper>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "4px 0", width: "100%" }}>
                        <CheckCircleRoundedIcon sx={{ fontSize: "18px", color: "#0787D9", width: "10%", }} />
                        <Typography sx={{
                            fontWeight: "400",
                            fontSize: "18px",
                            lineHeight: "1.8em",
                            letterSpacing: "1px",
                            color: "#7a838b",
                            textAlign: "left",
                            width: "90%"
                        }}>
                            {supportUtils.easy_processing}

                        </Typography>
                    </Box>
                </ContainerWrapper>
            </BoxWrapper>
        </ContainerWrapper>
    )
}

export default Support