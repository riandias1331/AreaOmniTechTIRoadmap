a = 0 
for i in range(30):
    if a % 2 == 0:
       a += 1
       continue
    else:
        if a % 5 == 0:
            break
        else:
            a += 3
print(a)         


a2 = ['U'] + ['RN']
len(a2)
b2 = ['4'] * 4
len(b2)
print(a2, b2)

d = ['10']
e = ['20']
f = ['30']
r = d+e+f
print(r)