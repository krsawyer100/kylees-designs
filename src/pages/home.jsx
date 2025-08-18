import styles from '../styles/home.module.css'
import Header from '../components/header.jsx'
import Footer from '../components/footer.jsx'
import ContactCard from '../components/contactCard.jsx'
import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <>
            <Header />
            <main>
                <section className={styles.hero}>
                    <div className={styles.heroInfoContainer}>
                        <div className={styles.heroInfoText}>
                            <h2>Let&apos;s Design Something Beautiful Together.</h2>
                            <p>Hello! I&apos;m Kylee Sawyer, and I am a recent graduate of the University of Florida&apos;s Web Design Master&apos;s Program. I am current working as a freelance UX researcher for EdgeView Creative. I also take on freelance graphic and web design projects.</p>
                            <Link to="/about" className={styles.heroInfoTextLink}>More About Me</Link>
                        </div>
                        <img src="/images/aboutPhoto.png" alt="Photo of Kylee" className={styles.heroInfoImg}/>
                    </div>
                    <div className={styles.heroInfoContainerMobile}>
                        <div className={styles.heroInfoText}>
                            <h2>Let&apos;s Design Something Beautiful Together.</h2>
                            <img src="/images/aboutPhoto.png" alt="Photo of Kylee" className={styles.heroInfoImg}/>
                            <p>Hello! I&apos;m Kylee Sawyer, and I am a recent graduate of the University of Florida&apos;s Web Design Master&apos;s Program. I am current working as a freelance UX researcher for EdgeView Creative. I also take on freelance graphic and web design projects.</p>
                            <Link to="/about" className={styles.heroInfoTextLink}>More About Me</Link>
                        </div>
                    </div>
                </section>
                <section className={styles.projects}>
                    <div className={styles.projectsBackground}>
                        <h3>Portfolio Projects</h3>
                        <div className={styles.projectsContainer}>
                            <div className={styles.project}>
                                <Link className={styles.projectLink} to="/projects/m4mh">
                                    <img src="/images/m4mh.png" alt="" />
                                </Link>
                            </div>
                            <div className={styles.project}>
                                <Link className={styles.projectLink} to="/projects/tiny-triumphs">
                                    <img src="/images/tinyTriumphs.png" alt="" />
                                </Link>
                            </div>
                            <div className={styles.project}>
                                <Link className={styles.projectLink} to="/projects/furry-friends">
                                    <img src="/images/furryFriends.png" alt="" />
                                </Link>
                            </div>
                        </div>
                        <div className={styles.projectsInfoContainer}>
                            <p>From concept to code, these personal projects reflect my passion for both design and development.</p>
                            <Link to="/portfolio" className={styles.projectsInfoLink}>See My Full Portfolio</Link>
                        </div>
                    </div>
                </section>
                <section className={styles.contact}>
                    <ContactCard />
                </section>
                <Footer />
            </main>
        </>
    )
}