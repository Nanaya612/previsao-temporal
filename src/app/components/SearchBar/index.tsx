'use client'
import styles from './searchbar.module.css'
import { Local } from "@/types/types"
import Link from "next/link"
import { useState } from "react"
type Props = {
    data: Local[]
}

const SearchBar = ({data}:Props) => {
    const [search, setSearch] = useState('')

    const resultadoFiltrado = data.filter(item =>
        item.nome.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(search.toLowerCase())
    )

    return(
    
        <div className={styles.search_container}>
            <input 
                className={styles.search_input}
                type="text"
                placeholder="buscar..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            {search == "" ? <ul></ul> : <ul className={styles.search_list}>
                {resultadoFiltrado.map((item) => (
                    <Link key={item.id} className={styles.search_list_item_link} href={'/pages/'+item.slug}><li className={styles.search_list_item} >{item.nome}</li></Link>
                ))}
            </ul>
            }
        </div>
    )
}
export default SearchBar