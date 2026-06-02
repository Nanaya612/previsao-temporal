import styles from './local.module.css'
import { Local } from "@/types/types"
import Link from "next/link"

type Props = {
    Lugar: Local
}

const Locals = ({Lugar}:Props) => {
    const {nome, id, slug} = Lugar
    return(
        <li key={id} className={styles.local_container}>
            <p className={styles.local_title}><Link className={styles.local_title_link} href={"/pages/"+slug}>{nome}</Link></p>
        </li>
    )
}

export default Locals