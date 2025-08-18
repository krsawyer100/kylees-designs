import styles from '../styles/header.module.css'
import { Link } from "react-router-dom"
import { useEffect, useRef, useState } from "react"
export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [menuClosing, setMenuClosing] = useState(false)
    const [wasClosedByEscape, setWasClosedByEscape] = useState(false)

    const menuRef = useRef(null)
    const navMenuBtnRef = useRef(null)

    const closeMenu = () => {
        setMenuClosing(true)
        setTimeout(() => {
            setMenuOpen(false)
            setMenuClosing(false)
        }, 600)
    }

    const toggleMenu = () => {
        if (menuOpen) {
            closeMenu()
        } else {
            setMenuOpen(true)
        }
    }

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape' && menuOpen) {
                closeMenu()
                setWasClosedByEscape(true)
            }
        }
        document.addEventListener('keydown', onKey)
        return () => document.removeEventListener('keydown', onKey)
    }, [menuOpen])

    useEffect(() => {
        if (!menuOpen && wasClosedByEscape && navMenuBtnRef.current) {
            navMenuBtnRef.current.focus()
            setWasClosedByEscape(false)
        }
    }, [menuOpen, wasClosedByEscape])

    useEffect(() => {
        if (!menuOpen) return

        const menu = menuRef.current
        const toggleBtn = navMenuBtnRef.current
        if (!menu || !toggleBtn) return

        const focusableSelector = `a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])`
        const items = Array.from(menu.querySelectorAll(focusableSelector))
        const focusables = [toggleBtn, ...items]

        const firstEl = focusables[0]
        const lastEl = focusables[focusables.length - 1]

        const handleTab = (e) => {
            if (e.key !== 'Tab') return
            if (e.shiftKey) {
                if (document.activeElement === firstEl) {
                    e.preventDefault()
                    lastEl.focus()
                }
            } else if (document.activeElement === lastEl) {
                e.preventDefault()
                firstEl.focus()
            }
        }

        firstEl?.focus()
        document.addEventListener('keydown', handleTab)
        return () => document.removeEventListener('keydown', handleTab)
    }, [menuOpen])

    return (
        <>
        <header className={styles.header}>
            <Link to="/" className={styles.logo} aria-label="Go to homepage">
                <h1>Kylee's Designs</h1>
            </Link>
            <nav className={styles.navContainer} aria-label="Primary">
                <Link to="/" className={styles.navLink}>Home</Link>
                <Link to="/about" className={styles.navLink}>Meet Kylee</Link>
                <Link to="/portfolio" className={styles.navLink}>Work</Link>
                <Link to="/contact" className={styles.navLink}>Contact</Link>
            </nav>
            {/* Hamburger Menu */}
            <button 
                className={`${styles.navMenuBtn} ${menuOpen ? styles.open : ''} ${menuClosing ? styles.close : ''}`}
                onClick={toggleMenu}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                ref={navMenuBtnRef}
            >
                <div className={styles.lineOne}></div>
                <div className={styles.lineTwo}></div>
                <div className={styles.lineThree}></div>
            </button>
        </header>
                    {/* Overlay behind slide-down menu */}
            {(menuOpen || menuClosing) && (
                <div
                    className={`${styles.backgroundOverlay} ${menuOpen ? styles.open : ''} ${menuClosing ? styles.close : ''}`}
                    onClick={toggleMenu}
                />
            )}

            {/* Slide-down mobile menu */}
            <div
                className={`${styles.menu} ${menuOpen ? styles.open : ''} ${menuClosing ? styles.close : ''}`}
                ref={menuRef}
                role="dialog"
                aria-modal="true"
                aria-hidden={!menuOpen}
            >
                <nav id="mobile-menu" aria-label="Mobile">
                    <Link to="/" className={styles.menuLink} onClick={toggleMenu} tabIndex={menuOpen ? 0 : -1}>Home</Link>
                    <Link to="/about" className={styles.menuLink} onClick={toggleMenu} tabIndex={menuOpen ? 0 : -1}>Meet Kylee</Link>
                    <Link to="/portfolio" className={styles.menuLink} onClick={toggleMenu} tabIndex={menuOpen ? 0 : -1}>Work</Link>
                    <Link to="/contact" className={styles.menuLink} onClick={toggleMenu} tabIndex={menuOpen ? 0 : -1}>Contact</Link>
                </nav>
            </div>
            </>
    )
}