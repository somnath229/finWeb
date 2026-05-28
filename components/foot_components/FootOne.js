import React from 'react'
import { Box, Typography } from '@mui/material'
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import PinterestIcon from '@mui/icons-material/Pinterest';
import { footerUtils } from "../../utils/text_utils/textUtils";
import { styled } from "@mui/material/styles";

const BoxWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        flexDirection: "column",
        width: "100%",
    },
    [theme.breakpoints.up("md")]: {
        flexDirection: "row",
        width: "60%",
    },
    [theme.breakpoints.up("lg")]: {
        flexDirection: "row",
        width: "40%"
    },
}));

const FootOne = () => {
    return (
      <BoxWrapper sx={{ padding: "0 1rem" }}>
        <Box sx={{ height: "10%", width: "40%", padding: "2rem 0 1rem 0" }}>
          <img
            src="https://omfinserv.com/src/assets/logo.png"
            style={{
              aspectRatio: "auto 900/344",
              height: "auto",
              width: "100%",
            }}
          />
        </Box>
        <Box sx={{ padding: "2rem 0", fontSize: "16px", color: "#c5d2dd" }}>
          <Typography>{footerUtils.get_in_touch}</Typography>
        </Box>
        <BoxWrapper sx={{ padding: "1rem 0" }}>
          <TwitterIcon
            sx={{
              background: "white",
              padding: ".4rem",
              fontSize: "2rem",
              margin: "0 .5rem",
              color: "#00294B",
              cursor: "pointer",
              "&:hover": { background: "#1da1f2", color: "white" },
              transition: " all .3s",
            }}
          />
          <FacebookIcon
            sx={{
              background: "white",
              padding: ".4rem",
              fontSize: "2rem",
              margin: "0 .5rem",
              color: "#00294B",
              cursor: "pointer",
              "&:hover": { background: "#1da1f2", color: "white" },
              transition: " all .3s",
            }}
          />
          <InstagramIcon
            sx={{
              background: "white",
              padding: ".4rem",
              fontSize: "2rem",
              margin: "0 .5rem",
              color: "#00294B",
              cursor: "pointer",
              "&:hover": { background: "#1da1f2", color: "white" },
              transition: " all .3s",
            }}
          />
          <PinterestIcon
            sx={{
              background: "white",
              padding: ".4rem",
              fontSize: "2rem",
              margin: "0 .5rem",
              color: "#00294B",
              cursor: "pointer",
              "&:hover": { background: "#1da1f2", color: "white" },
              transition: " all .3s",
            }}
          />
        </BoxWrapper>
      </BoxWrapper>
    );
}

export default FootOne