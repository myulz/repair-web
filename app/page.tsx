import Image from "next/image";
import styles from "./page.module.css";
import Button from "@mui/material/Button";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Button variant="text">Text</Button>
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined</Button>
      </main>
      <footer className={styles.footer}></footer>
    </div>
  );
}
