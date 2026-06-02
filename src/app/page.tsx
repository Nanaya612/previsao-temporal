
import LocalList from "./components/LocalList";
import Data from "@/API/locais.json"
import SearchBar from "./components/SearchBar";
import styles from './page.module.css'



export default async function Home() {
  return (
    <main className={styles.main}>
      <SearchBar data={Data}/>
      <div className={styles.main_container}>
        <aside className={styles.main_aside}><h2>Bem Vindo ao Previsão do Tempo</h2> 
          <p>Esta pagina foi desenvolvida para buscar, organizar e listar Previsões diárias das cidades determinadas em nossa lista ao lado.</p>
          <p>Fique a vontade para testar e explorar a lista de ciadade! Para ajudar na busca de uma cidade especifica você pode usar a barra de pesquisa em cima.</p>
          <img className={styles.main_aside_icon} src={'/IMG/sun_icon.gif'} width={124}/>
        </aside>
        <LocalList Locais={Data}/>
      </div>
    </main>
  )
}
