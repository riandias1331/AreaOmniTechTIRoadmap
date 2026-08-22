using UnityEngine;

public class Moeda : MonoBehaviour
{
    void OnTriggerEnter2D(Collider2D outro)
    {
        if (outro.CompareTag("Player"))
        {
            // Aumentar pontuação aqui (pode chamar outro script)
            Destroy(gameObject);
        }
    }
}
