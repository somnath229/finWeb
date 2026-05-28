import * as React from "react";
import Carousel from "react-bootstrap/Carousel";
import Typography from "@mui/material/Typography";
import { Box } from "@mui/material";
import { aboutCarouseUtils, aboutImgUtils } from "../../utils/text_utils/textUtils";


const AboutUs = (props) => {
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
            controls={false}
        >
            {aboutImgUtils.map((slide) => (

                <Carousel.Item >
                    <Box sx={{ height: "100%" }}>
                        <img
                            className="d-block w-100"
                            src={slide["imgSrc"]}
                            style={{ height: "28rem" }}
                        />
                    </Box>
                    <Carousel.Caption style={{ display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", height: "60%" }}>
                        <Typography
                            gutterBottom
                            variant="h5"
                            component="div"
                            sx={{
                                fontWeight: "700",
                                fontSize: "46px",
                                lineHeight: "50px",
                                letterSpacing: "2px",
                            }}
                        >
                            {props.name}
                        </Typography>
                        <Typography
                            gutterBottom
                            variant="h5"
                            component="div"
                            sx={{
                                fontWeight: "bold",
                                fontSize: "1rem",
                                lineHeight: "20px",
                                letterSpacing: ".8px",
                            }}
                        >
                            {props.description}
                        </Typography>
                    </Carousel.Caption>
                </Carousel.Item>
            ))}
        </Carousel>
    )
}

export default AboutUs