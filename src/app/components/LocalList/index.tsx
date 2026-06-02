import { Local } from "@/types/types"
import Locals from "../Local"
import styles from './localList.module.css'

type Props = {
    Locais: Local[]
}

const LocalList = ({Locais}:Props) => {
    const locaisLista = Locais.slice(0,12)

    return(
        <ul className={styles.list}>
            {
                locaisLista.map( local => <Locals key={local.id} Lugar={local}/>)
            }
        </ul>
    )
}

export default LocalList