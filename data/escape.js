// ============================================================
// LA CHAMBRE CLOSE — escape room « Le cambriolage d'Appledore Towers » (CHAS, 1899)
// 4 murs cliquables · inventaire · chrono 15 min · combinaison déduite de la pendule
// Hotspots en % de l'image (x,y,w,h). Machine à états via flags.
// ============================================================
const ESCAPE = {
  id:"appledore",
  title:{fr:"La Chambre close",en:"The Locked Room"},
  sub:{fr:"Le cambriolage d'Appledore Towers · 1899",en:"The Appledore Towers burglary · 1899"},
  intro:{fr:"Minuit. Vous êtes entré par la véranda dans le bureau de Charles Augustus Milverton — « le pire homme de Londres ». Quelque part ici dorment les lettres qui perdront votre cliente. Milverton rentre dans QUINZE MINUTES. Fouillez la pièce des yeux, trouvez le coffre, prenez les lettres… et sortez avant que la poignée ne tourne.",
        en:"Midnight. You have slipped through the veranda into the study of Charles Augustus Milverton — 'the worst man in London'. Somewhere here sleep the letters that will ruin your client. Milverton returns in FIFTEEN MINUTES. Search the room with your eyes, find the safe, take the letters… and get out before the door-handle turns."},
  time: 15*60, // secondes
  code: "1140", // la pendule est arrêtée sur 11h40 — « M. arrête sa pendule à l'heure de son premier chantage »
  win_img:"assets/img/esc_win.jpg",
  lose_img:"assets/img/esc_lose.jpg",
  win:{fr:"🎩 LES LETTRES SONT SAUVES — Vous enjambez le mur du jardin comme Holmes et Watson avant vous, les liasses serrées sous le bras. Derrière, la fenêtre du bureau brille toujours, innocente. Votre cliente brûlera ces pages une à une, en souriant. « There are certain crimes which the law cannot touch » — mais cette nuit, la justice est passée par la véranda.",
      en:"🎩 THE LETTERS ARE SAFE — You vault the garden wall as Holmes and Watson did before you, the bundles tight under your arm. Behind you the study window still glows, innocent. Your client will burn these pages one by one, smiling. 'There are certain crimes which the law cannot touch' — but tonight, justice came through the veranda."},
  lose:{fr:"💀 LA POIGNÉE TOURNE… — Des pas dans le couloir. La lumière d'une bougie sous la porte. Vous plongez derrière le rideau, cœur battant, tandis que Milverton entre, s'assied, et allume un de ses éternels cigares. Vous passerez la nuit immobile — et les lettres resteront dans son coffre. Réessayez : la pendule, elle, n'a jamais menti.",
       en:"💀 THE HANDLE TURNS… — Footsteps in the corridor. Candlelight under the door. You dive behind the curtain, heart pounding, as Milverton strolls in, sits, and lights one of his eternal cigars. You will spend the night motionless — and the letters will stay in his safe. Try again: the clock, at least, never lied."},
  // ---------- LES 4 MURS ----------
  walls:[
  { id:"desk", img:"assets/img/esc_desk.jpg", name:{fr:"Le bureau",en:"The desk"},
    hotspots:[
      { id:"drawer", x:38,y:62,w:24,h:16,
        need:"key", needMsg:{fr:"Le tiroir est fermé à clef. Une petite serrure de cuivre… il faut une petite clef.",en:"The drawer is locked. A small brass keyhole… you need a small key."},
        once:"drawer_open",
        detail:{img:"assets/img/esc_drawer.jpg",
          text:{fr:"La clef du pot de fleurs tourne sans bruit. Dans le tiroir : l'agenda des rendez-vous, un pistolet (laissez-le !) et un billet plié posé en évidence.",
                en:"The flower-pot key turns silently. Inside: the appointment book, a pistol (leave it!) and a folded note laid in plain sight."},
          give:"note" } },
      { id:"lamp", x:60,y:38,w:16,h:22,
        detail:{text:{fr:"La lampe à abat-jour vert. Milverton travaillait tard — à ruiner des réputations. Rien de caché dans le pied.",
                      en:"The green-shaded lamp. Milverton worked late — ruining reputations. Nothing hidden in the base."} } },
      { id:"cigars", x:22,y:52,w:12,h:10,
        detail:{text:{fr:"Sa boîte de cigares. Watson nota qu'il en alluma un, sereinement, la nuit du drame. L'odeur vous serre la gorge.",
                      en:"His cigar box. Watson noted he lit one, serenely, on the night of the tragedy. The smell tightens your throat."} } }
    ]},
  { id:"fire", img:"assets/img/esc_fire.jpg", name:{fr:"La cheminée",en:"The fireplace"},
    hotspots:[
      { id:"clock", x:41,y:44,w:18,h:18,
        detail:{text:{fr:"La pendule française est ARRÊTÉE — les aiguilles marquent ONZE HEURES QUARANTE. Une pendule arrêtée dans une maison où tout est contrôlé ? Ce n'est pas une panne. C'est un mémento. (Le billet du tiroir prendra alors tout son sens.)",
                      en:"The French clock is STOPPED — hands frozen at ELEVEN FORTY. A stopped clock in a house where everything is controlled? Not a breakdown. A memento. (The drawer note will then make full sense.)"},
          flag:"saw_clock" } },
      { id:"portrait", x:33,y:8,w:34,h:32,
        needFlag:"read_note", needMsg:{fr:"Le portrait de Milverton vous fixe de son sourire figé. Quelque chose cloche dans l'accrochage… mais quoi chercher ? (Fouillez d'abord le bureau.)",en:"Milverton's portrait fixes you with its frozen smile. Something is off about its mounting… but what to look for? (Search the desk first.)"},
        once:"portrait_moved",
        detail:{img:"assets/img/esc_safe_closed.jpg",
          text:{fr:"« Derrière mon sourire, mes secrets. » Le cadre pivote sur des gonds huilés — et voici le coffre vert, son cadran de cuivre à QUATRE chiffres. La pendule, le billet… tout converge.",
                en:"'Behind my smile, my secrets.' The frame swings on oiled hinges — and here is the green safe, its brass dial awaiting FOUR digits. The clock, the note… everything converges."},
          unlock:"safe" } },
      { id:"embers", x:42,y:74,w:16,h:14,
        detail:{text:{fr:"Des braises mourantes. Des fragments de papier brûlé — Milverton détruit ce qui ne rapporte plus. Trop tard pour ces victimes-là.",
                      en:"Dying embers. Fragments of burnt paper — Milverton destroys what no longer pays. Too late for those victims."} } }
    ]},
  { id:"books", img:"assets/img/esc_books.jpg", name:{fr:"La bibliothèque",en:"The bookshelf"},
    hotspots:[
      { id:"redledger", x:44,y:36,w:10,h:16,
        detail:{text:{fr:"LE registre rouge qui dépasse — trop visible pour être honnête. Vous le tirez : une sonnette d'alarme factice ricane dans le vide. Un piège à cambrioleurs pressés. Milverton devait bien rire en l'installant. (Rien ici — cherchez ailleurs.)",
                      en:"THE protruding red ledger — too visible to be honest. You pull it: a dummy alarm bell sniggers emptily. A trap for hurried burglars. Milverton must have chuckled installing it. (Nothing here — look elsewhere.)"},
          flag:"trap_sprung" } },
      { id:"globe", x:74,y:56,w:16,h:22,
        detail:{text:{fr:"Le globe terrestre. Ses victimes s'étendent sur trois continents. Il tourne avec un grincement satisfait.",
                      en:"The terrestrial globe. His victims span three continents. It spins with a satisfied creak."} } },
      { id:"ladder", x:8,y:30,w:12,h:50,
        detail:{text:{fr:"L'échelle de bibliothèque. Les rayonnages hauts ne contiennent que du droit commercial — l'alibi parfait d'une fortune sale.",
                      en:"The library ladder. The upper shelves hold only commercial law — the perfect alibi of a dirty fortune."} } }
    ]},
  { id:"window", img:"assets/img/esc_window.jpg", name:{fr:"La véranda",en:"The veranda"},
    hotspots:[
      { id:"plant", x:70,y:48,w:18,h:30,
        once:"key_found",
        detail:{text:{fr:"L'aspidistra — la plante des maisons respectables. Vos doigts fouillent la terre fraîche… UNE PETITE CLEF DE CUIVRE ! La femme de chambre l'y cache pour le valet. (Ajoutée à votre inventaire.)",
                      en:"The aspidistra — the plant of respectable houses. Your fingers search the fresh soil… A SMALL BRASS KEY! The housemaid hides it there for the valet. (Added to your inventory.)"},
          give:"key" } },
      { id:"bolt", x:38,y:40,w:12,h:14,
        needFlag:"have_letters", needMsg:{fr:"Le verrou de la véranda — votre porte de sortie. Mais partir SANS les lettres ? Jamais. (Trouvez d'abord le coffre.)",en:"The veranda bolt — your way out. But leave WITHOUT the letters? Never. (Find the safe first.)"},
        endgame:true,
        detail:{text:{fr:"Le verrou glisse. L'air glacé du jardin. COUREZ.",en:"The bolt slides. The icy garden air. RUN."} } },
      { id:"coat", x:8,y:36,w:14,h:34,
        detail:{text:{fr:"Un manteau d'intérieur. Dans la poche : des gants de chevreau et un flacon de parfum — accessoires du parfait hypocrite.",
                      en:"A house coat. In the pocket: kid gloves and a scent bottle — props of the perfect hypocrite."} } }
    ]}
  ],
  // ---------- OBJETS D'INVENTAIRE ----------
  items:{
    key:{ icon:"🗝️", name:{fr:"Petite clef de cuivre",en:"Small brass key"} },
    note:{ icon:"📜", name:{fr:"Billet de Milverton",en:"Milverton's note"},
      img:"assets/img/esc_note.jpg",
      read:{fr:"« À qui saurait lire : ma fortune est née UN SOIR PRÉCIS, et ma pendule s'en souvient pour moi. L'heure de mon premier triomphe ouvre tous mes secrets. — C.A.M. » … La pendule ! Elle n'est pas en panne : elle EST la combinaison.",
            en:"'To whoever can read: my fortune was born on ONE PARTICULAR EVENING, and my clock remembers it for me. The hour of my first triumph opens all my secrets. — C.A.M.' … The clock! It is not broken: it IS the combination."},
      flagOnRead:"read_note" }
  },
  // ---------- LE COFFRE ----------
  safe:{
    img_closed:"assets/img/esc_safe_closed.jpg",
    img_open:"assets/img/esc_safe_open.jpg",
    prompt:{fr:"Le cadran de cuivre attend quatre chiffres. (Que disait la pendule ?)",en:"The brass dial awaits four digits. (What did the clock say?)"},
    wrong:{fr:"Clic. Rien. Le mécanisme reste muet — et chaque seconde compte. (Relisez le billet ; regardez la pendule.)",en:"Click. Nothing. The mechanism stays mute — and every second counts. (Re-read the note; look at the clock.)"},
    right:{fr:"Le pêne claque. La porte verte s'ouvre sur des liasses de lettres rubannées, classées comme un fichier — des vies entières entre des rubans de soie. Vous prenez TOUT. Maintenant : la véranda, vite !",
           en:"The bolt snaps. The green door opens on ribboned bundles of letters, filed like an index — whole lives between silk ribbons. You take EVERYTHING. Now: the veranda, quick!"},
    flagOnOpen:"have_letters" }
};
