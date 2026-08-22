// basic life player system in Unity

using UnityEngine;

public class VidaJogador : MonoBehaviour
{
    public int vida = 100;

    public void TomarDano(int dano)
    {
        vida -= dano;
        if (vida <= 0)
        {
            Debug.Log("Jogador morreu");
            Destroy(gameObject);
        }
    }
}
