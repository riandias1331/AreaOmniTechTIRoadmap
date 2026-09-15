const URL = 'http://dummyjson.com/products'

const chamarApi = async() => {
    const respApi = await fetch(URL)
    console.log(respApi)

    if(respApi.status == 200){
        const obj = await respApi.json()
        console.log(obj)
    }
}

chamarApi()