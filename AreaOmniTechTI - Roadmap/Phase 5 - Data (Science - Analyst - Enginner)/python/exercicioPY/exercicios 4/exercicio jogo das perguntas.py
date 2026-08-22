''' sistemas de perguntas e respostas
'''

perguntas = [
    {'pergunta': 'qual é o maior predador terrestre?',
    'opçoes' : ['tigre siberiano', 'leao africano', 'urso polar'],
    'resposta': 'urso polar'
    },

    {'pergunta': 'qual e a maior mordida?',
    'opçoes' : ['trex', 'megalodon', 'purossaurus'],
    'resposta': 'megalodon'
    },
]

for pergunta in perguntas:
    print('pergunta:' ,pergunta['pergunta'])
    print()

for i, opçao in enumerate((pergunta['opçoes'])):
    print(f'{i})', opçao)

    escolha = input('escolha uma opçao: ')

    print()
    break