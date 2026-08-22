using UnityEngine;

public class basicMovementObject : MonoBehaviour
{
    public float velocidade = 5f;

    void Update()
    {
        float moverX = Input.GetAxis("Horizontal");
        float moverY = Input.GetAxis("Vertical");

        Vector3 movimento = new Vector3(moverX, moverY, 0);
        transform.position += movimento * velocidade * Time.deltaTime;
    }
}
