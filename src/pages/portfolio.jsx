import styles from '../styles/portfolio.module.css'
import Header from '../components/header.jsx'
import Footer from '../components/footer.jsx'
import { Link } from 'react-router-dom'

export default function Portfolio() {
    console.log("Portfolio page is rendering")
    return (
        <>
            <Header />
            <main>
                <section className={styles.portfolioInfo}>
                    <h2>Portfolio</h2>
                    <p>Welcome to my portfolio! Each project featured here represents a unique creative challenge I’ve tackled—whether through thoughtful UX research, intuitive interface design, or clean front-end development. My goal is to design solutions that not only look good but also serve real people and their needs. Take a look at my recent work below to see how I bring ideas to life through intentional design and functionality.</p>
                </section>
                <section className={styles.projects}>
                    <div className={styles.projectsBackground}>
                        <h3>Portfolio Projects</h3>
                        <div className={styles.projectsContainer}>
                            <div className={styles.project}>
                                <Link className={styles.projectLink} to="/projects/m4mh">
                                    <img src="/images/m4mh.png" alt="" />
                                    <h4>Middlesex 4 Mental Health</h4>
                                    <div className={styles.projectLinkInfo}>
                                        <p><emphasize className={styles.bold}>Client: </emphasize>Social Capital Inc. - SCI & Network for Social Justice - NFSJ</p>
                                        <p><emphasize className={styles.bold}>Purpose: </emphasize>Partnered with Middlesex 4 Mental Health to enhance community awareness and access to resources. Created a welcoming, accessible online presence that supports the organization’s mission and helps residents find support quickly.</p>
                                        <p><emphasize className={styles.bold}>Project: </emphasize>Built a responsive website with a clear resource directory, event updates, and accessibility-focused design. Improved content structure and navigation to better serve community members and partners.</p>
                                        <h5>See More</h5>
                                    </div>
                                </Link>
                            </div>
                            <div className={styles.project}>
                                <Link className={styles.projectLink} to="/projects/tiny-triumphs">
                                    <img src="/images/tinyTriumphs.png" alt="" />
                                    <h4>Tiny Triumphs</h4>
                                    <div className={styles.projectLinkInfo}>
                                        <p><emphasize className={styles.bold}>Client: </emphasize>University of Florida (School Project)</p>
                                        <p><emphasize className={styles.bold}>Purpose: </emphasize>A self-care application designed to support neurodivergent and chronically ill individuals by offering adaptable daily routines based on energy levels.</p>
                                        <p><emphasize className={styles.bold}>Project: </emphasize>Conducted UX research and built a routine quiz that generates morning-to-night self-care plans tailored to low, medium, or high energy days, allowing users to choose what feels manageable and supportive.</p>
                                        <h5>See More</h5>
                                    </div>
                                </Link>
                            </div>
                            <div className={styles.project}>
                                <Link className={styles.projectLink} to="/projects/furry-friends">
                                    <img src="/images/furryFriends.png" alt="" />
                                    <h4>Furry Friends</h4>
                                    <div className={styles.projectLinkInfo}>
                                        <p><emphasize className={styles.bold}>Client: </emphasize>University of Florida (School Project)</p>
                                        <p><emphasize className={styles.bold}>Purpose: </emphasize>A pet adoption application that connects users to dogs and cats available through the Petfinder API.</p>
                                        <p><emphasize className={styles.bold}>Project: </emphasize>Integrated live API data to display adoptable pets by location, and developed a feature to allow users to favorite animals they are interested in for easy future reference.</p>
                                        <h5>See More</h5>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}