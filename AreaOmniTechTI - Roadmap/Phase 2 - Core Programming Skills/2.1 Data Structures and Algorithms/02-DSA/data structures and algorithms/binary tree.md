 BINARY TREE — 4 TRAVERSALS
DFS
def dfs(node):
    if not node: return
    dfs(node.left)   # In
    print(node.val)
    dfs(node.right)

Preorder: Root → Left → Right


Inorder: Left → Root → Right


Postorder: Left → Right → Root



BFS (Level Order)
from collections import deque
q = deque([root])
while q:
    node = q.popleft()
