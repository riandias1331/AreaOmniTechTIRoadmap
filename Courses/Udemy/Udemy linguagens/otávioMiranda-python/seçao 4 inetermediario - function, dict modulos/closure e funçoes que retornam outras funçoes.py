'''closure e funçoes que retornam outras funçoes'''

def criar_saudacao(saudacao, nome):
        def saudar():
            return f'{saudacao}, {nome}!'
        return saudar


s1 = criar_saudacao('Bom dia', 'Rian')
s2 = criar_saudacao('Boa Noite', 'Rian')
print(s1())
print(s2())