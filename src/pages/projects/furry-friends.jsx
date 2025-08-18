import Header from "../../components/header"
import Footer from "../../components/footer"
import styles from "../../styles/projects.module.css"

export default function FurryFriends() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <section className={styles.description}>
                    <h2>Furry Friends Adoption Service Web App</h2>
                    <p><a href="https://furry-friends-adoption-service-e44ade4ee4aa.herokuapp.com/" target="_BLANK">Furry Friends Adoption Service</a> is a web application designed to help users find adoptable cats and dogs in their area, with the ability to favorite animals and view more details. I designed and developed the application using Handlebars, Express.js, and MySQL, with a focus on clear navigation, animal-focused design, and an intuitive experience across devices.</p>
                </section>
                <section className={styles.project}>
                    <div className={styles.projectBorder}>
                    <div>
                        <h3>Strategy & UX</h3>
                        <p>This project aimed to make the adoption process more welcoming and less overwhelming by creating a lightweight, focused application that encourages users to take action—whether that’s adopting, fostering, or simply exploring pets in their area.</p>
                        <p>I focused on:</p>
                        <ul className={styles.list}>
                            <li>Simple navigation to browse cats and dogs by ZIP code</li>
                            <li>Dedicated pages for each animal’s profile with photos, age, breed, and distance</li>
                            <li>A “favorite” feature to save pets for later viewing</li>
                            <li>Consistent visual hierarchy and user-friendly buttons</li>
                        </ul>
                        <a href="https://www.figma.com/design/ULcCFW7E8ByJq9T7b3v8UQ/Furry-Friends?node-id=0-1&t=TLVyTELWCpfaX1vw-1" target="_BLANK" alt="Link to Furry Friends Figma Wireframes" className={styles.wireframesContainer}>
                            <img src="/images/furry-homepage-wireframe.png"/>
                            <img src="/images/furry-search-wireframe.png"/>
                            <img src="/images/furry-favorites-wireframe.png"/>
                            <img src="/images/furry-profile-wireframe.png"/>
                        </a>
                    </div>
                    <div>
                        <h3>Front-End Development & Design Implementation</h3>
                        <p>The front-end was built using Handlebars.js for server-side rendering of dynamic views. I created reusable templates for:</p>
                        <ul className={styles.list}>
                            <li>Home and search results pages</li>
                            <li>Animal detail pages (with dynamic photo, name, age, description, and location)</li>
                            <li>User favorites list and login/signup modals</li>
                        </ul>
                        <p>Each page was structured to present key adoption info clearly while using consistent layout logic with partials and layout wrappers in Handlebars.</p>
                    </div>
                    <div>
                        <h3>Styling & Responsive Design</h3>
                        <p>Custom CSS was used throughout the app (via a base stylesheet and component classes). Key styling highlights include:</p>
                        <ul className={styles.list}>
                            <li>A clean, pet-friendly color palette</li>
                            <li>Bold headers and readable fonts</li>
                            <li>Responsive layouts for browsing animals on mobile devices</li>
                            <li>Large, easy-to-tap “favorite” buttons for accessibility and interaction ease</li>
                        </ul>
                    </div>
                    <div>
                        <h3>Final Design Showcase</h3>
                        <div className={styles.siteRedesign}>
                            <div>
                                <h4>Initial Concepts:</h4>
                                <ul className={styles.list}>
                                    <li>Wireframes for homepage layout and ZIP-based search form</li>
                                    <li>Plans for separate cat and dog result views</li>
                                    <li>Design decisions based on familiar UI patterns from animal shelter and rescue sites</li>
                                </ul>
                            </div>
                            <div>
                                <h4>Final Product:</h4>
                                <ul className={styles.list}>
                                    <li>Handlebars-rendered views for homepage, search, and favorites</li>
                                    <li>MySQL integration to manage and display saved favorite animals</li>
                                    <li>ZIP-based dynamic API queries (e.g., Petfinder API)</li>
                                    <li>Responsive cards for each animal with structured info and imagery</li>
                                </ul>
                            </div>
                        </div>
                        <div className={styles.final}>
                            <div>
                                <h5>Initial</h5>
                                <div className={styles.finalImgs}>
                                    <img src="/images/furry-homepage-wireframe.png"/> 
                                </div>      
                            </div>
                            <div>
                                <h5>Final</h5>
                                <div className={styles.finalImgs}>
                                    <img src="/images/furryFriends.png"/> 
                                </div> 
                            </div>
                        </div>
                    </div>
                    <div className={styles.collaborative}>
                        <h3>Technical Architecture & Data Management</h3>
                        <p>The app uses:</p>
                        <ul className={styles.list}>
                            <li>Express.js for backend routing and middleware</li>
                            <li>MySQL for relational data storage (users, animals, favorites)</li>
                            <li>Custom SQL queries (no ORM) for reading/writing user favorites and search results</li>
                            <li>Petfinder API for real-time adoption data based on ZIP code</li>
                        </ul>
                        <p>User preferences are stored securely and used to populate personalized favorites pages. All animal data is updated dynamically during each session.</p>
                    </div>
                    <div>
                        <h3>Results</h3>
                        <p>The final application enables users to:</p>
                        <ul className={styles.list}>
                            <li>Easily discover adoptable pets in their area</li>
                            <li>Favorite animals to revisit later</li>
                            <li>View clear, structured info about each animal</li>
                            <li>Navigate the app seamlessly on desktop or mobile</li>
                        </ul>
                        <p>The clean, consistent layout and focus on user-friendly interactions make it easy to browse animals and feel confident taking the next step toward adoption.</p>
                    </div>
                    </div>
                </section>
                <section className={styles.reflection}>
                    <div>
                        <h3>Reflections</h3>
                        <p>Building this app gave me hands-on experience with REST API integration, data modeling in MySQL, and templating dynamic views with Handlebars. It reinforced the importance of designing for real users — especially in emotionally charged experiences like pet adoption — and how to create layouts that are supportive, inviting, and functional.</p>
                    </div>
                    <div className={styles.contributions}>
                        <h4>Key Contributions:</h4>
                        <ul>
                            <li>Designed and developed front-end using Handlebars.js with custom CSS</li>
                            <li>Connected to the Petfinder API to pull real-time adoptable pet data</li>
                            <li>Implemented direct MySQL queries to manage users and favorites</li>
                            <li>Built mobile-first, accessible layout across all pages</li>
                            <li>Developed logic for favorite/unfavorite functionality with dynamic updates</li>
                        </ul>
                    </div>
                    <a href="https://github.com/krsawyer100/furry-friends.git" target="_BLANK" className={styles.githubBtn}>View the Github Repository</a>
                </section>
            </main>
            <Footer />
        </>
    )
}