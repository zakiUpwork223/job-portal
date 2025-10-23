"use client";
import * as React from 'react';
import { useState } from 'react';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import { Typography, Card, Box, Avatar } from '@mui/material';
import CloseIcon from "@mui/icons-material/Close";
import Divider from '@mui/material/Divider';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    boxShadow: 24,
    width: "32%",
    height: "auto",
    padding: "20px",
    borderRadius: "10px"
};

export default function AttendModal({openModal, handleModalClose, handleAttendEvent}) {

    return (
        <div>

            <Modal
                open={openModal}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <Box sx={{ position: "relative", float: "right", zIndex: "100", cursor: "pointer", color: "Green" }}>
                        <CloseIcon onClick={() => handleModalClose()} />
                    </Box>
                    <Typography sx={{ fontSize: "18px", fontWeight: 600, mb: 2 }}>Leave this event?</Typography>
                    <Divider />
                   <Typography sx = {{mt : 4, mb : 4}}>You will no longer be able to access the conversations in this event. Would you still like to leave this event?</Typography>
                    <Divider />
                    
                    <Box sx={{ display: "flex", gap: 2, float: "right", mt: 5 }}>
                        <Box>
                            <Button sx={{
                                width: "100px", height: "40px", backgroundColor: "#white", color: "#016C36", border: "1px solid #016C36", borderRadius: "12px", textTransform: 'none',
                                '&:first-letter': {
                                    textTransform: 'uppercase'
                                }
                                

                            }}
                            
                            onClick={handleModalClose}>Cancel</Button>
                        </Box>
                        <Box>
                            <Button sx={{
                                width: "100px", height: "40px", backgroundColor: "#016C36", color: "#FFFDFD", borderRadius: "12px", textTransform: 'none',
                                '&:first-letter': {
                                    textTransform: 'uppercase'
                                }, '&:hover': {
                                    backgroundColor: "#016C36",
                                },
                            }}
                            
                            onClick={handleAttendEvent}>Leave</Button>
                        </Box>

                    </Box>
                </Box>
            </Modal >
        </div >
    );
}