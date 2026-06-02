import Link from 'next/link'
import styles from './header.module.css'
const Header = () => {

    return(
        <header className={styles.header}>
            <h1><Link href={'/'} className={styles.header_title_link}>Previsão do Tempo</Link></h1>
        </header>
    )
}
export default Header