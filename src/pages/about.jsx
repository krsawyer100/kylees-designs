import Header from "../components/header"
import Footer from "../components/footer"
import styles from "../styles/about.module.css"
import resume from '../assets/Resume.pdf'
export default function About() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <section className={styles.intro}>
                    <div>
                        <h2>Howdy! Welcome to my little corner of the web — where ideas take root and grow into thoughtful, intentional designs.</h2>
                    </div>
                </section>
                <section className={styles.about}>
                    <div className={styles.imgContainer}>
                        <img src="/images/aboutPage.png" alt=""/>
                    </div>
                    <div className={styles.textContainer}>
                        <h3>Meet Kylee!</h3>
                        <p>I am a website designer with a passion for intuitive UX, inclusive design, and bringing mission-driven digital experiences to life. I currently live in North Carolina with my three beloved cats — Nova, Garfelda, and Charlie — and am always ready to take on a creative challenge (preferably with a cup of tea and a cozy playlist in the background).</p>
                        <p>I hold a Master’s in Mass Communication and Online Journalism in Web Design from the University of Florida and a Bachelor’s in Design Studies from NC State. My work spans everything from UX research to front-end development, and I especially love working with nonprofits and educational organizations to make the web more accessible and user-friendly. I am experienced in tools like React, Next.js, and Figma, and have a strong foundation in WordPress development.</p>
                        <p>Whether mentoring teen interns on a redesign project or transforming a hand-drawn logo into a polished vector file, I am committed to design that’s both functional and beautiful. I believe good design starts with empathy, and I approach every project with curiosity, clarity, and a desire to make a difference.</p>
                        <p>When I am not designing or coding, I enjoy crocheting plushies, solving puzzles, playing cozy video games, and getting lost in a good book or album. My personal projects — like building a self-care routine app for neurodivergent users — reflect my heart for inclusion and creativity.</p>
                    </div>
                    <a href={resume} target="_BLANK" className={styles.resumeBtn}>Resume</a>
                </section>
                <section className={styles.connect}>
                    <h3>Connect with Me</h3>
                    <div className={styles.iconsContainer}>
                        <a href="https://www.linkedin.com/in/kylee-sawyer/" target="_BLANK">
                            <img src="/images/linkedin-icon-primary.png"/>
                        </a>
                        <a href="https://github.com/krsawyer100" target="_BLANK">
                            <img src="/images/github-icon-primary.png"/>
                        </a>
                        <a href="mailto:kyleesdesigns100@gmail.com" target="_BLANK">
                            <img src="/images/email-icon-primary.png"/>
                        </a>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}