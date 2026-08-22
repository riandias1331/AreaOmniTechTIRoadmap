using UnityEngine;

public class AtaqueSimples : MonoBehaviour
{
    public GameObject projétil;
    public Transform pontoDisparo;

    void Update()
    {
        if (Input.GetButtonDown("Fire1"))
        {
            Instantiate(projétil, pontoDisparo.position, pontoDisparo.rotation);
        }
    }
}
