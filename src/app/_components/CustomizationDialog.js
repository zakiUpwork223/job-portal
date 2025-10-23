import React from 'react';
import Modal from 'react-modal';

const customStyles = {
  content: {
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '60%',
    height: 'fit-content',
    padding: '20px',
    borderRadius: '25px',
    fontFamily: 'Poppins', 
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 'auto',
    padding: '5px 10px 10px',
    borderBottom: '1px solid #ccc',
    fontSize:'12px',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '24px',
    color: '#777',
  },
};

const CustomizationDialog = ({ isOpen, onRequestClose, children, title }) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      style={customStyles}
       >
      <div style={customStyles.header}>
        <h2>{title}</h2>
        <button style={customStyles.closeButton} onClick={onRequestClose}>
          <span>&times;</span>
        </button>
      </div>
      {children}
    </Modal>
  );
};

export default CustomizationDialog;