import React from "react";

const Button = ({ children, onClick, href, downloadLink = false, className = '', ...rest }) => {
  if (href) {
    return (
      <a
        href={href} 
        className={`btn ${className}`}
        {...rest}
        {...(downloadLink ? { download: true } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={`btn ${className}`} onClick={onClick} {...rest}>
      {children}
    </button>
  );
};

export default Button;