import * as React from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { Container, Box } from "@mui/material";
import CardMedia from "@mui/material/CardMedia";
import { introductionUtils } from "../../utils/text_utils/textUtils";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

const ContainerWrapper = styled("Container")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    flexDirection:"column",
    width: "100%"
  },
  [theme.breakpoints.up("md")]: {
    flexDirection:"row",
    width: "100%"
  },
  [theme.breakpoints.up("lg")]: {
    flexDirection: "row",
    width: "60%"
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
const OurIntroduction = () => {
  return (
    <ContainerWrapper
      sx={{
        padding: "2rem 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin:"auto"
      }}
    >
      <BoxWrapper sx={{ height: "100%", width: "50%" }}>
        <CardMedia
          component="img"
          height="610"
          image={introductionUtils.img_src}
        />
      </BoxWrapper>
      <BoxWrapper sx={{ padding:"0 2rem" }}>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{
            fontWeight: "500",
            fontSize: "14px",
            lineHeight: "30px",
            letterSpacing: "1.5px",
          }}
        >
          {introductionUtils.introduction}
        </Typography>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{
            fontWeight: "700",
            fontSize: "45px",
            lineHeight: "1.3em",
            letterSpacing: "-0.15px",
          }}
        >
          {introductionUtils.easy_loan}
        </Typography>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{
            fontWeight: "550",
            fontSize: "1.3rem",
            lineHeight: "32px",
            letterSpacing: "-0.15px",
            padding: "2rem 0",
          }}
        >
          {introductionUtils.we_provide}
        </Typography>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{
            fontWeight: "400",
            fontSize: "1.2rem",
            lineHeight: "2rem",
            letterSpacing: "-0.15px",
            color: "#7a838b",
          }}
        >
          {introductionUtils.description1}
        </Typography>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{
            fontWeight: "400",
            fontSize: "1.2rem",
            lineHeight: "2rem",
            letterSpacing: "-0.15px",
            color: "#7a838b",
            paddingBottom: "2rem",
          }}
        >
          {introductionUtils.description2}
        </Typography>
        <BoxWrapper>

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
            {introductionUtils.btn_text}
          </Button>
        </Stack>
        </BoxWrapper>
      </BoxWrapper>
    </ContainerWrapper>
  );
};

export default OurIntroduction;
