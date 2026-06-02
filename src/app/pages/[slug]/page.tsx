import { getCityName, getForecastCity } from "@/API/apicalls"
import SearchBar from "@/app/components/SearchBar"
import Data from "@/API/locais.json"
import Link from "next/link"
import styles from "./forecast.module.css"

interface Props {
    params: Promise<{slug:string}>
}

async function Page({params}:Props) {
    const {slug} = await params
    const cityName = getCityName(slug)
    const Forecast = await getForecastCity(slug)
    return(
        <main className={styles.main}>
            <SearchBar data={Data}/>
            <div className={styles.forecast}>
                <section className={styles.forecast_header}>
                    <h2 className={styles.forecast_header_return}><Link className={styles.forecast_header_return_link} href={'/'}>Voltar</Link></h2>
                    <h1 className={styles.forecast_header_title}>{cityName}({Forecast.date})</h1>
                </section>
                <section className={styles.forecast_astro}>
                    <h1 className={styles.astro_title}>Astros</h1>
                    <p className={styles.astro_sky}>Sol está ceu? {Forecast.astro.is_sun_up == 1 ? <span className={styles.astro_sky_span}>Sol está no Céu <img className={styles.astro_sky_icon} src={'/IMG/sun_icon.png'} width={'80'} height={'80'}/></span> : <span className={styles.astro_sky_span}>Sol não está no Céu <img src={'/IMG/x_icon.png'} className={styles.astro_sky_icon} width={'50'} height={'50'}/></span>}</p>
                    <p className={styles.astro_sky}>Lua está no ceu? {Forecast.astro.is_moon_up == 1 ? <span className={styles.astro_sky_span}>Lua está no Céu <img className={styles.astro_sky_icon} src={'/IMG/moon_icon.png'} width={'80'} height={'80'}/></span> : <span className={styles.astro_sky_span}>Lua não está no Céu <img src={'/IMG/x_icon.png'} className={styles.astro_sky_icon} width={'50'} height={'50'}/></span>}</p>
                </section>
                <section className={styles.forecast_day}>
                    <h1 className={styles.day_title}>Temperatura e Condição</h1>
                    <p className={styles.day_condition}>{Forecast.day.condition.text} <img className={styles.day_condition_icon} src={Forecast.day.condition.icon} width={'64'} height={'64'}/></p>
                    <p className={styles.day_temp}>Temperatura máxima: <span className={styles.day_temp_span}>{Forecast.day.maxtemp_c}°C</span></p>
                    <p className={styles.day_temp}>Temperatura média: <span className={styles.day_temp_span}>{Forecast.day.avgtemp_c}°C</span></p>
                    <p className={styles.day_temp}>Temperatura mínima: <span className={styles.day_temp_span}>{Forecast.day.mintemp_c}°C</span></p>
                </section>
                <section className={styles.forecast_humidity}>
                    <p className={styles.humidity}>humidade do ar {Forecast.day.avghumidity}% <img className={styles.humidity_icon} src={'/IMG/humidade.png'} width={'64'} height={'64'}/></p>
                </section>
            </div>
        </main>
    )
}
export default Page