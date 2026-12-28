'''
constante = variaveis que nao mudam
evitar muitos ifs
'''


velocidade = 61
local_carro = 101

Radar_1 = 60
Local_1 = 100
Radar_range = 1

vel_car_passou_radar_1 = velocidade > Radar_1

multado_radar1 = local_carro >= (Local_1 - Radar_range) and \
    local_carro <= (Local_1 + Radar_range)



if velocidade > Radar_1:
    print('passou do radar1')

#                                            \ quebra linha
if  vel_car_passou_radar_1 and vel_car_passou_radar_1: 
         
    print('carro multado radar1')
