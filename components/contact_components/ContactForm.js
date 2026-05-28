import * as React from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { Container, Box, OutlinedInput, FormHelperText, TextField, Typography } from '@mui/material'
import { contactUsUtils } from "../../utils/text_utils/textUtils";


const ContactForm = () => {
    return (
        <Container sx={{ padding: "6rem 0" }}>
            <Box sx={{ textAlign: "center" }}>
                <Typography
                    gutterBottom
                    variant="h5"
                    component="div"
                    sx={{
                        fontWeight: "600",
                        fontSize: "14px",
                        lineHeight: "30px",
                        letterSpacing: ".6px",
                        paddingBottom: "1rem",
                        color: "#7a838b"
                    }}
                >
                    {contactUsUtils.contact_with_us}
                </Typography>
                <Typography
                    gutterBottom
                    variant="h5"
                    component="div"
                    sx={{
                        fontWeight: "700",
                        fontSize: "45px",
                        lineHeight: "auto",
                        letterSpacing: ".6px",
                        paddingBottom: "3rem"
                    }}
                >
                    {contactUsUtils.drop_us_a_message}
                </Typography>
            </Box>
            <Box sx={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Box
                    sx={{ width: "50%", padding: "1rem 1rem 0 1rem" }}
                >
                    <FormHelperText sx={{ fontSize: "16px", fontWeight: "500", lineHeight: "40px", color: "#0D1427" }} required> {contactUsUtils.name}</FormHelperText>
                    <OutlinedInput
                        placeholder="Name here"
                        id="outlined-adornment-weight"
                        aria-describedby="outlined-weight-helper-text"
                        sx={{ width: "100%", background: "#F6F7FA", "&:focus": { backgroundColor: "transparent", }, }}
                        required
                    />
                </Box>
                <Box sx={{ width: "50%", padding: "1rem 1rem 0 1rem" }}>
                    <FormHelperText sx={{ fontSize: "16px", fontWeight: "500", lineHeight: "40px", color: "#0D1427" }}> {contactUsUtils.telephone}</FormHelperText>
                    <OutlinedInput
                        placeholder="Telephone"
                        id="outlined-adornment-weight"
                        aria-describedby="outlined-weight-helper-text"
                        sx={{ width: "100%", background: "#F6F7FA" }}
                    />
                </Box>
            </Box>
            <Box sx={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Box
                    sx={{ width: "50%", padding: "1rem 1rem 0 1rem" }}
                >
                    <FormHelperText sx={{ fontSize: "16px", fontWeight: "500", lineHeight: "40px", color: "#0D1427" }}> {contactUsUtils.email_address}</FormHelperText>
                    <OutlinedInput
                        placeholder="Add email"
                        id="outlined-adornment-weight"
                        aria-describedby="outlined-weight-helper-text"
                        sx={{ width: "100%", background: "#F6F7FA" }}
                    />
                </Box>
                <Box sx={{ width: "50%", padding: "1rem 1rem 0 1rem" }}>
                    <FormHelperText sx={{ fontSize: "16px", fontWeight: "500", lineHeight: "40px", color: "#0D1427" }}> {contactUsUtils.subject}</FormHelperText>
                    <OutlinedInput
                        placeholder="How can we help you?"
                        id="outlined-adornment-weight"
                        aria-describedby="outlined-weight-helper-text"
                        sx={{ width: "100%", background: "#F6F7FA" }}
                    />
                </Box>
            </Box>
            <Box sx={{ width: "100%", padding: "1rem 1rem 0 1rem" }}>
                <FormHelperText sx={{ fontSize: "16px", fontWeight: "500", lineHeight: "40px", color: "#0D1427" }}> {contactUsUtils.comments}</FormHelperText>
                <TextField
                    placeholder="Comments"
                    id="outlined-multiline-static"
                    name="message"
                    cols="50"
                    multiline
                    rows={6}
                    sx={{ width: "100%", borderStyle: "solid", borderWidth: "1px 1px 1px 1px", borderColor: "#EAECF1", background: "#F6F7FA" }}
                />
            </Box>
            <Stack spacing={2} direction="row" sx={{ width: "100%", padding: "1rem" }}>
                <Button variant="contained" sx={{ fontSize: "14px", fontWeight: "500", lineHeight: "11px", padding: "17px 28px 16px 28px", background: "#3970FF", textTransform: "capitalize" }}> {contactUsUtils.message}</Button>
            </Stack>
        </Container>
    )
}

export default ContactForm