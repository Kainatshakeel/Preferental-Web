// CustomInput.js
import React from "react";
import TextField from "@mui/material/TextField";
import { styled } from "@mui/material/styles";

const CustomTextField = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
  },
}); // Import your CustomTextField component

const CustomInput = (props) => {
  return (
    <CustomTextField
      size="small"
      margin="dense"
      className="w-full"
      InputLabelProps={{
        style: {
          fontFamily: "Lato", // Change font family
          fontSize: "14px", // Change font size
          // Change font weight
          // Change color if needed
        },
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          "& fieldset": {
            borderColor: "slate", // Set default border color
          },
          "&:hover fieldset": {
            borderColor: "slate", // Set border color on hover
          },
          "&.Mui-focused fieldset": {
            borderColor: "#2BBDF2", // Prevent border color from turning blue on focus
          },
        },
        "& .MuiFormLabel-root.Mui-focused": {
          color: "#2BBDF2", // Keep label color red when focused
        },
      }}
      {...props} // Spread props to allow dynamic content
    />
  );
};

export default CustomInput;
