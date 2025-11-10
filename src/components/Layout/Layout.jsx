import React from 'react';
import styles from './Layout.module.css';

const Layout = ({ children }) => {
    return (
        <div className={styles.mainLayout}>
            <header className={styles.header}>
                <h1 className={styles.headerTitle}>Advanced City Search 🗺️</h1>
            </header>
            <main className={styles.content}>
                {children}
            </main>
            <footer className={styles.footer}>
                <p>
                    Developed by Abolfazl banaei 🤍
                </p>
            </footer>
        </div>
    );
};

export default Layout;