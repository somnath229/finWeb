import * as React from "react";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { consultingUtils } from "../../utils/text_utils/textUtils";

const BoxWrapper = styled("Box")(({ theme }) => ({
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    width: "100%",
  },
  [theme.breakpoints.up("md")]: {
    flexDirection: "row",
    width: "80%",
  },
  [theme.breakpoints.up("lg")]: {
    flexDirection: "row",
    width:"60%"
  },
}));
const CustomBoxWrapper = styled(Box)`
  position: relative;
  ::before {
    content: "";
    background-image: url(https://omfinserv.com/wp-content/uploads/2022/11/bg-2.png);
    position: absolute;
    background-position: bottom left;
    background-repeat: no-repeat;
    opacity: 0.6;
    transition: background 0.3s, border-radius 0.3s, opacity 0.3s;
    height: 100%;
  }
`;
const FreeConsulting = () => {
  return (
    <CustomBoxWrapper
      sx={{ backgroundColor: "#0787D9", height: "100%", padding: "5rem 0" }}
    >
      <BoxWrapper
        sx={{
          width: "60%",
          margin: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{
            fontWeight: "700",
            fontSize: "40px",
            lineHeight: "60px",
            letterSpacing: "1.5px",
            color: "white",
            width:"70%"
          }}
        >
          {consultingUtils.we_delivering}
        </Typography>
        <Stack spacing={2} direction="row">
          <Button
            variant="contained"
            sx={{
              display: "inline-block",
              padding: "18px 30px",
              fontWeight: "700",
              fontSize: "14px",
              lineHeight: "22px",
              letterSpacing: "2px",
              background: "white",
              color: "black",
              width:"100%"
            }}
          >
            {consultingUtils.free_consult}
          </Button>
        </Stack>
      </BoxWrapper>
    </CustomBoxWrapper>
  );
};

export default FreeConsulting;
