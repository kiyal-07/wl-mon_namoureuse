const annee = 2026;

const calendrier = document.getElementById("calendrier");
const messageFinal = document.getElementById("messageFinal");
const maintenant = new Date();
const noel = new Date(annee, 11, 25);
const afterNoel = new Date(annee + 1, 0, 1);

// Pour le message de Noël

const dateDuJour = new Date(
  maintenant.getFullYear(),
  maintenant.getMonth(),
  maintenant.getDate(),
);
const modal = document.getElementById("modal");
const texteMessage = document.getElementById("texte-message");
const boutonFermer = document.getElementById("fermer");

const messages = [
  "Bienvenue dans ton calendrier, Madame 💕 24 jours, 24 petits mots, et une seule règle : continue de m'énerver. Oui, c'est étrange, mais c'est ta façon à toi de me rappeler que je tiens à toi. La distance nous sépare, pas nos cœurs. — Ton amoureux",

  "Il y a des gens qu'on aime parce qu'ils sont parfaits. Toi, je t'aime avec ton caractère, tes humeurs et tes petites manies. Alors continue de m'énerver : c'est ce qui rend mes journées intéressantes.",

  "Il y a des moments dans la journée où je m'arrête, je souris, et je sais que c'est à cause de toi. Personne d'autre n'a ce pouvoir. Ne le dis à personne, ça risquerait de te monter à la tête. 😌",

  "La distance, ce n'est qu'un chiffre. Un chiffre qui m'agace, certes, mais un chiffre. Chaque jour qui passe, c'est un jour de moins avant qu'on soit dans la même pièce. Je les compte tous.",

  "Mission du jour : envoie-moi un vocal de trente secondes, juste pour que j'entende ta voix. Peu importe ce que tu dis. Même si tu râles. Surtout si tu râles.",

  "Tu as un rire que je reconnaîtrais entre mille. Même à travers un téléphone, il me réchauffe plus que n'importe quelle couverture. Continue de rire. Et de m'énerver.",

  "Ce que j'aime chez toi ne se voit pas que sur les photos. C'est ta façon de tenir bon, de te relever, de me dire les choses en face. Tu es plus forte que tu ne le crois.",

  "Je ne suis pas du genre à écrire de longs poèmes. Alors voici le résumé : tu es précieuse, tu es belle, et j'ai de la chance. Poème terminé. 😌",

  "Quand tu doutes de nous, souviens-toi d'une chose : j'ai choisi de t'aimer à distance, ce qui est plus difficile que d'aimer de près. Et je le referais chaque jour.",

  "Aujourd'hui, offre-toi dix minutes rien qu'à toi : un thé, une musique, une douche chaude. Tu donnes beaucoup aux autres. Et quelque part, très loin, quelqu'un te souhaite une bonne journée.",

  "Raconte-moi aujourd'hui un souvenir de nous que tu aimes. J'en ai plusieurs, mais je veux d'abord entendre le tien. Ce sera notre petit jeu du jour.",

  "Mi-parcours ! Douze jours, douze petits mots. Je commence à manquer d'idées… mais pas d'amour. Ça, j'en ai en réserve pour toute l'année. Et pour la suivante.",

  "Je suis fier de toi. Pas parce que tout va bien, mais parce que tu avances, même les jours où c'est compliqué. Je suis ton premier supporter. Et ton plus grand râleur, accessoirement.",

  "Rappel officiel : Noël approche. Un certain monsieur doit t'offrir un cadeau. Je ne dis pas qui. Je dis juste que tu as le droit de le lui rappeler. 😏🎁",

  "Si je pouvais t'envoyer quelque chose par WhatsApp, ce serait un câlin, un vrai, long et un peu trop serré. En attendant, prends cet emoji : 🤗. Il ne vaut pas le vrai, mais il fait de son mieux.",

  "Je t'aime quand tu es drôle, quand tu es sérieuse, quand tu es fatiguée, et même quand tu me fais tourner en bourrique. Surtout quand tu me fais tourner en bourrique. Continue.",

  "Pense à un endroit où tu aimerais qu'on aille ensemble. Pas besoin qu'il soit réaliste. Écris-le quelque part : on fera la liste, et on cochera un jour chaque ligne.",

  "Tu n'as pas à être parfaite pour être aimée. Tu as juste à être toi. Et ça, tu le fais très bien, même quand tu penses le contraire.",

  "Jeu du jour : on s'envoie chacun trois photos de notre journée, sans explication, et l'autre doit deviner ce qui s'est passé. Tu commences ?",

  "Dans quelques jours, c'est Noël, et tu ne seras pas à côté de moi. Ça me pince un peu le cœur. Mais je sais qu'on fêtera tous nos Noëls ensemble un jour, et celui-ci n'est qu'une étape.",

  "Chouchoute-toi aujourd'hui comme je le ferais si j'étais là : ton plat préféré, une musique douce, des chaussettes bien chaudes. Je prends ma part de tendresse à distance.",

  "Si tu relis tous les messages de ces jours, tu verras un seul message écrit de vingt-quatre façons : tu comptes pour moi. Et ça ne changera pas le 26 décembre.",

  "Merci d'être restée, d'avoir attendu mes appels, d'avoir supporté mes retards de réponse et mes humeurs à distance. Peu de gens le feraient. Tu es rare. Garde ça en tête.",

  "Demain, c'est Noël, Madame 🎄 Vingt-quatre jours à te dire que tu comptes, et je pourrais en écrire vingt-quatre de plus. La distance ne gagnera pas. Continue de m'énerver, de rire, de m'aimer. Je suis là. Joyeux Noël. — Ton amoureux",
];

const numeroWhatsApp = "447438743274";

const actions = [
  {
    label: "Évoque un souvenir 💭",
    texte:
      "Coucou Ton amoureux 💕 Je pensais à un souvenir de nous… et toi, quel est celui que tu préfères ? Raconte-moi !",
  },
  {
    label: "Rappelle-lui son cadeau 🎁",
    texte:
      "Coucou Ton amoureux 😏 Je te rappelle juste que Noël approche, et que quelqu'un me doit un cadeau… Je ne dis pas qui. 🎁",
  },
  {
    label: "Chouchoute-le 🤗",
    texte:
      "Coucou Ton amoureux 🤗 Je t'envoie un gros câlin virtuel. Dis-moi ce qui te ferait plaisir aujourd'hui, je te chouchoute à ma façon !",
  },
  {
    label: "Joue à un jeu 🎲",
    texte:
      "Coucou Ton amoureux 🎲 Jeu du jour : chacun envoie trois photos de sa journée sans explication, l'autre devine. Tu commences ?",
  },
];
const boost = document.getElementById("boost");
const jour = new Date().getDate();
const action = actions[jour % actions.length];
boost.textContent = action.label;
boost.href =
  "https://wa.me/" +
  numeroWhatsApp +
  "?text=" +
  encodeURIComponent(action.texte);
for (let i = 1; i <= 24; i++) {
  const caseJour = document.createElement("div");

  caseJour.className = "caseJour";
  caseJour.textContent = i;
  calendrier.appendChild(caseJour);

  let dateCase = new Date(annee, 11, i);
  let estOuverte = maintenant >= dateCase;

  if (!estOuverte) {
    caseJour.classList.add("verrouillage");
  }
  caseJour.addEventListener("click", function () {
    let message;
    if (estOuverte) {
      message = messages[i - 1] || "Un message t'attend, reviens bientôt.";
    } else {
      message =
        "Pas encore, Madame 😏\nPatience… ce petit mot sera là à sa date.";
    }

    texteMessage.textContent = message;
    modal.classList.add("visible");
  });
}
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.remove("visible");
  }
});
boutonFermer.addEventListener("click", function () {
  modal.classList.remove("visible");
});
if (dateDuJour.getTime() === noel.getTime()) {
  messageFinal.textContent =
    "Joyeux Noël, Madame 🎄\n\nAujourd'hui, il n'y a rien à ouvrir, seulement à recevoir : tout mon amour, même à distance.\n\nContinue de m'énerver. C'est comme ça que je sais que tu es là.\n\n— Ton amoureux";
} else if (dateDuJour > noel && dateDuJour < afterNoel) {
  messageFinal.textContent =
    "Noël est passé, mais les petits mots, eux, restent.\n\nToutes les cases sont ouvertes : reviens relire celui qu'il te faut. Et continue de m'énerver. 💕";
} else if (dateDuJour >= afterNoel) {
  messageFinal.textContent =
    "Nouvelle année, mêmes sentiments.\n\nJe te souhaite tout ce que tu mérites, et plus encore. Bonne année, Madame ! 🎉 Continue de m'énerver.\n\n— Ton amoureux";
} else {
  messageFinal.textContent = "C'est bientôt Noël ! 🎄";
}
