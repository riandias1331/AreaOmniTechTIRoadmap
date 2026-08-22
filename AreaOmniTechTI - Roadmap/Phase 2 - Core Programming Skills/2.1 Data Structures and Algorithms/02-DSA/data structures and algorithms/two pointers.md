Two Pointers + Sliding Window
🧩 Two Pointers
Usado quando:
Array ordenado


Comparações simétricas


Palíndromos


l, r = 0, len(arr)-1
while l < r:
    if arr[l] + arr[r] == target:
        return True
    elif arr[l] + arr[r] < target:
        l += 1
    else:
        r -= 1

🧠 Complexidade: O(n) tempo, O(1) espaço.
