import { Box, Typography } from '@mui/material'
import React from 'react'
import DraftsOutlinedIcon from '@mui/icons-material/DraftsOutlined';
import { footerUtils } from "../../utils/text_utils/textUtils";
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import { styled } from "@mui/material/styles";

const BoxWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        width: "100%",
    },
    [theme.breakpoints.up("md")]: {
        width: "60%",
    },
    [theme.breakpoints.up("lg")]: {
        width: "40%"
    },
}));

const FootThree = () => {
    return (
        <BoxWrapper sx={{ width: "40%", padding: "2rem 0 0 0" }}>
            <Typography sx={{
                fontWeight: "700",
                fontSize: "20px",
                lineHeight: "30px",
                letterSpacing: "-0.15px",
                color: "white",
                textAlign: "Left",
                padding: "0 0 1rem 2rem"
            }}>
                {footerUtils.Contact}
            </Typography>
            <Box>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start" }}>
                    <DraftsOutlinedIcon sx={{ 
                        margin: "0 2rem",
                        background: "#0787D9",
                        color: "white",
                        borderRadius:"5rem",
                        fontSize:"3rem",
                        padding:".8rem" }} />
                    <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "center", flexDirection: "column" }}>
                        <Typography
                            gutterBottom
                            variant="h5"
                            component="div"
                            sx={{
                                fontWeight: "400",
                                fontSize: "14px",
                                lineHeight: "30px",
                                letterSpacing: "-0.15px",
                                color: "#C5D2DD",

                            }}
                        >
                            {footerUtils.email_address}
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
                                color: "white",
                                paddingBottom: "1rem"
                            }}
                        >

                            {footerUtils.email}
                        </Typography>
                    </Box>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start" }}>
                    <LocalPhoneOutlinedIcon sx={{ 
                        margin: "0 2rem",
                        background: "#0787D9",
                        color: "white",
                        borderRadius:"5rem",
                        fontSize:"3rem",
                        padding:".8rem" }} />
                    <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "center", flexDirection: "column" }}>
                        <Typography
                            gutterBottom
                            variant="h5"
                            component="div"
                            sx={{
                                fontWeight: "400",
                                fontSize: "14px",
                                lineHeight: "30px",
                                letterSpacing: "-0.15px",
                                color: "#C5D2DD",
                            }}
                        >
                            {footerUtils.Call_Us}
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
                                color: "white",
                                paddingBottom: "1rem"
                            }}
                        >
                            {footerUtils.number}
                        </Typography>
                    </Box>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <LocationOnOutlinedIcon sx={{
                        margin: "0 2rem",
                        background: "#0787D9",
                        color: "white",
                        borderRadius:"5rem",
                        fontSize:"3rem",
                        padding:".8rem"
                    }} />
                    <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "center", flexDirection: "column" }}>
                        <Typography
                            gutterBottom
                            variant="h5"
                            component="div"
                            sx={{
                                fontWeight: "400",
                                fontSize: "14px",
                                lineHeight: "30px",
                                letterSpacing: "-0.15px",
                                color: "#C5D2DD",
                            }}
                        >
                            {footerUtils.Locations}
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
                                color: "white",
                                paddingBottom: "1rem"
                            }}
                        >
                            {footerUtils.Address}
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </BoxWrapper>
    )
}

export default FootThree