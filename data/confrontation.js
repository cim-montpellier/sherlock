// ============================================================
// LA CONFRONTATION FINALE — scène théâtrale jouée après la résolution de l'enquête
// Séquence : audio (voix EN victoriennes) + portrait animé Ken Burns + sous-titres FR/EN
// Note de casting (tradition radio-drama) : le Colonel est joué par la voix de Holmes.
// ============================================================
const CONFRONTATION = {
  title:{fr:"La Confrontation finale",en:"The Final Confrontation"},
  sub:{fr:"Salon privé du Langham · le soir même",en:"Private parlour at the Langham · that same evening"},
  intro:{fr:"Tous sont réunis : le colonel, les trois suspects — et vous, le détective. Watson a accepté de porter l'accusation. Les lampes sont basses. Écoutez.",
         en:"All are gathered: the Colonel, the three suspects — and you, the detective. Watson has agreed to lay out the charge. The lamps are low. Listen."},
  steps:[
  { audio:"conf_watson_open", img:"assets/img/inv_scene.jpg", who:"Dr Watson",
    sub:{fr:"« Mesdames et messieurs, les faits n'admettent qu'une interprétation. L'écrin fut ouvert avec sa propre clef — dont trois personnes seulement connaissaient la cachette. La fenêtre était verrouillée de l'intérieur. Le voleur circulait ici en familier. »",
         en:"'Ladies and gentlemen, the facts admit of only one interpretation. The casket was opened with its own key — a key whose hiding place only three people knew. The window was bolted from within. Whoever took the emerald walked these corridors as a familiar.'"} },
  { audio:"conf_pryce", img:"assets/img/inv_pryce.jpg", who:"Miss Pryce",
    sub:{fr:"« À onze heures moins le quart, des pas dans le corridor — légers, pressés. Et une odeur de cigare bon marché, de ceux que fume monsieur Gerald. Le colonel ne touche qu'à sa pipe. J'ai dit ce que j'ai entendu. Je ne le dédirai pas. »",
         en:"'At a quarter to eleven I heard footsteps in the corridor — light, hurried ones. And I smelled a cheap cigar, the kind Master Gerald smokes. The Colonel touches nothing but his pipe. I have said what I heard. I shall not unsay it.'"} },
  { audio:"conf_ramsingh", img:"assets/img/inv_ramsingh.jpg", who:"Ram Singh",
    sub:{fr:"« Mardi, le jeune Sahib a demandé au concierge à quelle heure son oncle dînait dehors mercredi. Je n'y ai pas songé — jusqu'au matin où l'écrin fut vide. J'ai vu ses yeux quand le colonel montra la clef. Des yeux de dette. Je ne tire aucune joie d'avoir raison. »",
         en:"'On Tuesday the young Sahib asked the porter at what hour his uncle dined out on Wednesday. I thought nothing of it — until the morning the casket stood empty. I saw his eyes when the Colonel showed the key. The eyes of debt. I take no joy in being right.'"} },
  { audio:"conf_gerald_deny", img:"assets/img/inv_gerald.jpg", who:"Gerald Ashworth",
    sub:{fr:"« C'est absurde ! J'ai seulement demandé au prêteur ce qu'une telle pierre pourrait valoir — la curiosité est-elle un crime ? Vous ne pouvez rien prouver— »",
         en:"'This is absurd! I only asked the pawnbroker what such a stone might fetch — is curiosity a crime? You cannot prove a single—'"} },
  { audio:"conf_watson_proof", img:"assets/img/loc_wigmore.jpg", who:"Dr Watson",
    sub:{fr:"« La boue rougeâtre de vos gants jetés, monsieur Ashworth, vient des travaux de Wigmore Street — le chemin même de cet hôtel aux prêteurs de Marylebone. Vous avez demandé le prix d'une grosse pierre verte à onze heures et quart. Sous le nom de Gerard. Dois-je poursuivre ? »",
         en:"'The reddish mud on your discarded gloves, Mr. Ashworth, came from the roadworks in Wigmore Street — the very path from this hotel to the pawnbrokers of Marylebone. You asked the price of a large green stone at a quarter past eleven. You gave the name Gerard. Shall I go on?'"} },
  { audio:"conf_gerald_confess", img:"assets/img/inv_gerald.jpg", who:"Gerald Ashworth",
    sub:{fr:"« …Non. Non, vous avez raison. C'était vendredi, comprenez-vous ? Vendredi, ils m'auraient brisé. La pierre est dans la doublure de mon chapeau. Je n'ai même pas osé la vendre. Mon oncle — je suis affreusement désolé. »",
         en:"'...No. No, you are right. It was Friday, don't you see? They would have broken me on Friday. The stone is in the lining of my hat. I never even dared to sell it. Uncle — I am so dreadfully sorry.'"} },
  { audio:"conf_colonel", img:"assets/img/inv_colonel.jpg", who:{fr:"Colonel Ashworth",en:"Colonel Ashworth"},
    sub:{fr:"« Tu prendras le premier navire pour le Canada, et tu rembourseras chaque farthing par un travail honnête. Les Ashworth n'engendrent pas des voleurs — des sots, parfois, et les sots peuvent encore s'amender. L'émeraude ira au British Museum, comme promis. »",
         en:"'You will sail for Canada on the first ship, and you will repay every farthing from honest work. The Ashworths do not breed thieves — they breed fools, occasionally, and fools may yet be mended. The emerald goes to the British Museum, as promised.'"} },
  { audio:"conf_holmes_close", img:"assets/img/inv_verdict.jpg", who:"Sherlock Holmes",
    sub:{fr:"« Une saine résolution, détective. Vous avez vu, et vous avez observé. La boue, les gants, le calendrier des dettes — une jolie chaîne de raisonnements, chaque maillon éprouvé. Dommage que vous n'ayez pas fait de la détection votre métier : vous auriez été un rival redoutable. »",
         en:"'A sound resolution, detective. You saw, and you observed. The mud, the gloves, the calendar of debts — a pretty chain of reasoning, every link tested. It is a pity you did not take to detection as a profession. You would have been a formidable rival.'"} }
  ]
};
