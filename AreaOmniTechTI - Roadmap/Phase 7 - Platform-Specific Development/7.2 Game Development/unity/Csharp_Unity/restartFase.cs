using UnityEngine;
using UnityEngine.SceneManagement;

public class GameManager : MonoBehaviour
{
    public void ReiniciarFase()
    {
        Scene cenaAtual = SceneManager.GetActiveScene();
        SceneManager.LoadScene(cenaAtual.name);
    }
}


// Pode ser chamado no Morrer() com:
// FindObjectOfType<GameManager>().ReiniciarFase();