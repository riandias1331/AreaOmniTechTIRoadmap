exports.paginaInicial = (req, res) => {
    res.render('index')
}


exports.paginaPost = (req, res) => {
    const { name, email } = req.body
    console.log(name, email)
    
    return res.send(name, email)
}

exports.teste = (req, res) => {
    res.render('index', {
      titulo: 'Este será o título da página',
      numeros: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
    });
    return;
  };
  
  exports.trataPost = (req, res) => {
    res.send(req.body);
    return;
  };

