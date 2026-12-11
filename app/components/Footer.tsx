import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.title}>มรรควัฒน์ นันหน</p>
      <address className={styles.info}>
        นักศึกษา ปวส. 1/1 สาขาวิชาเทคโนโลยีสารสนเทศ
        <br />
        อีเมล:{" "}
        <a href="mailto:69319010006@bncc.ac.th" className={styles.link}>
          69319010006@bncc.ac.th
        </a>{" "}
        • GitHub:{" "}
        <a
          href="https://github.com/Makkhawat-06"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Makkhawat-06
        </a>
      </address>
      <p className={styles.info}>© 2569 มรรควัฒน์ นันหน สงวนลิขสิทธิ์</p>
    </footer>
  );
}
