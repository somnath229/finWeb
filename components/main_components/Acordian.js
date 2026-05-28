import * as React from "react";
import { Container, CardMedia, Box } from "@mui/material";
import { acordionUtils } from "../../utils/text_utils/textUtils";
import { styled } from "@mui/material/styles";
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionSummary from "@mui/material/AccordionSummary";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import styles from "@/styles/Home.module.css";

const ContainerWrapper = styled("Container")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    width:"100%"
  },
  [theme.breakpoints.up("md")]: {
    flexDirection: "row",
    width: "80%"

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
    width: "30%"
  },
}));

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  "&:not(:last-child)": {
    borderBottom: 0,
  },
  "&:before": {
    display: "none",
  },
}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem" }} />}
    {...props}
  />
))(({ theme }) => ({
  backgroundColor:
    theme.palette.mode === "dark"
      ? "rgba(237, 243, 246, 1)"
      : "rgba(237, 243, 246, 1)",
  flexDirection: "row",
  "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
    transform: "rotate(90deg)",
  },
  "& .MuiAccordionSummary-content": {
    marginLeft: theme.spacing(1),
  },
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2),
  borderTop: "1px solid rgba(0, 0, 0, .125)",
}));
const Acordian = () => {
  const [expanded, setExpanded] = React.useState("panel1");

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  return (
    <ContainerWrapper
      sx={{
        padding: "1rem 0 4rem 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        width: "60%",
        margin:"auto"
      }}
    >
      <BoxWrapper sx={{ height: "100%", width: "30%" }}>
        <CardMedia component="img" height="450" image={acordionUtils.imgSrc} />
      </BoxWrapper>
      <BoxWrapper
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          padding: "2rem",
        }}
      >
        <div
          className={styles.singleChart}
          style={{
            borderStyle: "solid",
            borderWidth: "0 0 2px 0",
            borderColor: "black",
            paddingBottom: "1rem",
          }}
        >
          <svg viewBox="0 0 36 36" className={styles.circularChart}>
            <path
              className={styles.circleBg}
              d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className={styles.circle}
              stroke-dasharray="90, 100"
              d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <text x="18" y="20.35" className={styles.percentage}>
              95%
            </text>
          </svg>
          <Typography
            sx={{
              fontWeight: "700",
              fontSize: "18px",
              lineHeight: "26px",
              color: "#1b1f2e",
              textAlign: "center",
            }}
          >
            {" "}
            {acordionUtils.Low_interest}
          </Typography>
        </div>
        <div className={styles.singleChart} style={{ paddingTop: "1rem" }}>
          <svg viewBox="0 0 36 36" className={styles.circularChart}>
            <path
              className={styles.circleBg}
              d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className={styles.circle}
              stroke-dasharray="90, 100"
              d="M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <text x="18" y="20.35" className={styles.percentage}>
              96%
            </text>
          </svg>
          <Typography
            sx={{
              fontWeight: "700",
              fontSize: "18px",
              lineHeight: "26px",
              color: "#1b1f2e",
              textAlign: "center",
            }}
          >
            {" "}
            {acordionUtils.Easy_processing}
          </Typography>
        </div>
      </BoxWrapper>
      <BoxWrapper sx={{ width: "50%", padding: "0 0rem", height: "100%" }}>
        <Accordion
          expanded={expanded === "panel1"}
          onChange={handleChange("panel1")}
        >
          <AccordionSummary
            aria-controls="panel1d-content"
            id="panel1d-header"
            sx={{ padding: "1rem" }}
          >
            <Typography
              sx={{ fontWeight: "700", fontSize: "18px", lineHeight: "26px" }}
            >
              {" "}
              {acordionUtils.acordion1_Name}
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ padding: "2rem" }}>
            <Typography
              sx={{
                fontWeight: "400",
                fontSize: "18px",
                lineHeight: "1.8rem",
                color: "#7a838b",
              }}
            >
              {acordionUtils.acordion1_description}
            </Typography>
          </AccordionDetails>
        </Accordion>
        <Accordion
          expanded={expanded === "panel2"}
          onChange={handleChange("panel2")}
        >
          <AccordionSummary
            aria-controls="panel2d-content"
            id="panel2d-header"
            sx={{ padding: "1rem" }}
          >
            <Typography
              sx={{ fontWeight: "700", fontSize: "18px", lineHeight: "26px" }}
            >
              {" "}
              {acordionUtils.acordion2_Name}
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ padding: "2rem" }}>
            <Typography
              sx={{
                fontWeight: "400",
                fontSize: "18px",
                lineHeight: "1.8rem",
                color: "#7a838b",
              }}
            >
              {acordionUtils.acordion2_description1}
            </Typography>
            <Typography
              sx={{
                fontWeight: "400",
                fontSize: "18px",
                lineHeight: "1.8rem",
                color: "#7a838b",
              }}
            >
              {acordionUtils.acordion2_description2}
            </Typography>
          </AccordionDetails>
        </Accordion>
        <Accordion
          expanded={expanded === "panel3"}
          onChange={handleChange("panel3")}
        >
          <AccordionSummary
            aria-controls="panel3d-content"
            id="panel3d-header"
            sx={{ padding: "1rem" }}
          >
            <Typography
              sx={{ fontWeight: "700", fontSize: "18px", lineHeight: "26px" }}
            >
              {" "}
              {acordionUtils.acordion3_Name}
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ padding: "2rem" }}>
            <Typography
              sx={{
                fontWeight: "400",
                fontSize: "18px",
                lineHeight: "1.8rem",
                color: "#7a838b",
              }}
            >
              {acordionUtils.acordion3_description}
            </Typography>
          </AccordionDetails>
        </Accordion>
      </BoxWrapper>
    </ContainerWrapper>
  );
};

export default Acordian;
