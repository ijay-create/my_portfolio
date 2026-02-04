import React from 'react';

const Modal = ({ open, onClose, children }) => {
  if (!open) return null;
  return (
    <div style={{
      position:'fixed',inset:0,display:'flex',alignItems:'center',justifyContent:'center',
      background:'rgba(2,6,23,0.75)',padding:20,zIndex:40
    }}>
      <div style={{width:'min(900px,96%)'}} className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;