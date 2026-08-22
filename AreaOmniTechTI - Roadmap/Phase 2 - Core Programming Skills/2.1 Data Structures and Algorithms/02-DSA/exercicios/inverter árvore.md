Solução (Recursiva)
class Solution:
    def invertTree(self, root):
        if not root:
            return None
        
        # Inverte subárvores
        left = self.invertTree(root.left)
        right = self.invertTree(root.right)
        
        # Troca
        root.left = right
        root.right = left
        
        return root

🚀 Versão Iterativa (BFS) – caso prefira fila
from collections import deque

class Solution:
    def invertTree(self, root):
        if not root:
            return None
        
        queue = deque([root])
        
        while queue:
            node = queue.popleft()
            
            # Troca
            node.left, node.right = node.right, node.left
            
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        
        return root

🎯 Complexidade

Tempo: O(n) — visita todos os nós

Memória: O(h) recursiva ou O(n) usando fila