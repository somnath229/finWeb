import React, { useState } from "react";
import { Container, Box } from "@mui/material";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { CardActionArea } from "@mui/material";
import { carouselUtils, slideUtils } from "../../utils/text_utils/textUtils";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import styles from "@/styles/Home.module.css";

const options = {
  type: "loop",
  perPage: 3,
  interval: 5000,
  autoplay: "play",
  pagination: false,
  pauseOnHover: true,
  breakpoints: {
    1050: {
      perPage: 2,
    },
    600: {
      perPage: 1,
    },
  },
};
const CarouselTwo = () => {
  const [flag, setFlag] = useState(false);
  return (
    <Container maxWidth="lg" sx={{ display: "block" }}>
      <Splide options={options} aria-label="My Favorite Images">
        {slideUtils.map((slide) => (
          <SplideSlide>
            <Card
              sx={{
                maxWidth: 320,
                // position: "relative",
                // height: "300px",
              }}>
              <CardActionArea
                sx={{
                  width: "100%",
                  height: "300px",
                  top: "0%",
                  left: "0%",
                  position: "relative",
                  boxShadow: "0 10px 20px rgb(40,40,40)",
                }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={slide["imgSrc"]}
                  sx={{ height: "40%", width: "40%" }}
                />
                <CardContent
                  sx={{
                    top: "0",
                    left: "0",
                    right: "0",
                    bottom: "0",
                    opacity: "0",
                    position: "absolute",
                    transform: "opacity 0.4s ease-in-out",
                    background: "rgba(49, 87, 119)",
                    cursor: "pointer",
                    "&:hover": { opacity: "0.8" },
                  }}>
                  <Box
                    sx={{
                      top: "50%",
                      left: "50%",
                      position: "absolute",
                      transform: "translate(-50%, -50%)",
                      color: "white",
                      textAlign: "center",
                    }}>
                    <Typography
                      gutterBottom
                      variant="h5"
                      component="div"
                      sx={{
                        textAlign: "center",
                        fontWeight: "bold",
                        fontSize: "1.2rem",
                        lineHeight: "30px",
                        letterSpacing: "-0.15px",
                        opacity: "1",
                      }}>
                      {slide["name"]}
                    </Typography>
                    <Typography
                      gutterBottom
                      variant="h5"
                      component="div"
                      sx={{
                        fontSize: "17px",
                        lineHeight: "30px",
                        letterSpacing: "-0.15px",
                        opacity: "0.9",
                      }}>
                      {slide["description"]}
                    </Typography>
                  </Box>
                </CardContent>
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
                    Lorem ipsum dol
                  </Typography>
                </Box>
              </CardActionArea>
            </Card>
          </SplideSlide>
        ))}
      </Splide>
    </Container>
  );
};

export default CarouselTwo;
