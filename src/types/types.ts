export type Local = {
    nome:string,
    id: number,
    slug: string
}

export type Forecasts = {
    astro: {
        is_sun_up: number
        is_moon_up: number
    },
    date: string,
    day: {
        condition: {
            text:string,
            icon:string
        },
        avghumidity:number,
        avgtemp_c:number,
        maxtemp_c:number,
        mintemp_c:number,
    }
}