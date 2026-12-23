function OnOffAmpoule()
{
	const image = document.getElementById("myImage");

	// Si nous trouvons le texte 
	if (image.src.search("bulboff") != -1)
	{
		// On allume l'ampoule
		image.src = "./images/pic_bulbon.gif";
	}
	else
	{
		// On éteint l'ampoule 
		image.src = "./images/pic_bulboff.gif";
	}
}