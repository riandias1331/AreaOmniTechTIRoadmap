using UnityEngine;

public class Vida : MonoBehaviour
{
    public int vida = 3;

    public void LevarDano(int dano)
    {
        vida -= dano;
        if (vida <= 0)
        {
            Morrer();
        }
    }

    void Morrer()
    {
        Debug.Log("O jogador morreu!");
        // Aqui pode ativar tela de Game Over
        Destroy(gameObject);
    }
}
