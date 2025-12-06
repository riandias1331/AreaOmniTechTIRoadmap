def hello_world(request):
    request_json = request.get_json()
    nome = request_json.get('nome') if request_json else 'mundo'
    return f'Olá, {nome}!'
