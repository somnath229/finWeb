import * as React from "react";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { missionUtils } from "../../utils/text_utils/textUtils";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { Container } from "@mui/material";

const TypographyWrapper = styled("Typography")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
  },
  [theme.breakpoints.up("md")]: {
    fontSize: "3rem"
  },
  [theme.breakpoints.up("lg")]: {
    fontSize: "4rem",
  },
}));
const BoxWrapper = styled("Box")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    width: "100%"
  },
  [theme.breakpoints.up("md")]: {
    width: "50%"
  },
  [theme.breakpoints.up("lg")]: {
    width: "50%"
  },
}));
const CustomBoxWrapper = styled(Box)`
  position: relative;
  ::before {
    content: "";
    background-image: url(https://omfinserv.com/src/assets/home-page/loan11.avif);
    background-position: center center;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    position: absolute;
    background-attachment: fixed;
    opacity: 0.8;
    top: 0;
    left: 0px;
    width: 100%;
    min-height: 100%;
    z-index: -1;
  }
`;
const OurMission = () => {
  return (
    <CustomBoxWrapper
      sx={{
        height: "100%",
        width: "100%",
        margin: "auto",
        textAlign: "center",
        color: "white",
        paddingBottom: "3rem",
        backgroundPosition: "center",
        backgroundSize: "100% 100%",
        background: "rgba(49, 87, 119, .8)",
      }}
    >
      <BoxWrapper
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          width:"50%",
          margin:"auto", 
          paddingTop:"6rem"
        }}
      >
        <TypographyWrapper
          gutterBottom
          variant="h5"
          component="div"
          sx={{
            fontWeight: "700",
            fontSize: "4rem",
            lineHeight: "auto",
            letterSpacing: "-0.15px",
            color: "#FFFFFF",
            paddingBottom: "2rem",
          }}
        >
          {missionUtils.Our_Mission}
        </TypographyWrapper>
        <Stack spacing={2} direction="row">
          <Button
            variant="contained"
            sx={{
              padding: "18px 30px",
              fontWeight: "700",
              fontSize: "14px",
              lineHeight: "22px",
              letterSpacing: "2px",
            }}
          >
            {missionUtils.consultation}
          </Button>
        </Stack>
      </BoxWrapper>
    </CustomBoxWrapper>
  );
};

export default OurMission;
