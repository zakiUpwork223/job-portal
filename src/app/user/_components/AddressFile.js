import React from 'react';
import { Box, Typography, TextField, MenuItem } from '@mui/material';
import { useEffect, useState } from "react";
import styles from "../User.module.css";

function AddressFile({ personalInfo, onChange }) {
 const {address, country, city } =
    personalInfo;
  const [formData, setFormData] = useState();
  useEffect(() => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      address: address,
      city: city,
      country: country,
    }));
  }, [personalInfo, city, country, address, ]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        let obj = {
          ...formData,
          [name]: value,
        };
        setFormData({
          ...formData,
          [name]: value,
        });
        onChange(obj);
      };


    return (
        <div>
            <Box display={"flex"} justifyContent={"space-between"} gap={"10px"}>
                <Box
                    sx={{ marginTop: "30px", width: "300px" }}
                className={styles.textField}
                >
                    <Typography
                        sx={{
                            fontSize: "16px",
                            color: "#515151",
                            marginBottom: "12px",
                            fontWeight: "600",
                        }}
                    >
                        Address
                    </Typography>
                    <TextField
                        fullWidth
                        sx={{
                            width: "100%", border: "1px solid rgba(38, 39, 41, 0.1)",
                            backgroundColor: "#FBFBFB",
                            borderRadius: "20px",
                            "& .MuiOutlinedInput-notchedOutline": {
                                border: "unset",
                            },
                        }}
                        placeholder="Address"
                        name="address"
                          value={formData?.address}
                          onChange={handleChange}
                        variant="outlined"
                      className={styles.textField}
                    />
                </Box>

                <Box
                    sx={{
                        marginTop: "30px",
                        width: "300px",
                    }}
                className={styles.textField}
                >
                    <Typography
                        sx={{
                            fontSize: "16px",
                            color: "#515151",
                            marginBottom: "12px",
                            fontWeight: "600",
                        }}
                    >
                        City
                    </Typography>
                    <TextField
                        select
                        name="city"
                        variant="outlined"
                        sx={{
                            width: "100%",
                            border: "1px solid rgba(38, 39, 41, 0.1)",
                            backgroundColor: "#FBFBFB",
                            borderRadius: "20px",
                            "& .MuiOutlinedInput-notchedOutline": {
                                border: "unset",
                            },
                        }}
                        inputProps={{
                            id: "city",
                        }}
                          value={formData?.city || ""}
                          onChange={handleChange}
                        SelectProps={{
                            displayEmpty: true,
                        }}
                    >
                        <MenuItem value="" disabled></MenuItem>
                        <MenuItem value="Lahore">Lahore</MenuItem>
                        <MenuItem value="Riyadh">Riyadh</MenuItem>
                        <MenuItem value="Jeddah">Jeddah</MenuItem>
                    </TextField>
                </Box>


                <Box
                    sx={{
                        marginTop: "30px",
                        width: "300px",
                    }}
                className={styles.textLast}
                >
                    <Typography
                        sx={{
                            fontSize: "16px",
                            color: "#515151",
                            marginBottom: "12px",
                            fontWeight: "600",
                        }}
                    >
                        Country
                    </Typography>
                    <TextField
                        select
                        name="country"
                        variant="outlined"
                        sx={{
                            width: "100%", border: "1px solid rgba(38, 39, 41, 0.1)",
                            backgroundColor: "#FBFBFB",
                            borderRadius: "20px",
                            "& .MuiOutlinedInput-notchedOutline": {
                                border: "unset",
                            },
                        }}
                        inputProps={{
                            id: "country",
                        }}
                          value={formData?.country || ""}
                          onChange={handleChange}
                        SelectProps={{
                            displayEmpty: true,
                        }}
                    >
                        <MenuItem value="" disabled></MenuItem>
                        <MenuItem value="Pakistan">Pakistan</MenuItem>
                        <MenuItem value="KSA">KSA</MenuItem>
                    </TextField>
                </Box>
            </Box>
        </div>
    );
}

export default AddressFile;
