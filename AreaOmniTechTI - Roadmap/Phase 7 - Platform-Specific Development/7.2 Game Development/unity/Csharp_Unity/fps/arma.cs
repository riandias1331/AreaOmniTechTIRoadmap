using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using TMPro;

public class arma : MonoBehaviour
{
    public Camera FpsCam;
    public int damage;
	  public float range;
    public int bullets = 30;
	  public int mag = 3;
    private int startBullets;
    public Animator animator;

    public ParticleSystem muzzleflashfogo;
    public AudioSource gunAudio;
    public AudioClip shootSound;


    public GameObject MiraCrossHair;
    public TextMeshProUGUI textoReload;
   
    public GameObject [] impactEffects; 
    
    
    void Start() {
      startBullets = bullets;
      animator = GetComponent<Animator>();
    }
      
    
   
    void Update () {

      animator.SetBool("fire", false);
      animator.SetBool("reload", false);
      animator.SetBool("mira", false);
      animator.SetBool("mirafire", false);
      animator.SetBool("run", false);

      MiraCrossHair.SetActive (true);
      textoReload.text = mag + "/" + bullets;
      muzzleflashfogo.Stop ();



      if (Input.GetButton("Fire1") && bullets > 0 ) {
          Fire();
      } else if (Input.GetButton ("Fire1") && bullets == 0 && mag > 0) {
		    Reload ();
		  } 
      if (Input.GetKeyDown (KeyCode.R) && mag > 0) {
          Reload();
      }    
      if (Input.GetKey(KeyCode.Mouse1)) {
          Mira();
      }    
      if (Input.GetKey(KeyCode.Mouse1) && Input.GetButton("Fire1")) {
          MiraFire();
      }
      if (Input.GetKey(KeyCode.W) && Input.GetKey(KeyCode.LeftShift)) {
          Run();

      }

    }  
    void Fire () {

      bullets--;
      
      if (Input.GetButton("Fire1")) {
        animator.SetBool("fire", true);
      }
      else
      {
        animator.SetBool("fire", false);
      }
      
      gunAudio.clip = shootSound;
		  gunAudio.Play ();
      

      muzzleflashfogo.Play();
      RaycastHit Hit;
      if (Physics.Raycast (FpsCam.transform.position, FpsCam.transform.forward, out Hit, range)) {
        if (Hit.transform.tag == "muro") {
				Instantiate (impactEffects [0], Hit.point, Quaternion.LookRotation (Hit.normal));
			}
			  if (Hit.transform.tag == "sangue") {
				Instantiate (impactEffects [1], Hit.point, Quaternion.LookRotation (Hit.normal));
			}
			  if (Hit.transform.tag == "metal") {
				Instantiate (impactEffects [2], Hit.point, Quaternion.LookRotation (Hit.normal));
			}
        Debug.Log("Acertou"); 
        

      }
      MiraCrossHair.SetActive (true);
        
    }

    void Reload () {
      mag--;
      bullets += startBullets;
      if (Input.GetKeyDown(KeyCode.R)) {
        animator.SetBool("reload", true);
      }
      MiraCrossHair.SetActive(false);
    }
    
    void Mira () {
      if (Input.GetKey(KeyCode.Mouse1)) {

        animator.SetBool("mira", true);
      }
      else
      {
          animator.SetBool("mira", false);
      }
    animator.SetBool("fire", false);
    MiraCrossHair.SetActive (false);
      
    }
    void MiraFire () {
      if (Input.GetKey(KeyCode.Mouse1) && Input.GetButton("Fire1")) {
        animator.SetBool("mirafire", true);
      }
      else
      {
          animator.SetBool("mirafire", false);
      }
      animator.SetBool("mira", true);

      gunAudio.clip = shootSound;
		  gunAudio.Play ();

      MiraCrossHair.SetActive (false);

    }
    void Run () {
      if (Input.GetKey(KeyCode.W) && Input.GetKey(KeyCode.LeftShift)) {
          animator.SetBool("run", true);

      }
      MiraCrossHair.SetActive(false);
    }

}


