import React, { useEffect, useState } from 'react'
import { Container, Box, Typography } from '@mui/material'
import { useSpring, animated } from "react-spring";
import {welcomeUtils  } from "../../utils/text_utils/textUtils";
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import PasswordIcon from '@mui/icons-material/Password';
import { styled } from "@mui/material/styles";

const ContainerWrapper = styled("Box")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    flexDirection:"column",
    width: "100%"
  },
  [theme.breakpoints.up("md")]: {
    width: "60%"
  },
  [theme.breakpoints.up("lg")]: {
    width: "60%",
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
    width: "30%",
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
const Welcome = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setProgress((prevProgress) =>
        prevProgress >= 95 ? 95 : prevProgress + 1
      );
    }, 10);

    return () => clearInterval(intervalId);
  }, []);
  return (
    <ContainerWrapper sx={{ display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: "6rem", margin:"auto" }}>
      <BoxWrapper sx={{ width: "30%" }}>
        <Box>
          <Typography sx={{
            fontWeight: "500",
            fontSize: "14px",
            lineHeight: "30px",
            letterSpacing: "1.5px",
            color: "#7a838b",
            textAlign: "left"
          }}>
            {welcomeUtils.welcome  }
          </Typography>
          <Typography sx={{
            fontWeight: "700",
            fontSize: "40px",
            lineHeight: "48px",
            letterSpacing: "1.5px",
            textAlign: "left"
          }}>
            {welcomeUtils.the_real}

          </Typography>
          <Typography sx={{
            fontWeight: "500",
            fontSize: "18px",
            lineHeight: "1.8em",
            letterSpacing: "1.5px",
            color: "#0787D9",
            textAlign: "left",
            padding: "2rem 0"
          }}>
                        {welcomeUtils.the_right  }

          </Typography>
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "4px 0" }}>
              <CheckCircleRoundedIcon sx={{ fontSize: "18px", color: "#0787D9", width: "10%" }} />
              <Typography sx={{
                fontWeight: "400",
                fontSize: "18px",
                lineHeight: "1.8em",
                letterSpacing: "1.5px",
                color: "#7a838b",
                textAlign: "left",
                width: "90%"
              }}>
                           {welcomeUtils.best_loan  }

              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "4px 0" }}>
              <CheckCircleRoundedIcon sx={{ fontSize: "18px", color: "#0787D9", width: "10%" }} />
              <Typography sx={{
                fontWeight: "400",
                fontSize: "18px",
                lineHeight: "1.8em",
                letterSpacing: "1.5px",
                color: "#7a838b",
                textAlign: "left",
                width: "90%"

              }}>

                           {welcomeUtils.easy_processing  }

              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "4px 0" }}>
              <CheckCircleRoundedIcon sx={{ fontSize: "18px", color: "#0787D9", width: "10%" }} />

              <Typography sx={{
                fontWeight: "400",
                fontSize: "18px",
                lineHeight: "1.8em",
                letterSpacing: "1.5px",
                color: "#7a838b",
                textAlign: "left",
                width: "90%"
              }}>
                         {welcomeUtils.expert_advice  }

              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "4px 0" }}>
              <CheckCircleRoundedIcon sx={{ fontSize: "18px", color: "#0787D9", width: "10%" }} />

              <Typography sx={{
                fontWeight: "400",
                fontSize: "18px",
                lineHeight: "1.8em",
                letterSpacing: "1.5px",
                color: "#7a838b",
                textAlign: "left",
                width: "90%"
              }}>
                {welcomeUtils.market_comparison}
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box>

          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem 0" }}>
            <Typography sx={{
              fontWeight: "500",
              fontSize: "16px",
              lineHeight: "1.8em",
              letterSpacing: "1.5px",
              color: "#1b1f2e",
              textAlign: "left"
            }}>
              {welcomeUtils.consulting}
            </Typography>
            <Typography sx={{
              fontWeight: "400",
              fontSize: "16px",
              lineHeight: "1.8em",
              letterSpacing: "1.5px",
              color: "#737373",
              textAlign: "right"
            }}>
              {welcomeUtils.percent}

            </Typography>
          </Box>
          <Box sx={{ width: "100%" }}>
            <Box sx={{ padding: "1px", borderRadius: "30px", background: "#737373", }}>
              <Box class="progress-bar2" sx={{
                height: "12px",
                borderRadius: "30px",
                transition: " 0.4s linear",
                width: `${progress}%`,
                backgroundColor: "#0787D9"
              }} >
              </Box>
            </Box>
          </Box>
        </Box>
      </BoxWrapper>
      <BoxWrapper sx={{ width: "40%", height: "100%", padding: "2rem 2rem 0 4rem" }}> <img src="https://omfinserv.com/wp-content/uploads/2022/11/two-content-business-partners-discussing-issue-scaled.jpg" style={{
        height: "48vh", width: "100%"
      }} />
      </BoxWrapper>
      <BoxWrapper sx={{ width: "30%", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <Box sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "80%",
          padding: "2rem 0",
          borderBottom: "10px",
          borderStyle: "solid",
          borderWidth: "0 0 2px 0",
          borderColor: "#7a838b",
        }}>
          <Typography id="value" style={{ width: "70%", font: "500 40px system-ui", padding: "0", margin: "0", textAlign: "right", lineHeight: "1", fontWeight: "500", letterSpacing: "1", color: "#1b1f2e", }}>
            <Number n={960} />
            <Typography sx={{
              fontWeight: "600",
              fontSize: "18px",
              lineHeight: "24px",
              color: "#7a838b",
              textAlign: "right"
            }}>
              {welcomeUtils.completed_cases}

            </Typography>
          </Typography>
          <PasswordIcon sx={{ width: "30%", fontSize: "3rem" }} />
        </Box>
        <Box sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "80%",
          padding: "2rem 0",
          borderBottom: "10px",
          borderStyle: "solid",
          borderWidth: "0 0 2px 0",
          borderColor: "#7a838b",
        }}>
          <Typography id="value" style={{ width: "70%", font: "500 40px system-ui", padding: "0", margin: "0", textAlign: "right", lineHeight: "1", fontWeight: "500", letterSpacing: "1", color: "#1b1f2e", }}>
            <Number n={980} />
            <Typography sx={{
              fontWeight: "600",
              fontSize: "18px",
              lineHeight: "24px",
              color: "#7a838b",
              textAlign: "right"
            }}>
              {welcomeUtils.happy_customers}

            </Typography>
          </Typography>
          <PasswordIcon sx={{ width: "30%", fontSize: "3rem" }} />
        </Box>
        <Box sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "80%",
          padding: "2rem 0",
          borderBottom: "10px",
          borderStyle: "solid",
          borderWidth: "0 0 2px 0",
          borderColor: "#7a838b",
        }}>
          <Typography id="value" style={{ width: "70%", font: "500 40px system-ui", padding: "0", margin: "0", textAlign: "right", lineHeight: "1", fontWeight: "500", letterSpacing: "1", color: "#1b1f2e", }}>
            <Number n={886} />
            <Typography sx={{
              fontWeight: "600",
              fontSize: "18px",
              lineHeight: "24px",
              color: "#7a838b",
              textAlign: "right"
            }}>
              {welcomeUtils.expert_consultant}

            </Typography>
          </Typography>
          <PasswordIcon sx={{ width: "30%", fontSize: "3rem" }} />
        </Box>
      </BoxWrapper>
    </ContainerWrapper>
  )
}

export default Welcome