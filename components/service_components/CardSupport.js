import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { Button, CardActionArea } from "@mui/material";
import { Container, Typography, Box } from '@mui/material'
import { slideUtils, cardSupportUtils } from "../../utils/text_utils/textUtils";
import Stack from '@mui/material/Stack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const CardSupport = () => {
  return (
    <Container sx={{ marginTop: "6rem" }}>
      <Box sx={{ textAlign: "center" }}>
        <Typography variant="body2" color="text.secondary" sx={{
          fontSize: "14px",
          lineHeight: "30px",
          letterSpacing: "1.5px",
          fontWeight: "500",
        }}>
          {cardSupportUtils.what}
        </Typography>
        <Typography variant="body2" sx={{
          fontSize: "45px",
          lineHeight: "4rem",
          fontWeight: "700",
        }}>
          {cardSupportUtils.service}

        </Typography>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
        {slideUtils.map((slide) => (
          <Card sx={{ maxWidth: 300, margin: "2rem" }}>
            <CardActionArea sx={{ height: "100%", width: "100%" }}>
              <CardMedia
                component="img"
                height="400"
                width="600"
                image={slide["imgSrc"]}
                sx={{ height: "100%", width: "100%", }}
              />
              <CardContent sx={{ padding: "2rem 1rem ", }}>
                <Box sx={{
                  borderBottom: "10px",
                  borderStyle: "solid",
                  borderWidth: "0 0 2px 0",
                  borderColor: "#7a838b",
                }}>
                  <Typography
                    gutterBottom
                    variant="h5"
                    component="div"
                    sx={{
                      fontWeight: "700",
                      fontSize: "22px",
                      lineHeight: "1.3",
                      letterSpacing: "-0.15px",

                      "&:hover": { color: "#0787D9" }
                    }}
                  >
                    {slide["name"]}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{
                    fontSize: "17px",
                    lineHeight: "30px",
                    letterSpacing: "-0.15px",
                    paddingBottom: "1rem"
                  }}>
                    {slide["description"]}
                  </Typography>
                </Box>
                <Stack spacing={2} direction="row" sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "1rem" }}>
                  <Button variant="text" sx={{
                    fontSize: "12px",
                    textTransform: "uppercase",
                    fontWeight: "700",
                    letterSpacing: "2px",
                    lineHeight: "20px",
                    color: "black",
                  }}>{cardSupportUtils.read_more}</Button>
                  <Box >
                    <ArrowForwardIcon />
                  </Box>
                </Stack>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Container>
  )
}

export default CardSupport