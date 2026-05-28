import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import SearchIcon from "@mui/icons-material/Search";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookRoundedIcon from "@mui/icons-material/FacebookRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import PinterestIcon from "@mui/icons-material/Pinterest";
import { NavbarUtils } from "../../utils/text_utils/textUtils";
import { styled } from "@mui/material/styles";

const BoxWrapper = styled("Box")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
  [theme.breakpoints.up("lg")]: {
    display: "flex",
  },
}));
const BoxWrapper2 = styled("Box")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    width: "100%"
  },
  [theme.breakpoints.up("md")]: {
    width: "100%"
  },
  [theme.breakpoints.up("lg")]: {
    width: "60%"
  },
}));
const NavbarAbove = () => {
  return (
    <Container
      maxWidth="false"
      sx={{
        background: "#1b1f2e",
        color: "white",
        padding: ".4rem 0",
      }}
    >
      <BoxWrapper2
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          padding: "0",
          margin: "auto",
        }}
      >
        <Box
          sx={{
            // width: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          <Typography
            variant="subtitle1"
            gutterBottom
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            <PhoneIcon sx={{ fontSize: "20px" }} />
            <Typography
              variant="subtitle1"
              gutterBottom
              sx={{
                paddingTop: "4px",
                paddingLeft: "4px",
                color: "#D2DCE5",
                fontStretch: "expanded",
              }}
            >
              {NavbarUtils.phone_numbar}
            </Typography>
          </Typography>
          <BoxWrapper
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              paddingLeft: "1rem",
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            <EmailIcon sx={{ fontSize: "20px" }} />
            <Typography
              variant="subtitle1"
              gutterBottom
              sx={{
                paddingTop: "4px",
                paddingLeft: "4px",
                color: "#D2DCE5",
                fontSize: "inherit",
                fontStretch: "expanded",
              }}
            >
              {NavbarUtils.email}
            </Typography>
          </BoxWrapper>
        </Box>
        <Box
          sx={{
            // width: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          <BoxWrapper
            sx={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <SearchIcon
              sx={{
                marginRight: "30px",
                fontSize: "30px",
                color: "#D2DCE5",
                cursor: "pointer",
              }}
            />
          </BoxWrapper>
          <Box
            sx={{
              paddingLeft: "10px",
              borderStyle: "solid",
              borderWidth: "0 0 0 1px",
              borderColor: "#FFFFFF26",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "4px",
              paddingBottom: "6px"
            }}
          >
            <TwitterIcon sx={{ fontSize: "18px", cursor: "pointer" }} />
            <FacebookRoundedIcon
              sx={{ marginLeft: "1.6rem", fontSize: "18px", cursor: "pointer" }}
            />
            <InstagramIcon
              sx={{ marginLeft: "1.6rem", fontSize: "18px", cursor: "pointer" }}
            />
            <PinterestIcon
              sx={{ marginLeft: "1.6rem", fontSize: "18px", cursor: "pointer" }}
            />
          </Box>
        </Box>
      </BoxWrapper2>
    </Container>
  );
};

export default NavbarAbove;
