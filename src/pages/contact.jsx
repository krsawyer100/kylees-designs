import Header from "../components/header"
import Footer from "../components/footer"
import ContactCard from "../components/contactCard"
import styles from "../styles/contact.module.css"

export default function Contact() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <ContactCard />
            </main>
            <Footer />
        </>
    )
}