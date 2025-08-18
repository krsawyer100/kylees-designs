import styles from '../styles/footer.module.css'
import { Link } from "react-router-dom"
export default function Footer() {

    return (
        <footer className={styles.footer}>
            <section className={styles.footerContent}>
                <nav className={styles.footerNav}>
                    <Link to="/" className={styles.navLink}>Home</Link>
                    <Link to="/portfolio" className={styles.navLink}>Portfolio</Link>
                    <Link to="/about" className={styles.navLink}>About</Link>
                    <Link to="/contact" className={styles.navLink}>Contact</Link>
                </nav>
                <div className={styles.footerSocials}>
                    <a href="https://github.com/krsawyer100" target='_BLANK' className={styles.socialIcons}>
                        <img src="/images/github-icon-white.png" alt="Github Icon" className={styles.socialIconsImg} />
                    </a>
                    <a href="https://www.linkedin.com/in/kylee-sawyer/" target='_BLANK' className={styles.socialIcons}>
                        <img src="/images/linkedin-icon-white.png" alt="Linkedin Icon" className={styles.socialIconsImg} />
                    </a>
                    <a href="mailto:kyleesdesigns100@gmail.com" target='_BLANK' className={styles.socialIcons}>
                        <img src="/images/email-icon-white.png" alt="Email Icon" className={styles.socialIconsImg} />
                    </a>
                </div>
                <div className={styles.footerCopyright}>
                    <p className={styles.copyrightText}>Copyright &copy; 2025 Kylee&apos;s Designs. Icons by <a href='https://icons8.com/' target='_BLANK'>Icons8</a>.</p>
                </div>
            </section>
        </footer>
    )
}