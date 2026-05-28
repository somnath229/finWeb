import { Box, Button, Typography } from '@mui/material'
import React from 'react'
import { footerUtils } from "../../utils/text_utils/textUtils";
import { styled } from "@mui/material/styles";

const BoxWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        width: "100%",
        textAlign: "center"
    },
    [theme.breakpoints.up("md")]: {
        width: "40%",
    },
    [theme.breakpoints.up("lg")]: {
        width: "20%"
    },
}));

const FootTwo = () => {
    return (
        <BoxWrapper sx={{ width: "16%", padding: "2rem" ,}}>

            <Typography sx={{
                fontWeight: "700",
                fontSize: "20px",
                lineHeight: "30px",
                letterSpacing: "-0.15px",
                color: "white",
                textAlign:"left",
            }}>
                {footerUtils.quick_links}
            </Typography>
            <Box>
                <Button
                    sx={{
                        color: "#c5d2dd",
                        display: "block",
                        fontSize:"14px",
                        padding:"0",
                        textAlign:"left",
                        margin:"1.5rem 0 0 0",
                        "&:hover": { background: "none", cursor: "pointer", color:"white" },
                    }}
                >
                    {footerUtils.About}
                </Button>
                <Button
                    sx={{
                        color: "#c5d2dd",
                        display: "block",
                        fontSize:"14px",
                        textAlign:"left",
                        padding:"0",
                        margin:".5rem 0 0 0",
                        "&:hover": { background: "none", cursor: "pointer", color:"white" },
                    }}
                >
                    {footerUtils.Services}
                </Button>
                <Button
                    sx={{
                        color: "#c5d2dd",
                        display: "block",
                        fontSize:"14px",
                        textAlign:"left",
                        padding:"0",
                        margin:".5rem 0 0 0",
                        "&:hover": { background: "none", cursor: "pointer", color:"white" },
                    }}
                >
                    {footerUtils.Contact}
                </Button>
            </Box>
        </BoxWrapper>
    )
}

export default FootTwo