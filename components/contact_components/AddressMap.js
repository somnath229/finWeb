import { Container, Box, Typography } from '@mui/material'
import React from 'react'
import { footerUtils, AddressMapUtils } from "../../utils/text_utils/textUtils";
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import PinterestIcon from '@mui/icons-material/Pinterest';

const AddressMap = () => {
    return (
        <Container maxWidth="lg">
            <Container maxWidth="lg" sx={{
                width: "100%",
                height: "100%"
            }}><iframe src="https://www.google.com/maps/d/embed?mid=1hjs3mIoZBblBP_CvxiP4w38STiY" width="100%" height="360"></iframe></Container>
            <Container maxWidth="md" sx={{ background: "white", top: "-5rem", position: "relative", zIndex: "1", borderTop: "4px solid #0787D9", boxShadow: "0px 10px 60px 0px rgba(0, 0, 0, 0.05)" }}>
                <Box sx={{ padding: "1rem .8rem", borderBottom: "2px solid #C9D5DB" }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "0" }}>
                        <Box
                            sx={{ display: "flex", alignItems: "flex-start", justifyContent: "center", flexDirection: "column" }}>
                            <Typography
                                gutterBottom
                                variant="h5"
                                component="div"
                                sx={{
                                    fontWeight: "400",
                                    fontSize: "16px",
                                    lineHeight: "30px",
                                    letterSpacing: "-0.15px",
                                    color: "#7a838b",
                                }}
                            >
                                {AddressMapUtils.call_anytime}
                            </Typography>
                            <Typography
                                gutterBottom
                                variant="h5"
                                component="div"
                                sx={{
                                    fontWeight: "700",
                                    fontSize: "18px",
                                    lineHeight: "30px",
                                    letterSpacing: ".6px",
                                    paddingBottom: "1rem"
                                }}
                            >
                                {footerUtils.number}
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "1rem 0 0 0" }}>
                        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "center", flexDirection: "column" }}>
                            <Typography
                                gutterBottom
                                variant="h5"
                                component="div"
                                sx={{
                                    fontWeight: "400",
                                    fontSize: "16px",
                                    lineHeight: "30px",
                                    letterSpacing: "-0.15px",
                                    color: "#7a838b",

                                }}
                            >
                                {AddressMapUtils.send_email}
                            </Typography>
                            <Typography
                                gutterBottom
                                variant="h5"
                                component="div"
                                sx={{
                                    fontWeight: "700",
                                    fontSize: "18px",
                                    lineHeight: "30px",
                                    letterSpacing: ".6px",
                                    paddingBottom: "1rem"
                                }}
                            >

                                {footerUtils.email}
                            </Typography>
                        </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "0" }}>
                        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "center", flexDirection: "column" }}>
                            <Typography
                                gutterBottom
                                variant="h5"
                                component="div"
                                sx={{
                                    fontWeight: "400",
                                    fontSize: "16px",
                                    lineHeight: "30px",
                                    letterSpacing: "-0.15px",
                                    color: "#7a838b",
                                }}
                            >
                                {AddressMapUtils.visit_office}
                            </Typography>
                            <Typography
                                gutterBottom
                                variant="h5"
                                component="div"
                                sx={{
                                    fontWeight: "700",
                                    fontSize: "18px",
                                    lineHeight: "30px",
                                    letterSpacing: ".6px",
                                    paddingBottom: "1rem"
                                }}
                            >
                                {footerUtils.Address}
                            </Typography>
                        </Box>
                    </Box>
                </Box>
                <Box sx={{ padding: "1rem 0" }}>
                    <TwitterIcon sx={{ background: "#EDF3F6", padding: ".8rem", fontSize: "3rem", margin: "1rem .5rem", color: "#00294B", cursor: "pointer", "&:hover": { background: "#1da1f2", color: "white" }, transition: " all .3s" }} />
                    <FacebookIcon sx={{ background: "#EDF3F6", padding: ".8rem", fontSize: "3rem", margin: "1rem .5rem", color: "#00294B", cursor: "pointer", "&:hover": { background: "#1da1f2", color: "white" }, transition: " all .3s" }} />
                    <InstagramIcon sx={{ background: "#EDF3F6", padding: ".8rem", fontSize: "3rem", margin: "1rem .5rem", color: "#00294B", cursor: "pointer", "&:hover": { background: "#1da1f2", color: "white" }, transition: " all .3s" }} />
                    <PinterestIcon sx={{ background: "#EDF3F6", padding: ".8rem", fontSize: "3rem", margin: "1rem .5rem", color: "#00294B", cursor: "pointer", "&:hover": { background: "#1da1f2", color: "white" }, transition: " all .3s" }} />
                </Box>
            </Container>
        </Container >
    )
}

export default AddressMap