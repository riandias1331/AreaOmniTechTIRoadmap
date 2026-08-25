let xhttp = new XMLHttpRequest()

xhttp.onreadystatechange = () => {
    if(this.ready === 4 && this.status == 200){
        document.getElementById('demo').innerHTML = xhttp.responseText
    }
}

xhttp.open('Get', 'endereço', true)
xhttp.send