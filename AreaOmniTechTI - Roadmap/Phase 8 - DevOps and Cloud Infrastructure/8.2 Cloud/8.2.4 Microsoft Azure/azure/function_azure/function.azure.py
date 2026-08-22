import logging
import azure.functions as func

def main(req: func.HttpRequest) -> func.HttpResponse:
    nome = req.params.get('nome') or 'mundo'
    return func.HttpResponse(f"Olá, {nome}!", status_code=200)
