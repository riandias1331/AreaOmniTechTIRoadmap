using UnityEngine;

public class Inimigo : MonoBehaviour
{
    public int dano = 1;

    void OnCollisionEnter2D(Collision2D colisao)
    {
        if (colisao.gameObject.CompareTag("Player"))
        {
            colisao.gameObject.GetComponent<Vida>().LevarDano(dano);
        }
    }
}
