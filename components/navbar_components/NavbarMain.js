import React, { useState, useEffect, useRef } from "react";
import ImageListItem from "@mui/material/ImageListItem";
import { pages, NavbarUtils } from "../../utils/text_utils/textUtils";
import PhoneInTalkRoundedIcon from "@mui/icons-material/PhoneInTalkRounded";
import { Typography, IconButton } from "@mui/material/";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import PopupState, { bindTrigger, bindHover, bindMenu } from "material-ui-popup-state";
import Link from "next/link";
import HoverMenu from 'material-ui-popup-state/HoverMenu'
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import { styled } from "@mui/material/styles";

const ContainerBoxWrapper = styled("Box")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    justifyContent: "space-between",
  },
  [theme.breakpoints.up("md")]: {
    justifyContent: "space-between",
  },
  [theme.breakpoints.up("lg")]: {
    justifyContent: "space-evenly",
  },
}));
const BoxWrapper = styled("Box")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    width: "100%",
    flexDirection: "column",
    height: "100vh",
  },
  [theme.breakpoints.up("md")]: {
    width: "50%",
    flexDirection: "row",
  },
  [theme.breakpoints.up("lg")]: {
    width: "10%"
  },
}));
const IconButtonWrapper = styled("IconButton")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    display: "block",
    textAlign: "right",
    color: "black",
  },
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
  [theme.breakpoints.up("lg")]: {
    display: "none",
  },
}));
const BoxImageWrapper = styled("Box")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("sm")]: {
    width: "40%",
  },
  [theme.breakpoints.up("sm")]: {
    width: "20%",
  },
  [theme.breakpoints.up("lg")]: {
    width: "10%"
  },
}));
const BoxTwoWrapper = styled("Box")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
  [theme.breakpoints.up("lg")]: {
    display: "flex",
  },
}));
const MenuWrapper = styled("Box")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    textAlign: "left",
    flexDirection: "column"
  },
  [theme.breakpoints.up("md")]: {
    textAlign: "center",
    flexDirection: "row"

  },
  [theme.breakpoints.up("lg")]: {
    textAlign: "center",
    flexDirection: "row"

  },
}));

const BoxBorderWrapper = styled("Box")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    borderBottom: "10px",
    borderStyle: "solid",
    borderWidth: "0 0 2px 0",
    borderColor: "#7a838b",
    width: "100%",
  },
  [theme.breakpoints.up("md")]: {
    border: "none",
    width: "100%",
  },
  [theme.breakpoints.up("lg")]: {
    border: "none",
    width: "100%",
  },
}));
const BtnWrapper = styled("Button")(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    color: "black"
  },
  [theme.breakpoints.up("md")]: {
    color: "white",
  },
  [theme.breakpoints.up("lg")]: {
    color: "white",
  },
}));
const NavbarMain = () => {
  const [openDrawer, setOpenDrawer] = useState(false);

  const handleDrawerToggle = () => {
    navShow();
    setOpenDrawer(!openDrawer);
  };

  function navShow() {
    var x = document.getElementById("rootI");
    if (x.style.display === "flex") {
      x.style.display = "none";
    } else {
      x.style.display = "flex";
    }
  }

  const stickyBoxRef = useRef(null);
  const [isTouchingTop, setIsTouchingTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const stickyBoxTop = stickyBoxRef.current.getBoundingClientRect().top;
      setIsTouchingTop(stickyBoxTop === 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  const stickyBoxStyle = {
    position: 'sticky',
    top: 0,
    backgroundColor: isTouchingTop ? '#00294B' : 'transparent',
  };

  return (
    <ContainerBoxWrapper style={stickyBoxStyle} ref={stickyBoxRef}
      sx={{
        padding: ".8rem 0",
        borderBottom: "10px",
        borderStyle: "solid",
        borderColor: "#FFFFFF26",
        borderWidth: "0 0 1px 0",
        transition: "0.25s linear",
        zIndex: "999",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-evenly",
        width: "100%",
        flexWrap: "wrap"
      }}
    >
      <BoxImageWrapper sx={{ height: "100%", paddingLeft: "1rem" }}>
        <ImageListItem >
          <img src={NavbarUtils.imgsrc} loading="lazy" style={{ width: "100%" }} />
        </ImageListItem>
      </BoxImageWrapper>
      <IconButtonWrapper
        edge="start"
        color="black"
        aria-label="menu"
        onClick={handleDrawerToggle}
      >
        {openDrawer ? <CloseIcon sx={{ border: '2px solid black', fontSize: "3rem", }} /> : <MenuIcon sx={{ border: '2px solid white', fontSize: "3rem", color: "white" }} />}
      </IconButtonWrapper>

      <BoxWrapper
        id="rootI"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <MenuWrapper
          sx={{
            flexGrow: 1,
            display: "flex",
            posistion: "relative",
            alignItems: "flex-start",
            justifyContent: "flex-start",
            width: "100%",
            left: "0"
          }}
        >
          {pages.map((page) =>
            page["name"] !== "Services" ? (
              <BoxBorderWrapper>

                <Link href={page["route_name"]} style={{
                  textDecoration: "none",
                }}>
                  <BtnWrapper
                    key={page}
                    sx={{
                      my: 2,
                      background: "transparent",
                      boxShadow: "none",
                      border:"none",
                      width: "100%",
                      display: "block",
                      fontSize: "16px",
                      fontWeight: "700",
                      textTransform: "capitalize",
                      textAlign: "left",
                      "&:hover": {
                        cursor: "pointer"
                      },
                    }}
                  >
                    {page["name"]}
                  </BtnWrapper>
                </Link>
              </BoxBorderWrapper>
            ) : (
              <PopupState variant="popover" popupId="demo-popup-menu" sx={{ background: 'red', color: "black" }}>
                {(popupState) => (
                    <BoxBorderWrapper>

                    <Link href={page["route_name"]} style={{
                      textDecoration: "none",
                      width: "100%"
                    }}>
                      <React.Fragment>
                          <BtnWrapper
                          variant="contained"
                          {...bindHover(popupState)}
                          sx={{
                            my: 2,
                            background: "transparent",
                            display: "block",
                            fontSize: "17px",
                            fontWeight: "700",
                            textTransform: "capitalize",
                            boxShadow: "none",
                            border:"none",
                            textAlign: "left",
                            width: "100%",
                            "&:hover": {
                              boxShadow: "none",
                              background: "transparent",
                              cursor: "pointer",
                            },
                          }}
                        >
                          {page["name"]}
                          </BtnWrapper>

                        <HoverMenu {...bindMenu(popupState)} sx={{ marginTop: "2.6rem", marginLeft: "1rem" }}>
                          {page["sub_links"].map((sublink) => (
                            <MenuItem onClick={popupState.close} sx={{
                              borderBottom: "10px",
                              borderStyle: "solid",
                              borderWidth: "0 0 2px 0",
                              borderColor: "#7a838b",
                              transition: "0.25s linear",
                              padding: "0.8rem 3rem 0 0",
                              margin: "0 1rem 0 1rem",
                              color: "#7a838b",
                              "&:hover": { color: "#0787D9" }
                            }}>
                              {sublink["name"]}
                            </MenuItem>
                          ))}
                        </HoverMenu>
                      </React.Fragment>
                    </Link>
                  </BoxBorderWrapper>

                )}
              </PopupState>
            )
          )}
        </MenuWrapper>

      </BoxWrapper>
      <BoxTwoWrapper
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingLeft: "10px",
          borderStyle: "solid",
          borderWidth: "0 0 0 1px",
          borderColor: "#FFFFFF26",
        }}
      >
        <PhoneInTalkRoundedIcon
          sx={{
            background: "#0787D9",
            color: "white",
            width: "2em",
            height: "2em",
            display: "block",
            borderRadius: "2rem",
            padding: "10px",
          }}
        />
        <Box sx={{ paddingLeft: "1rem" }}>
          <Typography
            variant="subtitle1"
            sx={{
              color: "#D2DCE5",
              fontSize: "14px",
              fontWeight: "500",
              lineHeight: "22px",
            }}
          >
            {NavbarUtils.enquiry_now}
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              color: "#FFFFFF",
              fontSize: "16px",
              fontWeight: "500",
              lineHeight: "22px",
            }}
          >
            {NavbarUtils.phone_numbar}
          </Typography>
        </Box>
      </BoxTwoWrapper>
    </ContainerBoxWrapper>
  );
};

export default NavbarMain;
