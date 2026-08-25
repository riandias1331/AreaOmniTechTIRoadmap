def encontrar_minimo(lista):
    minimo = lista[0]
    for elem in lista:
      if(elem < minimo):
        minimo = elem
    return minimo   

lista_teste = [2,3,7,8,9,1,8,4,3]   
menor = encontrar_minimo(lista_teste)
print('o minimo e: [{}]'.format(menor))  

##########################


  
   