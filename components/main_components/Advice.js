import React from 'react'
import { Box } from '@mui/material'
import Typography from "@mui/material/Typography";
import { useSpring, animated } from "react-spring";
import { adviceUtils } from "../../utils/text_utils/textUtils";
import { styled } from "@mui/material/styles";

const BoxWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        flexDirection: "column"
    },
    [theme.breakpoints.up("md")]: {
        flexDirection: "row"
    },
    [theme.breakpoints.up("lg")]: {
        flexDirection: "row"
    },
}));
const BoxInsideWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        width: "100%",
    },
    [theme.breakpoints.up("md")]: {
        width: "50%",
    },
    [theme.breakpoints.up("lg")]: {
        width: "50%",
    },
}));
const TypographyWrapper = styled("Typography")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        fontSize: "30px"
    },
    [theme.breakpoints.up("md")]: {
        fontSize: "48px"
    },
    [theme.breakpoints.up("lg")]: {
        fontSize: "48px"
    },
}));
function Number({ n }) {
    const { number } = useSpring({
        from: { number: 0 },
        number: n,
        delay: 4000,
        config: { mass: 1, tenson: 20, friction: 10 },
    });
    return <animated.div>{number.to((n) => n.toFixed(0))}</animated.div>
}

const Advice = (props) => {

    return (
        <Box sx={{ background: "#00294B", color: "white", margin: "auto", width: "80%" }}>

            <BoxWrapper sx={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <BoxInsideWrapper sx={{padding:"4rem 2rem"}}>
                    <TypographyWrapper
                        gutterBottom
                        variant="h5"
                        component="div"
                        sx={{
                            textAlign: "left",
                            fontWeight: "700",
                            lineHeight: "auto",
                            letterSpacing: "-0.15px",
                            color: "#FFFFFF",
                        }}
                    >
                        {props.description}
                    </TypographyWrapper>
                </BoxInsideWrapper>
                <BoxInsideWrapper sx={{ height: "10%" }}>
                    <img src={props.imgSrc} style={{ top: "0", height: "100%", width: "100%", }} />
                </BoxInsideWrapper>
            </BoxWrapper>
            <BoxWrapper sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-evenly", padding: "2rem 0", height: "100%", width: "100%" }}>
                <Typography id="value" style={{ font: " 700 40px system-ui",padding:"1rem", textAlign: "left" }}><Number n={315} />
                    <Typography sx={{
                        fontWeight: "600",
                        fontSize: "18px",
                        lineHeight: "24px",
                        color: "#D2DCE5!important",
                        textAlign: "left",
                    }}>
                        {adviceUtils.completed_cases}
                    </Typography>
                </Typography>
                <Typography id="value" style={{ font: " 700 40px system-ui",padding:"1rem",  textAlign: "left" }}><Number n={966} />
                    <Typography sx={{
                        fontWeight: "600",
                        fontSize: "18px",
                        lineHeight: "24px",
                        color: "#D2DCE5!important",
                        textAlign: "left",
                    }}>
                        {adviceUtils.satisfied_customers}
                    </Typography>
                </Typography>
                <Typography id="value" style={{ font: " 700 40px system-ui",padding:"1rem", textAlign: "left" }}><Number n={868} />
                    <Typography sx={{
                        textAlign: "left",
                        fontWeight: "600",
                        fontSize: "18px",
                        lineHeight: "24px",
                        color: "#D2DCE5!important"
                    }}>
                        {adviceUtils.expert_consultant}
                    </Typography>
                </Typography>
            </BoxWrapper>
        </Box>
    )
}

export default Advice