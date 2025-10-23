import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { Box } from "@mui/system";

const OtherEvents = () => {
    return (
        <Card sx = {{borderRadius : "10px"}}>
            <Box>
            <Box
                sx={{
                    display: "flex",
                    height: "120px",
                    borderRadius: 5,
                    mt: "10px"
                }}
            >
                <CardMedia
                    sx={{
                        width: "165px",
                        height: "105px",
                        borderRadius: "14px",
                        marginLeft: '20px',
                        mt: '8px'
                    }}
                    image="png/buis.png"
                    title="green iguana"
                />
                <CardContent>
                    <Typography
                        variant="body1"
                        color="text.primary"
                        sx={{
                            font: "poppins",
                            fontWeight: "500",
                            fontSize: "16.67px",
                            lineHeight: "25.01px",
                            color: "#48555B",
                        }}
                    >
                        Clubhouse for Business
                    </Typography>
                    <Typography sx={{ font: "Poppins", fontWeight: "500", fontSize: "10.67px", lineHeight: "16.01px", color: "#48555B" }}>
                        Thu, Oct 5, 6:30 PM PST</Typography>

                    <Typography sx={{ font: "Poppins", fontWeight: "500", fontSize: "10.67px", lineHeight: "16.01px", color: "#48555B" }}>
                        Online • By Arpit Apoorva</Typography>
                    <Typography sx={{ font: "Poppins", fontWeight: "500", fontSize: "10.67px", lineHeight: "16.01px", color: "#48555B" }}>
                        CLUBHOUSE is a great way to connect
                    </Typography>
                </CardContent>
            </Box>
            </Box>
            <Box>
            <Box
                sx={{
                    display: "flex",
                    height: "120px",
                    borderRadius: 5,
                    mt: "20px"
                }}
            >
                <CardMedia
                    sx={{
                        width: "165px",
                        height: "105px",
                        borderRadius: "14px",
                        marginLeft: '20px',
                        mt: '8px'
                    }}
                    image="Rectangle 2434.png"
                    title="green iguana"
                />
                <CardContent>
                    <Typography
                        variant="body1"
                        color="text.primary"
                        sx={{
                            font: "poppins",
                            fontWeight: "500",
                            fontSize: "16.67px",
                            lineHeight: "25.01px",
                            color: "#48555B",
                        }}
                    >
                        Clubhouse for Business
                    </Typography>
                    <Typography sx={{ font: "Poppins", fontWeight: "500", fontSize: "10.67px", lineHeight: "16.01px", color: "#48555B" }}>
                        Thu, Oct 5, 6:30 PM PST</Typography>

                    <Typography sx={{ font: "Poppins", fontWeight: "500", fontSize: "10.67px", lineHeight: "16.01px", color: "#48555B" }}>
                        Online • By Arpit Apoorva</Typography>
                    <Typography sx={{ font: "Poppins", fontWeight: "500", fontSize: "10.67px", lineHeight: "16.01px", color: "#48555B" }}>
                        CLUBHOUSE is a great way to connect
                    </Typography>
                </CardContent>
            </Box>
            </Box>
            <Box>
            <Box
                sx={{
                    display: "flex",
                    height: "120px",
                    borderRadius: 5,
                    mt: "20px"
                }}
            >
                <CardMedia
                    sx={{
                        width: "165px",
                        height: "105px",
                        borderRadius: "14px",
                        marginLeft: '20px',
                        mt: '8px'
                    }}
                    image="Rectangle 2434 (1).png"
                    title="green iguana"
                />
                <CardContent>
                    <Typography
                        variant="body1"
                        color="text.primary"
                        sx={{
                            font: "poppins",
                            fontWeight: "500",
                            fontSize: "16.67px",
                            lineHeight: "25.01px",
                            color: "#48555B",
                        }}
                    >
                        Clubhouse for Business
                    </Typography>
                    <Typography sx={{ font: "Poppins", fontWeight: "500", fontSize: "10.67px", lineHeight: "16.01px", color: "#48555B" }}>
                        Thu, Oct 5, 6:30 PM PST</Typography>

                    <Typography sx={{ font: "Poppins", fontWeight: "500", fontSize: "10.67px", lineHeight: "16.01px", color: "#48555B" }}>
                        Online • By Arpit Apoorva</Typography>
                    <Typography sx={{ font: "Poppins", fontWeight: "500", fontSize: "10.67px", lineHeight: "16.01px", color: "#48555B" }}>
                        CLUBHOUSE is a great way to connect
                    </Typography>
                </CardContent>
            </Box>
            </Box>
        </Card>
    );
}

export default OtherEvents;