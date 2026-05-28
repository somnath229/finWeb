import React from "react";
import { Container, Box, Typography } from "@mui/material";
import { buildingRelationUtils } from "../../utils/text_utils/textUtils";
import { styled } from "@mui/material/styles";

const ContainerWrapper = styled("Container")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    width: "100%"
  },
  [theme.breakpoints.up("md")]: {
    flexDirection: "row",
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
const BuildingRelation = () => {
  return (
    <ContainerWrapper
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "4rem 0 1rem 0",
        margin: "auto"
      }}
    >
      <Box sx={{ width: "100%", paddingLeft: "1rem", }}>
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
          {buildingRelationUtils.company_benefits}
        </Typography>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{
            fontWeight: "700",
            fontSize: "45px",
            lineHeight: "60px",
            letterSpacing: "1.3",
          }}
        >
          {buildingRelationUtils.building_relations}
        </Typography>
      </Box>
      <Box sx={{ width: "100%" }}>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{
            fontWeight: "500",
            fontSize: "18px",
            lineHeight: "30px",
            letterSpacing: "1.5px",
            paddingLeft: "1rem",
            color: "#7a838b",
          }}
        >
          {buildingRelationUtils.Om_FinServs_has}
        </Typography>
      </Box>
    </ContainerWrapper>
  );
};

export default BuildingRelation;
