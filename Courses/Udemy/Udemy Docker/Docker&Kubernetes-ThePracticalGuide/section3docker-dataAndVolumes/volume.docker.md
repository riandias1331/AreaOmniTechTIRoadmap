Volume

➡️ **Volumes Docker** permitem:

* Armazenar dados fora do ciclo de vida do container
* Manter dados mesmo após reinício ou recriação do container
* Separar claramente **código** de **dados**

👉 Dados permanentes são armazenados:

* **No container**, mas
* **Com ajuda de volumes**

---

## 📌 Resumo Rápido

| Tipo de dado      | Onde fica          | Persistência   | Escrita      |
| ----------------- | ------------------ | -------------- | ------------ |
| Código + ambiente | Imagem             | Permanente     | ❌ Read-only  |
| Dados temporários | Container          | ❌ Não persiste | ✅ Read-write |
| Dados permanentes | Container + Volume | ✅ Persiste     | ✅ Read-write |

---

## 🎯 Conclusão

* **Imagens** → código e ambiente (imutáveis)
* **Containers** → execução da aplicação
* **Volumes** → dados que não podem ser perdidos
