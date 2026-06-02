import { Forecasts } from "@/types/types";
import weatherapi from "./axios";
import Data from '@/API/locais.json'

export const getCityName = (slug:string) => {
    const array = Data.filter(cidade => cidade.slug == slug)
    const [object] = array
    return object.nome
}

export const getForecastCity = async (slug:string) => {
    const array = Data.filter(cidade => cidade.slug == slug)
    const [object] = array
    const city = object.nome
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .replace(/\s+/g, '_')

    const res = await weatherapi.get('/forecast.json', {
        params: {
            key: process.env.KEY,
            q: city,
            lang: 'pt'
        }
    })
    const arrayResposta = res.data.forecast.forecastday
    const resposta:Forecasts = arrayResposta[0]
    return resposta
}