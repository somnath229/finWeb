import * as React from "react";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Carousel from "react-bootstrap/Carousel";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { carouselOneUtils } from "../../utils/text_utils/textUtils";
import { Box } from "@mui/material";

const BoxWrapper = styled("Box")(({ theme }) => ({
  [theme.breakpoints.down("md")]: {
    padding: "10px 14px",
    fontSize: "26px"
  },
  [theme.breakpoints.up("md")]: {
    padding: "14px 22px",
    fontSize: "46px"
  },
  [theme.breakpoints.up("lg")]: {
    padding: "18px 30px",
    fontSize: "96px"
  },
}));
const TypographyWrapper = styled("Typography")(({ theme }) => ({
  [theme.breakpoints.down("md")]: {
    fontSize: "26px",
    paddingBottom: "2rem"

  },
  [theme.breakpoints.up("md")]: {
    fontSize: "66px",
    paddingBottom: "3rem"

  },
  [theme.breakpoints.up("lg")]: {
    fontSize: "96px",
    paddingBottom: "4rem"

  },
}));
const CarouselOne = () => {
  return (
    <Carousel
      style={{
        zIndex: "-1",
        top: "-150px",
        position: "relative",
        width: "100%",
        height: "100%",
      }}
      indicators={false}
      controls={false}>
      <Carousel.Item>
        <Box sx={{ height: "100%" }}>
          <img
            className="d-block w-100"
            src="https://omfinserv.com/src/assets/sample/bg10.png"
            style={{ height: "50rem" }}
          />
        </Box>
        <Carousel.Caption
          style={{
            textAlign: "left",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "flex-start",
            flexDirection: "column",
          }}>
          <TypographyWrapper
            gutterBottom
            variant="h5"
            component="div"
            sx={{
              fontWeight: "700",
              lineHeight: "auto",
              letterSpacing: "-0.15px",
            }}>
            {carouselOneUtils.quick_loan}
          </TypographyWrapper>
          <Typography
            gutterBottom
            variant="h5"
            component="div"
            sx={{
              fontWeight: "bold",
              fontSize: "1.2rem",
              lineHeight: "30px",
              letterSpacing: "-0.15px",
              paddingBottom: "1rem",
            }}>
            {carouselOneUtils.lending_people}
          </Typography>
          <Stack spacing={2} direction="row">
            <Button
              variant="contained"
              sx={{
                padding: "18px 30px",
                fontWeight: "700",
                fontSize: "14px",
                lineHeight: "22px",
                letterSpacing: "2px",
              }}>
              {carouselOneUtils.btn_text}
            </Button>
          </Stack>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <Box sx={{ height: "100%", width: "100%" }}>
          <img
            className="d-block w-100"
            src="https://omfinserv.com/src/assets/sample/bg3.png"
            style={{ height: "50rem", width: "100%" }}
          />
        </Box>
        <Carousel.Caption
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            flexDirection: "column",
          }}>
          <Typography
            gutterBottom
            variant="h5"
            component="div"
            sx={{
              fontWeight: "700",
              fontSize: "18px",
              lineHeight: "auto",
              letterSpacing: "-0.15px",
              paddingBottom: "3rem",
              textTransform: "uppercase",
            }}>
            {carouselOneUtils.consulting}
          </Typography>
          <TypographyWrapper
            gutterBottom
            variant="h5"
            component="div"
            sx={{
              fontWeight: "700",
              lineHeight: "50px",
              letterSpacing: "-0.15px",
              paddingBottom: "3rem",
            }}>
            {carouselOneUtils.excellent_finance}
          </TypographyWrapper>
          <TypographyWrapper
            gutterBottom
            variant="h5"
            component="div"
            sx={{
              fontWeight: "700",
              lineHeight: "50px",
              letterSpacing: "-0.15px",
              paddingBottom: "5rem",
            }}>
            {carouselOneUtils.services}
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
              }}>
              {carouselOneUtils.btn_text}
            </Button>
          </Stack>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
};

export default CarouselOne;
