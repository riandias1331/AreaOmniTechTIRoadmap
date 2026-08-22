// # Conceitos Básicos de C# no Unity

// ```csharp
using UnityEngine;

public class OlaMundo : MonoBehaviour
{
    void Start()
    {
        Debug.Log("Olá, mundo no Unity!");
    }
}


// ---

// ### 📂 `GAMES/mecanicas/movimentacao/`

// #### 📄 `movimento_basico.cs`
// ```csharp
// using UnityEngine;

public class MovimentoBasico : MonoBehaviour
{
    public float velocidade = 5f;

    void Update()
    {
        float horizontal = Input.GetAxis("Horizontal");
        float vertical = Input.GetAxis("Vertical");

        Vector3 movimento = new Vector3(horizontal, 0, vertical);
        transform.Translate(movimento * velocidade * Time.deltaTime);
    }
}
