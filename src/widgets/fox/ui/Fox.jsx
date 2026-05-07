import styles from "./Fox.module.css";
import foxImage from "../../../shared/assets/Fox.png";

export const Fox = () => {
  return (
    <div className={styles.container}>
      <div className={styles.ballGlow}></div>
      <img src={foxImage} alt="Fox Wizard" className={styles.foxImage} />
    </div>
  );
};
