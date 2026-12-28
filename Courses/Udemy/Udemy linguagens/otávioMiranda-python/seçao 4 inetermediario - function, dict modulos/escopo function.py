'''
escopo global e local
'''

variavel = 2 #global

def escopo():
    x = 1
    variavel = 3 #local
    print(variavel)
    print(x)

escopo()

g = 55
y = 55
def camada1():
    print(g, '55 de fora para a funçao')
    y = 10
    global global_1 # defini que global_1 e global
    global_1 = 99
    print(y)

    def camada2():
        y = 12
        print(y)
    camada2()
    def camada3():
            y = 22
            print(y)
    camada3()        
          
print(y)
camada1()  
print('variavel global', global_1)



def escopo1():
    def outra_funçao():
        print('outra funçao')

    outra_funçao()
    x = 1
    variavel = 3 #local
    print(variavel)
    print(x)

escopo1()



