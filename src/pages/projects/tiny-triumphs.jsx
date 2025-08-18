import Header from "../../components/header"
import Footer from "../../components/footer"
import styles from "../../styles/projects.module.css"

export default function TinyTriumphs() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <section className={styles.description}>
                    <h2>Tiny Triumphs Self‑Care Application</h2>
                    <p><a href="https://tiny-triumphs-application.vercel.app/" target="_BLANK">Tiny Triumphs</a> is a self-care web application designed to support neurodivergent and chronically ill individuals. The app provides personalized daily routines based on the user's current energy level — low, medium, or high — helping users make progress even on challenging days. <br></br> <br></br>I led the UX/UI design and front-end development, focusing on accessibility, customization, and responsive design. The project was built using Next.js, deployed on Vercel, and centered around empathy-driven product design.</p>
                </section>
                <section className={styles.project}>
                    <div className={styles.projectBorder}>
                    <div>
                        <h3>Strategy & UX</h3>
                        <p>The core challenge was to create a tool that met the needs of people who often struggle with traditional routine-tracking systems. I designed Tiny Triumphs to give users agency, allowing them to choose from a routine that matches their capacity — rather than pushing them to meet unrealistic expectations.</p>
                        <p>The UX strategy included:</p>
                        <ul className={styles.list}>
                            <li>A quiz-driven onboarding experience to generate personalized routines</li>
                            <li>Categorized tasks for morning, afternoon, evening, and night</li>
                            <li>Focus on clarity, simplicity, and low cognitive load</li>
                        </ul>
                        <p>Below is a sample of the early wireframes from the planning phase:</p>
                        <a href="https://www.figma.com/design/FRZeVRIOIYpziuONz26vml/Tiny-Triumphs?node-id=0-1&t=fJbYVQBmdBAJJYo6-1" target="_BLANK" alt="Link to Tiny Triumphs Figma Wireframes" className={styles.wireframesContainer}>
                            <img src="/images/Tiny-homepage-wireframe.png"/>
                            <img src="/images/tiny-resources-wireframe.png"/>
                            <img src="/images/tiny-quiz-wireframe.png"/>
                            <img src="/images/tiny-dashboard-wireframe.png"/>
                        </a>
                    </div>
                    <div>
                        <h3>Front-End Development & Design Implementation</h3>
                        <p>I built the application using React within a Next.js framework, focusing on a responsive and lightweight front-end. The UI was structured with reusable components and styled with custom CSS modules.</p>
                        <p>The design system prioritized:</p>
                        <ul className={styles.list}>
                            <li>Clear typographic hierarchy and spacious layout</li>
                            <li>Large, accessible buttons for mobile use</li>
                            <li>Custom theme and accessibility toggles (high contrast, dyslexia font, reduced motion)</li>
                            <li>Efficient React state management for handling quiz progress and local routine storage</li>
                        </ul>
                    </div>
                    <div>
                        <h3>Custom Styling & Accessibility Features</h3>
                        <p>I wrote modular CSS to support theming and accessibility preferences, including:</p>
                        <ul className={styles.list}>
                            <li>Custom color themes (default + high contrast)</li>
                            <li>Font toggle for dyslexic-friendly typefaces</li>
                            <li>Reduced motion toggle for animation-sensitive users</li>
                            <li>Responsive layout optimized for mobile-first use</li>
                        </ul>
                    </div>
                    <div>
                        <h3>Final Design Showcase</h3>
                        <p>Tiny Triumphs was designed and developed entirely from scratch. This section highlights the evolution from early wireframes to the polished final UI.</p>
                        <div className={styles.siteRedesign}>
                            <div>
                                <h4>Initial Concepts:</h4>
                                <ul className={styles.list}>
                                    <li>Monochrome wireframes focused on task categorization and quiz structure</li>
                                    <li>Explorations of low-distraction layouts and minimalist navigation</li>
                                    <li>Early experimentation with energy-level labeling and how best to guide users through self-selection without overwhelming them</li>
                                </ul>
                            </div>
                            <div>
                                <h4>Final Product:</h4>
                                <ul className={styles.list}>
                                    <li>Fully responsive, accessible interface</li>
                                    <li>Customizable themes (high contrast, dyslexia font, reduced motion)</li>
                                    <li>Clear, supportive tone and energy-level-based task organization</li>
                                </ul>
                            </div>
                        </div>
                        <div className={styles.final}>
                            <div>
                                <h5>Initial</h5>
                                <div className={styles.finalImgs}>
                                    <img src="/images/Tiny-homepage-wireframe.png"/> 
                                </div>      
                            </div>
                            <div>
                                <h5>Final</h5>
                                <div className={styles.finalImgs}>
                                    <img src="/images/tinyTriumphs.png"/> 
                                </div> 
                            </div>
                        </div>
                    </div>
                    <div className={styles.collaborative}>
                        <h3>Collaborative Design & Independent Research</h3>
                        <p>Although Tiny Triumphs was a solo project, its design was shaped by independent research into accessibility, energy pacing, and inclusive UX practices. I explored design patterns and real-world challenges faced by users with varying capacities, drawing from trusted accessibility guidelines and empathetic design principles.</p>
                        <p>These insights influenced the app’s tone, structure, and flexibility—ensuring it could support users without pressure, and adapt to a range of needs with ease.</p>
                    </div>
                    <div>
                        <h3>Results</h3>
                        <p>The Tiny Triumphs app empowers users to care for themselves with less pressure and more personalization. Users can view and edit their routines, toggle accessibility preferences, and feel supported regardless of their daily capacity.</p>
                        <p>It demonstrates how front-end design can be truly inclusive — when built with empathy and adaptability at its core.</p>
                    </div>
                    </div>
                </section>
                <section className={styles.reflection}>
                    <div>
                        <h3>Reflections</h3>
                        <p>This project challenged me to consider how UX and accessibility intersect in everyday experiences. Designing for people with fluctuating capacities reinforced the need for adaptable systems and user-defined pacing.</p>
                        <p>I also grew significantly in building custom accessibility toggles, refining component libraries, and designing for edge cases in mental health–driven workflows.</p>
                    </div>
                    <div className={styles.contributions}>
                        <h4>Key Contributions:</h4>
                        <ul>
                            <li>Designed and developed full app UI using Next.js + CSS modules</li>
                            <li>Built energy-level-based routine system and quiz logic</li>
                            <li>Implemented accessibility options with persistent local storage</li>
                            <li>Created mobile-first, theme-customizable UI with care-focused language</li>
                        </ul>
                    </div>
                    <a href="https://github.com/krsawyer100/Tiny-Triumphs-Application.git" target="_BLANK" className={styles.githubBtn}>View the Github Repository</a>
                </section>
            </main>
            <Footer />
        </>
    )
}