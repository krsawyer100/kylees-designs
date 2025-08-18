import Header from "../../components/header"
import Footer from "../../components/footer"
import styles from '../../styles/projects.module.css'
export default function M4MH() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <section className={styles.description}>
                    <h2>Middlesex 4 Mental Health Website Redesign</h2>
                    <p>As part of a broader effort to improve accessibility, usability, and design cohesion, I led a full redesign of the <a href="https://middlesex4mentalhealth.org/" target="_BLANK">Middlesex 4 Mental Health</a> website. The original WordPress.com site had outdated content structures, limited customization, and a non-cohesive visual layout. My goal was to create a more intuitive, modern, and accessible experience for users seeking mental health resources and support.</p>
                </section>
                <section className={styles.project}>
                    <div className={styles.projectBorder}>
                    <div>
                        <h3>Strategy & UX</h3>
                        <p>The site serves as a hub for mental health coalitions and community programs across Middlesex County. The original layout made it difficult for users to locate essential information or understand the organization&apos;s mission and services.</p>
                        <p>My redesign started with a content audit to clarify navigation priorities and streamline user flows. I reorganized the homepage and key interior pages to highlight community initiatives, upcoming events, and ways to get involved.</p>
                        <p>Below is a sample of the wireframes I created during the UX phase of the project:</p>
                        <a href="https://www.figma.com/design/h8Y09RiFGUULwB5zGHlouo/M4MH?node-id=6-285&t=us7dNvf0FkaWWRCw-1" alt="Link to Figma Wireframes File" target="_BLANK" className={styles.wireframesContainer}>
                            <img src="/images/home-m4mh-wireframe.png"/>
                            <img src="/images/resources-m4mh-wireframe.png"/>
                            <img src="/images/blog-m4mh-wireframe.png"/>
                            <img src="/images/contact-m4mh-wireframe.png"/>
                        </a>
                    </div>
                    <div>
                        <h3>Front-End Development & Design Implementation</h3>
                        <p>Working within the WordPress.com environment, I focused heavily on custom front-end development to bring our collaborative design ideas to life. I created a custom child theme and wrote tailored CSS to ensure a fully responsive layout, improved visual hierarchy, and cohesive branding throughout the site.</p>
                        <p>Despite the platform&apos;s limitations, I found creative ways to extend its capabilities — building flexible layout sections, improving accessibility, and streamlining content presentation. I also implemented custom shortcodes and theme tweaks to better support dynamic content needs, all while maintaining a consistent and user-friendly interface.</p>
                    </div>
                    <div>
                        <h3>Custom CSS & Child Theme Integration</h3>
                        <p>To achieve a unique, branded design, I created a custom child theme and wrote extensive custom CSS to:</p>
                        <ul className={styles.list}>
                            <li>Apply a unified, modern color palette and typography</li>
                            <li>Improve spacing, layout balance, and visual hierarchy</li>
                            <li>Ensure mobile responsiveness and accessibility compliance</li>
                            <li>Highlight key calls to action and community events</li>
                        </ul>
                    </div>
                    <div>
                        <h3>Before & After</h3>
                        <p>To demonstrate the impact of the redesign, here is a comparison of the original homepage versus the new version:</p>
                        <div className={styles.siteRedesign}>
                            <div>
                                <h4>Original Site:</h4>
                                <ul className={styles.list}>
                                    <li>Cluttered, generic layout</li>
                                    <li>Poor readability and navigation</li>
                                    <li>Outdated theme and styling</li>
                                </ul>
                            </div>
                            <div>
                                <h4>Redesigned Site:</h4>
                                <ul className={styles.list}>
                                    <li>Clean and accessible layout</li>
                                    <li>Clear hierarchy and consistent branding</li>
                                    <li>Mobile-friendly and easy to update</li>
                                </ul>
                            </div>
                        </div>
                        <div className={styles.final}>
                            <div>
                                <h5>Original</h5>
                                    <div className={styles.finalImgs}>
                                        <img src="/images/homepage-m4mh.png"/> 
                                    </div>      
                            </div>
                            <div>
                                <h5>Redesign</h5>
                                <div className={styles.finalImgs}>
                                    <img src="/images/m4mh.png"/> 
                                </div> 
                            </div>
                        </div>
                    </div>
                    <div className={styles.collaborative}>
                        <h3>Collaborative & Community-Centered Design</h3>
                        <p>What made this project especially rewarding was the collaboration with <a href="https://socialcapitalinc.org/" target="_BLANK">SCI&apos;s</a> and <a href="https://nfsj.org/" target="_BLANK">NFSJ&apos;s</a> team and interns. Their perspectives informed everything from the homepage layout to color choices and content strategy. We held multiple working sessions to co-create a design that felt approachable and community-driven — not corporate or clinical.</p>
                    </div>
                    <div>
                        <h3>Results</h3>
                        <p>The new website better reflects Middlesex 4 Mental Health&apos;s mission and provides a smoother, more welcoming experience for users. It's now easier for community members to learn about the coalition, access resources, and attend events.</p>
                    </div>
                    </div>
                </section>
                <section className={styles.reflection}>
                    <div>
                        <h3>Reflections</h3>
                        <p>Working on this project taught me how impactful it can be to co-create with stakeholders — from the SCI program manager to their youth interns. Their input directly shaped the layout and content priorities, helping ensure the site was both welcoming and functional for the community it serves.</p>
                    </div>
                    <div>
                        <h4>Key Contributions:</h4>
                        <ul>
                            <li>Led full visual redesign and front-end development</li>
                            <li>Built custom child theme with responsive CSS</li>
                            <li>Improved accessibility and site navigation</li>
                            <li>Collaborated on content and UX with SCI staff and interns</li>
                        </ul>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}