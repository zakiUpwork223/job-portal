import React from "react";
import {
  Box,
  Card,
  Typography,
  TextField,
  ListItem,
  List,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Paper,
  Button,
} from "@mui/material";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";

const data = [
  {
    id: 1,
    filename: "i9.pdf",
    fileformat: "PDF",
    avatarSrc: "pdf.png",
    filesize: "9mb",
  },
  {
    id: 2,
    filename: "Screenshot-3817.png",
    fileformat: "PNG",
    avatarSrc: "img.png",
    filesize: "4mb",
  },
  {
    id: 3,
    filename: "sharefile.docx",
    fileformat: "DOC",
    avatarSrc: "doc.png",
    filesize: "1mb",
  },
  {
    id: 4,
    filename: "Jerry-2020_I-9_Form.xxl",
    fileformat: "XXL",
    avatarSrc: "xxl.png",
    filesize: "20mb",
  },
];

function ChatFiles() {
  return (
    <Card sx={{ padding: 2 }}>
      <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
        <Typography
          sx={{ color: "#202020", fontSize: "16px", fontWeight: 600 }}
        >
          Files
        </Typography>
        <Box sx={{ fontSize: "16px", fontWeight: 600, mt: "2px" }}>
          ({data.length})
        </Box>
      </Box>
      <List>
        {data.map((item, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mt: 1,
              mb: 1,
            }}
          >
            <Box>
              <ListItem key={item.id}>
                <ListItemAvatar>
                  <Avatar alt={item.filename} src={item.avatarSrc} />
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography
                      variant="body2"
                      color="text.primary"
                      sx={{ fontSize: "16px", fontWeight: "700" }}
                    >
                      {item.filename}
                    </Typography>
                  }
                  secondary={
                    <Box sx={{ display: "flex", gap: 1, mb: "7px" }}>
                      <Box>
                        <Typography
                          component="span"
                          variant="body2"
                          color="text.primary"
                          sx={{ fontSize: "13px", color: "#00000066" }}
                        >
                          {item.fileformat}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography
                          component="span"
                          variant="body2"
                          color="text.primary"
                          sx={{ fontSize: "13px", color: "#00000066" }}
                        >
                          {item.filesize}
                        </Typography>
                      </Box>
                    </Box>
                  }
                />
              </ListItem>
            </Box>
            <Box sx={{ cursor: "pointer", mt: 2 }}>
              <FileDownloadOutlinedIcon
                sx={{
                  color: "#016C36",
                  border: "2px solid #016C36",
                  borderRadius: "7px",
                }}
              />
            </Box>
          </Box>
        ))}
      </List>
    </Card>
  );
}

export default ChatFiles;
