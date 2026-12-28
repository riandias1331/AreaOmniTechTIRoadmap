const url = 'http://dummyjson.com/products'

async function chamarAPI(){
    const rep  = await fetch(url)
    if(response.status === 200){
        const obj = await response.json()
        console.log(obj)
    }
}

chamarAPI()