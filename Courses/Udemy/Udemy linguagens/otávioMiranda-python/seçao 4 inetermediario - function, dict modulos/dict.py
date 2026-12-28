'''
dicionarios  = objetos

sao estruras de dados do tipo chave e valor
par de 'chave ' e  'valor'
chave pode ser considerada com indice  (str, int, float, bool, tuple ...)
usamos as {} para criar os dicionarios

imutaveis = str, int, float, bool, tuple
mutaveis = dict, list

pessoa = {
    'nome': 'rian',
    .....
    'endereço' = [
    {'rua': 'sao sebastiao'}
    ]
}

'''

pessoa = {
    'nome':  'Rian',
    'sobrenome': 'Dias'
}
print(type(pessoa)) #<class 'dict'>
pessoa = dict()
pessoa = dict(nome ='Rian', sobrenome = 'Dias')
print(pessoa, type(pessoa ))


pessoa2 = {
    'nome': 'rian',
    'sobrenome': 'Dias',
    'idade': 19,
    'altura': 1.75,

    'endereço': [ # lista
    {'rua': 'sao sebastiao', 'numero': 225}, # outros dicionarios
    {'rua': 'sao sebastiao', 'numero': 225}, # outros dicionarios

    ]
}

print(pessoa['nome']) # rian