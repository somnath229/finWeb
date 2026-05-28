import React from "react";
import { Container, Box } from "@mui/material";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { CardActionArea } from "@mui/material";
import { carouselThreeUtils, slideUtils3 } from "../../utils/text_utils/textUtils";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import { styled } from "@mui/material/styles";

const BoxWrapper = styled("Box")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    width: "100%"
  },
  [theme.breakpoints.up("md")]: {
    width: "60%"
  },
  [theme.breakpoints.up("lg")]: {
    width: "60%",
    margin:"auto"
  },
}));
const options = {
  type: "loop",
  perPage: 3,
  interval: 5000,
  autoplay: "play",
  pagination: false,
  pauseOnHover: true,
  breakpoints: {
    1100: {
      perPage: 2,
    },
    600: {
      perPage: 1,
    },
  },
};
const CarouselThree = () => {
  return (
    <Box
      sx={{
        display: "block",
        backgroundColor: "#EDF3F6",
        backgroundImage:
          "url(https://omfinserv.com/wp-content/uploads/2022/11/bg-map.png)",
        position: "relative",
        backgroundPosition: "top center",
        backgroundRepeat: "no-repeat",
        width: "100%",
        padding: "3rem 0",
      }}>
      <BoxWrapper>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{
            fontWeight: "500",
            fontSize: "14px",
            lineHeight: "20px",
            letterSpacing: "1.5px",
            textAlign: "center",
          }}>
          {carouselThreeUtils.feedback_list}
        </Typography>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{
            fontWeight: "700",
            fontSize: "45px",
            lineHeight: "60px",
            letterSpacing: "1.5px",
            textAlign: "center",
          }}>
          {carouselThreeUtils.there_saying}
        </Typography>
        <Splide options={options} aria-label="My Favorite Images" sx={{}}>
          {slideUtils3.map((slide) => (
            <SplideSlide>
              <Card
                sx={{
                  maxWidth: 320,
                  width: "100%",
                  // height: "100%",
                  background: "none",
                  boxShadow: "none",
                  "&:hover": { boxShadow: "none", background: "none" },
                  position: "relative",
                  height: "500px",
                }}>
                <CardActionArea
                  sx={{
                    backgroundColor: "#fff",
                    boxShadow:
                      "0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23)",
                    maxWidth: "100%",
                    width: "400px",
                  }}>
                  <Box
                    sx={{
                      // position: "relative",
                      // height:"400px",
                      padding: "40px 40px 80px",
                    }}>
                    <Typography
                      variant="body1"
                      sx={{
                        color: "#555",
                        fontSize: "19px",
                        lineHeight: "36px",
                        margin: "0",
                      }}>
                      {slide["description"]}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      color: "black",
                      position: "absolute",
                      zIndex: "11",
                      left: " 50px",
                      bottom: "-445px",
                      height: "100%",
                      width: "100%",
                    }}>
                    <img
                      src="https://omfinserv.com/src/assets/home-page/service.png"
                      alt="user"
                      style={{
                        borderRadius: "50%",
                        border: "5px solid #fff",
                        height: " 75px",
                        width: "75px",
                        marginTop: "-100px",
                      }}
                    />
                    <Typography
                      sx={{
                        fontSize: "18px",
                        fontWeight: "700",
                        color: "#1b1f2e",
                        margin: "10px 0",
                        letterSpacing: "2px",
                        textTransform: "uppercase",
                      }}>
                      {slide["name"]}
                    </Typography>
                  </Box>
                </CardActionArea>
              </Card>
            </SplideSlide>
          ))}
        </Splide>
      </BoxWrapper>
    </Box>
  );
};

export default CarouselThree;
