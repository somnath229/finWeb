import React from 'react'
import { Container, Box, Typography } from '@mui/material'
import { financialDecisionUtils } from "../../utils/text_utils/textUtils";
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import ContentPasteSearchOutlinedIcon from '@mui/icons-material/ContentPasteSearchOutlined';
import { styled } from "@mui/material/styles";

const ContainerWrapper = styled("Container")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        width: "100%",
        flexDirection:"column"
    },
    [theme.breakpoints.up("md")]: {
        width: "75%",
        flexDirection: "row"
    },
    [theme.breakpoints.up("lg")]: {
        width: "60%",
        flexDirection: "row"
    },
}));
const BoxWrapper = styled("Box")(({ theme }) => ({
    [theme.breakpoints.down("md")]: {
        width: "100%",
        height:"100%",
        padding:"0 0 1rem 1rem",
        marginLeft: "0",
    },
    [theme.breakpoints.up("md")]: {
        width: "75%",
        height: "100%",
        marginLeft: "2rem",
    },
    [theme.breakpoints.up("lg")]: {
        width: "60%",
        height: "100%",
        marginLeft: "2rem",
    },
}));
const FinancialDecision = () => {
    return (
      <ContainerWrapper
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem 0 6rem 0",
          margin: "auto",
        }}>
        <BoxWrapper sx={{ width: "50%" }}>
          <Typography
            gutterBottom
            variant="h5"
            component="div"
            sx={{
              fontWeight: "400",
              fontSize: "14px",
              lineHeight: "1.8rem",
              letterSpacing: "1px",
              color: "#7a838b",
              textTransform: "uppercase",
            }}>
            {financialDecisionUtils.simple_processing}
          </Typography>
          <Typography
            gutterBottom
            variant="h5"
            component="div"
            sx={{
              fontWeight: "700",
              fontSize: "45px",
              lineHeight: "60px",
              letterSpacing: "1px",
            }}>
            {financialDecisionUtils.work_with_us}
          </Typography>
          <Typography
            gutterBottom
            variant="h5"
            component="div"
            sx={{
              fontWeight: "400",
              fontSize: "18px",
              lineHeight: "30px",
              color: "#7a838b",
              paddingBottom: "2rem",
            }}>
            {financialDecisionUtils.for_home_loans}
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
            <ContentPasteSearchOutlinedIcon
              sx={{ margin: "0 2rem 0 1rem", fontSize: "3rem" }}
            />
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "center",
                flexDirection: "column",
              }}>
              <Typography
                gutterBottom
                variant="h5"
                component="div"
                sx={{
                  fontWeight: "700",
                  fontSize: "20px",
                  lineHeight: "30px",
                  color: "#1b1f2e",
                }}>
                {financialDecisionUtils.simple_processing}
              </Typography>
              <Typography
                gutterBottom
                variant="h5"
                component="div"
                sx={{
                  fontWeight: "400",
                  fontSize: "18px",
                  lineHeight: "30px",
                  color: "#7a838b",
                  paddingBottom: "1rem",
                }}>
                {financialDecisionUtils.join_us}
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
            <RocketLaunchOutlinedIcon
              sx={{ margin: "0 2rem 0 1rem", fontSize: "3rem" }}
            />
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "center",
                flexDirection: "column",
              }}>
              <Typography
                gutterBottom
                variant="h5"
                component="div"
                sx={{
                  fontWeight: "700",
                  fontSize: "20px",
                  lineHeight: "30px",
                  color: "#1b1f2e",
                }}>
                {financialDecisionUtils.powered_by_experience}
              </Typography>
              <Typography
                gutterBottom
                variant="h5"
                component="div"
                sx={{
                  fontWeight: "400",
                  fontSize: "18px",
                  lineHeight: "30px",
                  color: "#7a838b",
                }}>
                {financialDecisionUtils.we_have_years}
              </Typography>
            </Box>
          </Box>
        </BoxWrapper>
        <BoxWrapper
          sx={{
            width: "50%",
            // marginTop: "-180px"
          }}>
          <Box
            sx={{
              display: "flex",
              flex: "50%",
              maxWidth: "100%",
              // padding: "0 4px",
              // marginLeft: "2rem",
            }}>
            <img
              src="https://omfinserv.com/src/assets/loan_section/personal.avif"
              style={{
                verticalAlign: "middle",
                width: "100%",
              }}
            />
          </Box>
        </BoxWrapper>
      </ContainerWrapper>
    );
}

export default FinancialDecision