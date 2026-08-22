using UnityEngine;
using UnityEngine.UI;

public class Pontuacao : MonoBehaviour
{
    public int pontos = 0;
    public Text textoPontos;

    public void AdicionarPonto(int valor)
    {
        pontos += valor;
        textoPontos.text = "Pontos: " + pontos;
    }
}
