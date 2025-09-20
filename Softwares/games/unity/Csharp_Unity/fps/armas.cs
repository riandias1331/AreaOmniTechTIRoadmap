using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class armas : MonoBehaviour 
{
	public GameObject gun1;
	public GameObject gun2;


	public Animation gunAnim;
	public Animation gun2Anim;
	public AnimationClip DrawnAnim;
	public AnimationClip Drawn2Anim;
	public AnimationClip hlideAnim;

	public AudioSource gunAudio;
	public AudioClip DrawnSound;

	// Use this for initialization
	void Start () {
		
	}
	
	// Update is called once per frame
	void Update () 
	{
		if (Input.GetKeyDown (KeyCode.Alpha1)) {
			gun1.SetActive (true);
			gun2.SetActive (false);
	    }
		if (Input.GetKeyDown (KeyCode.Alpha2)) {
			gun1.SetActive (false);
			gun2.SetActive (true);
		} 
		if (Input.GetKey (KeyCode.Alpha1)) {
			Drawn ();
		}
		if (Input.GetKey (KeyCode.Alpha2)) {
			Drawn2 ();
		}
	}
	void Drawn ()
	{
		gunAudio.clip = DrawnSound;
		gunAudio.Play ();
		gunAnim.clip = DrawnAnim;
		gunAnim.Play ();


	}
	void Drawn2 ()
	{
		gunAudio.clip = DrawnSound;
		gunAudio.Play ();
		gun2Anim.clip = Drawn2Anim;
		gun2Anim.Play ();
	}
}