import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "./NotFound.module.css";

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.errorCode}>404</h1>
        <p className={styles.message}>Oops! Page not found</p>
        <p className={styles.subtext}>
          The page <span className={styles.path}>{location.pathname}</span> doesn’t exist or was moved.
        </p>
        <button onClick={() => navigate("/")} className={styles.homeButton}>
          Return Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
