import React from 'react'
import { Box, Container, Typography } from '@mui/material'
import { whyUtils } from "../../utils/text_utils/textUtils";
import DoneAllIcon from '@mui/icons-material/DoneAll';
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
const BoxWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        width: "100%",
    },
    [theme.breakpoints.up("md")]: {
        width: "70%",
    },
    [theme.breakpoints.up("lg")]: {
        width: "50%",
    },
}));


const Why = () => {
    return (
        <ContainerWrapper sx={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "4rem 0", margin: "auto" }}>
            <BoxWrapper sx={{ padding: "0 1rem" }}>
                <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 4px"
                }}>
                    <Box sx={{
                        flex: "45%",
                        maxWidth: "40%",
                        padding: "2px",
                    }}>
                        <Box
                            style={{
                                verticalAlign: "middle",
                                width: "100%",
                                background: "#0787D9",
                                color: "white",
                                fontSize:"2rem",
                                padding:"3rem 1rem"
                            }} 
                            >
                            <Typography
                                gutterBottom
                                variant="h5"
                                component="div"
                                sx={{
                                    fontWeight: "700",
                                    letterSpacing: "-0.15px",
                                    lineHeight:"1.2em",
                                    padding:"2rem 0"
                                }}
                            >
                                We’re trusted by more than 3500 clients
                            </Typography>
                        </Box>
                        <img src="https://gaviaspreview.com/wp/conult/wp-content/uploads/2022/01/image-18.jpg"
                            style={{
                                verticalAlign: "middle",
                                width: "100%",
                                padding: "4px 0 " 
                            }} />
                    </Box>
                    <Box sx={{
                        flex: "45%",
                        maxWidth: "40%",
                        padding: "2px",
                    }}>
                        <img src="https://gaviaspreview.com/wp/conult/wp-content/uploads/2022/01/image-17.jpg"
                            style={{
                                verticalAlign: "middle",
                                width: "100%"
                            }} />
                        <img src="https://gaviaspreview.com/wp/conult/wp-content/uploads/2022/01/image-19.jpg"
                            style={{
                                verticalAlign: "middle",
                                width: "100%",
                                padding:"4px 0 " 
                            }} />

                    </Box>

                </Box>
            </BoxWrapper>
            <BoxWrapper sx={{ padding: "0 1rem" }}>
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
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <DoneAllIcon sx={{ margin: "0 2rem" }} />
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
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <DoneAllIcon sx={{ margin: "0 2rem" }} />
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
            </BoxWrapper>
        </ContainerWrapper >
    )
}

export default Why