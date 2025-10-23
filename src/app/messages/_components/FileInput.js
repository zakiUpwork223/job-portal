import React, { useRef } from "react";

const FileInput = ({ onFileChange }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    onFileChange(file);
  };

  return (
    <input
      type="file"
      accept="image/*, .pdf, .doc, .docx"
      ref={fileInputRef}
      onChange={handleFileChange}
      // style={{ display: "none" }}
    />
  );
};

export default FileInput;
