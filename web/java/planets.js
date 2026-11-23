// Texte affiché par défaut sous l'image des planètes
const TEXTE_DEFAUT = "Mouse over the sun and the planets and see the different descriptions.";

// Description et image de chaque planète
const SOLEIL = {
	texte: "The Sun and the gas giant planets like Jupiter are by far the largest objects in our Solar System.",
	image: "images/sun.gif"
};

const MERCURE = {
	texte: "The planet Mercury is very difficult to study from the Earth because it is always so close to the Sun.",
	image: "images/merglobe.gif"
};

const VENUS = {
	texte: "Until the 1960s, Venus was often considered a twin sister to the Earth because Venus is the nearest planet to us, and because the two planets seem to share many characteristics.",
	image: "images/venglobe.gif"
};


// Écrit un texte dans le bloc d'id "desc"
function writeText(txt)
{
	document.getElementById("desc").innerHTML = txt;
}

// Affiche l'image dont le nom de fichier est passé en paramètre
function showPlanet(src)
{
	const img = document.getElementById("image_planete");
	img.src = src;
	img.style.display = "inline-block";
}

// Cache l'image
// l'image précédente ni afficher d'icône d'image cassée
function hidePlanet()
{
	const img = document.getElementById("image_planete");
	img.removeAttribute("src");
	img.style.display = "none";
}

// Affiche la description et l'image d'un astre
function showAstre(astre)
{
	writeText(astre.texte);
	showPlanet(astre.image);
}

// Appelée sur onmouseout : retour à l'état initial
function writeDefault()
{
	writeText(TEXTE_DEFAUT);
	hidePlanet();
}

// Appelées sur onmouseover de chaque zone de la carte
function writeSun()
{
	showAstre(SOLEIL);
}

function writeMercury()
{
	showAstre(MERCURE);
}

function writeVenus()
{
	showAstre(VENUS);
}