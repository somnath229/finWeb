import React from 'react'
import { Box, Typography } from '@mui/material'
import { whyUtils } from "../../utils/text_utils/textUtils";
import LiveHelpIcon from '@mui/icons-material/LiveHelp';
import { styled } from "@mui/material/styles";

const BoxWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        width: "100%",
        flexDirection: "column",

    },
    [theme.breakpoints.up("md")]: {
        width: "80%",
        flexDirection: "row",
        padding: "2rem 1rem",

    },
    [theme.breakpoints.up("lg")]: {
        width: "60%",
        flexDirection: "row",
        padding:"2rem 1rem",
    },
}));
const BoxImageWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        width: "100%",
    },
    [theme.breakpoints.up("md")]: {
        width: "90%",
    },
    [theme.breakpoints.up("lg")]: {
        width: "80%"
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
const WhyRely = () => {
    return (
        <BoxWrapper sx={{
            height:"100%",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            background: "white",
            boxShadow: "0px 10px 60px 0px rgba(0, 0, 0, 0.1) ",
            margin:"auto"
        }}>
            <BoxWrapper sx={{
                height:"100%",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "flex-start",
            }}>
                <BoxImageWrapper sx={{
                    flex: "40%",
                    height:"100%"
                }}>
                    <img src="https://omfinserv.com/wp-content/uploads/2022/11/12-600x388.jpg"
                        style={{
                            verticalAlign: "middle",
                            width: "100%",
                        }} />

                </BoxImageWrapper>
            </BoxWrapper>
            <BoxWrapper sx={{ width: "50%", height:"100%", padding:"1rem" }}>
                <Typography
                    gutterBottom
                    variant="h5"
                    component="div"
                    sx={{
                        fontWeight: "400",
                        fontSize: "14px",
                        lineHeight: "30px",
                        letterSpacing: "-0.15px",
                        color: "#7a838b",
                    }}
                >
                    {whyUtils.what}
                </Typography>
                <Typography
                    gutterBottom
                    variant="h5"
                    component="div"
                    sx={{
                        fontWeight: "700",
                        fontSize: "45px",
                        lineHeight: "60px",
                        letterSpacing: "-0.15px",
                    }}
                >
                    {whyUtils.why}
                </Typography>
                <Typography
                    gutterBottom
                    variant="h5"
                    component="div"
                    sx={{
                        fontWeight: "400",
                        fontSize: "18px",
                        lineHeight: "30px",
                        letterSpacing: "-0.15px",
                        color: "#7a838b",
                        paddingBottom: "2rem"
                    }}
                >
                    {whyUtils.our_unwavering}
                </Typography>
                <ContainerWrapper sx={{ display: "flex", alignItems: "flex-start", justifyContent: "center", }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", padding: "1rem 0" }}>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", width: "100%" }}>
                            <LiveHelpIcon sx={{ fontSize: "3rem", margin: "1rem 0", textAlign: "left" }} />
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "center", flexDirection: "column" }}>
                            <Typography
                                gutterBottom
                                variant="h5"
                                component="div"
                                sx={{
                                    fontWeight: "700",
                                    fontSize: "20px",
                                    lineHeight: "30px",
                                    letterSpacing: "-0.15px",
                                    color: "#1b1f2e"
                                }}
                            >
                                {whyUtils.processing}
                            </Typography>
                            <Typography
                                gutterBottom
                                variant="h5"
                                component="div"
                                sx={{
                                    fontWeight: "400",
                                    fontSize: "18px",
                                    lineHeight: "30px",
                                    letterSpacing: "-0.15px",
                                    color: "#7a838b",
                                    paddingBottom: "1rem"
                                }}
                            >
                                {whyUtils.our_simple}
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", flexDirection: "column", padding: "1rem 0", }}>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", width: "100%" }}>
                            <LiveHelpIcon sx={{ fontSize: "3rem", margin: "1rem 0", textAlign: "left" }} />
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "center", flexDirection: "column" }}>
                            <Typography
                                gutterBottom
                                variant="h5"
                                component="div"
                                sx={{
                                    fontWeight: "700",
                                    fontSize: "20px",
                                    lineHeight: "30px",
                                    letterSpacing: "-0.15px",
                                    color: "#1b1f2e"
                                }}
                            >
                                {whyUtils.guidance}
                            </Typography>
                            <Typography
                                gutterBottom
                                variant="h5"
                                component="div"
                                sx={{
                                    fontWeight: "400",
                                    fontSize: "18px",
                                    lineHeight: "30px",
                                    letterSpacing: "-0.15px",
                                    color: "#7a838b",
                                }}
                            >
                                {whyUtils.financial_specialists}
                            </Typography>
                        </Box>
                    </Box>
                </ContainerWrapper>
            </BoxWrapper>

        </BoxWrapper>
    )
}

export default WhyRely