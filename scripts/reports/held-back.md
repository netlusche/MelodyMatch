# Held back from decade pools

Generated 2026-12-10 21:18 by `scripts/build-pools.mjs` — do not edit, re-run the script instead. Back to [pool-review.md](../pool-review.md).

Songs from the decade playlists whose year lies outside the decade. They are **not** in the decade pool. Most are simply in the wrong playlist — but a popular song here may have a wrong year (e.g. a sampler date): add an override with the original year and it returns to its pool automatically. Songs with an override are not listed.

**How to resolve an entry**
- Year correct or corrected → add `"<key>": <year>` to `src/data/year-overrides.json` (also marks it as reviewed).
- Song does not belong → add the key to `src/data/pool-exclude.json` (under `"*"` for all pools or under a genre id).
- Then run `node scripts/build-pools.mjs --offline` to rewrite pools and reports.

## Likely wrong year (221)

At least one source (MB / iTunes / Deezer) puts these songs inside the decade — check these first.

| Genre | Song | Year | MB | iTunes | Deezer | Rank | Key |
|---|---|---|---|---|---|---|---|
| 2000+ | The Beatles – Now And Then | **1998** | 1998 | 1972 | 2023 | 769k | `nowandthen-thebeatles` |
| 2000+ | Elton John – Sorry Seems To Be The Hardest Word | **1976** | 1976 | 1976 | 2007 | 767k | `sorryseemstobethehardestword-eltonjohn` |
| 70s | Roxy Music – Jealous Guy | **1981** | 1981 | 1971 | 2001 | 675k | `jealousguy-roxymusic` |
| 2000+ | Fatman Scoop – Be Faithful | **1999** | 1999 | – | 2004 | 657k | `befaithful-fatmanscoop` |
| 70s | Chubby Checker – Let's Twist Again | **1961** | 1973 | 1961 | 1962 | 651k | `letstwistagain-chubbychecker` |
| 2000+ | Lasgo – Something | **1999** | 1999 | 2001 | 2011 | 651k | `something-lasgo` |
| 2000+ | Eminem – The Real Slim Shady | **1999** | 1999 | 2000 | 2000 | 647k | `therealslimshady-eminem` |
| 2000+ | KoЯn – Here to Stay | **1995** | 2004 | 1995 | 2002 | 639k | `heretostay-kon` |
| 60s | Sam Cooke – (What A) Wonderful World | **1995** | 1995 | 1960 | 2012 | 632k | `wonderfulworld-samcooke` |
| 70s | Santana – Black Magic Woman / Gypsy Queen | **1968** | 1989 | 1968 | 1970 | 629k | `blackmagicwomangypsyqueen-santana` |
| 60s | The Tokens – The Lion Sleeps Tonight (Wimoweh) | **1993** | 1993 | 1961 | 1994 | 622k | `thelionsleepstonight-thetokens` |
| 60s | Crosby, Stills & Nash – Helplessly Hoping | **1970** | 1970 | 1969 | 2006 | 618k | `helplesslyhoping-crosbystillsnash` |
| 60s | Aaron Neville – Tell It Like It Is | **1987** | 1987 | 1966 | 2008 | 618k | `tellitlikeitis-aaronneville` |
| 60s | Carole King – You've Got a Friend | **1971** | 1971 | 1963 | 1971 | 610k | `youvegotafriend-caroleking` |
| 50s | Chuck Berry – Johnny B. Goode | **1966** | 1966 | 1955 | 2008 | 610k | `johnnybgoode-chuckberry` |
| 70s | Anita Ward – Ring My Bell (Re-Record) | **2007** | 2007 | 1979 | 2007 | 592k | `ringmybell-anitaward` |
| 60s | Percy Sledge – When a Man Loves a Woman | **1981** | 1981 | 1966 | 2009 | 592k | `whenamanlovesawoman-percysledge` |
| 90s | Sugar Ray – Every Morning | **1900** | 1997 | 1998 | 1900 | 591k | `everymorning-sugarray` |
| 80s | George Benson – Love X Love | **1991** | 1991 | 1980 | 2009 | 585k | `lovexlove-georgebenson` |
| 60s | Jimi Hendrix – Hey Joe | **1971** | 1971 | 1966 | 2010 | 583k | `heyjoe-jimihendrix` |
| 70s | Electric Light Orchestra – Four Little Diamonds | **1983** | 1983 | 1977 | 2018 | 577k | `fourlittlediamonds-electriclightorchestra` |
| 80s | The Cure – A Letter To Elise | **1992** | 1992 | 1984 | 1992 | 576k | `alettertoelise-thecure` |
| 70s | Dire Straits – So Far Away | **1985** | 1985 | 1978 | 2003 | 562k | `sofaraway-direstraits` |
| 2000+ | Nine Days – Absolutely | **1999** | 1999 | – | 2000 | 549k | `absolutely-ninedays` |
| 60s | The Rolling Stones – Sympathy For The Devil | **1973** | 1973 | 1968 | 2011 | 545k | `sympathyforthedevil-therollingstones` |
| 80s | Moenia – Ni Tú Ni Nadie | **2004** | 2004 | 1984 | 2005 | 533k | `nitninadie-moenia` |
| 90s | Das EFX – Real Hip-Hop | **1970** | 1995 | 1992 | 1970 | 532k | `realhiphop-dasefx` |
| 80s | Jimmy Somerville – To Love Somebody | **1990** | 1990 | 1989 | 2002 | 525k | `tolovesomebody-jimmysomerville` |
| 50s | Little Richard – Lucille | **1967** | 1967 | 1957 | 2008 | 525k | `lucille-littlerichard` |
| 70s | Foreigner – Juke Box Hero | **1981** | 1981 | 1978 | 2002 | 520k | `jukeboxhero-foreigner` |
| 80s | Vangelis – Blade Runner Blues | **1993** | 1993 | 1982 | 1994 | 509k | `bladerunnerblues-vangelis` |
| 90s | EMF – Unbelievable | **1988** | 1988 | 1991 | 2006 | 509k | `unbelievable-emf` |
| 70s | Heart – These Dreams | **1985** | 1985 | 1973 | 2017 | 497k | `thesedreams-heart` |
| 2000+ | Elvis Presley – A Little Less Conversation | **1968** | 1968 | 1968 | 2002 | 489k | `alittlelessconversation-elvispresley` |
| 80s | The Soup Dragons – I'm Free | **1990** | 1990 | 1989 | 2012 | 483k | `imfree-thesoupdragons` |
| 70s | Electric Light Orchestra – Hold On Tight | **1981** | 1981 | 1977 | 1981 | 478k | `holdontight-electriclightorchestra` |
| 80s | Peter Gabriel – Biko | **1979** | 1979 | 1980 | 2018 | 466k | `biko-petergabriel` |
| 50s | Cliff Richard – Move It | **1967** | 1967 | 1958 | 1989 | 466k | `moveit-cliffrichard` |
| 60s | Crosby, Stills & Nash – Long Time Gone | **1971** | 1971 | 1969 | 2006 | 464k | `longtimegone-crosbystillsnash` |
| 60s | Ben E. King – This Magic Moment | **1993** | 1993 | 1960 | 2016 | 448k | `thismagicmoment-beneking` |
| 60s | The Drifters – Save the Last Dance for Me | **1982** | 1982 | 1960 | 2007 | 446k | `savethelastdanceforme-thedrifters` |
| 60s | Little Eva – The Locomotion | **1973** | 1973 | 1962 | 2007 | 444k | `thelocomotion-littleeva` |
| 50s | Elvis Presley – Hound Dog | **1975** | 1975 | 1956 | 2007 | 443k | `hounddog-elvispresley` |
| 70s | Tina Turner – Nutbush City Limits | **1984** | 1984 | 1973 | 1993 | 441k | `nutbushcitylimits-tinaturner` |
| 70s | The Police – Message In A Bottle | **1980** | 1980 | 1979 | 2019 | 428k | `messageinabottle-thepolice` |
| 80s | Public Image Limited – This Is Not A Love Song | **2013** | 2013 | 1983 | 2018 | 426k | `thisisnotalovesong-publicimagelimited` |
| 50s | Elmore James – Dust My Broom | **1965** | 1965 | 1950 | 1995 | 422k | `dustmybroom-elmorejames` |
| 80s | Orgy – Blue Monday | **1998** | 1998 | 1983 | 2005 | 421k | `bluemonday-orgy` |
| 70s | Electric Light Orchestra – Twilight | **1981** | 1981 | 1977 | 1981 | 417k | `twilight-electriclightorchestra` |
| 70s | Shalamar – I Can Make You Feel Good | **1982** | 1982 | 1979 | 2008 | 417k | `icanmakeyoufeelgood-shalamar` |
| 2000+ | Christopher – My Heart | **1981** | 1981 | 2025 | 2019 | 408k | `myheart-christopher` |
| 60s | Harry Nilsson – Everybody's Talkin' (From "Midnight Cowboy") | **1998** | 1998 | 1968 | 2010 | 406k | `everybodystalkin-harrynilsson` |
| 70s | The Disco Boys – For You | **2005** | 2005 | 1973 | 2014 | 406k | `foryou-thediscoboys` |
| 70s | Rod Stewart – Some Guys Have All the Luck | **1984** | 1984 | 1973 | 2008 | 405k | `someguyshavealltheluck-rodstewart` |
| 90s | Gabrielle – Out Of Reach | **2001** | 2001 | 1999 | 2001 | 402k | `outofreach-gabrielle` |
| 70s | Bette Midler – Beast of Burden | **1983** | 1983 | 1978 | 2005 | 401k | `beastofburden-bettemidler` |
| 80s | The Stranglers – Hanging Around | **1977** | 1977 | 1977 | 1989 | 395k | `hangingaround-thestranglers` |
| 90s | Enrique Iglesias – Bailamos (From "Wild Wild West") | **2008** | 2008 | 1999 | 2008 | 392k | `bailamos-enriqueiglesias` |
| 70s | Captain Jack – Captain Jack | **1995** | 1995 | 1973 | 2009 | 381k | `captainjack-captainjack` |
| 80s | Joe Jackson – I'm The Man | **1979** | 1979 | 1979 | 1987 | 376k | `imtheman-joejackson` |
| 80s | The Romantics – What I Like About You | **1979** | 1979 | 1974 | 1986 | 365k | `whatilikeaboutyou-theromantics` |
| 50s | Duke Ellington – Take the "A" Train | **1960** | 1960 | 1953 | 1991 | 350k | `taketheatrain-dukeellington` |
| 50s | Miles Davis – When I Fall In Love | **1961** | 1961 | 1956 | 2026 | 347k | `whenifallinlove-milesdavis` |
| 50s | Muddy Waters – Mannish Boy | **1968** | 1968 | 1955 | 2005 | 335k | `mannishboy-muddywaters` |
| 50s | Sonny Stitt – I Can't Give You Anything But Love | **1991** | 1991 | 1959 | 2008 | 330k | `icantgiveyouanythingbutlove-sonnystitt` |
| 80s | Yes – Hearts | **1972** | 1972 | 1983 | 1983 | 328k | `hearts-yes` |
| 80s | Toto – Pamela | **1977** | 1977 | 1988 | 1988 | 321k | `pamela-toto` |
| 70s | Roger Waters – Money | **1987** | 1987 | 1973 | 2023 | 307k | `money-rogerwaters` |
| 60s | Jimmy Ruffin – What Becomes Of The Brokenhearted | **1975** | 1975 | 1966 | 2007 | 306k | `whatbecomesofthebrokenhearted-jimmyruffin` |
| 80s | Peter Gabriel – I Don't Remember | **1979** | 1979 | 1980 | 2018 | 304k | `idontremember-petergabriel` |
| 60s | The Shirelles – Dedicated to the One I Love | **1959** | 1959 | 1961 | 1971 | 300k | `dedicatedtotheoneilove-theshirelles` |
| 80s | Joe Jackson – On Your Radio | **1979** | 1979 | 1979 | 1987 | 300k | `onyourradio-joejackson` |
| 70s | Shaggy – Oh Carolina | **1992** | 1992 | 1970 | 2008 | 295k | `ohcarolina-shaggy` |
| 50s | Guy Mitchell – Heartaches By The Numbers | **1989** | 1989 | 1959 | 2010 | 294k | `heartachesbythenumbers-guymitchell` |
| 80s | Van Halen – House of Pain | **1979** | 1979 | 1983 | 1984 | 293k | `houseofpain-vanhalen` |
| 80s | Magazine 60 – Don Quichotte (No Estan Aqui) (Maxi) | **2011** | 2011 | 1984 | 2011 | 291k | `donquichotte-magazine60` |
| 80s | The Stranglers – (Get A) Grip [on Yourself] | **1977** | 1977 | 1979 | 1989 | 289k | `grip-thestranglers` |
| 80s | Bobby Brown – On Our Own (From "Ghostbusters II" Soundtrack) | **2017** | 2017 | 1988 | 2020 | 276k | `onourown-bobbybrown` |
| 70s | Mike Oldfield – Part Three - Charleston | **2007** | 2007 | 1979 | 2012 | 272k | `partthree-mikeoldfield` |
| 60s | The Everly Brothers – Bye Bye Love | **1957** | 1973 | 1957 | 1964 | 272k | `byebyelove-theeverlybrothers` |
| 60s | The Troggs – Wild Thing | **1976** | 1976 | 1966 | 2019 | 269k | `wildthing-thetroggs` |
| 50s | Willie Dixon – Nervous | **1960** | 1960 | 1958 | 2020 | 268k | `nervous-williedixon` |
| 70s | Jona Lewie – You'll Always Find Me In The Kitchen At Parties | **1980** | 1980 | 1974 | 2018 | 264k | `youllalwaysfindmeinthekitchenatparties-jonalewie` |
| 80s | Joe Jackson – Don't Wanna Be Like That | **1979** | 1979 | 1979 | 1987 | 256k | `dontwannabelikethat-joejackson` |
| 70s | Hawkwind – Hurry on Sundown | **1969** | 1969 | 1970 | 1970 | 256k | `hurryonsundown-hawkwind` |
| 70s | Electric Light Orchestra – Secret Messages | **1983** | 1983 | 1977 | 2018 | 251k | `secretmessages-electriclightorchestra` |
| 50s | Jimmy Reed – Shame, Shame, Shame | **1963** | 1963 | 1953 | 2005 | 251k | `shameshameshame-jimmyreed` |
| 50s | Willie Dixon – Good Understanding | **1960** | 1960 | 1959 | 2020 | 251k | `goodunderstanding-williedixon` |
| 80s | Peter Gabriel – And Through The Wire | **1979** | 1979 | 1980 | 2018 | 247k | `andthroughthewire-petergabriel` |
| 50s | Willie Dixon – That's All I Want Baby | **1960** | 1960 | 1958 | 2020 | 247k | `thatsalliwantbaby-williedixon` |
| 80s | Radio Futura – Corazón de Tiza | **1990** | 1990 | 1989 | 1990 | 242k | `corazndetiza-radiofutura` |
| 80s | Oingo Boingo – Only A Lad | **1979** | 1979 | 1980 | 2018 | 241k | `onlyalad-oingoboingo` |
| 50s | Big Joe Williams – Baby Please Don't Go | **1935** | 1935 | 1958 | 1999 | 241k | `babypleasedontgo-bigjoewilliams` |
| 70s | Robert Wyatt – A Last Straw | **2005** | 2005 | 1974 | 2008 | 240k | `alaststraw-robertwyatt` |
| 70s | Rush – Beneath, Between & Behind | **1981** | 1981 | 1975 | 1997 | 239k | `beneathbetweenbehind-rush` |
| 70s | Hot Chocolate – Girl Crazy | **1982** | 1982 | 1977 | 1987 | 237k | `girlcrazy-hotchocolate` |
| 80s | And One – Smalltown Boy | **2009** | 2009 | 1984 | 2009 | 235k | `smalltownboy-andone` |
| 60s | Chuck Berry – Johnny B. Good | **1972** | 1972 | 1965 | 2007 | 227k | `johnnybgood-chuckberry` |
| 80s | Peter Gabriel – Start | **1979** | 1979 | 1980 | 2018 | 221k | `start-petergabriel` |
| 80s | The Drums – Forever And Ever Amen | **2010** | 2010 | 1987 | 2010 | 209k | `foreverandeveramen-thedrums` |
| 50s | Johnny Horton – North to Alaska | **1960** | 1960 | 1959 | 1999 | 207k | `northtoalaska-johnnyhorton` |
| 70s | Jona Lewie – Big Shot Momentarily | **1981** | 1981 | 1978 | 2018 | 193k | `bigshotmomentarily-jonalewie` |
| 80s | Los Violadores – 1-2 Ultraviolento | **1996** | 1996 | 1985 | 2009 | 193k | `12ultraviolento-losvioladores` |
| 70s | Eagles – Tryin' | **1954** | 1954 | 1972 | 1972 | 191k | `tryin-eagles` |
| 50s | Paul Anka – Puppy Love | **1960** | 1960 | 1959 | 2000 | 190k | `puppylove-paulanka` |
| 80s | Orchestral Manoeuvres in the Dark – Electricity | **1979** | 1979 | 1980 | 2003 | 189k | `electricity-orchestralmanoeuvresinthedark` |
| 80s | The Neville Brothers – Brother John / Iko Iko | **1999** | 1999 | 1981 | 2008 | 187k | `brotherjohnikoiko-thenevillebrothers` |
| 80s | Oingo Boingo – Nothing Bad Ever Happens To Me | **1999** | 1999 | 1983 | 2018 | 186k | `nothingbadeverhappenstome-oingoboingo` |
| 50s | Willie Dixon – That's My Baby | **1960** | 1960 | 1958 | 2006 | 184k | `thatsmybaby-williedixon` |
| 70s | Sharon Redd – Can You Handle It | **1980** | 1980 | 1979 | 2014 | 179k | `canyouhandleit-sharonredd` |
| 70s | Rush – The Spirit Of Radio | **1980** | 1980 | 1979 | 1990 | 178k | `thespiritofradio-rush` |
| 70s | Blue Öyster Cult – R. U. Ready 2 Rock | **1992** | 1992 | 1977 | 2016 | 177k | `ruready2rock-blueystercult` |
| 70s | Jethro Tull – Broadford Bazaar | **1993** | 1993 | 1978 | 2003 | 176k | `broadfordbazaar-jethrotull` |
| 50s | Big Joe Turner – Well, All Right | **1984** | 1984 | 1958 | 2006 | 173k | `wellallright-bigjoeturner` |
| 70s | The Specials – Ghost Town | **1981** | 1981 | 1979 | 2016 | 172k | `ghosttown-thespecials` |
| 80s | Moenia – No Puedo Estar Sin Ti | **1996** | 1996 | 1988 | 2019 | 170k | `nopuedoestarsinti-moenia` |
| 80s | Ennio Morricone – Wait | **1973** | 1973 | 1982 | 2018 | 165k | `wait-enniomorricone` |
| 50s | Neil Sedaka – Stairway to Heaven | **1960** | 1960 | 1959 | 2010 | 161k | `stairwaytoheaven-neilsedaka` |
| 80s | Stephen Duffy – Kiss Me (1985) | **1998** | 1998 | 1985 | 2008 | 161k | `kissme-stephenduffy` |
| 70s | Candi Staton – You Got the Love | **1986** | 1986 | 1976 | 2015 | 157k | `yougotthelove-candistaton` |
| 80s | Moenia – Déjame Entrar | **1996** | 1996 | 1988 | 2019 | 154k | `djameentrar-moenia` |
| 50s | Ray Peterson – Tell Laura I Love Her | **1960** | 1960 | 1958 | 1999 | 152k | `telllaurailoveher-raypeterson` |
| 50s | Big Joe Turner – Shake, Rattle & Roll | **1991** | 1991 | 1954 | 2006 | 151k | `shakerattleroll-bigjoeturner` |
| 80s | Righeira – No Tengo Dinero (Maxi) | **2012** | 2012 | 1983 | 2017 | 150k | `notengodinero-righeira` |
| 60s | The Shangri-Las – Leader Of The Pack | **1974** | 1974 | 1964 | 2008 | 149k | `leaderofthepack-theshangrilas` |
| 60s | Elvis Presley – Mama Liked the Roses | **1970** | 1970 | 1969 | 1993 | 149k | `mamalikedtheroses-elvispresley` |
| 70s | Divine – Native Love (Step By Step) | **1982** | 1982 | 1970 | 2014 | 148k | `nativelove-divine` |
| 60s | Elvis Presley – Return To Sender | **1970** | 1970 | 1962 | 2017 | 144k | `returntosender-elvispresley` |
| 70s | Electric Light Orchestra – So Serious | **1986** | 1986 | 1972 | 2011 | 143k | `soserious-electriclightorchestra` |
| 80s | The Clash – This is Radio Clash (Different Lyrics) | **2013** | 2013 | 1982 | 2022 | 140k | `thisisradioclash-theclash` |
| 90s | Orbital – Chime | **1989** | 1989 | 1989 | 1993 | 124k | `chime-orbital` |
| 60s | Elvis Presley – Kentucky Rain | **1970** | 1970 | 1969 | 1993 | 121k | `kentuckyrain-elvispresley` |
| 60s | Elvis Presley – If I'm a Fool (For Loving You) | **1970** | 1970 | 1969 | 1993 | 119k | `ifimafool-elvispresley` |
| 80s | Saga – You're Not Alone | **1979** | 1979 | 1988 | 2009 | 117k | `yourenotalone-saga` |
| 50s | Johnny Horton – Sink the Bismark | **1960** | 1960 | 1956 | 2013 | 114k | `sinkthebismark-johnnyhorton` |
| 80s | Orchestral Manoeuvres in the Dark – Almost | **1979** | 1979 | 1980 | 2019 | 112k | `almost-orchestralmanoeuvresinthedark` |
| 60s | Elvis Presley – Ask Me | **1958** | 1958 | 1968 | 1993 | 111k | `askme-elvispresley` |
| 70s | Hawkwind Zoo – Hurry on Sundown | **1969** | 1969 | 1970 | 1970 | 109k | `hurryonsundown-hawkwindzoo` |
| 80s | Moenia – Estabas Ahí | **1996** | 1996 | 1988 | 2019 | 108k | `estabasah-moenia` |
| 80s | After The Fire – One Rule For You | **1979** | 1979 | 1982 | 1982 | 107k | `oneruleforyou-afterthefire` |
| 80s | Moenia – No Importa Que El Sol Se Muera | **1996** | 1996 | 1988 | 2019 | 103k | `noimportaqueelsolsemuera-moenia` |
| 80s | And One – The Walk | **2009** | 2009 | 1982 | 2009 | 100k | `thewalk-andone` |
| 50s | Percy Faith & His Orchestra – Theme from "A Summer Place" | **1969** | 1969 | 1959 | 2002 | 96k | `themefromasummerplace-percyfaithhisorchestra` |
| 70s | Van der Graaf Generator – The Wave | **2005** | 2005 | 1977 | 2005 | 96k | `thewave-vandergraafgenerator` |
| 50s | The Fleetwoods – Outside My Window | **1960** | 1960 | 1959 | 1993 | 95k | `outsidemywindow-thefleetwoods` |
| 80s | The Human League – Human | **1979** | 1979 | 1986 | 2005 | 94k | `human-thehumanleague` |
| 80s | Harold Faltermeyer – Logo-Bakersfield | **2020** | 2020 | 1987 | 2020 | 92k | `logobakersfield-haroldfaltermeyer` |
| 80s | Bobby Brown – We're Back (From "Ghostbusters II" Soundtrack) | **2017** | 2017 | 1988 | 2020 | 91k | `wereback-bobbybrown` |
| 60s | The Edwin Hawkins Singers – Oh Happy Day | **1973** | 1973 | 1968 | 2016 | 88k | `ohhappyday-theedwinhawkinssingers` |
| 70s | The Spinners – Working My Way Back to You / Forgive Me, Girl | **1999** | 1999 | 1979 | 2007 | 88k | `workingmywaybacktoyouforgivemegirl-thespinners` |
| 50s | Fats Domino – I'm Gonna Be A Wheel Someday | **1965** | 1965 | 1959 | 2004 | 88k | `imgonnabeawheelsomeday-fatsdomino` |
| 80s | Harold Faltermeyer – Game Show Promo | **2020** | 2020 | 1987 | 2020 | 83k | `gameshowpromo-haroldfaltermeyer` |
| 70s | Hawkwind Zoo – Kiss of the Velvet Whip | **1969** | 1969 | 1970 | 1970 | 82k | `kissofthevelvetwhip-hawkwindzoo` |
| 80s | Maldita Vecindad y Los Hijos del 5to Patio – Morenaza | **2015** | 2015 | 1989 | 2015 | 82k | `morenaza-malditavecindadyloshijosdel5topatio` |
| 50s | Jack Scott – The Way I Walk | **1978** | 1978 | 1958 | 2009 | 77k | `thewayiwalk-jackscott` |
| 70s | Robert Fripp – Water Music I | **1985** | 1985 | 1979 | 2019 | 76k | `watermusici-robertfripp` |
| 80s | R.E.M. – The Passenger | **2015** | 2015 | 1987 | 2025 | 76k | `thepassenger-rem` |
| 70s | Jethro Tull – A Small Cigar | **1993** | 1993 | 1976 | 2002 | 74k | `asmallcigar-jethrotull` |
| 80s | Harold Faltermeyer – Fireball-Amber | **2020** | 2020 | 1987 | 2020 | 73k | `fireballamber-haroldfaltermeyer` |
| 70s | Styx – Unfinished Song | **2005** | 2005 | 1974 | 2012 | 72k | `unfinishedsong-styx` |
| 80s | Harold Faltermeyer – Network | **2020** | 2020 | 1987 | 2020 | 71k | `network-haroldfaltermeyer` |
| 80s | Harold Faltermeyer – Richards' Apt. Sneak | **2020** | 2020 | 1987 | 2020 | 70k | `richardsaptsneak-haroldfaltermeyer` |
| 70s | Jethro Tull – Strip Cartoon | **1988** | 1988 | 1976 | 2002 | 70k | `stripcartoon-jethrotull` |
| 80s | The Romantics – When I Look In Your Eyes | **1979** | 1979 | 1980 | 1986 | 68k | `whenilookinyoureyes-theromantics` |
| 80s | Ranking Roger – Mirror in the Bathroom | **1992** | 1992 | 1982 | 2014 | 65k | `mirrorinthebathroom-rankingroger` |
| 50s | The Drifters – (If You Cry) True Love, True Love | **1963** | 1963 | 1959 | 2006 | 64k | `truelovetruelove-thedrifters` |
| 60s | Elvis Presley – Mine | **1956** | 1956 | 1968 | 1993 | 64k | `mine-elvispresley` |
| 80s | Eloy – Sensations | **1979** | 1979 | 1988 | 1988 | 59k | `sensations-eloy` |
| 80s | Berlin – Matter Of Time | **1979** | 1979 | 1988 | 1988 | 56k | `matteroftime-berlin` |
| 80s | Uriah Heep – Angel | **1978** | 1978 | 1983 | 1985 | 49k | `angel-uriahheep` |
| 80s | Danza Invisible – La estanquera del puerto | **1993** | 1993 | 1987 | 1993 | 49k | `laestanqueradelpuerto-danzainvisible` |
| 80s | Harold Faltermeyer – Weiss Finds Uplink | **2020** | 2020 | 1987 | 2020 | 47k | `weissfindsuplink-haroldfaltermeyer` |
| 50s | Frankie Avalon – Venus | **1960** | 1960 | 1959 | 2010 | 44k | `venus-frankieavalon` |
| 50s | Dinah Washington – Unforgettable | **1960** | 1960 | 1959 | 2011 | 43k | `unforgettable-dinahwashington` |
| 80s | Harold Faltermeyer – Count's Aria Marriage Of Figaro | **2020** | 2020 | 1987 | 2020 | 41k | `countsariamarriageoffigaro-haroldfaltermeyer` |
| 60s | The Equals – Baby, Come Back | **1977** | 1977 | 1968 | 2010 | 40k | `babycomeback-theequals` |
| 70s | The Korgis – Everybody's Got To Learn Sometime | **1980** | 1980 | 1974 | 2010 | 40k | `everybodysgottolearnsometime-thekorgis` |
| 50s | The Drifters – There Goes My Baby | **1963** | 1963 | 1956 | 2008 | 40k | `theregoesmybaby-thedrifters` |
| 80s | John Carpenter – Call the Police | **1998** | 1998 | 1986 | 2020 | 39k | `callthepolice-johncarpenter` |
| 50s | Dodie Stevens – Pink Shoe Laces | **1993** | 1993 | 1959 | 2011 | 38k | `pinkshoelaces-dodiestevens` |
| 80s | It Bites – The Old Man And The Angel | **1995** | 1995 | 1988 | 2005 | 38k | `theoldmanandtheangel-itbites` |
| 80s | After The Fire – Joy | **1979** | 1979 | 1982 | 1982 | 37k | `joy-afterthefire` |
| 80s | Harold Faltermeyer – Killian Is Launched | **2020** | 2020 | 1987 | 2020 | 36k | `killianislaunched-haroldfaltermeyer` |
| 70s | Tavares – Heaven Must Be Missing An Angel (Pt. 1) | **2019** | 2019 | 1976 | 2019 | 36k | `heavenmustbemissinganangel-tavares` |
| 50s | Frank Sinatra – How Are Ya' Fixed For Love? | **1987** | 1987 | 1959 | 1995 | 34k | `howareyafixedforlove-franksinatra` |
| 80s | Sex Beat – Sex Beat | **2006** | 2006 | 1983 | 2011 | 33k | `sexbeat-sexbeat` |
| 80s | John Carpenter – Dragon Eyes | **2009** | 2009 | 1986 | 2020 | 32k | `dragoneyes-johncarpenter` |
| 60s | The Troggs – Love Is All Around | **1978** | 1978 | 1967 | 2010 | 32k | `loveisallaround-thetroggs` |
| 80s | Harold Faltermeyer – Airport Chase | **2020** | 2020 | 1987 | 2020 | 32k | `airportchase-haroldfaltermeyer` |
| 50s | Debbie Reynolds – Am I That Easy To Forget? | **1991** | 1991 | 1959 | 2011 | 27k | `amithateasytoforget-debbiereynolds` |
| 80s | Alan Vega – Wipeout Beat | **1992** | 1992 | 1983 | 2018 | 27k | `wipeoutbeat-alanvega` |
| 50s | The Platters – Harbor Lights | **1960** | 1960 | 1959 | 2017 | 27k | `harborlights-theplatters` |
| 50s | The Everly Brothers – When Will I Be Loved? | **1960** | 1960 | 1958 | 2008 | 27k | `whenwillibeloved-theeverlybrothers` |
| 80s | Harold Faltermeyer – Death March | **2020** | 2020 | 1987 | 2020 | 27k | `deathmarch-haroldfaltermeyer` |
| 50s | The Ventures – Perfidia | **1960** | 1960 | 1959 | 2017 | 26k | `perfidia-theventures` |
| 50s | Dinah Washington – A Rockin' Good Way (To Mess Around and Fall In Love) | **1960** | 1960 | 1959 | 2011 | 26k | `arockingoodway-dinahwashington` |
| 70s | Robert Fripp – First Inaugural Address To The I.A.C.E. Sherborne House | **2006** | 2006 | 1979 | 2019 | 25k | `firstinauguraladdresstotheiacesherbornehouse-robertfripp` |
| 70s | The Gap Band – I Don't Believe You Want To Get Up And Dance (Oops, Up Side Your Head) | **2001** | 2001 | 1979 | 2015 | 25k | `idontbelieveyouwanttogetupanddance-thegapband` |
| 50s | Joni James – There Must Be A Way | **1961** | 1961 | 1959 | 2010 | 25k | `theremustbeaway-jonijames` |
| 80s | Metal y Ca. – Datos | **1996** | 1996 | 1982 | 1996 | 25k | `datos-metalyca` |
| 50s | Les Paul – Put a Ring On My Finger | **1992** | 1992 | 1958 | 2011 | 25k | `putaringonmyfinger-lespaul` |
| 80s | John Carpenter – Goodbye Jack | **2009** | 2009 | 1986 | 2020 | 25k | `goodbyejack-johncarpenter` |
| 80s | Big Audio Dynamite – Looking For A Song | **1993** | 1993 | 1985 | 1995 | 23k | `lookingforasong-bigaudiodynamite` |
| 50s | Elvis Presley – A Mess Of Blues | **1960** | 1960 | 1958 | 2017 | 22k | `amessofblues-elvispresley` |
| 80s | Harold Faltermeyer – Richards' Intro | **2020** | 2020 | 1987 | 2020 | 22k | `richardsintro-haroldfaltermeyer` |
| 60s | Billy Joe Royal – How Sweet It Is (To Be Loved by You) | **2010** | 2010 | 1965 | 2010 | 22k | `howsweetitis-billyjoeroyal` |
| 80s | Stanley Turrentine – Speedball (with Milt Jackson) | **1972** | – | 1972 | 1989 | 21k | `speedball-stanleyturrentine` |
| 50s | Neil Sedaka – Calendar Girl | **1961** | 1961 | 1959 | 1996 | 19k | `calendargirl-neilsedaka` |
| 80s | The Polecats – Make a Circuit with Me | **1996** | 1996 | 1982 | 2007 | 18k | `makeacircuitwithme-thepolecats` |
| 50s | Neil Sedaka – Run Samson Run | **1960** | 1960 | 1959 | 2001 | 16k | `runsamsonrun-neilsedaka` |
| 80s | Ramones – Do You Remember Rock and Roll Radio | **1991** | 1991 | 1980 | 2017 | 16k | `doyourememberrockandrollradio-ramones` |
| 80s | Harold Faltermeyer – Fake Death | **2020** | 2020 | 1987 | 2020 | 16k | `fakedeath-haroldfaltermeyer` |
| 50s | Dean Martin – Volare (Nel Blu Di Pinto Di Blu) | **2000** | 2000 | 1958 | 2011 | 12k | `volare-deanmartin` |
| 70s | Geordie – Treat Her Like a Lady | **1990** | 1990 | 1974 | 2015 | 10k | `treatherlikealady-geordie` |
| 50s | Wilbert Harrison – Kansas City | **1965** | 1965 | 1957 | 2017 | 9k | `kansascity-wilbertharrison` |
| 50s | The Big Bopper – Chantilly Lace | **1973** | 1973 | 1958 | 2016 | 7k | `chantillylace-thebigbopper` |
| 50s | Jerry Wallace – How The Time Flies | **1969** | 1969 | 1958 | 2009 | 7k | `howthetimeflies-jerrywallace` |
| 80s | The Caves – Just Like Heaven | **1999** | 1999 | 1987 | 1999 | 7k | `justlikeheaven-thecaves` |
| 80s | After The Fire – Laser Love | **1979** | 1979 | 1982 | 1982 | 6k | `laserlove-afterthefire` |
| 50s | Fabian – Tiger | **1960** | 1960 | 1959 | 2009 | 4k | `tiger-fabian` |
| 80s | Gene Loves Jezebel – Jealous | **1990** | 1990 | 1983 | 1990 | 2k | `jealous-genelovesjezebel` |

## 50s — all sources agree it's outside the decade (158)

| Genre | Song | Year | MB | iTunes | Deezer | Rank | Key |
|---|---|---|---|---|---|---|---|
| 50s | Bill Haley & His Comets – Rock Around The Clock | **1948** | – | 1948 | 2007 | 651k | `rockaroundtheclock-billhaleyhiscomets` |
| 50s | Sam Cooke – (What A) Wonderful World | **1995** | 1995 | 1960 | 2012 | 632k | `wonderfulworld-samcooke` |
| 50s | The Rolling Stones – Roll Over Beethoven (Saturday Club / 1963) | **2017** | – | 2017 | 2017 | 505k | `rolloverbeethoven-therollingstones` |
| 50s | Pat Boone – Speedy Gonzales | **1962** | 1962 | 1962 | 2015 | 469k | `speedygonzales-patboone` |
| 50s | Chuck Berry – Mabellene | **2010** | 2010 | – | 2011 | 465k | `mabellene-chuckberry` |
| 50s | Bill Haley & His Comets – Shake Rattle & Roll | **1960** | – | 1960 | 2014 | 455k | `shakerattleroll-billhaleyhiscomets` |
| 50s | Gene Vincent – Be Bop a Lula | **1972** | 1972 | 1962 | 2011 | 453k | `bebopalula-genevincent` |
| 50s | Frank Sinatra – All Of Me | **1944** | 1944 | 1947 | 2015 | 429k | `allofme-franksinatra` |
| 50s | Bobby Fuller Four – I Fought the Law | **1965** | 1965 | 1964 | 1966 | 408k | `ifoughtthelaw-bobbyfullerfour` |
| 50s | Sarah Vaughan – Splanky | **1994** | – | – | 1994 | 305k | `splanky-sarahvaughan` |
| 50s | Elvis Presley – Stuck on You | **1960** | 1960 | 1960 | 1993 | 298k | `stuckonyou-elvispresley` |
| 50s | Lightnin' Hopkins – Bring Me My Shotgun | **1991** | 1991 | 1993 | 2006 | 240k | `bringmemyshotgun-lightninhopkins` |
| 50s | Big Mama Thornton – School Boy | **1966** | 1966 | 1965 | 1989 | 233k | `schoolboy-bigmamathornton` |
| 50s | Big Mama Thornton – Sweet Little Angel | **1966** | 1966 | 1965 | 1989 | 225k | `sweetlittleangel-bigmamathornton` |
| 50s | Junior Wells – She's A Sweet One | **1963** | 1963 | 1989 | 2006 | 225k | `shesasweetone-juniorwells` |
| 50s | Elvis Presley – I Gotta Know | **1960** | 1960 | 1960 | 1993 | 224k | `igottaknow-elvispresley` |
| 50s | Roy Orbison – Only The Lonely (Know The Way I Feel) | **1960** | 1960 | 1960 | 1989 | 219k | `onlythelonely-royorbison` |
| 50s | Huey Lewis & The News – But It's Alright | **2005** | – | 2005 | 2006 | 217k | `butitsalright-hueylewisthenews` |
| 50s | Jimmy Reed – Bright Lights, Big City | **1961** | 1961 | 1961 | 2017 | 215k | `brightlightsbigcity-jimmyreed` |
| 50s | Elvis Presley – Fame and Fortune | **1960** | 1960 | 1960 | 1993 | 206k | `fameandfortune-elvispresley` |
| 50s | Piano Red – The Wrong Yo-Yo | **1974** | 1974 | 1900 | 2020 | 204k | `thewrongyoyo-pianored` |
| 50s | Lightnin' Hopkins – Awful Dreams | **1962** | 1962 | 1962 | 1962 | 200k | `awfuldreams-lightninhopkins` |
| 50s | The Browns – Scarlet Ribbons (For Her Hair) (feat. Jim Ed Brown) | **1900** | – | 1900 | 1996 | 194k | `scarletribbons-thebrowns` |
| 50s | Frank Sinatra – In The Wee Small Hours: It Never Entered My Mind | **2008** | – | – | 2008 | 194k | `intheweesmallhoursitneverenteredmymind-franksinatra` |
| 50s | Elvis Presley – Are You Lonesome Tonight? | **1960** | 1960 | 1960 | 1993 | 191k | `areyoulonesometonight-elvispresley` |
| 50s | Willie Dixon – The Seventh Son | **1970** | 1970 | 1970 | 1998 | 185k | `theseventhson-williedixon` |
| 50s | Jimmy Reed – Big Boss Man | **1960** | 1960 | 1960 | 2014 | 166k | `bigbossman-jimmyreed` |
| 50s | The Ventures – Walk, Don't Run | **1976** | 1976 | 1960 | 1990 | 160k | `walkdontrun-theventures` |
| 50s | Roy Orbison – I'm Hurtin' | **1960** | 1960 | 1960 | 2017 | 160k | `imhurtin-royorbison` |
| 50s | Elmore James – Shake Your Moneymaker | **1965** | 1965 | 1961 | 2010 | 157k | `shakeyourmoneymaker-elmorejames` |
| 50s | Muddy Waters – Walkin' Blues | **1966** | 1966 | 1965 | 1989 | 155k | `walkinblues-muddywaters` |
| 50s | Martin Denny – The Enchanted Isle | **1996** | 1996 | 1996 | 2006 | 152k | `theenchantedisle-martindenny` |
| 50s | Muddy Waters – You Need Love | **1962** | 1962 | 1962 | 2015 | 146k | `youneedlove-muddywaters` |
| 50s | Ral Donner – Girl Of My Best Friend | **1961** | 1961 | 1961 | 2010 | 144k | `girlofmybestfriend-raldonner` |
| 50s | Dion – Lonely Teenager | **1960** | 1960 | 1960 | 2005 | 141k | `lonelyteenager-dion` |
| 50s | Jimmy Rodgers – I’m Lonesome Too | **2001** | – | 2001 | 2014 | 140k | `imlonesometoo-jimmyrodgers` |
| 50s | The Shirelles – Will You Love Me Tomorrow | **1963** | 1963 | 1960 | 2013 | 137k | `willyoulovemetomorrow-theshirelles` |
| 50s | Dion & The Belmonts – When You Wish Upon A Star | **1960** | – | 1960 | 2005 | 109k | `whenyouwishuponastar-dionthebelmonts` |
| 50s | Chuck Willis – Hang up My Rock and Roll Shoes | **1962** | 1962 | 1963 | 2005 | 108k | `hangupmyrockandrollshoes-chuckwillis` |
| 50s | Fats Domino – My Girl Josephine (AKA Hello Josephine) | **1960** | – | 1960 | 2004 | 106k | `mygirljosephine-fatsdomino` |
| 50s | Paul Anka – My Home Town | **1960** | 1960 | 1960 | 2000 | 104k | `myhometown-paulanka` |
| 50s | Sandy Nelson – Teen Beat' 65 | **1965** | 1965 | 1960 | 2008 | 99k | `teenbeat65-sandynelson` |
| 50s | Chubby Checker – The Hucklebuck | **1960** | 1960 | 1960 | 1962 | 98k | `thehucklebuck-chubbychecker` |
| 50s | The Fleetwoods – Runaround | **1960** | 1960 | 1960 | 1993 | 91k | `runaround-thefleetwoods` |
| 50s | Skeeter Davis – (I Can't Help You) I'm Falling Too | **1961** | 1961 | 1960 | 1994 | 87k | `imfallingtoo-skeeterdavis` |
| 50s | Dion & The Belmonts – In The Still Of The Night | **1960** | – | 1960 | 2005 | 79k | `inthestillofthenight-dionthebelmonts` |
| 50s | The Everly Brothers – So Sad | **1960** | 1960 | – | 2005 | 76k | `sosad-theeverlybrothers` |
| 50s | Brook Benton – Fools Rush In | **1960** | 1960 | 1960 | 2006 | 75k | `foolsrushin-brookbenton` |
| 50s | Danny & The Juniors – Rock and Roll Is Here to Stay | **1983** | – | 1983 | 2010 | 75k | `rockandrollisheretostay-dannythejuniors` |
| 50s | Floyd Cramer – Last Date (Instrumental) | **1960** | – | 1960 | 1999 | 73k | `lastdate-floydcramer` |
| 50s | The Kingston Trio – El Matador | **1960** | 1960 | 1960 | 1990 | 71k | `elmatador-thekingstontrio` |
| 50s | The Brothers Four – Greenfields | **1960** | 1960 | 1920 | 2015 | 70k | `greenfields-thebrothersfour` |
| 50s | Jim Reeves – I'm Gettin' Better | **1960** | 1960 | 1900 | 1997 | 66k | `imgettinbetter-jimreeves` |
| 50s | Paul Anka – I Love You In The Same Old Way | **1961** | 1961 | 1961 | 2000 | 65k | `iloveyouinthesameoldway-paulanka` |
| 50s | Hollywood Argyles – Alley Oop | **1960** | 1960 | 1960 | 2008 | 63k | `alleyoop-hollywoodargyles` |
| 50s | The Drifters – This Magic Moment | **1960** | 1960 | 1960 | 2011 | 63k | `thismagicmoment-thedrifters` |
| 50s | Ferrante & Teicher – Theme From "The Apartment" | **1995** | – | 1995 | 2009 | 56k | `themefromtheapartment-ferranteteicher` |
| 50s | The Shirelles – Tonight's The Night | **1960** | 1960 | 1960 | 2009 | 55k | `tonightsthenight-theshirelles` |
| 50s | Jackie Wilson – A Woman a Lover a Friend | **1960** | 1960 | 1960 | 2011 | 54k | `awomanaloverafriend-jackiewilson` |
| 50s | Ricky Nelson – I'm Not Afraid | **1960** | 1960 | 1960 | 2007 | 54k | `imnotafraid-rickynelson` |
| 50s | Chubby Checker – The Twist - Re-Recording | **2006** | 2007 | – | 2006 | 53k | `thetwist-chubbychecker` |
| 50s | Bobby Darin – Won't You Come Home Bill Bailey (aka Bill Bailey, Won't You Please Come Home) | **2007** | – | – | 2007 | 52k | `wontyoucomehomebillbailey-bobbydarin` |
| 50s | Don Gibson – Just One More Time | **2001** | 2001 | 1960 | 2001 | 52k | `justonemoretime-dongibson` |
| 50s | Bobby Rydell – Little Bitty Girl | **1960** | 1960 | 1960 | 2013 | 46k | `littlebittygirl-bobbyrydell` |
| 50s | Johnny Burnette – You're Sixteen | **1960** | 1960 | 1960 | 2012 | 42k | `youresixteen-johnnyburnette` |
| 50s | Robert Maxwell – Little Dipper | **2011** | – | – | 2011 | 42k | `littledipper-robertmaxwell` |
| 50s | The Kingston Trio – Bad Man's Blunder | **1960** | 1960 | 1960 | 1990 | 40k | `badmansblunder-thekingstontrio` |
| 50s | Bobby Darin – Artificial Flowers | **1960** | 1960 | 1960 | 2004 | 39k | `artificialflowers-bobbydarin` |
| 50s | Elvis Presley – Its Now Or Never | **1960** | 1960 | 1960 | 2011 | 38k | `itsnowornever-elvispresley` |
| 50s | Jessie Hill – Ooh Poo Pah Doo | **1960** | 1960 | 1967 | 2009 | 37k | `oohpoopahdoo-jessiehill` |
| 50s | The Four Preps – Lazy Summer Night | **1988** | 1988 | 1967 | 2007 | 33k | `lazysummernight-thefourpreps` |
| 50s | Bobby Rydell – Ding-A-Ling | **1960** | 1960 | 1963 | 2012 | 31k | `dingaling-bobbyrydell` |
| 50s | Frank Sinatra – Talk to Me | **1961** | 1961 | 1996 | 2016 | 31k | `talktome-franksinatra` |
| 50s | Ameritz Karaoke Entertainment – Tallahassee Lassie (In the Style of Freddie Cannon) | **2014** | – | 2014 | 2014 | 30k | `tallahasseelassie-ameritzkaraokeentertainment` |
| 50s | The Platters – To each his own | **1968** | 1968 | 1991 | 2011 | 27k | `toeachhisown-theplatters` |
| 50s | Cozy Cole – Topsy Part 2 (Original Hit) | **2000** | – | 2000 | 2003 | 27k | `topsypart2-cozycole` |
| 50s | The Platters – Red Sails In The Sunset | **1960** | 1960 | 1960 | 2007 | 27k | `redsailsinthesunset-theplatters` |
| 50s | Lloyd Price – Come Into My Heart | **1960** | 1960 | 1994 | 2008 | 27k | `comeintomyheart-lloydprice` |
| 50s | Thomas Wayne – Tragedy - Original | **2006** | – | – | 2006 | 27k | `tragedy-thomaswayne` |
| 50s | The Four Preps – Got a Girl | **1996** | 1996 | 1967 | 2011 | 27k | `gotagirl-thefourpreps` |
| 50s | Tony & Joe – The Freeze | **2002** | – | 2002 | 2010 | 26k | `thefreeze-tonyjoe` |
| 50s | Ernie Fields – In The Mood | **1975** | 1975 | 1960 | 2011 | 26k | `inthemood-erniefields` |
| 50s | Duane Eddy – Because They're Young | **1960** | 1960 | 1960 | 2007 | 26k | `becausetheyreyoung-duaneeddy` |
| 50s | Bobby Rydell – Swingin' School | **1960** | 1960 | 1960 | 2010 | 26k | `swinginschool-bobbyrydell` |
| 50s | Nat King Cole – Time And The River | **1965** | 1965 | 1965 | 2011 | 26k | `timeandtheriver-natkingcole` |
| 50s | Frank Sinatra – Ol' Macdonald | **1960** | 1960 | 1996 | 2011 | 26k | `olmacdonald-franksinatra` |
| 50s | Jan & Dean – Baby Talk | **1960** | – | 1960 | 2009 | 26k | `babytalk-jandean` |
| 50s | Damita Jo – I'll Save The Last Dance For You | **1990** | 1990 | 1961 | 2009 | 25k | `illsavethelastdanceforyou-damitajo` |
| 50s | Joe Jones – You Talk Too Much | **1960** | 1960 | 1960 | 2013 | 25k | `youtalktoomuch-joejones` |
| 50s | Johnny & The Hurricanes – Beatnik Fly | **1960** | – | 1960 | 2011 | 25k | `beatnikfly-johnnythehurricanes` |
| 50s | Kitty Kallen – If I Give My Heart To You | **1963** | 1963 | 1960 | 2011 | 25k | `ifigivemyhearttoyou-kittykallen` |
| 50s | Santo & Johnny – Teardrop | **1976** | – | 1976 | 2011 | 25k | `teardrop-santojohnny` |
| 50s | Johnny Tillotson – Poetry in Motion | **1960** | 1960 | 1960 | 2015 | 25k | `poetryinmotion-johnnytillotson` |
| 50s | Dee Clark – Hey Little Girl (Bonus Track) | **2018** | – | – | 2018 | 25k | `heylittlegirl-deeclark` |
| 50s | The Royaltones – Poor Boy | **1986** | 1986 | – | 2011 | 25k | `poorboy-theroyaltones` |
| 50s | Ricky Nelson – Yes Sir, That's My Baby | **1960** | 1960 | 1963 | 1990 | 24k | `yessirthatsmybaby-rickynelson` |
| 50s | Bobby Rydell – Wild One | **1960** | 1960 | 1960 | 2009 | 24k | `wildone-bobbyrydell` |
| 50s | The Four Preps – Summertime Lies | **1996** | 1996 | 1967 | 2007 | 23k | `summertimelies-thefourpreps` |
| 50s | Fats Domino – Walking To New Orleans | **1960** | 1960 | 1960 | 2008 | 23k | `walkingtoneworleans-fatsdomino` |
| 50s | Dorsey Burnette – (There Was A) Tall Oak Tree | **1994** | 1994 | 1960 | 2010 | 22k | `talloaktree-dorseyburnette` |
| 50s | Annette Funicello – Pineapple Princess | **1960** | 1960 | 1960 | 2011 | 22k | `pineappleprincess-annettefunicello` |
| 50s | Lloyd Price – Question | **1973** | 1973 | 1994 | 2008 | 22k | `question-lloydprice` |
| 50s | Gary U.S. Bonds – New Orleans | **1988** | 1988 | 1961 | 2007 | 22k | `neworleans-garyusbonds` |
| 50s | Rosie & The Originals – Angel Baby | **1969** | – | 1969 | 2014 | 22k | `angelbaby-rosietheoriginals` |
| 50s | Hank Locklin – Please Help Me I'm Falling | **1960** | 1960 | 1960 | 2001 | 22k | `pleasehelpmeimfalling-hanklocklin` |
| 50s | Jimmie Rodgers – T.L.C. Tender Love and Care | **1990** | 1990 | 1999 | 2009 | 21k | `tlctenderloveandcare-jimmierodgers` |
| 50s | Donnie Brooks – Doll House | **1961** | 1961 | 1961 | 2007 | 21k | `dollhouse-donniebrooks` |
| 50s | Skip & Flip – It Was I | **1998** | – | 1998 | 2010 | 21k | `itwasi-skipflip` |
| 50s | Percy Faith & His Orchestra – The Theme from "A Summer Place" | **2007** | – | – | 2007 | 21k | `thethemefromasummerplace-percyfaithhisorchestra` |
| 50s | The Aquatones – You | **1964** | 1964 | 1965 | 2014 | 20k | `you-theaquatones` |
| 50s | Don Costa And His Orchestra – The Unforgiven | **1960** | 2011 | 1960 | 1960 | 19k | `theunforgiven-doncostaandhisorchestra` |
| 50s | Dicky Doo & The Don'ts – Click Clack | **2005** | – | 2005 | 2010 | 19k | `clickclack-dickydoothedonts` |
| 50s | Bill Black's Combo – Josephine | **1961** | 1961 | 1991 | 2012 | 18k | `josephine-billblackscombo` |
| 50s | Anita Bryant – My Little Corner Of The World | **1960** | 1960 | 2011 | 2010 | 18k | `mylittlecorneroftheworld-anitabryant` |
| 50s | Jimmie Rodgers – Tucumcari | **1990** | 1990 | 1991 | 2010 | 18k | `tucumcari-jimmierodgers` |
| 50s | Ricky Nelson – Young Emotions | **1960** | 1960 | 1963 | 1990 | 18k | `youngemotions-rickynelson` |
| 50s | Dinah Washington – This Bitter Earth | **1960** | 1960 | 1960 | 2009 | 17k | `thisbitterearth-dinahwashington` |
| 50s | Roy Orbison – Blue Angel | **1960** | 1960 | 1960 | 2015 | 16k | `blueangel-royorbison` |
| 50s | Jan & Dean – Jennie Lee | **1962** | – | 1962 | 2010 | 16k | `jennielee-jandean` |
| 50s | Marty Robbins – Is There Any Chance | **1960** | 1960 | 1961 | 2012 | 16k | `isthereanychance-martyrobbins` |
| 50s | Lolita – Sailor (Your Home Is The Sea) | **1960** | 1960 | 2011 | 2011 | 16k | `sailor-lolita` |
| 50s | Bill Black's Combo – White Silver Sands | **1960** | 1960 | 1960 | 2008 | 15k | `whitesilversands-billblackscombo` |
| 50s | Johnny Preston – Feel So Fine | **1986** | 1986 | 1960 | 2011 | 15k | `feelsofine-johnnypreston` |
| 50s | Mitch Miller – March from the River Kwai and Colonel Bogey | **1999** | 1999 | 1989 | 2014 | 15k | `marchfromtheriverkwaiandcolonelbogey-mitchmiller` |
| 50s | Jack Scott – It Only Happened Yesterday | **1990** | 1990 | 1990 | 2011 | 15k | `itonlyhappenedyesterday-jackscott` |
| 50s | The Browns – The Old Lamplighter | **1960** | 1960 | 1960 | 1999 | 15k | `theoldlamplighter-thebrowns` |
| 50s | Little Willie John – Heartbreak (It's Hurtin' Me) | **1961** | 1961 | 1968 | 2013 | 14k | `heartbreak-littlewilliejohn` |
| 50s | Brook Benton – A Rockin' Good Way | **1960** | 1960 | – | 2010 | 14k | `arockingoodway-brookbenton` |
| 50s | Fats Domino – Three Nights a Week | **1960** | 1960 | 1960 | 2017 | 14k | `threenightsaweek-fatsdomino` |
| 50s | Ferlin Husky – Wings of a Dove | **1960** | 1960 | 1963 | 2013 | 13k | `wingsofadove-ferlinhusky` |
| 50s | Jesse Lee Turner – Little Space Girl | **1998** | 1998 | 2012 | 2012 | 12k | `littlespacegirl-jesseleeturner` |
| 50s | Dee Clark – Just Keep It Up (Bonus Track) | **2018** | – | – | 2018 | 12k | `justkeepitup-deeclark` |
| 50s | Johnny Bond – Hot Rod Lincoln | **1960** | 1960 | 1947 | 2010 | 11k | `hotrodlincoln-johnnybond` |
| 50s | Little Willie John – Sleep | **1960** | 1960 | 1996 | 2011 | 10k | `sleep-littlewilliejohn` |
| 50s | Jerry Wallace – Little Coco Palm | **1990** | 1990 | 1960 | 2009 | 10k | `littlecocopalm-jerrywallace` |
| 50s | Traditional – Battle Hymn of the Republic | **1990** | 1990 | 1961 | 2010 | 10k | `battlehymnoftherepublic-traditional` |
| 50s | Lloyd Price – I'm Going To Get Married | **2007** | 2007 | – | 2008 | 9k | `imgoingtogetmarried-lloydprice` |
| 50s | Jerry Wallace – Primrose Lane | **1969** | 1969 | 1973 | 2014 | 8k | `primroselane-jerrywallace` |
| 50s | Bill Black's Combo – Blue Tango | **1963** | 1963 | 1991 | 2012 | 8k | `bluetango-billblackscombo` |
| 50s | The Demensions – Over the Rainbow | **1960** | 1960 | 2007 | 2010 | 8k | `overtherainbow-thedemensions` |
| 50s | Frankie Avalon – Togetherness | **1961** | 1961 | 1961 | 2010 | 7k | `togetherness-frankieavalon` |
| 50s | Fabian – String Along | **1960** | 1960 | 1962 | 2011 | 7k | `stringalong-fabian` |
| 50s | Ray Smith – Rockin' Little Angel | **1960** | 1960 | 1960 | 2007 | 3k | `rockinlittleangel-raysmith` |
| 50s | Nat King Cole – Angel Smile | **2003** | 2003 | 2003 | 2008 | 2k | `angelsmile-natkingcole` |
| 50s | Tommy Facenda – High School USA | **1994** | 1994 | – | 2011 | 2k | `highschoolusa-tommyfacenda` |
| 50s | Jackie Wilson – Night | **1960** | 1960 | 1960 | 2011 | 2k | `night-jackiewilson` |
| 50s | Charlie Ryan – Hot Rod Lincoln | **1961** | 1961 | 1961 | 2010 | 2k | `hotrodlincoln-charlieryan` |
| 50s | Lloyd Price – No If's - No And's | **1973** | 1973 | 1994 | 2011 | 2k | `noifs-lloydprice` |
| 50s | Dinah Washington – Love Walked In | **1960** | 1960 | 1960 | 2014 | 2k | `lovewalkedin-dinahwashington` |
| 50s | Bill Black's Combo – Don't Be Cruel | **1960** | 1960 | 1960 | 2010 | 2k | `dontbecruel-billblackscombo` |
| 50s | Donnie Brooks – Mission Bell | **1960** | 1960 | 1960 | 2010 | 2k | `missionbell-donniebrooks` |
| 50s | Eddie Platt – Tequillo | **2009** | 2009 | – | 2009 | 1k | `tequillo-eddieplatt` |
| 50s | Etta Jones – Don't Go to Strangers | **1960** | 1960 | 1960 | 2011 | 1k | `dontgotostrangers-ettajones` |
| 50s | Jackie Wilson – Alone At Last | **1962** | 1962 | 1960 | 2011 | 1k | `aloneatlast-jackiewilson` |
| 50s | Danny & The Juniors – Twistin' USA | **1965** | – | 1965 | 2015 | 0k | `twistinusa-dannythejuniors` |
| 50s | The Innocents – Honest I Do | **1961** | 1961 | 1992 | 2011 | 0k | `honestido-theinnocents` |
| 50s | Bob Luman – Let's Think About Living | **1960** | 1960 | 1960 | 2010 | 0k | `letsthinkaboutliving-bobluman` |
| 50s | Dodie Stevens – To Know Him Is to Love Him | **1961** | 1961 | 1960 | 2015 | 0k | `toknowhimistolovehim-dodiestevens` |

## 60s — all sources agree it's outside the decade (123)

| Genre | Song | Year | MB | iTunes | Deezer | Rank | Key |
|---|---|---|---|---|---|---|---|
| 60s | Elvis Presley – Let's Twist Again / The Twist / Move It / Dynamite / You Keep a Knocking / Long Tall Sally / King Creole / Great Balls of Fire / W | **2014** | – | – | 2014 | 700k | `letstwistagainthetwistmoveitdynamiteyoukeepaknockinglongtallsallykingcreolegreatballsoffirew-elvispresley` |
| 60s | Dusty Springfield – Spooky | **1970** | 1970 | 1970 | 2001 | 664k | `spooky-dustyspringfield` |
| 60s | The Runaways – Cherry Bomb | **1976** | 1976 | 1976 | 2010 | 662k | `cherrybomb-therunaways` |
| 60s | Dean Martin – Sway (Quien Sera) | **1989** | 1989 | 1954 | 1989 | 661k | `sway-deanmartin` |
| 60s | Marvin Gaye – Got To Give It Up (Pt. 1) | **1977** | 1977 | 1977 | 2009 | 634k | `gottogiveitup-marvingaye` |
| 60s | Beastie Boys – Fight For Your Right | **1986** | 1986 | 1986 | 1995 | 610k | `fightforyourright-beastieboys` |
| 60s | The O'Jays – Love Train | **1972** | 1972 | 1972 | 1972 | 604k | `lovetrain-theojays` |
| 60s | Héroes del Silencio – Entre dos tierras | **1990** | 1990 | 1990 | 2006 | 602k | `entredostierras-hroesdelsilencio` |
| 60s | Bread – Make It with You | **1970** | 1970 | 1970 | 1973 | 594k | `makeitwithyou-bread` |
| 60s | Tommy James & The Shondells – Crimson & Clover | **2007** | – | – | 2007 | 594k | `crimsonclover-tommyjamestheshondells` |
| 60s | Creedence Clearwater Revival – Who'll Stop The Rain | **1970** | 1970 | 1970 | 2011 | 591k | `whollstoptherain-creedenceclearwaterrevival` |
| 60s | George Benson – On Broadway | **1978** | 1978 | 1977 | 2009 | 571k | `onbroadway-georgebenson` |
| 60s | Stevie Ray Vaughan & Double Trouble – Pride and Joy | **1983** | – | 1983 | 2013 | 565k | `prideandjoy-stevierayvaughandoubletrouble` |
| 60s | Elvis Presley – All Shook Up | **1970** | 1970 | 1957 | 2004 | 565k | `allshookup-elvispresley` |
| 60s | Eagles – Hotel California | **1976** | 1976 | 1976 | 2017 | 563k | `hotelcalifornia-eagles` |
| 60s | Héroes del Silencio – Maldito duende | **1990** | 1990 | 1990 | 2006 | 563k | `malditoduende-hroesdelsilencio` |
| 60s | Muddy Waters – I'm Your Hoochie Coochie Man | **1954** | 1954 | 1954 | 2004 | 558k | `imyourhoochiecoochieman-muddywaters` |
| 60s | Carole King – I Feel the Earth Move | **1971** | 1971 | 1971 | 1971 | 544k | `ifeeltheearthmove-caroleking` |
| 60s | Journey – Wheel in the Sky | **1978** | 1978 | 1978 | 1988 | 535k | `wheelinthesky-journey` |
| 60s | Rick James – Super Freak | **1981** | 1981 | 1981 | 2018 | 532k | `superfreak-rickjames` |
| 60s | Eddie Cochran – Summertime Blues | **1958** | 1958 | 1958 | 2004 | 530k | `summertimeblues-eddiecochran` |
| 60s | Champs – Tequila | **1973** | 1973 | 1958 | 2006 | 527k | `tequila-champs` |
| 60s | El Tri – Las piedras rodantes | **1994** | 1994 | 1996 | 2017 | 511k | `laspiedrasrodantes-eltri` |
| 60s | The Coasters – Tutti Frutti / Honeycomb / Multiplication / Peppermint Twist / What I Say / Roll over Beethoven / Oh, Lonesome Me / Wake up Little | **2014** | – | – | 2014 | 500k | `tuttifruttihoneycombmultiplicationpepperminttwistwhatisayrolloverbeethovenohlonesomemewakeuplittle-thecoasters` |
| 60s | Héroes del Silencio – La chispa adecuada (Bendecida 3) | **1995** | 1995 | 1995 | 2006 | 496k | `lachispaadecuada-hroesdelsilencio` |
| 60s | Buddy Holly – Everyday | **1957** | 1957 | 1957 | 2004 | 487k | `everyday-buddyholly` |
| 60s | Paul Anka – Put Your Head On My Shoulder | **1959** | 1959 | 1959 | 1997 | 462k | `putyourheadonmyshoulder-paulanka` |
| 60s | The Spinners – Could It Be I'm Falling in Love | **1972** | 1972 | 1972 | 1973 | 457k | `coulditbeimfallinginlove-thespinners` |
| 60s | Chubby Checker – The Twist | **2006** | 2007 | – | 2006 | 455k | `thetwist-chubbychecker` |
| 60s | Elvis Presley – Blue Moon / Lucille / Cathy's Clown / Sweet Nothings / The Loco Motion / Stupid Cupid / Little Sister / When You Ask About Love / | **2014** | – | – | 2014 | 446k | `bluemoonlucillecathysclownsweetnothingsthelocomotionstupidcupidlittlesisterwhenyouaskaboutlove-elvispresley` |
| 60s | Betty Everett – It's In The Kiss (The Shoop Shoop Song) | **2010** | 2010 | 1957 | 2010 | 438k | `itsinthekiss-bettyeverett` |
| 60s | George Benson – Turn Your Love Around | **1981** | 1981 | 1980 | 2009 | 436k | `turnyourlovearound-georgebenson` |
| 60s | The Police – Roxanne | **1978** | 1978 | 1978 | 2019 | 433k | `roxanne-thepolice` |
| 60s | Johnny Nash – I Can See Clearly Now | **1972** | 1972 | 1972 | 2006 | 422k | `icanseeclearlynow-johnnynash` |
| 60s | Aerosmith – Dude (Looks Like A Lady) | **1987** | 1987 | 1987 | 2007 | 410k | `dude-aerosmith` |
| 60s | Al Jarreau – We're in This Love Together | **1981** | 1981 | 1981 | 2008 | 405k | `wereinthislovetogether-aljarreau` |
| 60s | Curtis Mayfield – Freddie's Dead | **1972** | 1972 | 1972 | 2009 | 392k | `freddiesdead-curtismayfield` |
| 60s | Edwin Starr – War | **1970** | 1970 | 1970 | 2006 | 391k | `war-edwinstarr` |
| 60s | The Temptations – Papa Was A Rollin' Stone | **1972** | 1972 | 1972 | 2007 | 383k | `papawasarollinstone-thetemptations` |
| 60s | George Harrison – Give Me Love (Give Me Peace on Earth) | **1973** | 1973 | 1973 | 2026 | 381k | `givemelove-georgeharrison` |
| 60s | Marvin Gaye – What's Going On | **1971** | 1971 | 1971 | 2006 | 381k | `whatsgoingon-marvingaye` |
| 60s | Eagles – New Kid in Town | **1976** | 1976 | 1976 | 2011 | 373k | `newkidintown-eagles` |
| 60s | Andrew Gold – Thank You for Being a Friend | **1978** | 1978 | 1975 | 1997 | 367k | `thankyouforbeingafriend-andrewgold` |
| 60s | Four Tops – Loco in Acapulco | **1988** | 1988 | 1988 | 2007 | 362k | `locoinacapulco-fourtops` |
| 60s | Van Morrison – Into the Mystic | **1970** | 1970 | 1970 | 2013 | 357k | `intothemystic-vanmorrison` |
| 60s | Bill Haley & His Comets – Shake, Rattle And Roll | **1948** | – | 1948 | 2008 | 351k | `shakerattleandroll-billhaleyhiscomets` |
| 60s | The Rolling Stones – Wild Horses | **1971** | 1971 | 1971 | 2009 | 343k | `wildhorses-therollingstones` |
| 60s | Frankie Lymon & The Teenagers – Why Do Fools Fall in Love | **1956** | – | 1956 | 1999 | 340k | `whydofoolsfallinlove-frankielymontheteenagers` |
| 60s | Curtis Mayfield – Pusherman | **1972** | 1972 | 1972 | 2009 | 332k | `pusherman-curtismayfield` |
| 60s | James Brown – Get Up I Feel Like Being A Sex Machine | **1970** | 1970 | 2002 | 2007 | 331k | `getupifeellikebeingasexmachine-jamesbrown` |
| 60s | The Isley Brothers – That Lady, Pts. 1 & 2 | **1971** | – | 1971 | 2004 | 328k | `thatladypts12-theisleybrothers` |
| 60s | Bill Withers – Lean on Me | **1972** | 1972 | 1972 | 2005 | 322k | `leanonme-billwithers` |
| 60s | That'll Be The Day – Buddy Holly And The Crickets | **2008** | – | – | 2008 | 317k | `buddyhollyandthecrickets-thatllbetheday` |
| 60s | The Hollies – Long Cool Woman | **1971** | 1971 | – | 2008 | 308k | `longcoolwoman-thehollies` |
| 60s | The Runaways – Dead End Justice | **1976** | 1976 | 1976 | 2010 | 304k | `deadendjustice-therunaways` |
| 60s | The Five Satins – In The Still Of The Night | **1957** | 1957 | 1956 | 2010 | 303k | `inthestillofthenight-thefivesatins` |
| 60s | Frankie Valli & The Four Seasons – Who Loves You | **1975** | – | 1975 | 2003 | 299k | `wholovesyou-frankievallithefourseasons` |
| 60s | Paul Anka – Diana | **1958** | 1958 | 1957 | 2007 | 293k | `diana-paulanka` |
| 60s | Fats Domino – Blueberry Hill | **1956** | 1956 | 1956 | 2004 | 290k | `blueberryhill-fatsdomino` |
| 60s | The Dells – Oh, What a Nite | **1959** | 1959 | 1953 | 2016 | 283k | `ohwhatanite-thedells` |
| 60s | The Platters – Only You | **1955** | 1955 | 2001 | 2010 | 280k | `onlyyou-theplatters` |
| 60s | Little Milton – So Mean to Me | **1984** | 1984 | 1995 | 2015 | 278k | `someantome-littlemilton` |
| 60s | Funkadelic – Knee Deep | **1979** | 1979 | 2005 | 2000 | 273k | `kneedeep-funkadelic` |
| 60s | Frank Sinatra – I've Got You Under My Skin | **1956** | 1956 | 1956 | 2012 | 273k | `ivegotyouundermyskin-franksinatra` |
| 60s | The Runaways – You Drive Me Wild | **1976** | 1976 | 1976 | 2010 | 268k | `youdrivemewild-therunaways` |
| 60s | Maxine Brown – One In A Million | **1984** | 1984 | 2006 | 2020 | 268k | `oneinamillion-maxinebrown` |
| 60s | Ritchie Valens – La Bamba | **1958** | 1958 | 1958 | 2015 | 264k | `labamba-ritchievalens` |
| 60s | Van Halen – (Oh) Pretty Woman (2004 Remaster) | **2007** | – | – | 2007 | 247k | `prettywoman-vanhalen` |
| 60s | The Platters – The Great Pretender | **1955** | 1955 | 1955 | 2007 | 242k | `thegreatpretender-theplatters` |
| 60s | Zager & Evans – In the Year 2525 | **1993** | – | 1993 | 2004 | 242k | `intheyear2525-zagerevans` |
| 60s | The Hollies – The Air That I Breathe | **1974** | 1974 | 1974 | 1993 | 241k | `theairthatibreathe-thehollies` |
| 60s | Ike & Tina Turner – Nutbush City Limits | **1973** | – | 1973 | 2008 | 233k | `nutbushcitylimits-iketinaturner` |
| 60s | Smokey Robinson & The Miracles – The Tears Of A Clown | **1900** | – | 1900 | 2007 | 227k | `thetearsofaclown-smokeyrobinsonthemiracles` |
| 60s | Bobby Darin – Beyond the Sea | **1959** | 1959 | 1959 | 2014 | 222k | `beyondthesea-bobbydarin` |
| 60s | Slave – Slide | **1977** | 1977 | 1975 | 1996 | 220k | `slide-slave` |
| 60s | Bobby Vee – Take Good Care of My Baby | **1979** | 1979 | 1959 | 2018 | 217k | `takegoodcareofmybaby-bobbyvee` |
| 60s | Free – All Right Now | **1970** | 1970 | 1970 | 2008 | 213k | `allrightnow-free` |
| 60s | Small Faces – Sha La La Lee | **1989** | 1989 | – | 2015 | 210k | `shalalalee-smallfaces` |
| 60s | Bill Haley & His Comets – Rock Around The Clock | **1948** | – | 1948 | 2007 | 186k | `rockaroundtheclock-billhaleyhiscomets` |
| 60s | Elvis Presley – Shake, Rattle And Roll | **1956** | 1956 | 1956 | 2010 | 184k | `shakerattleandroll-elvispresley` |
| 60s | Chic – Good Times | **1979** | 1979 | 1979 | 2013 | 180k | `goodtimes-chic` |
| 60s | The Chordettes – Mr. Sandman | **1950** | 1950 | 1954 | 2009 | 170k | `mrsandman-thechordettes` |
| 60s | Eddie Kendricks – Papa Was a Rollin' Stone | **2007** | – | 2007 | 2014 | 160k | `papawasarollinstone-eddiekendricks` |
| 60s | Evelyn "champagne" King – Shame | **1977** | 1977 | 1900 | 2015 | 156k | `shame-evelynchampagneking` |
| 60s | Eddie Cochran – C’Mon Everybody | **1958** | 1958 | 1958 | 2004 | 151k | `cmoneverybody-eddiecochran` |
| 60s | Shocking Blue – Never Marry A Railroad Man | **1970** | 1970 | 1970 | 2011 | 148k | `nevermarryarailroadman-shockingblue` |
| 60s | Robin Lamont – Day by Day | **1971** | 1971 | 1971 | 1995 | 144k | `daybyday-robinlamont` |
| 60s | Aretha Franklin – Call Me | **1970** | 1970 | 1970 | 1994 | 139k | `callme-arethafranklin` |
| 60s | Chuck Berry – Roll Over Beethoven | **1956** | 1956 | 1956 | 2010 | 137k | `rolloverbeethoven-chuckberry` |
| 60s | Teddy Pendergrass – Come Go with Me | **1979** | 1979 | 1956 | 1979 | 113k | `comegowithme-teddypendergrass` |
| 60s | Elvis Presley – (It's A) Long Lonely Highway (Digitally Remastered) | **1992** | – | 1992 | 1993 | 111k | `longlonelyhighway-elvispresley` |
| 60s | The Big Bopper – Chantilly Lace | **1973** | 1973 | 1958 | 2016 | 109k | `chantillylace-thebigbopper` |
| 60s | Elvis Presley – Hey Jude | **1972** | 1972 | 1972 | 1993 | 103k | `heyjude-elvispresley` |
| 60s | Middle of the Road – Chirpy Chirpy Cheep Cheep | **1971** | 1971 | 1970 | 2004 | 102k | `chirpychirpycheepcheep-middleoftheroad` |
| 60s | The Drifters – Stand by me | **1987** | 1987 | 2006 | 2008 | 100k | `standbyme-thedrifters` |
| 60s | Ruth Brown – Wild Wild Young Men | **1953** | 1953 | 1953 | 2005 | 97k | `wildwildyoungmen-ruthbrown` |
| 60s | The Runaways – I Love Playin' With Fire | **1977** | 1977 | 1977 | 2010 | 97k | `iloveplayinwithfire-therunaways` |
| 60s | The Runaways – Queens Of Noise | **1977** | 1977 | 1977 | 2010 | 95k | `queensofnoise-therunaways` |
| 60s | Elvis Presley – Beyond The Reef | **1980** | 1980 | 2016 | 1993 | 94k | `beyondthereef-elvispresley` |
| 60s | Elvis Presley – I'll Be There | **1970** | 1970 | 1970 | 1993 | 92k | `illbethere-elvispresley` |
| 60s | Mickey & Sylvia – Love Is Strange | **1955** | – | 1955 | 2012 | 90k | `loveisstrange-mickeysylvia` |
| 60s | The Everly Brothers – Wake up Little Susie | **1957** | 1957 | 1957 | 2013 | 81k | `wakeuplittlesusie-theeverlybrothers` |
| 60s | Buddy Holly – Baby I Don't Care | **1958** | 1958 | 2011 | 2009 | 76k | `babyidontcare-buddyholly` |
| 60s | Chuck Berry – Johnny Be Good | **2002** | 2002 | 2001 | 2010 | 76k | `johnnybegood-chuckberry` |
| 60s | The New Seekers – I'd Like to Teach the World to Sing | **1971** | 1971 | – | 2010 | 75k | `idliketoteachtheworldtosing-thenewseekers` |
| 60s | Mungo Jerry – In the Summertime | **1970** | 1970 | 1970 | 2009 | 73k | `inthesummertime-mungojerry` |
| 60s | Elvis Presley – Hi-Heel Sneakers | **1973** | 1973 | 1992 | 1993 | 72k | `hiheelsneakers-elvispresley` |
| 60s | Elvis Presley – This Time / I Can't Stop Loving You | **1992** | 2016 | 1992 | 1993 | 66k | `thistimeicantstoplovingyou-elvispresley` |
| 60s | Elvis Presley – My Little Friend | **1970** | 1970 | 1970 | 1993 | 62k | `mylittlefriend-elvispresley` |
| 60s | Elvis Presley – Witchcraft / Love Me Tender | **1992** | – | 1992 | 1993 | 62k | `witchcraftlovemetender-elvispresley` |
| 60s | Neil Sedaka – Oh Carol | **1959** | 1959 | 1959 | 2014 | 59k | `ohcarol-neilsedaka` |
| 60s | The Fortunes – Here Comes That Rainy Day Feeling Again | **1985** | 1985 | 1971 | 2013 | 55k | `herecomesthatrainydayfeelingagain-thefortunes` |
| 60s | Elton John – Travelin’ Band | **1994** | 1994 | – | 2015 | 46k | `travelinband-eltonjohn` |
| 60s | Elvis Presley – Don't Be Cruel | **1956** | 1956 | 1956 | 2007 | 45k | `dontbecruel-elvispresley` |
| 60s | Bobby Day – Rockin' Robin | **1958** | 1958 | 1957 | 2011 | 45k | `rockinrobin-bobbyday` |
| 60s | The Manhattans – Shining Star | **1980** | 1980 | 1975 | 2001 | 42k | `shiningstar-themanhattans` |
| 60s | Buddy Knox – Party Doll | **1957** | 1957 | 1956 | 2014 | 39k | `partydoll-buddyknox` |
| 60s | Jan & Dean – The Little Old Lady | **2010** | – | – | 2010 | 37k | `thelittleoldlady-jandean` |
| 60s | Shirley Bassey – Day by Day | **1972** | 1972 | 1972 | 2000 | 33k | `daybyday-shirleybassey` |
| 60s | Elvis Presley – Long Tall Sally | **1956** | 1956 | 1956 | 2012 | 30k | `longtallsally-elvispresley` |
| 60s | Rick Nelson – Don't Leave Me | **1974** | 1974 | – | 2015 | 27k | `dontleaveme-ricknelson` |
| 60s | Sha Na Na – Na Na Hey Hey Kiss Him Goodbye | **2009** | 2009 | 1970 | 2009 | 21k | `nanaheyheykisshimgoodbye-shanana` |
| 60s | Friday Night At The Movies – What I Like About You (From "Surf's Up") | **2014** | – | – | 2014 | 2k | `whatilikeaboutyou-fridaynightatthemovies` |

## 70s — all sources agree it's outside the decade (739)

| Genre | Song | Year | MB | iTunes | Deezer | Rank | Key |
|---|---|---|---|---|---|---|---|
| 70s | Simon & Garfunkel – Mrs. Robinson | **1968** | – | 1968 | 2002 | 798k | `mrsrobinson-simongarfunkel` |
| 70s | The Rolling Stones – (I Can't Get No) Satisfaction (Mono) | **1965** | 2022 | 1965 | 2011 | 788k | `satisfaction-therollingstones` |
| 70s | Robin Schulz – Alane | **2020** | 2020 | 2020 | 2020 | 675k | `alane-robinschulz` |
| 70s | ABBA – Happy New Year | **1980** | 1980 | 1980 | 2001 | 675k | `happynewyear-abba` |
| 70s | Depeche Mode – Strangelove | **1987** | 1987 | 1987 | 2006 | 675k | `strangelove-depechemode` |
| 70s | Doja Cat – Won't Bite (feat. Smino) | **2019** | – | 2019 | 2019 | 675k | `wontbite-dojacat` |
| 70s | Lionel Richie – Endless Love (From "The Endless Love" Soundtrack) | **1981** | 2010 | 1981 | 2007 | 673k | `endlesslove-lionelrichie` |
| 70s | Daddy Yankee – Dura | **2018** | 2018 | 2018 | 2018 | 673k | `dura-daddyyankee` |
| 70s | Michael Jackson – Dangerous | **1991** | 1991 | 1991 | 2001 | 671k | `dangerous-michaeljackson` |
| 70s | Montell Jordan – Get It On Tonite | **1999** | 1999 | 1999 | 2015 | 670k | `getitontonite-montelljordan` |
| 70s | Robert Tepper – No Easy Way Out (From "Rocky IV" Soundtrack) | **2006** | 2006 | – | 2006 | 669k | `noeasywayout-roberttepper` |
| 70s | Michael Jackson – P.Y.T. (Pretty Young Thing) | **1982** | 1982 | 1982 | 2008 | 669k | `pyt-michaeljackson` |
| 70s | UB40 – I Got You Babe | **1985** | 1985 | 1965 | 2003 | 668k | `igotyoubabe-ub40` |
| 70s | UB40 – (I Can't Help) Falling In Love With You | **1993** | 1993 | 1993 | 2003 | 666k | `fallinginlovewithyou-ub40` |
| 70s | Stevie Wonder – Happy Birthday | **1980** | 1980 | 1980 | 2018 | 666k | `happybirthday-steviewonder` |
| 70s | Quincy Jones – Ai No Corrida | **1981** | 1981 | 1981 | 2018 | 663k | `ainocorrida-quincyjones` |
| 70s | 50 Cent – Outta Control | **2005** | 2005 | 2005 | 2017 | 661k | `outtacontrol-50cent` |
| 70s | Nicky Jam – El Amante | **2017** | 2017 | 2012 | 2017 | 660k | `elamante-nickyjam` |
| 70s | Ph.d. – I Won't Let You Down | **1981** | 1981 | 1996 | 1981 | 660k | `iwontletyoudown-phd` |
| 70s | BUNT. – Clouds | **2023** | 2023 | 2023 | 2023 | 656k | `clouds-bunt` |
| 70s | Bob Marley & The Wailers – Bad Card | **1980** | – | 1980 | 2001 | 654k | `badcard-bobmarleythewailers` |
| 70s | Timbaland – Morning After Dark (Featuring Nelly Furtado & SoShy) | **2009** | – | 2009 | 2009 | 653k | `morningafterdark-timbaland` |
| 70s | Dionne Warwick – Heartbreaker | **1983** | 1983 | 1982 | 2006 | 652k | `heartbreaker-dionnewarwick` |
| 70s | Aneka – Japanese Boy | **1981** | 1981 | 1981 | 2008 | 651k | `japaneseboy-aneka` |
| 70s | Lasgo – Something | **1999** | 1999 | 2001 | 2011 | 651k | `something-lasgo` |
| 70s | Talk Talk – Life's What You Make It | **1986** | 1986 | 1985 | 2003 | 647k | `lifeswhatyoumakeit-talktalk` |
| 70s | Rod Stewart – Young Turks | **1981** | 1981 | 1981 | 2008 | 645k | `youngturks-rodstewart` |
| 70s | Whitney Houston – I'm Every Woman | **1992** | 1992 | 1992 | 1992 | 642k | `imeverywoman-whitneyhouston` |
| 70s | Kim Wilde – You Came | **1988** | 1988 | 1981 | 2013 | 638k | `youcame-kimwilde` |
| 70s | Kwabs – Walk | **2014** | 2014 | 2014 | 2014 | 634k | `walk-kwabs` |
| 70s | Ozuna – Caramelo | **2020** | 2020 | 2020 | 2020 | 633k | `caramelo-ozuna` |
| 70s | Meat Loaf – I'd Do Anything For Love (But I Won't Do That) | **1993** | 1993 | 1993 | 2006 | 632k | `iddoanythingforlove-meatloaf` |
| 70s | Bruce Springsteen – Glory Days | **1984** | 1984 | 1984 | 1984 | 632k | `glorydays-brucespringsteen` |
| 70s | Sam Cooke – (What A) Wonderful World | **1995** | 1995 | 1960 | 2012 | 632k | `wonderfulworld-samcooke` |
| 70s | Nelly Furtado – Maneater | **2006** | 2006 | 2006 | 2007 | 631k | `maneater-nellyfurtado` |
| 70s | ABBA – Super Trouper | **1980** | 1980 | 1980 | 2014 | 631k | `supertrouper-abba` |
| 70s | Silent Circle – Touch in the Night | **1985** | 1985 | 1986 | 2011 | 628k | `touchinthenight-silentcircle` |
| 70s | Lana Del Rey – Henry, come on | **2025** | 2025 | 2025 | 2025 | 627k | `henrycomeon-lanadelrey` |
| 70s | Kanye West – Dark Fantasy | **2010** | 2010 | 2010 | 2010 | 627k | `darkfantasy-kanyewest` |
| 70s | ABBA – Don't Shut Me Down | **2021** | 2021 | 2021 | 2021 | 626k | `dontshutmedown-abba` |
| 70s | Sash! – Encore Une Fois | **1996** | 1996 | 1996 | 2016 | 625k | `encoreunefois-sash` |
| 70s | Kate Bush – This Woman's Work | **1988** | 1988 | 1989 | 1989 | 622k | `thiswomanswork-katebush` |
| 70s | Cappella – U Got 2 Let The Music | **1993** | 1993 | 1993 | 2009 | 618k | `ugot2letthemusic-cappella` |
| 70s | Mr. Mister – Broken Wings | **1985** | 1985 | 1985 | 1985 | 612k | `brokenwings-mrmister` |
| 70s | John Waite – Missing You | **1984** | 1984 | 1984 | 2009 | 612k | `missingyou-johnwaite` |
| 70s | Daryl Hall & John Oates – Rich Girl | **1962** | – | 1962 | 2006 | 610k | `richgirl-darylhalljohnoates` |
| 70s | Beastie Boys – Fight For Your Right | **1986** | 1986 | 1986 | 1995 | 610k | `fightforyourright-beastieboys` |
| 70s | Bee Gees – You Win Again | **1987** | 1987 | 1987 | 2017 | 609k | `youwinagain-beegees` |
| 70s | Peter Gabriel – In Your Eyes | **1986** | 1986 | 1986 | 2018 | 608k | `inyoureyes-petergabriel` |
| 70s | Daddy Yankee – Pasarela | **2012** | 2012 | 2012 | 2012 | 607k | `pasarela-daddyyankee` |
| 70s | David Guetta – Cry Baby | **2024** | 2024 | 2024 | 2024 | 606k | `crybaby-davidguetta` |
| 70s | Michael Jackson – Dirty Diana | **1987** | 1987 | 1987 | 2012 | 605k | `dirtydiana-michaeljackson` |
| 70s | R. Kelly – If I Could Turn Back the Hands of Time | **1998** | 1998 | 1998 | 1998 | 604k | `ificouldturnbackthehandsoftime-rkelly` |
| 70s | Kate Bush – Hounds Of Love | **1985** | 1985 | 1985 | 1985 | 601k | `houndsoflove-katebush` |
| 70s | Bob Marley & The Wailers – Coming In From The Cold | **1980** | – | 1980 | 2001 | 601k | `cominginfromthecold-bobmarleythewailers` |
| 70s | Pretenders – Back on the Chain Gang | **1982** | 1982 | 1982 | 2007 | 598k | `backonthechaingang-pretenders` |
| 70s | Pat Benatar – Hit Me With Your Best Shot | **1980** | 1980 | 1980 | 2000 | 597k | `hitmewithyourbestshot-patbenatar` |
| 70s | Daddy Yankee – Lovumba | **2011** | 2011 | 2011 | 2012 | 596k | `lovumba-daddyyankee` |
| 70s | Aqua – Doctor Jones | **1997** | 1997 | 1997 | 1997 | 596k | `doctorjones-aqua` |
| 70s | OMC – How Bizarre | **1995** | 1995 | 1995 | 2003 | 594k | `howbizarre-omc` |
| 70s | Fine Young Cannibals – She Drives Me Crazy | **1988** | 1988 | 1985 | 1988 | 593k | `shedrivesmecrazy-fineyoungcannibals` |
| 70s | The Waterboys – The Whole of the Moon | **1985** | 1985 | 1985 | 1985 | 591k | `thewholeofthemoon-thewaterboys` |
| 70s | Genesis – Land of Confusion | **1986** | 1986 | 1986 | 2005 | 590k | `landofconfusion-genesis` |
| 70s | The Cure – The Walk | **1984** | 1984 | 1980 | 2001 | 587k | `thewalk-thecure` |
| 70s | Pretenders – 2000 Miles | **1983** | 1983 | 1980 | 2007 | 587k | `2000miles-pretenders` |
| 70s | Bebe Rexha – One in a Million | **2023** | 2023 | 2023 | 2023 | 584k | `oneinamillion-beberexha` |
| 70s | Martika – Love...Thy Will Be Done | **1991** | 1991 | 1991 | 2004 | 581k | `lovethywillbedone-martika` |
| 70s | KC & The Sunshine Band – Give It Up | **1982** | – | 1982 | 2007 | 581k | `giveitup-kcthesunshineband` |
| 70s | Boy George – Everything I Own | **1987** | 1987 | 1987 | 2003 | 580k | `everythingiown-boygeorge` |
| 70s | Fleetwood Mac – Big Love | **1987** | 1987 | 1987 | 1988 | 580k | `biglove-fleetwoodmac` |
| 70s | John Parr – St. Elmos Fire (Man in Motion) | **1985** | 1985 | 1985 | 1985 | 580k | `stelmosfire-johnparr` |
| 70s | Peter Fox – Schüttel deinen Speck | **2008** | 2008 | 2025 | 2008 | 579k | `schtteldeinenspeck-peterfox` |
| 70s | Galantis – Peanut Butter Jelly | **2015** | 2015 | 2015 | 2015 | 577k | `peanutbutterjelly-galantis` |
| 70s | M People – Moving on Up | **1993** | 1993 | 1991 | 2005 | 577k | `movingonup-mpeople` |
| 70s | Alcazar – Crying at the Discoteque | **2000** | 2000 | 2000 | 2015 | 576k | `cryingatthediscoteque-alcazar` |
| 70s | Eurythmics – Sexcrime (Nineteen Eighty-Four) | **1984** | 1984 | – | 2007 | 576k | `sexcrime-eurythmics` |
| 70s | Jim Diamond – I Should Have Known Better | **1985** | 1985 | 1980 | 2010 | 576k | `ishouldhaveknownbetter-jimdiamond` |
| 70s | Heinz Rudolf Kunze – Dein ist mein ganzes Herz | **1985** | 1985 | 2012 | 1986 | 575k | `deinistmeinganzesherz-heinzrudolfkunze` |
| 70s | Matt Bianco – More Than I Can Bear | **1984** | 1984 | 1984 | 1990 | 575k | `morethanicanbear-mattbianco` |
| 70s | The J. Geils Band – Centerfold | **1981** | 1981 | 1981 | 1989 | 572k | `centerfold-thejgeilsband` |
| 70s | Serge Gainsbourg – Je t'aime moi non plus | **1969** | 1969 | 1969 | 2016 | 572k | `jetaimemoinonplus-sergegainsbourg` |
| 70s | Black Eyed Peas – I Gotta Feeling | **2008** | 2008 | 2009 | 2009 | 570k | `igottafeeling-blackeyedpeas` |
| 70s | Marshmello – Esta Vida | **2023** | 2023 | 2023 | 2023 | 570k | `estavida-marshmello` |
| 70s | Madonna – Give It 2 Me | **2008** | 2008 | 2008 | 2008 | 570k | `giveit2me-madonna` |
| 70s | Jason Derulo – Coño | **2020** | 2020 | – | 2020 | 569k | `coo-jasonderulo` |
| 70s | Michael Jackson – Human Nature | **1982** | 1982 | 1982 | 2008 | 569k | `humannature-michaeljackson` |
| 70s | Sting – If You Love Somebody Set Them Free | **1985** | 1985 | 1985 | 1998 | 569k | `ifyoulovesomebodysetthemfree-sting` |
| 70s | Sia – Saved My Life | **2020** | 2020 | 2020 | 2020 | 566k | `savedmylife-sia` |
| 70s | Alok – Work With My Love | **2023** | 2023 | 2023 | 2023 | 563k | `workwithmylove-alok` |
| 70s | Imagination – Music And Lights | **1982** | 1982 | 1982 | 2008 | 562k | `musicandlights-imagination` |
| 70s | Daddy Yankee – La Rompe Corazones | **2017** | 2017 | 1981 | 2017 | 562k | `larompecorazones-daddyyankee` |
| 70s | BBE – Seven Days and One Week | **1996** | 1996 | 1996 | 2012 | 561k | `sevendaysandoneweek-bbe` |
| 70s | Camilo – Tutu | **2019** | 2019 | 1986 | 2019 | 558k | `tutu-camilo` |
| 70s | Madonna – Into the Groove | **1984** | 1984 | 1984 | 1990 | 555k | `intothegroove-madonna` |
| 70s | The Police – Don't Stand So Close To Me | **1980** | 1980 | 1980 | 2019 | 554k | `dontstandsoclosetome-thepolice` |
| 70s | 2 Unlimited – Tribal Dance | **1993** | 1993 | 1993 | 1993 | 553k | `tribaldance-2unlimited` |
| 70s | Soft Cell – Tainted Love | **1981** | 1981 | 1981 | 2002 | 550k | `taintedlove-softcell` |
| 70s | Evelyn Thomas – High Energy | **1984** | 1984 | 1980 | 2013 | 550k | `highenergy-evelynthomas` |
| 70s | Michael Jackson – Speechless | **2001** | 2001 | 2001 | 2001 | 550k | `speechless-michaeljackson` |
| 70s | Real Life – Send Me An Angel | **1983** | 1983 | 1983 | 1983 | 549k | `sendmeanangel-reallife` |
| 70s | Olivia Newton-John – Xanadu | **1980** | 1980 | 1980 | 1980 | 547k | `xanadu-olivianewtonjohn` |
| 70s | Prince – 1999 | **1982** | 1982 | 1982 | 1982 | 547k | `1999-prince` |
| 70s | Van Halen – Why Can't This Be Love | **1986** | 1986 | 1986 | 1986 | 546k | `whycantthisbelove-vanhalen` |
| 70s | Doja Cat – Cyber Sex | **2019** | 2019 | 2003 | 2019 | 545k | `cybersex-dojacat` |
| 70s | Cock Robin – Thought You Were on My Side | **1985** | 1985 | 1985 | 2000 | 545k | `thoughtyouwereonmyside-cockrobin` |
| 70s | INNA – 10 Minutes | **2009** | 2009 | 2010 | 2010 | 545k | `10minutes-inna` |
| 70s | Juli – Geile Zeit | **2004** | 2004 | 2004 | 2016 | 544k | `geilezeit-juli` |
| 70s | Prince – When Doves Cry | **1984** | 1984 | 1984 | 2017 | 542k | `whendovescry-prince` |
| 70s | Madonna – Like a Prayer | **1988** | 1988 | 1985 | 1990 | 542k | `likeaprayer-madonna` |
| 70s | Bryan Ferry – Kiss And Tell | **1987** | 1987 | 1987 | 2005 | 541k | `kissandtell-bryanferry` |
| 70s | UB40 – Kingston Town | **1989** | 1989 | 1989 | 2003 | 540k | `kingstontown-ub40` |
| 70s | John Travolta – We Go Together (From “Grease”) | **2019** | – | – | 2019 | 538k | `wegotogether-johntravolta` |
| 70s | Selena Gomez – Feel Me | **2020** | 2020 | 2020 | 2020 | 538k | `feelme-selenagomez` |
| 70s | Ed Sheeran – Afire Love | **2014** | 2014 | 2014 | 2014 | 537k | `afirelove-edsheeran` |
| 70s | Depeche Mode – Everything Counts | **1983** | 1983 | 1983 | 1983 | 535k | `everythingcounts-depechemode` |
| 70s | Metal up your Brass – Dream On | **2022** | – | 2022 | 2022 | 535k | `dreamon-metalupyourbrass` |
| 70s | David Bowie – Blue Jean | **1984** | 1984 | 1984 | 2018 | 534k | `bluejean-davidbowie` |
| 70s | Sylver – Turn the Tide | **1999** | 1999 | 2001 | 2001 | 532k | `turnthetide-sylver` |
| 70s | Bruce Springsteen – I'm Goin' Down | **1984** | 1984 | 1984 | 1984 | 531k | `imgoindown-brucespringsteen` |
| 70s | Bruce Springsteen – Cover Me | **1984** | 1984 | 1984 | 1984 | 528k | `coverme-brucespringsteen` |
| 70s | Talking Heads – This Must Be the Place | **1983** | 1983 | 2017 | 1983 | 527k | `thismustbetheplace-talkingheads` |
| 70s | Caro Emerald – A Night Like This | **2009** | 2009 | 2009 | 2010 | 527k | `anightlikethis-caroemerald` |
| 70s | Bob Marley & The Wailers – Zion Train | **1980** | – | 1980 | 2001 | 526k | `ziontrain-bobmarleythewailers` |
| 70s | Culcha Candela – Hamma! Single Edit | **2007** | 2007 | – | 2007 | 524k | `hammasingleedit-culchacandela` |
| 70s | Prince – Little Red Corvette | **1982** | 1982 | 1982 | 1982 | 523k | `littleredcorvette-prince` |
| 70s | Simply Red – Fairground | **1995** | 1995 | 1995 | 2012 | 523k | `fairground-simplyred` |
| 70s | Ed Sheeran – Camera | **2025** | 2025 | 2025 | 2025 | 523k | `camera-edsheeran` |
| 70s | Michael Jackson – Man in the Mirror | **1987** | 1987 | 1987 | 2003 | 521k | `maninthemirror-michaeljackson` |
| 70s | Bob Marley & The Wailers – Baby We've Got A Date | **2001** | – | – | 2001 | 519k | `babywevegotadate-bobmarleythewailers` |
| 70s | Flume – Holdin On | **2012** | 2012 | 2002 | 2012 | 517k | `holdinon-flume` |
| 70s | Kontra K – Geboren um zu leben | **2025** | 2025 | 2025 | 2025 | 516k | `geborenumzuleben-kontrak` |
| 70s | Marshmello – Save My Love | **2025** | 2025 | 2025 | 2025 | 516k | `savemylove-marshmello` |
| 70s | Mike Oldfield – Foreign Affair | **1983** | 1983 | 1983 | 2013 | 516k | `foreignaffair-mikeoldfield` |
| 70s | Madonna – La Isla Bonita | **1986** | 1986 | 1986 | 1990 | 514k | `laislabonita-madonna` |
| 70s | Flo Rida – Turn Around (5,4,3,2,1) | **2010** | – | 2010 | 2010 | 514k | `turnaround-florida` |
| 70s | Salt-N-Pepa – Let's Talk About Sex | **1990** | 1990 | 1990 | 2015 | 513k | `letstalkaboutsex-saltnpepa` |
| 70s | Sia – Together | **2020** | 2020 | 2013 | 2020 | 513k | `together-sia` |
| 70s | Orchestral Manoeuvres in the Dark – If You Leave | **1986** | 1986 | 1986 | 2003 | 513k | `ifyouleave-orchestralmanoeuvresinthedark` |
| 70s | Cameo – Candy | **1986** | 1986 | 1985 | 2008 | 511k | `candy-cameo` |
| 70s | Ed Sheeran – Old Phone | **2025** | 2025 | 2025 | 2025 | 510k | `oldphone-edsheeran` |
| 70s | Van Halen – Dreams | **1986** | 1986 | 1986 | 1996 | 509k | `dreams-vanhalen` |
| 70s | Lady Gaga – Free Woman | **2020** | 2020 | 2020 | 2020 | 509k | `freewoman-ladygaga` |
| 70s | Billy Ocean – Get Outta My Dreams, Get Into My Car | **1988** | 1988 | 1988 | 2010 | 508k | `getouttamydreamsgetintomycar-billyocean` |
| 70s | Public Image Limited – This Is Not A Love Song | **2013** | 2013 | 1983 | 2018 | 507k | `thisisnotalovesong-publicimagelimited` |
| 70s | ABC – When Smokey Sings | **1987** | 1987 | 1987 | 2001 | 506k | `whensmokeysings-abc` |
| 70s | P!nk – Secrets | **2017** | 2017 | 2017 | 2017 | 506k | `secrets-pnk` |
| 70s | Clowns & Helden – Ich liebe dich | **1986** | – | 1986 | 1986 | 506k | `ichliebedich-clownshelden` |
| 70s | The Police – Invisible Sun | **1981** | 1981 | 1981 | 2007 | 506k | `invisiblesun-thepolice` |
| 70s | T. Rex – Hot Love (A Side) | **2012** | – | – | 2012 | 505k | `hotlove-trex` |
| 70s | Sheena Easton – For Your Eyes Only | **1981** | 1981 | 1981 | 1988 | 503k | `foryoureyesonly-sheenaeaston` |
| 70s | Yes – Owner of a Lonely Heart | **1983** | 1983 | 1983 | 1993 | 501k | `ownerofalonelyheart-yes` |
| 70s | Gary Numan – Are 'Friends' Electric? | **1980** | 1980 | 1981 | 2008 | 500k | `arefriendselectric-garynuman` |
| 70s | Trans-X – Living On Video | **1981** | 1981 | 1983 | 1983 | 500k | `livingonvideo-transx` |
| 70s | Purple Disco Machine – Wake Up! (feat. Kaleta) | **2022** | – | 2022 | 2022 | 497k | `wakeup-purplediscomachine` |
| 70s | Play-N-Skillz – Bésame | **2020** | 2020 | 2020 | 2020 | 494k | `bsame-playnskillz` |
| 70s | Alex Party – Don't Give Me Your Life | **1995** | 1995 | 1994 | 1995 | 494k | `dontgivemeyourlife-alexparty` |
| 70s | Milky Chance – Don't Let Me Down | **2020** | 2020 | 2019 | 2020 | 493k | `dontletmedown-milkychance` |
| 70s | Van Halen – Love Walks In | **1986** | 1986 | 1986 | 1986 | 493k | `lovewalksin-vanhalen` |
| 70s | Maren Morris – Kiss the Sky | **2024** | 2024 | 2006 | 2024 | 492k | `kissthesky-marenmorris` |
| 70s | UB40 – Don't Break My Heart | **1985** | 1985 | 1985 | 2003 | 491k | `dontbreakmyheart-ub40` |
| 70s | The Stranglers – Strange Little Girl | **1982** | 1982 | 1981 | 1989 | 491k | `strangelittlegirl-thestranglers` |
| 70s | Depeche Mode – People Are People | **1984** | 1984 | 1984 | 2006 | 490k | `peoplearepeople-depechemode` |
| 70s | David Bowie – Modern Love | **1983** | 1983 | 1983 | 2018 | 490k | `modernlove-davidbowie` |
| 70s | Lola Young – Walk On By | **2024** | 2024 | 2024 | 2024 | 489k | `walkonby-lolayoung` |
| 70s | Touch – The Sweetest Victory (From "Rocky IV" Soundtrack) | **2006** | 2006 | – | 2006 | 487k | `thesweetestvictory-touch` |
| 70s | Roger Hodgson – In Jeopardy | **1984** | 1984 | 1984 | 2006 | 485k | `injeopardy-rogerhodgson` |
| 70s | Sash! – Adelante | **1998** | 1998 | 1998 | 2016 | 483k | `adelante-sash` |
| 70s | Culture Club – Time (Clock Of The Heart) | **1982** | 1982 | 1982 | 2003 | 482k | `time-cultureclub` |
| 70s | Club Nouveau – Lean on Me | **1986** | 1986 | 1986 | 1986 | 480k | `leanonme-clubnouveau` |
| 70s | Stevie Wonder – I Just Called To Say I Love You | **1984** | 1984 | 1984 | 2018 | 479k | `ijustcalledtosayiloveyou-steviewonder` |
| 70s | Ski Aggu – Theater★ | **2023** | 2023 | 1980 | 2023 | 478k | `theater-skiaggu` |
| 70s | Bob Marley & The Wailers – Could You Be Loved | **1980** | – | 1980 | 2001 | 478k | `couldyoubeloved-bobmarleythewailers` |
| 70s | Electric Light Orchestra – All Over the World | **1980** | 1980 | 1980 | 1980 | 476k | `allovertheworld-electriclightorchestra` |
| 70s | Sade – Hang On to Your Love | **1984** | 1984 | 1984 | 2011 | 476k | `hangontoyourlove-sade` |
| 70s | Lynn Anderson – Rose Garden | **1968** | 1968 | 1969 | 2006 | 476k | `rosegarden-lynnanderson` |
| 70s | Daddy Yankee – El Amante | **2012** | 2012 | – | 2012 | 476k | `elamante-daddyyankee` |
| 70s | 99 Souls – The Girl Is Mine | **2015** | 2015 | 1982 | 2016 | 476k | `thegirlismine-99souls` |
| 70s | Def Leppard – Armageddon It | **1987** | 1987 | 1987 | 2018 | 475k | `armageddonit-defleppard` |
| 70s | Nickelback – Far Away | **2005** | 2005 | 2005 | 2013 | 473k | `faraway-nickelback` |
| 70s | Orchestral Manoeuvres in the Dark – So In Love | **1985** | 1985 | 1985 | 2003 | 472k | `soinlove-orchestralmanoeuvresinthedark` |
| 70s | Dagny – Somebody | **2020** | 2020 | 2020 | 2020 | 472k | `somebody-dagny` |
| 70s | Cascada – Pyromania | **2009** | 2009 | 2010 | 2012 | 472k | `pyromania-cascada` |
| 70s | Steve Perry – Oh Sherrie | **1984** | 1984 | 1984 | 1984 | 471k | `ohsherrie-steveperry` |
| 70s | The Police – Driven To Tears | **1980** | 1980 | 1980 | 2007 | 468k | `driventotears-thepolice` |
| 70s | Madonna – Miles Away | **2008** | 2008 | 2008 | 2008 | 467k | `milesaway-madonna` |
| 70s | Pino D'Angiò – Ma quale idea | **1980** | 1980 | 1981 | 1988 | 467k | `maqualeidea-pinodangi` |
| 70s | Lou Bega – Mambo No. 5 (A Little Bit Of...) | **1999** | 1999 | 1999 | 1999 | 466k | `mambono5-loubega` |
| 70s | Justin Timberlake – Chop Me Up (feat. Timbaland & Three-6 Mafia) | **2006** | – | 2006 | 2006 | 465k | `chopmeup-justintimberlake` |
| 70s | Simply Red – Come to My Aid | **1985** | 1985 | 1985 | 2008 | 463k | `cometomyaid-simplyred` |
| 70s | Roxy Music – Same Old Scene | **1980** | 1980 | 1980 | 2001 | 463k | `sameoldscene-roxymusic` |
| 70s | Vize – Paradise | **2020** | 2020 | 2020 | 2020 | 461k | `paradise-vize` |
| 70s | Alison Moyet – Invisible | **1984** | 1984 | 1984 | 2019 | 461k | `invisible-alisonmoyet` |
| 70s | Ed Sheeran – Runaway | **2014** | 2014 | 2014 | 2014 | 460k | `runaway-edsheeran` |
| 70s | Mike Oldfield – Man in the Rain | **1998** | 1998 | 1998 | 1998 | 460k | `manintherain-mikeoldfield` |
| 70s | Roger Hodgson – Lovers In The Wind | **1984** | 1984 | 1984 | 2006 | 458k | `loversinthewind-rogerhodgson` |
| 70s | Lionel Richie – Running With The Night | **1983** | 1983 | 1983 | 1992 | 458k | `runningwiththenight-lionelrichie` |
| 70s | Unheilig – Wunderschön | **2025** | 2025 | 2025 | 2025 | 457k | `wunderschn-unheilig` |
| 70s | Bob Seger & The Silver Bullet Band – Against The Wind | **1980** | – | 1980 | 2017 | 456k | `againstthewind-bobsegerthesilverbulletband` |
| 70s | UB40 – Food For Thought | **1980** | 1980 | 1980 | 2003 | 454k | `foodforthought-ub40` |
| 70s | Sade – Paradise | **1988** | 1988 | 1988 | 2011 | 451k | `paradise-sade` |
| 70s | Stevie Nicks – Stand Back | **1983** | 1983 | 1983 | 2007 | 449k | `standback-stevienicks` |
| 70s | Depeche Mode – Blasphemous Rumours | **1984** | 1984 | 1984 | 1984 | 446k | `blasphemousrumours-depechemode` |
| 70s | The Beatles – Help! | **1965** | 1965 | 1965 | 2015 | 446k | `help-thebeatles` |
| 70s | Michael Jackson – Who Is It | **1991** | 1991 | 1991 | 2005 | 445k | `whoisit-michaeljackson` |
| 70s | Alison Moyet – Love Resurrection | **1984** | 1984 | 1984 | 2010 | 445k | `loveresurrection-alisonmoyet` |
| 70s | Johnny Hates Jazz – I Don't Want To Be A Hero | **1987** | 1987 | 1987 | 2008 | 445k | `idontwanttobeahero-johnnyhatesjazz` |
| 70s | Frida – I Know There's Something Going On | **1982** | 1982 | 1982 | 2018 | 444k | `iknowtheressomethinggoingon-frida` |
| 70s | Nu Shooz – I Can't Wait | **1985** | 1985 | 1984 | 1986 | 442k | `icantwait-nushooz` |
| 70s | Depeche Mode – World In My Eyes | **1990** | 1990 | 1990 | 1998 | 442k | `worldinmyeyes-depechemode` |
| 70s | Brotherhood Of Man – Save Your Kisses For Me (Re-Recording) | **2001** | 2001 | 1990 | 2009 | 441k | `saveyourkissesforme-brotherhoodofman` |
| 70s | Ozuna – Mi Niña | **2020** | 2020 | 1997 | 2020 | 441k | `minia-ozuna` |
| 70s | Anne-Marie – To Be Young (feat. Doja Cat) | **2020** | – | – | 2020 | 439k | `tobeyoung-annemarie` |
| 70s | ABBA – I Still Have Faith In You | **2021** | 2021 | 2021 | 2021 | 436k | `istillhavefaithinyou-abba` |
| 70s | Kano – Another Life | **1983** | 1983 | 1983 | 2013 | 436k | `anotherlife-kano` |
| 70s | Rednex – The Spirit of the Hawk | **2000** | 2000 | – | 2000 | 436k | `thespiritofthehawk-rednex` |
| 70s | Taio Cruz – I Just Wanna Know | **2006** | 2006 | 1985 | 2008 | 435k | `ijustwannaknow-taiocruz` |
| 70s | Santana – Jingo | **1969** | 1969 | 1969 | 1969 | 433k | `jingo-santana` |
| 70s | Robin Schulz – eternal life (feat. OSWALD) | **2025** | – | – | 2025 | 432k | `eternallife-robinschulz` |
| 70s | The Police – When The World Is Running Down, You Make The Best Of What's Still Around | **1980** | 1980 | 1980 | 2019 | 431k | `whentheworldisrunningdownyoumakethebestofwhatsstillaround-thepolice` |
| 70s | Robin Gibb – Juliet | **1983** | 1983 | 1983 | 2026 | 431k | `juliet-robingibb` |
| 70s | Simply Red – The Right Thing | **1987** | 1987 | 1987 | 2008 | 431k | `therightthing-simplyred` |
| 70s | Paso Doble – Computerliebe (Die Module spielen verrückt) | **1984** | 1984 | 2007 | 2006 | 430k | `computerliebe-pasodoble` |
| 70s | Bananarama – Help! | **1987** | 1987 | 1984 | 1989 | 429k | `help-bananarama` |
| 70s | Twenty 4 Seven – Slave To The Music | **1993** | 1993 | 1993 | 2010 | 429k | `slavetothemusic-twenty4seven` |
| 70s | Roger Hodgson – Had A Dream (Sleeping With The Enemy) | **1984** | 1984 | 1984 | 2006 | 429k | `hadadream-rogerhodgson` |
| 70s | LL Cool J – I Need Love | **1987** | 1987 | 1987 | 1996 | 429k | `ineedlove-llcoolj` |
| 70s | Simple Minds – Promised You A Miracle | **1982** | 1982 | 1982 | 2016 | 428k | `promisedyouamiracle-simpleminds` |
| 70s | Godley & Creme – Cry | **1985** | – | 1985 | 2007 | 427k | `cry-godleycreme` |
| 70s | Phil Collins – Can't Stop Loving You | **2001** | 2001 | 2001 | 2002 | 427k | `cantstoplovingyou-philcollins` |
| 70s | Mick Jagger – Just Another Night | **1985** | 1985 | 1985 | 2019 | 421k | `justanothernight-mickjagger` |
| 70s | Talking Heads – Slippery People | **1983** | 1983 | 1983 | 2003 | 419k | `slipperypeople-talkingheads` |
| 70s | Culture Club – Victims | **1983** | 1983 | 1983 | 2003 | 417k | `victims-cultureclub` |
| 70s | HIM – Join Me In Death | **1998** | 1998 | 1999 | 2006 | 416k | `joinmeindeath-him` |
| 70s | Interactive – Forever Young | **1994** | 1994 | 1994 | 1994 | 416k | `foreveryoung-interactive` |
| 70s | Depeche Mode – Lie to Me | **1984** | 1984 | 1984 | 1984 | 415k | `lietome-depechemode` |
| 70s | Lionel Richie – Stuck On You | **1983** | 1983 | 1983 | 2007 | 415k | `stuckonyou-lionelrichie` |
| 70s | The Gap Band – Party Train | **1983** | 1983 | 1983 | 2018 | 415k | `partytrain-thegapband` |
| 70s | The Cars – Heartbeat City | **1984** | 1984 | 1984 | 2008 | 415k | `heartbeatcity-thecars` |
| 70s | Paul Hardcastle – 19 | **1985** | 1985 | 1985 | 1996 | 415k | `19-paulhardcastle` |
| 70s | Anne Clark – Sleeper In Metropolis | **1983** | 1983 | 1983 | 2003 | 414k | `sleeperinmetropolis-anneclark` |
| 70s | Fun Factory – I Wanna B with U | **1995** | 1995 | 1995 | 2016 | 413k | `iwannabwithu-funfactory` |
| 70s | Roxy Music – Oh Yeah! | **1980** | 1980 | 1980 | 2001 | 413k | `ohyeah-roxymusic` |
| 70s | Simple Minds – Big Sleep | **1982** | 1982 | 1982 | 2016 | 412k | `bigsleep-simpleminds` |
| 70s | Timbaland – Lose Control (Featuring JoJo) | **2009** | – | 2009 | 2009 | 412k | `losecontrol-timbaland` |
| 70s | Kool & The Gang – Hi De Hi Hi De Ho | **1982** | – | 1982 | 2018 | 411k | `hidehihideho-koolthegang` |
| 70s | Phil Collins – Sussudio | **1985** | 1985 | 1982 | 2016 | 409k | `sussudio-philcollins` |
| 70s | Chaka Demus & Pliers – She Don't Let Nobody | **1993** | – | 1993 | 1994 | 409k | `shedontletnobody-chakademuspliers` |
| 70s | 2 Unlimited – Let the Beat Control Your Body | **1993** | 1993 | 1993 | 2014 | 409k | `letthebeatcontrolyourbody-2unlimited` |
| 70s | ABBA – Under Attack | **1982** | 1982 | 1981 | 2014 | 409k | `underattack-abba` |
| 70s | Nico Santos – human being | **2024** | 2024 | 2024 | 2024 | 408k | `humanbeing-nicosantos` |
| 70s | Hot Chocolate – It Started with a Kiss | **1982** | 1982 | 1982 | 1987 | 408k | `itstartedwithakiss-hotchocolate` |
| 70s | No Mercy – Where Do You Go | **1995** | 1995 | 1996 | 2007 | 407k | `wheredoyougo-nomercy` |
| 70s | Simon & Garfunkel – I Am a Rock | **1965** | – | 1965 | 2014 | 406k | `iamarock-simongarfunkel` |
| 70s | Chicago – 25 Or 6 To 4 (Broadcast 1977) | **2018** | – | – | 2018 | 404k | `25or6to4-chicago` |
| 70s | Daryl Hall & John Oates – I Can't Go for That (No Can Do) | **1982** | 1982 | 1981 | 2008 | 404k | `icantgoforthat-darylhalljohnoates` |
| 70s | Barry White – Sho' You Right | **1987** | 1987 | 1951 | 2018 | 402k | `shoyouright-barrywhite` |
| 70s | The Rolling Stones – Mixed Emotions | **1989** | 1989 | 1989 | 2009 | 402k | `mixedemotions-therollingstones` |
| 70s | Camel – Lady Fantasy (Medley) | **2002** | – | – | 2002 | 401k | `ladyfantasy-camel` |
| 70s | Electric Light Orchestra – Ticket to the Moon | **1981** | 2004 | 1981 | 1981 | 399k | `tickettothemoon-electriclightorchestra` |
| 70s | Robbie Nevil – C'est La Vie | **1986** | 1986 | 1986 | 2016 | 399k | `cestlavie-robbienevil` |
| 70s | Daddy Yankee – Vaivén | **2015** | 2015 | 2015 | 2015 | 399k | `vaivn-daddyyankee` |
| 70s | Michael Schulte – Keep Me Up | **2020** | 2020 | 2020 | 2020 | 396k | `keepmeup-michaelschulte` |
| 70s | Arrested Development – Tennessee | **1992** | 1992 | 1992 | 2003 | 396k | `tennessee-arresteddevelopment` |
| 70s | Talking Heads – Once in a Lifetime | **1980** | 1980 | 1980 | 1980 | 394k | `onceinalifetime-talkingheads` |
| 70s | Talking Heads – Burning Down the House | **1983** | 1983 | 1983 | 2003 | 393k | `burningdownthehouse-talkingheads` |
| 70s | Black Eyed Peas – Don’t Stop The Party | **2010** | 2010 | 2010 | 2010 | 392k | `dontstoptheparty-blackeyedpeas` |
| 70s | Rednex – Wish You Were Here | **1994** | 1994 | 1995 | 1994 | 389k | `wishyouwerehere-rednex` |
| 70s | Sean Paul – Dancing On Dangerous (feat. Sofía Reyes) | **2021** | – | – | 2021 | 389k | `dancingondangerous-seanpaul` |
| 70s | Westernhagen – Lass uns leben | **1983** | 1983 | 1983 | 2000 | 388k | `lassunsleben-westernhagen` |
| 70s | Chris Norman – Midnight Lady | **1986** | 1986 | 1986 | 2006 | 388k | `midnightlady-chrisnorman` |
| 70s | Camel – Nimrodel (Medley) | **2002** | – | – | 2002 | 388k | `nimrodel-camel` |
| 70s | Bee Gees – Massachusetts | **1967** | 1967 | 1967 | 2017 | 388k | `massachusetts-beegees` |
| 70s | Bee Gees – One | **1967** | 1967 | 1989 | 2016 | 387k | `one-beegees` |
| 70s | DJ Quicksilver – Bellissima (Original 12" Cut) | **1996** | 1996 | – | 2017 | 384k | `bellissima-djquicksilver` |
| 70s | Bakermat – Baianá (Extended) | **2019** | 2019 | – | 2019 | 383k | `baian-bakermat` |
| 70s | Phil Collins – I Don't Care Anymore | **1982** | 1982 | 1982 | 2016 | 383k | `idontcareanymore-philcollins` |
| 70s | Talk Talk – Living in Another World | **1986** | 1986 | 1986 | 2003 | 382k | `livinginanotherworld-talktalk` |
| 70s | The Rolling Stones – The Last Time | **1965** | 1965 | 1965 | 2011 | 379k | `thelasttime-therollingstones` |
| 70s | Klaus Lage – Faust auf Faust | **1985** | 1985 | 2015 | 2008 | 378k | `faustauffaust-klauslage` |
| 70s | Simply Red – More | **1989** | 1989 | 1989 | 2008 | 378k | `more-simplyred` |
| 70s | 2 Unlimited – Get Ready | **1991** | 1991 | 1992 | 2013 | 376k | `getready-2unlimited` |
| 70s | Eddie Money – Take Me Home Tonight | **1986** | 1986 | 1986 | 1986 | 375k | `takemehometonight-eddiemoney` |
| 70s | Marquess – Vayamos compañeros | **2007** | 2007 | 2007 | 2007 | 375k | `vayamoscompaeros-marquess` |
| 70s | Talking Heads – Road to Nowhere | **1985** | 1985 | 1985 | 1985 | 375k | `roadtonowhere-talkingheads` |
| 70s | Bee Gees – To Love Somebody | **1967** | 1967 | 1967 | 2017 | 373k | `tolovesomebody-beegees` |
| 70s | Max Werner – Rain In May | **1981** | 1981 | 1981 | 1981 | 369k | `raininmay-maxwerner` |
| 70s | The Police – Canary In A Coalmine | **1980** | 1980 | 1980 | 2019 | 369k | `canaryinacoalmine-thepolice` |
| 70s | New Order – True Faith | **1987** | 1987 | 1987 | 2005 | 367k | `truefaith-neworder` |
| 70s | Taio Cruz – Higher | **2010** | 2010 | 2009 | 2011 | 365k | `higher-taiocruz` |
| 70s | The Police – De Do Do Do, De Da Da Da | **1980** | 1980 | 1980 | 2019 | 365k | `dedodododedadada-thepolice` |
| 70s | Mike Oldfield – Innocent | **1989** | 1989 | 1989 | 2003 | 364k | `innocent-mikeoldfield` |
| 70s | The Bluebells – Young at Heart | **1984** | 1984 | 1953 | 1998 | 364k | `youngatheart-thebluebells` |
| 70s | Alice – Una Notte Speciale | **1981** | 1981 | 1981 | 2003 | 364k | `unanottespeciale-alice` |
| 70s | Matt Simons – Open Up | **2019** | 2019 | 2019 | 2019 | 364k | `openup-mattsimons` |
| 70s | Chubby Checker – At the Hop | **1960** | 1960 | – | 2021 | 362k | `atthehop-chubbychecker` |
| 70s | Darlene Love – (Today I Met) The Boy I'm Gonna Marry | **1963** | 1963 | 1963 | 2011 | 361k | `theboyimgonnamarry-darlenelove` |
| 70s | Maywood – Late At Night | **1980** | 1980 | 1980 | 2006 | 361k | `lateatnight-maywood` |
| 70s | Troye Sivan – My Sweet Lord | **2023** | 2023 | 2023 | 2023 | 359k | `mysweetlord-troyesivan` |
| 70s | Jennifer Rush – Ring of Ice (DAS ORIGINAL) | **1984** | – | 1984 | 2010 | 359k | `ringofice-jenniferrush` |
| 70s | Juliane Werding – Das Würfelspiel | **1986** | 1986 | 1985 | 2014 | 359k | `daswrfelspiel-julianewerding` |
| 70s | The S.O.S. Band – Just Be Good To Me | **1983** | 1983 | 1983 | 2019 | 358k | `justbegoodtome-thesosband` |
| 70s | Phil the Beat – YOU | **2022** | 2022 | 2022 | 2022 | 357k | `you-philthebeat` |
| 70s | ABC – The Night You Murdered Love | **1987** | 1987 | 1987 | 2001 | 357k | `thenightyoumurderedlove-abc` |
| 70s | R. Kelly – I Believe I Can Fly | **1996** | 1996 | 1996 | 1998 | 356k | `ibelieveicanfly-rkelly` |
| 70s | Electric Light Orchestra – Just for Love | **2001** | 2001 | 2001 | 2001 | 355k | `justforlove-electriclightorchestra` |
| 70s | The Pointer Sisters – He's so Shy | **1980** | 1980 | 1980 | 2003 | 355k | `hessoshy-thepointersisters` |
| 70s | Barbra Streisand – Guilty (feat. Barry Gibb) | **1962** | – | 1962 | 2002 | 352k | `guilty-barbrastreisand` |
| 70s | Steve Winwood – Valerie | **1982** | 1982 | 1982 | 2007 | 351k | `valerie-stevewinwood` |
| 70s | Roxy Music – Over You | **1980** | 1980 | 1980 | 2001 | 351k | `overyou-roxymusic` |
| 70s | Fehlfarben – Ein Jahr (Es geht voran) | **1980** | 1980 | 1980 | 2017 | 351k | `einjahr-fehlfarben` |
| 70s | P!nk – Who Knew | **2006** | 2006 | 2006 | 2010 | 351k | `whoknew-pnk` |
| 70s | Alle Farben – Bad Ideas | **2016** | 2016 | 2016 | 2016 | 350k | `badideas-allefarben` |
| 70s | Laid Back – Sunshine Reggae | **1982** | 1982 | 2000 | 2008 | 350k | `sunshinereggae-laidback` |
| 70s | David Puentez – Superstar | **2020** | 2020 | 2020 | 2020 | 348k | `superstar-davidpuentez` |
| 70s | Cascada – The Rhythm of the Night | **2012** | 2012 | 1993 | 2012 | 348k | `therhythmofthenight-cascada` |
| 70s | Propaganda – Dr. Mabuse (First Life) | **1985** | 1985 | 1985 | 2021 | 347k | `drmabuse-propaganda` |
| 70s | Fleetwood Mac – Seven Wonders | **1987** | 1987 | 1987 | 2017 | 345k | `sevenwonders-fleetwoodmac` |
| 70s | Unheilig – An deiner Seite | **2008** | 2008 | 2008 | 2008 | 343k | `andeinerseite-unheilig` |
| 70s | Extrabreit – Polizisten | **1981** | 1981 | 2014 | 2007 | 343k | `polizisten-extrabreit` |
| 70s | Abraham Mateo – Bora Bora | **2023** | – | 2023 | 2023 | 343k | `borabora-abrahammateo` |
| 70s | Mike Oldfield – Crime Of Passion | **1984** | 1984 | 1983 | 2013 | 341k | `crimeofpassion-mikeoldfield` |
| 70s | Bruce Hornsby & The Range – The Way It Is | **1986** | – | 1986 | 2010 | 341k | `thewayitis-brucehornsbytherange` |
| 70s | Mike Oldfield – In High Places | **1983** | 1983 | 1983 | 2013 | 340k | `inhighplaces-mikeoldfield` |
| 70s | Herbert Grönemeyer – Der Weg | **2002** | 2002 | 2011 | 2018 | 340k | `derweg-herbertgrnemeyer` |
| 70s | Eighth Wonder – I'm Not Scared | **1988** | 1988 | 1988 | 2011 | 339k | `imnotscared-eighthwonder` |
| 70s | a-ha – Love Is Reason | **1985** | 1985 | 1985 | 2007 | 337k | `loveisreason-aha` |
| 70s | ABC – All Of My Heart | **1982** | 1982 | 1982 | 2001 | 337k | `allofmyheart-abc` |
| 70s | Santana – Europa (Earth's Cry Heaven's Smile) | **1967** | – | 1967 | 2007 | 337k | `europa-santana` |
| 70s | The Gap Band – Burn Rubber On Me (Why You Wanna Hurt Me) | **1991** | 1991 | 1980 | 2018 | 336k | `burnrubberonme-thegapband` |
| 70s | Spike – Respect | **1998** | 1998 | 1998 | 2022 | 336k | `respect-spike` |
| 70s | Cliff Richard – Some People | **1987** | 1987 | 1987 | 1988 | 335k | `somepeople-cliffrichard` |
| 70s | Dee D. Jackson – Automatic Lover (Original) | **2010** | – | – | 2010 | 333k | `automaticlover-deedjackson` |
| 70s | Mike Oldfield – Islands | **1987** | 1987 | – | 2012 | 333k | `islands-mikeoldfield` |
| 70s | B.V.S.M.P. – I Need You | **1986** | 1988 | 1986 | 1986 | 333k | `ineedyou-bvsmp` |
| 70s | The Police – Man In A Suitcase | **1980** | 1980 | 1980 | 2019 | 333k | `maninasuitcase-thepolice` |
| 70s | Blue – Breathe Easy | **2003** | 2003 | 2004 | 2004 | 332k | `breatheeasy-blue` |
| 70s | Falco – Coming Home (Jeanny, Pt. 2, Ein Jahr danach) | **1982** | 2023 | 1986 | 1982 | 332k | `cominghome-falco` |
| 70s | Sananda Maitreya – Dance Little Sister | **1987** | – | 1987 | 2002 | 332k | `dancelittlesister-sanandamaitreya` |
| 70s | Animotion – I Engineer | **1986** | 1986 | 1986 | 2010 | 330k | `iengineer-animotion` |
| 70s | Doja Cat – Fancy | **2018** | 2018 | 2018 | 2019 | 330k | `fancy-dojacat` |
| 70s | Simply Red – Picture Book | **1985** | 1985 | 1985 | 2008 | 329k | `picturebook-simplyred` |
| 70s | Orchestral Manoeuvres in the Dark – Locomotion | **1984** | 1984 | 1984 | 2003 | 329k | `locomotion-orchestralmanoeuvresinthedark` |
| 70s | Anne Clark – Our Darkness | **1984** | 1984 | 1984 | 2010 | 328k | `ourdarkness-anneclark` |
| 70s | Bob Marley & The Wailers – So Jah S'eh | **2001** | – | – | 2001 | 327k | `sojahseh-bobmarleythewailers` |
| 70s | Prince – I Would Die 4 U | **1984** | 1984 | 1984 | 2017 | 326k | `iwoulddie4u-prince` |
| 70s | Beth Ditto – I Wrote the Book | **2011** | 2011 | 2011 | 2011 | 325k | `iwrotethebook-bethditto` |
| 70s | Fine Young Cannibals – Suspicious Minds | **1985** | 1985 | 1985 | 1985 | 325k | `suspiciousminds-fineyoungcannibals` |
| 70s | P!nk – Sober | **2008** | 2008 | 2008 | 2008 | 323k | `sober-pnk` |
| 70s | Westernhagen – Es geht mir gut | **1994** | 1994 | 1994 | 2000 | 323k | `esgehtmirgut-westernhagen` |
| 70s | Timbaland – Scream | **2007** | 2007 | 2007 | 2007 | 322k | `scream-timbaland` |
| 70s | Maywood – Rio | **1981** | 1981 | 1981 | 2006 | 322k | `rio-maywood` |
| 70s | Simple Minds – Someone Somewhere (In Summertime) | **1982** | 1982 | 1982 | 2016 | 321k | `someonesomewhere-simpleminds` |
| 70s | The Smiths – Girlfriend in a Coma | **1987** | 1987 | 1987 | 2008 | 320k | `girlfriendinacoma-thesmiths` |
| 70s | Inner Circle – Rock with You | **1992** | 1992 | 1992 | 1992 | 319k | `rockwithyou-innercircle` |
| 70s | Divine – Shoot Your Shot | **1982** | 1982 | 1982 | 2014 | 319k | `shootyourshot-divine` |
| 70s | Bucks Fizz – The Land of Make Believe | **1981** | 1981 | 1981 | 2010 | 317k | `thelandofmakebelieve-bucksfizz` |
| 70s | Cliff Richard – Dreamin' | **1980** | 1980 | 1980 | 2001 | 317k | `dreamin-cliffrichard` |
| 70s | Simple Minds – Glittering Prize | **1982** | 1982 | 1982 | 2016 | 317k | `glitteringprize-simpleminds` |
| 70s | Twenty 4 Seven – Is It Love | **1993** | 1993 | 1993 | 2010 | 317k | `isitlove-twenty4seven` |
| 70s | Electric Light Orchestra – Xanadu feat Olivia Newton-John | **2006** | – | – | 2006 | 316k | `xanadufeatolivianewtonjohn-electriclightorchestra` |
| 70s | Max Pizzolante – Vive Y Baila (feat. Beto Perez) | **2015** | – | 2015 | 2015 | 316k | `viveybaila-maxpizzolante` |
| 70s | Julian Perretta – Your Favourite Song | **2020** | 2020 | 2020 | 2020 | 314k | `yourfavouritesong-julianperretta` |
| 70s | Real Life – Catch Me I'm Falling | **1983** | 1983 | 1983 | 1983 | 313k | `catchmeimfalling-reallife` |
| 70s | Bruce Hornsby & The Range – The Valley Road | **1988** | – | 1988 | 2004 | 313k | `thevalleyroad-brucehornsbytherange` |
| 70s | Off – Electrica Salsa | **1986** | 1986 | 1988 | 2016 | 312k | `electricasalsa-off` |
| 70s | Electric Light Orchestra – I'm Alive | **1980** | 1980 | 1980 | 1980 | 311k | `imalive-electriclightorchestra` |
| 70s | Madonna – Heartbeat | **2008** | 2008 | 2008 | 2008 | 310k | `heartbeat-madonna` |
| 70s | Frankie Valli & The Four Seasons – Rag Doll | **1964** | – | 1964 | 2003 | 309k | `ragdoll-frankievallithefourseasons` |
| 70s | ABBA – Head Over Heels | **1981** | 1981 | 1981 | 2012 | 309k | `headoverheels-abba` |
| 70s | The Police – Spirits In The Material World | **1981** | 1981 | 1981 | 2007 | 308k | `spiritsinthematerialworld-thepolice` |
| 70s | Cock Robin – When Your Heart Is Weak | **1985** | 1985 | 1985 | 2011 | 306k | `whenyourheartisweak-cockrobin` |
| 70s | Johanna Von Koczian – Das bisschen Haushalt... sagt mein Mann | **2005** | 2005 | – | 2013 | 305k | `dasbisschenhaushaltsagtmeinmann-johannavonkoczian` |
| 70s | Vanessa Paradis – Marilyn & John | **1988** | – | 1988 | 2010 | 304k | `marilynjohn-vanessaparadis` |
| 70s | Dennis Lloyd – Unfaithful | **2019** | 2019 | 2019 | 2019 | 303k | `unfaithful-dennislloyd` |
| 70s | Cock Robin – The Promise You Made | **1985** | 1985 | 1985 | 2011 | 301k | `thepromiseyoumade-cockrobin` |
| 70s | Sean Paul – I'm Still in Love with You (feat. Sasha) | **2002** | 2021 | 2002 | 2017 | 300k | `imstillinlovewithyou-seanpaul` |
| 70s | Lexy & K-Paul – The Greatest DJ (Original) | **2015** | – | – | 2015 | 298k | `thegreatestdj-lexykpaul` |
| 70s | Markus – Ich will Spass | **1982** | 1982 | 2026 | 2015 | 297k | `ichwillspass-markus` |
| 70s | Coolio – C U When U Get There (feat. 40 thevz) | **1995** | – | 1995 | 2005 | 295k | `cuwhenugetthere-coolio` |
| 70s | Agnetha Fältskog – Wrap Your Arms Around Me | **1983** | 1983 | – | 2018 | 295k | `wrapyourarmsaroundme-agnethafltskog` |
| 70s | Mick Jagger – Let's Work | **1987** | 1987 | 1987 | 2019 | 294k | `letswork-mickjagger` |
| 70s | The Police – Voices Inside My Head | **1980** | 1980 | 1980 | 2019 | 294k | `voicesinsidemyhead-thepolice` |
| 70s | MIA. – Tanz der Moleküle | **1995** | 2006 | 1995 | 2001 | 292k | `tanzdermolekle-mia` |
| 70s | Blondie – The Tide Is High | **1980** | 1980 | 1967 | 2003 | 291k | `thetideishigh-blondie` |
| 70s | Freur – Doot Doot | **1983** | 1983 | 1983 | 1983 | 291k | `dootdoot-freur` |
| 70s | Roger Hodgson – Give Me Love, Give Me Life | **1984** | 1984 | 1984 | 2006 | 291k | `givemelovegivemelife-rogerhodgson` |
| 70s | Electric Light Orchestra – Don't Walk Away | **1980** | 1980 | 1980 | 1980 | 290k | `dontwalkaway-electriclightorchestra` |
| 70s | Four Tops – I Can't Help Myself (Sugar Pie, Honey Bunch) | **1965** | 1965 | 1965 | 2019 | 290k | `icanthelpmyself-fourtops` |
| 70s | Electric Light Orchestra – Calling America | **1986** | 1986 | 1986 | 1986 | 289k | `callingamerica-electriclightorchestra` |
| 70s | Mike Oldfield – Tubular Bells (Two Sides Excerpt) | **2012** | 2013 | – | 2012 | 289k | `tubularbells-mikeoldfield` |
| 70s | Herbert Grönemeyer – Flugzeuge im Bauch | **1984** | 1984 | 2000 | 2018 | 289k | `flugzeugeimbauch-herbertgrnemeyer` |
| 70s | Simply Red – Infidelity | **1987** | 1987 | 1987 | 2008 | 288k | `infidelity-simplyred` |
| 70s | Dollar – Mirror Mirror | **1981** | 1981 | 1987 | 2011 | 287k | `mirrormirror-dollar` |
| 70s | Alice – Per Elisa | **1981** | 1981 | 1981 | 2003 | 285k | `perelisa-alice` |
| 70s | Disturbed – The Brave and the Bold | **2015** | 2015 | – | 2015 | 283k | `thebraveandthebold-disturbed` |
| 70s | Tony Esposito – Papa Chico | **1985** | 1985 | 1985 | 2010 | 283k | `papachico-tonyesposito` |
| 70s | Ryan Paris – Dolce Vita | **1983** | 1983 | 1983 | 2010 | 282k | `dolcevita-ryanparis` |
| 70s | Diana Ross – Why Do Fools Fall in Love | **1981** | 1981 | 1981 | 1987 | 282k | `whydofoolsfallinlove-dianaross` |
| 70s | Rod Stewart – Tonight I'm Yours (Don't Hurt Me) | **1981** | – | 1981 | 2008 | 281k | `tonightimyours-rodstewart` |
| 70s | Cappella – U & Me | **1993** | – | 1993 | 2009 | 281k | `ume-cappella` |
| 70s | The Police – Bombs Away | **1980** | 1980 | 1980 | 2019 | 280k | `bombsaway-thepolice` |
| 70s | Phil Collins – Everyday | **1993** | 1993 | 1993 | 2016 | 280k | `everyday-philcollins` |
| 70s | Rick Springfield – Love Somebody (from "Hard to Hold" - Original Soundtrack) | **1999** | – | – | 1999 | 280k | `lovesomebody-rickspringfield` |
| 70s | King – Love & Pride | **1984** | – | 1984 | 2010 | 278k | `lovepride-king` |
| 70s | Sean Paul – Touch the Sky (feat. DJ Ammo) | **2012** | – | 2012 | 2012 | 275k | `touchthesky-seanpaul` |
| 70s | Münchener Freiheit – S.O.S. | **1984** | 1984 | 1984 | 1992 | 273k | `sos-mnchenerfreiheit` |
| 70s | Galantis – Never Felt A Love Like This (feat. Dotan) | **2020** | – | 2020 | 2020 | 273k | `neverfeltalovelikethis-galantis` |
| 70s | IAmChino – La Hora | **2025** | 2025 | – | 2025 | 272k | `lahora-iamchino` |
| 70s | Genesis – Turn It on Again | **1980** | 1980 | 1980 | 2007 | 271k | `turnitonagain-genesis` |
| 70s | BAP – Alles em Lot | **1990** | 1990 | 1990 | 2005 | 270k | `allesemlot-bap` |
| 70s | Technotronic – Rockin' Over The Beat | **1989** | 1989 | 1989 | 2009 | 269k | `rockinoverthebeat-technotronic` |
| 70s | Luis Fonsi – Imposible | **2018** | 2018 | 2018 | 2019 | 267k | `imposible-luisfonsi` |
| 70s | The Police – Behind My Camel | **1980** | 1980 | 1980 | 2019 | 266k | `behindmycamel-thepolice` |
| 70s | M People – One Night in Heaven | **1993** | 1993 | 1993 | 2005 | 266k | `onenightinheaven-mpeople` |
| 70s | Electric Light Orchestra – The Lights Go Down | **1981** | 2002 | 1981 | 1981 | 266k | `thelightsgodown-electriclightorchestra` |
| 70s | Electric Light Orchestra – Rain Is Falling | **1981** | 1990 | 1981 | 1981 | 266k | `rainisfalling-electriclightorchestra` |
| 70s | Phil Collins – It's in Your Eyes | **1996** | 1996 | 1996 | 2016 | 265k | `itsinyoureyes-philcollins` |
| 70s | Vangelis – Pulstar (Audio) | **1997** | – | – | 1997 | 263k | `pulstar-vangelis` |
| 70s | Thomas Faragher – (We Dance) So Close To The Fire | **2017** | 2017 | 1983 | 2017 | 263k | `soclosetothefire-thomasfaragher` |
| 70s | Peter Maffay – Weil es dich gibt Digitally Remastered | **1980** | – | – | 1980 | 263k | `weilesdichgibtdigitallyremastered-petermaffay` |
| 70s | Kool & The Gang – Ladies Night | **1969** | – | 1969 | 2015 | 262k | `ladiesnight-koolthegang` |
| 70s | Karel Fialka – Hey Matthew | **1987** | 1987 | 1988 | 2020 | 261k | `heymatthew-karelfialka` |
| 70s | Valerie Dore – The Night | **1984** | 1984 | 1984 | 2010 | 260k | `thenight-valeriedore` |
| 70s | Frankie Goes to Hollywood – Relax (Original 7”) | **1983** | 1983 | 1983 | 2018 | 260k | `relax-frankiegoestohollywood` |
| 70s | The Sirtaki Orchestra – ZORBAS DANCE | **2000** | – | 2000 | 2005 | 260k | `zorbasdance-thesirtakiorchestra` |
| 70s | Lime – Guilty | **1983** | 1983 | 1983 | 1983 | 260k | `guilty-lime` |
| 70s | BAP – Fortsetzung folgt... | **1988** | 1988 | – | 2005 | 259k | `fortsetzungfolgt-bap` |
| 70s | The Police – Shadows In The Rain | **1980** | 1980 | 1980 | 2019 | 259k | `shadowsintherain-thepolice` |
| 70s | Fleetwood Mac – Mystified | **1987** | 1987 | 1987 | 2017 | 258k | `mystified-fleetwoodmac` |
| 70s | Deep Forest – Marta's Song (feat. Márta Sebestyén) | **1995** | – | – | 1995 | 257k | `martassong-deepforest` |
| 70s | Tears for Fears – Everybody Wants To Rule The World | **1985** | 1985 | 1985 | 2014 | 257k | `everybodywantstoruletheworld-tearsforfears` |
| 70s | Juanes – No Siento Penas | **2004** | 2004 | 2004 | 2006 | 257k | `nosientopenas-juanes` |
| 70s | Frank Duval – Angel Of Mine | **1980** | 1980 | 1981 | 2001 | 256k | `angelofmine-frankduval` |
| 70s | The Police – The Other Way Of Stopping | **1980** | 1980 | 1980 | 2019 | 255k | `theotherwayofstopping-thepolice` |
| 70s | Luis Fonsi – Despacito | **2017** | 2017 | 2017 | 2019 | 254k | `despacito-luisfonsi` |
| 70s | Münchener Freiheit – Bis wir uns wiederseh'n | **1988** | 1988 | 1988 | 1992 | 254k | `biswirunswiedersehn-mnchenerfreiheit` |
| 70s | Nelly Furtado – All Good Things (Come To An End) | **2006** | 2006 | 2006 | 2010 | 253k | `allgoodthings-nellyfurtado` |
| 70s | Usher – What's Your Name (feat. will.i.am) | **2008** | – | 2008 | 2008 | 250k | `whatsyourname-usher` |
| 70s | Four Tops – Reach Out I'll Be There | **1966** | 1966 | 1966 | 2006 | 250k | `reachoutillbethere-fourtops` |
| 70s | Frank Duval – Give Me Your Love | **1983** | 1983 | 1983 | 2001 | 249k | `givemeyourlove-frankduval` |
| 70s | Sean Paul – Never Gonna Be the Same | **2005** | 2005 | 2005 | 2005 | 248k | `nevergonnabethesame-seanpaul` |
| 70s | Dj Skizoh Bw – Tsiri Tsiri (feat. DJ Kap) | **2025** | – | 2025 | 2025 | 248k | `tsiritsiri-djskizohbw` |
| 70s | Fleetwood Mac – Can't Go Back | **1982** | 1982 | 1982 | 2016 | 248k | `cantgoback-fleetwoodmac` |
| 70s | Lime – Babe We're Gonna Love Tonight | **1982** | 1982 | 1981 | 1993 | 247k | `babeweregonnalovetonight-lime` |
| 70s | Captain Jack – Drill Instructor | **1996** | 1996 | 1996 | 2005 | 247k | `drillinstructor-captainjack` |
| 70s | Genesis – Duchess | **1980** | 1980 | 1980 | 2005 | 246k | `duchess-genesis` |
| 70s | Prince – Alphabet St. | **1988** | 1988 | 1988 | 1993 | 245k | `alphabetst-prince` |
| 70s | C.J. Lewis – Sweets For My Sweet | **1994** | 1994 | – | 2023 | 244k | `sweetsformysweet-cjlewis` |
| 70s | Colonel Abrams – Trapped | **1985** | 1985 | 1985 | 2020 | 244k | `trapped-colonelabrams` |
| 70s | Paul McCartney – Say Say Say | **1983** | 1983 | 1983 | 2022 | 243k | `saysaysay-paulmccartney` |
| 70s | Safri Duo – Sweet Freedom | **2001** | 2001 | 2002 | 2002 | 243k | `sweetfreedom-safriduo` |
| 70s | Sylver – In Your Eyes | **2001** | 2001 | 1986 | 2001 | 243k | `inyoureyes-sylver` |
| 70s | Man 2 Man – Male Stripper | **1986** | 1986 | 2007 | 2007 | 242k | `malestripper-man2man` |
| 70s | Electric Light Orchestra – Stranger | **1983** | 1983 | 1983 | 2018 | 242k | `stranger-electriclightorchestra` |
| 70s | Mink DeVille – Each Word's a Beat of My Heart | **1983** | 1983 | 1983 | 2008 | 241k | `eachwordsabeatofmyheart-minkdeville` |
| 70s | Mink DeVille – Love & Emotion | **1981** | – | 1981 | 2005 | 241k | `loveemotion-minkdeville` |
| 70s | The Blow Monkeys – Digging Your Scene | **1986** | 1986 | 1986 | 2010 | 239k | `diggingyourscene-theblowmonkeys` |
| 70s | Beth Ditto – Open Heart Surgery | **2011** | 2011 | 2011 | 2011 | 239k | `openheartsurgery-bethditto` |
| 70s | ABBA – One Of Us | **1981** | 1981 | 1981 | 2012 | 239k | `oneofus-abba` |
| 70s | Paul Potts – Turandot, Act III: "Nessun dorma" | **2013** | – | – | 2013 | 238k | `turandotactiiinessundorma-paulpotts` |
| 70s | Peter Tosh – Glass House | **1997** | 1997 | 1983 | 2002 | 237k | `glasshouse-petertosh` |
| 70s | Eurythmics – There Must Be an Angel | **1985** | 1985 | 1985 | 2018 | 237k | `theremustbeanangel-eurythmics` |
| 70s | Jona Lewie – Louise | **1982** | 1982 | 1982 | 2018 | 236k | `louise-jonalewie` |
| 70s | Flash & The Pan – Early Morning Wake Up Call | **1980** | – | 1980 | 2010 | 236k | `earlymorningwakeupcall-flashthepan` |
| 70s | Genesis – Behind the Lines | **1980** | 1980 | 1980 | 2005 | 232k | `behindthelines-genesis` |
| 70s | Phil Collins – No Matter Who | **1996** | 1996 | 1996 | 2016 | 231k | `nomatterwho-philcollins` |
| 70s | Fine Young Cannibals – It's Ok (It's Alright) | **1988** | – | 1988 | 1988 | 231k | `itsok-fineyoungcannibals` |
| 70s | Kool & The Gang – Straight Ahead | **1983** | – | 1983 | 2018 | 231k | `straightahead-koolthegang` |
| 70s | Falco – Maschine brennt | **1982** | 1982 | 1982 | 2017 | 230k | `maschinebrennt-falco` |
| 70s | Bitty McLean – It Keeps Rainin' (Tears From My Eyes) | **1993** | 1993 | 2013 | 2011 | 230k | `itkeepsrainin-bittymclean` |
| 70s | Kid Creole and The Coconuts – Annie, I'm Not Your Daddy | **1982** | 1982 | 1982 | 2002 | 229k | `annieimnotyourdaddy-kidcreoleandthecoconuts` |
| 70s | Sugababes – Hole In The Head | **2003** | 2003 | 2003 | 2006 | 229k | `holeinthehead-sugababes` |
| 70s | Aneka – Little Lady | **1981** | 1981 | 1981 | 2008 | 229k | `littlelady-aneka` |
| 70s | Ricchi e Poveri – Mamma Maria | **1982** | 1982 | 1982 | 1994 | 228k | `mammamaria-ricchiepoveri` |
| 70s | The S.O.S. Band – Just The Way You Like It | **1984** | 1984 | 1984 | 2010 | 226k | `justthewayyoulikeit-thesosband` |
| 70s | Mick Jagger – Lucky In Love | **1985** | 1985 | 1985 | 2019 | 225k | `luckyinlove-mickjagger` |
| 70s | Frankie Valli & The Four Seasons – Let's Hang On | **1965** | – | 1965 | 2003 | 223k | `letshangon-frankievallithefourseasons` |
| 70s | Münchener Freiheit – Ohne Dich (schlaf' ich heut Nacht nicht ein) | **1985** | 1985 | 1985 | 1994 | 222k | `ohnedich-mnchenerfreiheit` |
| 70s | Doja Cat – Go To Town | **2018** | 2018 | 2018 | 2018 | 222k | `gototown-dojacat` |
| 70s | Bryan Ferry – Slave To Love | **1985** | 1985 | 1985 | 2003 | 221k | `slavetolove-bryanferry` |
| 70s | Simple Minds – New Gold Dream (81/82/83/84) | **1982** | 1982 | 1982 | 2016 | 221k | `newgolddream-simpleminds` |
| 70s | The S.O.S. Band – Take Your Time (Do It Right) | **1980** | 1980 | 1980 | 2004 | 221k | `takeyourtime-thesosband` |
| 70s | Ella Eyre – L.O.V.(e). | **2020** | – | 2020 | 2020 | 220k | `lov-ellaeyre` |
| 70s | Dawn – Tie a Yellow Ribbon Round the Ole Oak Tree (feat. Tony Orlando) | **2010** | – | – | 2010 | 220k | `tieayellowribbonroundtheoleoaktree-dawn` |
| 70s | Westernhagen – Rosi | **1981** | 1981 | 1981 | 2000 | 219k | `rosi-westernhagen` |
| 70s | Bazzi – Paradise | **2019** | 2019 | 2011 | 2019 | 218k | `paradise-bazzi` |
| 70s | Adam & The Ants – Stand and Deliver | **1981** | – | 1981 | 2010 | 216k | `standanddeliver-adamtheants` |
| 70s | Triumvirat – The Capitol Of Power | **2003** | 2012 | – | 2003 | 216k | `thecapitolofpower-triumvirat` |
| 70s | Pet Shop Boys – What Have I Done to Deserve This? | **1987** | 1987 | 1987 | 2006 | 215k | `whathaveidonetodeservethis-petshopboys` |
| 70s | Royal House – Can You Party | **1988** | 1988 | 1988 | 1988 | 213k | `canyouparty-royalhouse` |
| 70s | Iggy Pop – Pumpin' for Jill | **1981** | 1981 | 1981 | 2000 | 212k | `pumpinforjill-iggypop` |
| 70s | Talking Heads – Radio Head | **1986** | 1986 | 1986 | 2011 | 210k | `radiohead-talkingheads` |
| 70s | Charly Lownoise & Mental Theo – Stars | **1995** | – | 1995 | 2025 | 210k | `stars-charlylownoisementaltheo` |
| 70s | Rick Springfield – Love Is Alright Tonite | **1980** | 1980 | 1981 | 1999 | 209k | `loveisalrighttonite-rickspringfield` |
| 70s | Juliane Werding – Vielleicht irgendwann | **1987** | 1987 | 2006 | 2014 | 208k | `vielleichtirgendwann-julianewerding` |
| 70s | Bryan Ferry – Don't Stop The Dance | **1985** | 1985 | 1985 | 2005 | 207k | `dontstopthedance-bryanferry` |
| 70s | Jellybean – The Real Thing | **1987** | 1987 | 1987 | 2019 | 207k | `therealthing-jellybean` |
| 70s | David A. Stewart – Lily Was Here (feat. Candy Dulfer) | **1989** | – | 1989 | 2011 | 206k | `lilywashere-davidastewart` |
| 70s | Eloy – Le Réveil Du Soleil / The Dawn | **2019** | – | – | 2019 | 205k | `lerveildusoleilthedawn-eloy` |
| 70s | Genesis – Misunderstanding | **1980** | 1980 | 1980 | 2005 | 205k | `misunderstanding-genesis` |
| 70s | Lime – Angel Eyes | **1983** | 1983 | 1983 | 1983 | 205k | `angeleyes-lime` |
| 70s | Rick Springfield – I've Done Everything for You | **1980** | 1980 | 1981 | 1999 | 204k | `ivedoneeverythingforyou-rickspringfield` |
| 70s | Nelly Furtado – Promiscuous | **2006** | 2006 | 2006 | 2006 | 203k | `promiscuous-nellyfurtado` |
| 70s | Sean Paul – How Deep Is Your Love (feat. Kelly Rowland) | **2012** | – | 2012 | 2012 | 203k | `howdeepisyourlove-seanpaul` |
| 70s | Twenty 4 Seven – Take Me Away | **1993** | 1993 | 1993 | 2010 | 202k | `takemeaway-twenty4seven` |
| 70s | Daryl Hall – Dreamtime | **1984** | 1984 | 1900 | 2010 | 202k | `dreamtime-darylhall` |
| 70s | Daryl Hall & John Oates – Private Eyes | **1981** | – | 1981 | 1981 | 202k | `privateeyes-darylhalljohnoates` |
| 70s | Ultravox – The Voice | **1981** | 1981 | 1981 | 1984 | 202k | `thevoice-ultravox` |
| 70s | Four Tops – Don't Walk Away | **1981** | 1981 | 1981 | 2018 | 200k | `dontwalkaway-fourtops` |
| 70s | Bruce Hornsby & The Range – Look Out Any Window | **1988** | – | 1988 | 2004 | 198k | `lookoutanywindow-brucehornsbytherange` |
| 70s | Bee Gees – He's A Liar | **1981** | 1981 | 1981 | 2016 | 196k | `hesaliar-beegees` |
| 70s | Robin Gibb – How Old Are You? | **1983** | 1983 | 1983 | 2026 | 195k | `howoldareyou-robingibb` |
| 70s | Elvis Presley – Can't Help Falling In Love | **1961** | 2021 | 1961 | 2017 | 194k | `canthelpfallinginlove-elvispresley` |
| 70s | Then Jerico – The Motive | **1987** | 1987 | 1987 | 1997 | 193k | `themotive-thenjerico` |
| 70s | Eurythmics – When Tomorrow Comes | **1986** | 1986 | 1986 | 2018 | 189k | `whentomorrowcomes-eurythmics` |
| 70s | The Sisters of Mercy – This Corrosion | **1987** | 1987 | 1985 | 2015 | 189k | `thiscorrosion-thesistersofmercy` |
| 70s | Westernhagen – Fertig | **1989** | 1989 | 1989 | 2000 | 188k | `fertig-westernhagen` |
| 70s | Crash Test Dummies – Mmm Mmm Mmm Mmm | **1993** | 1993 | 1993 | 2014 | 188k | `mmmmmmmmmmmm-crashtestdummies` |
| 70s | The Hollies – Bus Stop | **1966** | 1966 | 1966 | 2013 | 188k | `busstop-thehollies` |
| 70s | Eloy – Decay Of Logos | **2003** | 2003 | 2014 | 2019 | 187k | `decayoflogos-eloy` |
| 70s | Peter Tosh – Where You Gonna Run | **1983** | 1983 | 1983 | 2002 | 185k | `whereyougonnarun-petertosh` |
| 70s | James Hunter – People Gonna Talk | **2006** | 2006 | 2006 | 2013 | 185k | `peoplegonnatalk-jameshunter` |
| 70s | Fiction Factory – (Feels Like) Heaven | **1983** | 1983 | 1983 | 2010 | 184k | `heaven-fictionfactory` |
| 70s | Wes – Ken mouka | **1996** | 1996 | 1996 | 1996 | 183k | `kenmouka-wes` |
| 70s | Stars On 45 – No Reply / I'll Be Back / Drive My Car / Do You Want to Know a Secret / We Can Work It Out / I Should Have Known Better Nowhere Ma | **2014** | – | – | 2014 | 183k | `noreplyillbebackdrivemycardoyouwanttoknowasecretwecanworkitoutishouldhaveknownbetternowherema-starson45` |
| 70s | Bad Manners – Lorraine | **1980** | 1980 | 1980 | 2011 | 183k | `lorraine-badmanners` |
| 70s | Minelli – Discoteka | **2020** | 2020 | 2020 | 2020 | 181k | `discoteka-minelli` |
| 70s | Ultravox – Hymn | **1982** | 1982 | 1982 | 1984 | 180k | `hymn-ultravox` |
| 70s | Shalamar – There It Is | **1982** | 1982 | 1982 | 2008 | 180k | `thereitis-shalamar` |
| 70s | Kool & The Gang – In The Heart | **1983** | – | 1983 | 2018 | 180k | `intheheart-koolthegang` |
| 70s | Bad Manners – Special Brew | **1980** | 1980 | 1980 | 2011 | 179k | `specialbrew-badmanners` |
| 70s | Wet Wet Wet – Wishing I Was Lucky | **1987** | 1987 | 1987 | 2013 | 178k | `wishingiwaslucky-wetwetwet` |
| 70s | DJ In the Night – Pictures in the Dark | **2013** | – | – | 2013 | 176k | `picturesinthedark-djinthenight` |
| 70s | Nelly Furtado – Showstopper | **2024** | 2024 | 2024 | 2024 | 175k | `showstopper-nellyfurtado` |
| 70s | M People – Open Your Heart | **1994** | 1994 | 1986 | 2005 | 174k | `openyourheart-mpeople` |
| 70s | Vangelis – Nucleogenesis, Pt. 1 | **1997** | – | – | 1997 | 174k | `nucleogenesispt1-vangelis` |
| 70s | Robbie Nevil – Wot's It To Ya | **1986** | 1986 | 1986 | 2016 | 173k | `wotsittoya-robbienevil` |
| 70s | Soft Cell – Tainted Love / Where Did Our Love Go? | **1989** | 1989 | 1981 | 2010 | 173k | `taintedlovewheredidourlovego-softcell` |
| 70s | Falco – America | **1985** | 1985 | 1984 | 2010 | 172k | `america-falco` |
| 70s | Electric Light Orchestra – Is It Alright | **1986** | 1986 | 1986 | 1986 | 172k | `isitalright-electriclightorchestra` |
| 70s | Status Quo – In The Army Now | **1986** | 1986 | 1986 | 2006 | 172k | `inthearmynow-statusquo` |
| 70s | Lana Del Rey – Video Games | **2011** | 2011 | 2011 | 2012 | 171k | `videogames-lanadelrey` |
| 70s | Status Quo – A Reason For Living | **2015** | – | – | 2015 | 168k | `areasonforliving-statusquo` |
| 70s | Paul Young – Come Back and Stay | **1983** | 1983 | 1983 | 2003 | 168k | `comebackandstay-paulyoung` |
| 70s | Prince – Hot Thing | **1987** | 1987 | 1987 | 2020 | 166k | `hotthing-prince` |
| 70s | Arabesque – In For A Penny, In For A Pound | **1981** | 1981 | 1980 | 2003 | 166k | `inforapennyinforapound-arabesque` |
| 70s | The Human League – Louise | **1984** | 1984 | 1984 | 2005 | 166k | `louise-thehumanleague` |
| 70s | Münchener Freiheit – Es gibt kein nächstes Mal | **1986** | 1986 | 1986 | 1987 | 165k | `esgibtkeinnchstesmal-mnchenerfreiheit` |
| 70s | Spliff – Radio | **1980** | 1980 | 1984 | 2005 | 164k | `radio-spliff` |
| 70s | Burak Yeter – Crash | **2018** | 2018 | 2018 | 2018 | 163k | `crash-burakyeter` |
| 70s | Neil Diamond – Shilo | **1967** | 1967 | 1967 | 2017 | 163k | `shilo-neildiamond` |
| 70s | Electric Light Orchestra – A Long Time Gone | **2001** | 2001 | 2001 | 2001 | 162k | `alongtimegone-electriclightorchestra` |
| 70s | Sugababes – I'm Alright | **2022** | 2022 | 2022 | 2022 | 162k | `imalright-sugababes` |
| 70s | Felix De Luxe – Nächte Über's Eis | **1984** | 1984 | 2000 | 1992 | 160k | `nchteberseis-felixdeluxe` |
| 70s | Keith Marshall – Only Crying | **1981** | 1981 | 1981 | 2014 | 160k | `onlycrying-keithmarshall` |
| 70s | Electric Light Orchestra – Stranger On a Quiet Street | **2001** | 2001 | 2001 | 2001 | 159k | `strangeronaquietstreet-electriclightorchestra` |
| 70s | Pet Shop Boys – Se a vida è | **1996** | 1996 | 1996 | 2023 | 158k | `seavida-petshopboys` |
| 70s | Journey – Don't Stop Believin' | **1981** | 1981 | 1981 | 2001 | 158k | `dontstopbelievin-journey` |
| 70s | Robert Palmer – Addicted To Love | **1985** | 1985 | 1985 | 2007 | 157k | `addictedtolove-robertpalmer` |
| 70s | Triumvirat – Timothy | **2002** | 2002 | – | 2003 | 155k | `timothy-triumvirat` |
| 70s | Kissing The Pink – One Step | **1986** | 1986 | 1986 | 2012 | 154k | `onestep-kissingthepink` |
| 70s | BA Robertson – Bang Bang | **2012** | 2025 | – | 2012 | 154k | `bangbang-barobertson` |
| 70s | Soul Asylum – Runaway Train | **1991** | 1991 | 1992 | 2022 | 153k | `runawaytrain-soulasylum` |
| 70s | Change – Searching | **1980** | 1980 | 1980 | 2015 | 152k | `searching-change` |
| 70s | Mike Oldfield – Sheba | **1980** | 1980 | 1980 | 2012 | 151k | `sheba-mikeoldfield` |
| 70s | Tullio De Piscopo – Stop Bajon | **1983** | 1983 | 1983 | 1984 | 148k | `stopbajon-tulliodepiscopo` |
| 70s | Ich + Ich – Stark | **2007** | – | 2007 | 2007 | 148k | `stark-ichich` |
| 70s | The Stranglers – No Mercy | **1984** | 1984 | 1984 | 2010 | 148k | `nomercy-thestranglers` |
| 70s | Eloy – Atlantis' Agony At June 5th, 8498, 13 p.m. Gregorian Earthtime | **2014** | 2014 | – | 2019 | 147k | `atlantisagonyatjune5th849813pmgregorianearthtime-eloy` |
| 70s | Ultravox – One Small Day | **1984** | 1984 | 1984 | 1984 | 147k | `onesmallday-ultravox` |
| 70s | Beth Ditto – Good Night Good Morning | **2011** | 2011 | 2011 | 2011 | 147k | `goodnightgoodmorning-bethditto` |
| 70s | Spliff – Heut' Nacht | **1982** | 1982 | 1982 | 2005 | 146k | `heutnacht-spliff` |
| 70s | Yes – Dance of the Dawn (Previously Unissued) | **2008** | – | – | 2008 | 145k | `danceofthedawn-yes` |
| 70s | Montell Jordan – This Is How We Do It | **1995** | 1995 | 1995 | 1995 | 144k | `thisishowwedoit-montelljordan` |
| 70s | Jethro Tull – Living in These Hard Times | **1988** | 1988 | – | 2003 | 143k | `livinginthesehardtimes-jethrotull` |
| 70s | Marquess – La vida es limonada | **2008** | 2008 | 2008 | 2008 | 141k | `lavidaeslimonada-marquess` |
| 70s | Mick Jagger – Lonely At The Top | **1985** | 1985 | 1985 | 2019 | 141k | `lonelyatthetop-mickjagger` |
| 70s | Daryl Hall & John Oates – Out of Touch | **1984** | 1984 | 1984 | 2008 | 141k | `outoftouch-darylhalljohnoates` |
| 70s | Secret Service – Ye Si Ca | **1980** | 1980 | 1980 | 2021 | 139k | `yesica-secretservice` |
| 70s | Mick Jagger – 1/2 A Loaf | **1985** | – | 1985 | 2019 | 138k | `12aloaf-mickjagger` |
| 70s | Junior – Mama Used To Say | **1981** | 1981 | 1999 | 2010 | 137k | `mamausedtosay-junior` |
| 70s | Eloy – The Midnight-Fight / The Victory Of Mental Force | **2003** | – | 2003 | 2019 | 137k | `themidnightfightthevictoryofmentalforce-eloy` |
| 70s | Animotion – Obsession | **1984** | 1984 | 1984 | 2010 | 137k | `obsession-animotion` |
| 70s | Eve – Who's That Girl? | **2001** | 2001 | 1983 | 2001 | 134k | `whosthatgirl-eve` |
| 70s | Pachanga – Loco | **2005** | 2005 | 2005 | 2017 | 133k | `loco-pachanga` |
| 70s | Fleetwood Mac – Hold Me | **1982** | 1982 | 1980 | 2016 | 131k | `holdme-fleetwoodmac` |
| 70s | Sugababes – Too Lost In You | **2003** | 2003 | 2003 | 2006 | 131k | `toolostinyou-sugababes` |
| 70s | Hot Chocolate – Tears on the Telephone | **1983** | 1983 | 1983 | 1987 | 128k | `tearsonthetelephone-hotchocolate` |
| 70s | Iggy Pop – Bang Bang | **1981** | 1981 | 1981 | 2000 | 127k | `bangbang-iggypop` |
| 70s | Nicky Jam – Fan de Tus Fotos | **2021** | 2021 | 2021 | 2021 | 127k | `fandetusfotos-nickyjam` |
| 70s | David Guetta – When Love Takes Over (feat. Kelly Rowland) | **2009** | 2009 | 2009 | 2016 | 126k | `whenlovetakesover-davidguetta` |
| 70s | Salvatore Adamo – Es geht eine träne auf reisen | **1988** | – | 1988 | 2003 | 126k | `esgehteinetrneaufreisen-salvatoreadamo` |
| 70s | Jethro Tull – One White Duck / 0" = Nothing at All | **2002** | – | – | 2002 | 125k | `onewhiteduck0nothingatall-jethrotull` |
| 70s | Juli – Dieses Leben | **2006** | 2006 | 2006 | 2006 | 124k | `diesesleben-juli` |
| 70s | Lisa Marie – Something's Jumpin' in Your Shirt (with Malcolm McLaren & The Bootzilla Orchestra) | **1989** | – | 1989 | 1989 | 122k | `somethingsjumpininyourshirt-lisamarie` |
| 70s | Shalamar – Over And Over | **1983** | 1983 | 1983 | 2008 | 120k | `overandover-shalamar` |
| 70s | Juan Daniel – Buenos Momentos | **2020** | 2020 | 2017 | 2020 | 120k | `buenosmomentos-juandaniel` |
| 70s | Yazz – The Only Way Is Up | **1988** | 1988 | 1988 | 2010 | 120k | `theonlywayisup-yazz` |
| 70s | Lana Del Rey – Ride | **2012** | 2012 | 2012 | 2012 | 119k | `ride-lanadelrey` |
| 70s | Sandmann's Dummies feat. Pitty Platsch und Schnatte Rienchen – Ach du meine Nase | **1994** | 1994 | – | 2011 | 119k | `achdumeinenase-sandmannsdummies` |
| 70s | Paul McCartney – Hope Of Deliverance | **1992** | 1992 | 1993 | 2022 | 119k | `hopeofdeliverance-paulmccartney` |
| 70s | Bee Gees – Secret Love | **1991** | 1991 | 1991 | 2018 | 118k | `secretlove-beegees` |
| 70s | Mike Batt – The Winds Of Change | **1980** | 1980 | 1980 | 2020 | 117k | `thewindsofchange-mikebatt` |
| 70s | Ronan Keating – Life Is A Rollercoaster | **2000** | 2000 | 2000 | 2025 | 117k | `lifeisarollercoaster-ronankeating` |
| 70s | Odyssey – Going Back to My Roots | **1981** | 1981 | 1981 | 2013 | 116k | `goingbacktomyroots-odyssey` |
| 70s | Jeff Lynne's ELO – Standin' in the Rain | **2017** | 2017 | 2017 | 2017 | 116k | `standinintherain-jefflynneselo` |
| 70s | Mike Oldfield – Magic Touch | **1987** | 1987 | – | 2012 | 116k | `magictouch-mikeoldfield` |
| 70s | Triumvirat – E Minor 5/9 Minor 5 | **2003** | – | – | 2003 | 116k | `eminor59minor5-triumvirat` |
| 70s | Eruption – Go Johnny Go | **1994** | 1994 | 1994 | 2011 | 115k | `gojohnnygo-eruption` |
| 70s | Return to Forever – Celebration Suite, Pt. 1 | **2008** | – | – | 2008 | 113k | `celebrationsuitept1-returntoforever` |
| 70s | Kissing The Pink – Certain Things Are Likely | **1986** | 1986 | 1986 | 2012 | 113k | `certainthingsarelikely-kissingthepink` |
| 70s | Yes – Giants Under the Sun (Previously Unissued) | **2008** | – | – | 2008 | 112k | `giantsunderthesun-yes` |
| 70s | Eddie Murphy – Party All the Time | **1985** | 1985 | 1985 | 2013 | 112k | `partyallthetime-eddiemurphy` |
| 70s | Kissing The Pink – Never Too Late to Love You | **1986** | 1986 | 1986 | 2012 | 112k | `nevertoolatetoloveyou-kissingthepink` |
| 70s | XXL – It's Cool Man | **1994** | 1994 | – | 1995 | 111k | `itscoolman-xxl` |
| 70s | The James Hunter Six – Carina | **2019** | 2019 | 2008 | 2022 | 110k | `carina-thejameshuntersix` |
| 70s | R.I.O. – Hey Mama | **2020** | 2020 | 2004 | 2020 | 109k | `heymama-rio` |
| 70s | Clowns & Helden – Besser | **1986** | – | 1986 | 1987 | 108k | `besser-clownshelden` |
| 70s | Daddy Yankee – Mas Que Un Amigo | **2012** | 2012 | – | 2012 | 108k | `masqueunamigo-daddyyankee` |
| 70s | Mike Oldfield – The Bell | **1992** | 1992 | 1992 | 2014 | 107k | `thebell-mikeoldfield` |
| 70s | Vangelis – Nucleogenesis, Pt. 2 | **1997** | – | – | 1997 | 106k | `nucleogenesispt2-vangelis` |
| 70s | Enya – Orinoco Flow | **1988** | 1988 | 1988 | 2019 | 106k | `orinocoflow-enya` |
| 70s | Bad Manners – Spy I | **1980** | 1980 | – | 2011 | 105k | `spyi-badmanners` |
| 70s | Unheilig – Zeitreise | **2012** | 2012 | – | 2012 | 104k | `zeitreise-unheilig` |
| 70s | Rick Springfield – State of the Heart | **1985** | 1985 | 1981 | 1999 | 103k | `stateoftheheart-rickspringfield` |
| 70s | Club Nouveau – Rumors | **1998** | 1998 | 1986 | 2011 | 103k | `rumors-clubnouveau` |
| 70s | Change – Change of Heart | **1984** | 1984 | 1982 | 2015 | 102k | `changeofheart-change` |
| 70s | Return to Forever – No Mystery | **2008** | 2008 | 2008 | 2008 | 102k | `nomystery-returntoforever` |
| 70s | Rick Springfield – Celebrate Youth | **1985** | 1985 | 1981 | 1999 | 102k | `celebrateyouth-rickspringfield` |
| 70s | Altered Images – Happy Birthday | **1981** | 1981 | 1981 | 2007 | 101k | `happybirthday-alteredimages` |
| 70s | The Human League – Life On Your Own | **1984** | 1984 | 1984 | 2005 | 101k | `lifeonyourown-thehumanleague` |
| 70s | Fleetwood Mac – Straight Back | **1982** | 1982 | 1982 | 2016 | 101k | `straightback-fleetwoodmac` |
| 70s | Return to Forever – Hymn Of The 7th Galaxy | **2008** | 2008 | 2008 | 2008 | 100k | `hymnofthe7thgalaxy-returntoforever` |
| 70s | Van der Graaf Generator – Cat's Eye/Yellow Fever | **2005** | – | – | 2005 | 99k | `catseyeyellowfever-vandergraafgenerator` |
| 70s | Simply Red – Love Fire | **1987** | 1987 | 1987 | 2008 | 98k | `lovefire-simplyred` |
| 70s | Magma – Lirik Necronomicus Kant | **2006** | – | – | 2006 | 97k | `liriknecronomicuskant-magma` |
| 70s | The Blow Monkeys – It Doesn't Have to Be This Way | **1987** | 1987 | 1987 | 1999 | 97k | `itdoesnthavetobethisway-theblowmonkeys` |
| 70s | The Human League – Seconds | **1981** | 1981 | 1981 | 2003 | 97k | `seconds-thehumanleague` |
| 70s | Iggy Pop – Sea of Love | **1981** | 1981 | 1981 | 2000 | 93k | `seaoflove-iggypop` |
| 70s | Michael Bolton – Steel Bars | **1991** | 1991 | 1991 | 2016 | 92k | `steelbars-michaelbolton` |
| 70s | Mary J. Blige – Family Affair | **2000** | 2000 | 2001 | 2006 | 92k | `familyaffair-maryjblige` |
| 70s | Champaign – How 'Bout Us | **1981** | 1981 | 1900 | 1992 | 91k | `howboutus-champaign` |
| 70s | Magma – Maaht | **2006** | – | – | 2006 | 91k | `maaht-magma` |
| 70s | Gryphon – Crossing The Styles | **1995** | 1995 | 1964 | 2026 | 90k | `crossingthestyles-gryphon` |
| 70s | Gladys Knight & The Pips – Midnight Train to Georgia | **1964** | – | 1964 | 2010 | 90k | `midnighttraintogeorgia-gladysknightthepips` |
| 70s | a-ha – The Sun Always Shines on T.V. | **1985** | 1985 | 1985 | 2007 | 90k | `thesunalwaysshinesontv-aha` |
| 70s | Daryl Hall & John Oates – Kiss on My List | **1900** | – | 1900 | 2003 | 89k | `kissonmylist-darylhalljohnoates` |
| 70s | Markus – Schön sind wir sowieso | **1982** | 1982 | – | 2015 | 89k | `schnsindwirsowieso-markus` |
| 70s | Peter Maffay – Mein Kind Digitally Remastered | **1980** | – | – | 1980 | 89k | `meinkinddigitallyremastered-petermaffay` |
| 70s | Ricchi e Poveri – M'innamoro di te | **1981** | 1981 | 1983 | 1994 | 88k | `minnamorodite-ricchiepoveri` |
| 70s | Chris Norman – Broken Heroes | **1986** | 1986 | 1986 | 2004 | 87k | `brokenheroes-chrisnorman` |
| 70s | Marquess – Bienvenido | **2012** | 2012 | – | 2012 | 86k | `bienvenido-marquess` |
| 70s | ABC – Night You Murdered Love (The Whole Story) | **1987** | 1987 | 1987 | 2022 | 84k | `nightyoumurderedlove-abc` |
| 70s | Kid Creole and The Coconuts – I'm A Wonderful Thing, Baby (Original 12") | **1993** | 1993 | – | 2010 | 84k | `imawonderfulthingbaby-kidcreoleandthecoconuts` |
| 70s | Wax – Bridge to Your Heart | **1987** | 1987 | 1987 | 2010 | 83k | `bridgetoyourheart-wax` |
| 70s | Smokie – Little Town Flirt | **1981** | 1981 | 1981 | 2017 | 83k | `littletownflirt-smokie` |
| 70s | Jethro Tull – A Stitch in Time | **1988** | 1988 | – | 2004 | 82k | `astitchintime-jethrotull` |
| 70s | Steve Arrington – Feel so Real | **1985** | 1985 | 1985 | 2019 | 80k | `feelsoreal-stevearrington` |
| 70s | Matthew Wilder – Break My Stride | **1983** | 1983 | 1983 | 2018 | 80k | `breakmystride-matthewwilder` |
| 70s | Eric B. & Rakim – Paid In Full | **1987** | – | 1987 | 2006 | 78k | `paidinfull-ericbrakim` |
| 70s | Boney M. – Felicidad (Margherita) | **1980** | 1980 | 1980 | 2008 | 77k | `felicidad-boneym` |
| 70s | Johnny Logan – Hold Me Now | **1987** | 1987 | 1987 | 1992 | 76k | `holdmenow-johnnylogan` |
| 70s | Creedence Clearwater Revival – Bad Moon Rising | **1969** | 1969 | 1969 | 2011 | 76k | `badmoonrising-creedenceclearwaterrevival` |
| 70s | Söhne Mannheims – Vielleicht | **2004** | 2004 | 2001 | 2015 | 73k | `vielleicht-shnemannheims` |
| 70s | Bad Manners – Doris | **1980** | 1980 | – | 2011 | 73k | `doris-badmanners` |
| 70s | Jethro Tull – King Henry's Madrigal | **1988** | 1988 | – | 2004 | 72k | `kinghenrysmadrigal-jethrotull` |
| 70s | Dave Stewart – It's My Party | **1981** | 1981 | 1963 | 2016 | 71k | `itsmyparty-davestewart` |
| 70s | Ronan Keating – When You Say Nothing At All | **1999** | 1999 | 1988 | 2025 | 70k | `whenyousaynothingatall-ronankeating` |
| 70s | Marquess – Pista de Baile | **2020** | 2020 | 2020 | 2020 | 70k | `pistadebaile-marquess` |
| 70s | Fleetwood Mac – Albatross | **1968** | 1968 | 1968 | 2019 | 70k | `albatross-fleetwoodmac` |
| 70s | Haircut 100 – Fantastic Day | **1982** | 2014 | 1982 | 2011 | 69k | `fantasticday-haircut100` |
| 70s | Rod Stewart – What Am I Gonna Do (I'm so in Love with You) | **1983** | 1983 | 1983 | 2015 | 68k | `whatamigonnado-rodstewart` |
| 70s | Garland Jeffreys – Surrender | **1982** | 1982 | 1983 | 2025 | 67k | `surrender-garlandjeffreys` |
| 70s | Status Quo – Bad Company | **2001** | 2001 | – | 2005 | 67k | `badcompany-statusquo` |
| 70s | Sandy Wagner – Joanna träumt | **2008** | 2008 | 2008 | 2013 | 67k | `joannatrumt-sandywagner` |
| 70s | Paso Doble – Herz an Herz | **1985** | 1985 | 2021 | 2006 | 66k | `herzanherz-pasodoble` |
| 70s | Tina Turner – What's Love Got to Do with It | **1984** | 1984 | 1984 | 2019 | 65k | `whatslovegottodowithit-tinaturner` |
| 70s | Grace Jones – Pull Up To The Bumper | **1981** | 1981 | 1981 | 2010 | 65k | `pulluptothebumper-gracejones` |
| 70s | ZZ Top – Gimme All Your Lovin' | **1983** | 1983 | 1983 | 2019 | 65k | `gimmeallyourlovin-zztop` |
| 70s | Daryl Hall & John Oates – One On One | **1982** | – | 1982 | 2006 | 64k | `oneonone-darylhalljohnoates` |
| 70s | Harold Melvin & The Blue Notes – If You Don't Know Me By Now | **1968** | – | 1968 | 2008 | 63k | `ifyoudontknowmebynow-haroldmelvinthebluenotes` |
| 70s | The Human League – The Sign | **1984** | 1984 | 1984 | 2012 | 63k | `thesign-thehumanleague` |
| 70s | Sean Tyla – Breakfast In Marin (From 'Just Popped Out') | **1980** | – | 1980 | 2007 | 62k | `breakfastinmarin-seantyla` |
| 70s | Red Box – Lean on Me (Ah-li-ayo) | **1985** | 1985 | 1985 | 2019 | 59k | `leanonme-redbox` |
| 70s | Naaz – Words | **2017** | 2017 | 2017 | 2018 | 58k | `words-naaz` |
| 70s | Return to Forever – Celebration Suite, Pt. 2 | **2008** | – | – | 2008 | 57k | `celebrationsuitept2-returntoforever` |
| 70s | The Chordettes – Lollipop | **1950** | 1950 | 1958 | 2008 | 56k | `lollipop-thechordettes` |
| 70s | Level 42 – Hot Water | **1984** | 1984 | 1983 | 2002 | 54k | `hotwater-level42` |
| 70s | Odyssey – Use It Up and Wear It Out | **1980** | 1980 | 1980 | 2011 | 53k | `useitupandwearitout-odyssey` |
| 70s | Rick Springfield – Jessie's Girl | **1980** | 1980 | 1981 | 2018 | 51k | `jessiesgirl-rickspringfield` |
| 70s | Boney M. – Kalimba De Luna | **1984** | 1984 | 1984 | 2009 | 51k | `kalimbadeluna-boneym` |
| 70s | Level 42 – The Chant Has Begun | **1984** | 1984 | 1983 | 2002 | 49k | `thechanthasbegun-level42` |
| 70s | Spike – Wake Up | **1999** | 1999 | 1999 | 2022 | 49k | `wakeup-spike` |
| 70s | Jethro Tull – Kelpie | **1988** | 1988 | – | 2004 | 48k | `kelpie-jethrotull` |
| 70s | Enigma – Return To Innocence | **1993** | 1993 | 1993 | 2023 | 47k | `returntoinnocence-enigma` |
| 70s | Southside Johnny & The Asbury Jukes – Vertigo | **2021** | – | – | 2021 | 45k | `vertigo-southsidejohnnytheasburyjukes` |
| 70s | The Verve – Bitter Sweet Symphony | **1997** | 1997 | 1997 | 2003 | 43k | `bittersweetsymphony-theverve` |
| 70s | The Conway Brothers – Turn It Up | **1985** | 1985 | 1985 | 1985 | 43k | `turnitup-theconwaybrothers` |
| 70s | Big Audio Dynamite – E=MC2 | **1985** | 2013 | 1985 | 2011 | 42k | `emc2-bigaudiodynamite` |
| 70s | Felix De Luxe – Eddie Ist Wieder Da | **1984** | 1984 | 2000 | 1992 | 40k | `eddieistwiederda-felixdeluxe` |
| 70s | Felix De Luxe – Marie | **1984** | 1984 | – | 1992 | 40k | `marie-felixdeluxe` |
| 70s | Crowded House – Don't Dream It's Over | **1986** | 1986 | 1986 | 2016 | 39k | `dontdreamitsover-crowdedhouse` |
| 70s | Spike – Responsible | **1999** | 1999 | 1999 | 2022 | 39k | `responsible-spike` |
| 70s | Felix De Luxe – (Ich Klau Dir Den) Sand Am Meer | **1984** | 1984 | – | 1992 | 39k | `sandammeer-felixdeluxe` |
| 70s | Jaki Graham – Set Me Free | **1986** | 1986 | 1986 | 2017 | 39k | `setmefree-jakigraham` |
| 70s | Bad Manners – Just a Feeling | **1980** | 1980 | 1981 | 2014 | 38k | `justafeeling-badmanners` |
| 70s | Wolf Maahn – Fieber | **1984** | 1984 | 2017 | 2015 | 38k | `fieber-wolfmaahn` |
| 70s | a-ha – The Living Daylights | **1987** | 1987 | 1987 | 1988 | 37k | `thelivingdaylights-aha` |
| 70s | Ronan Keating – Lovin' Each Day | **2000** | 2000 | 2000 | 2025 | 37k | `lovineachday-ronankeating` |
| 70s | Jethro Tull – Crossword | **1988** | 1988 | – | 2004 | 34k | `crossword-jethrotull` |
| 70s | Divine – Shake It Up | **1983** | 1983 | 1982 | 2009 | 33k | `shakeitup-divine` |
| 70s | Garland Jeffreys – Fidelity | **1982** | 1982 | 1983 | 2025 | 32k | `fidelity-garlandjeffreys` |
| 70s | Wet Wet Wet – Love Is All Around (From "Four Weddings And A Funeral") | **2019** | 2019 | – | 2023 | 31k | `loveisallaround-wetwetwet` |
| 70s | Sandy Wagner – Wo warst Du | **2008** | 2008 | 2008 | 2008 | 30k | `wowarstdu-sandywagner` |
| 70s | Andra True – More, More, More | **2010** | – | – | 2010 | 30k | `moremoremore-andratrue` |
| 70s | The Blow Monkeys – The Higher Ground | **1999** | 1999 | 1999 | 1999 | 30k | `thehigherground-theblowmonkeys` |
| 70s | Len Barry – 1-2-3 | **1989** | 1989 | 1965 | 2012 | 30k | `123-lenbarry` |
| 70s | Ziggy Marley & The Melody Makers – Tomorrow People | **1988** | – | 1988 | 2011 | 30k | `tomorrowpeople-ziggymarleythemelodymakers` |
| 70s | BA Robertson – Kool in the Kaftan | **1980** | – | – | 1980 | 28k | `koolinthekaftan-barobertson` |
| 70s | Sophia Loren – Bing! Bang! Bong! | **1955** | 1955 | 1957 | 2021 | 27k | `bingbangbong-sophialoren` |
| 70s | Nik Kershaw – The Riddle | **1984** | 1984 | 1984 | 1991 | 27k | `theriddle-nikkershaw` |
| 70s | Captain Jack – Vamos a la Playa | **2003** | 2003 | 1990 | 2016 | 27k | `vamosalaplaya-captainjack` |
| 70s | Marillion – Kayleigh | **1985** | 1985 | 1984 | 2020 | 26k | `kayleigh-marillion` |
| 70s | Sandy Wagner – Sie tanzt den Rhythmus dieser Nacht | **2006** | 2006 | 2007 | 2008 | 26k | `sietanztdenrhythmusdiesernacht-sandywagner` |
| 70s | Hot Chocolate – I Gave You My Heart | **1983** | 1983 | – | 2011 | 26k | `igaveyoumyheart-hotchocolate` |
| 70s | The Champs – Tequila | **1958** | 1958 | 1958 | 2009 | 26k | `tequila-thechamps` |
| 70s | Kissing The Pink – Can You Hear Me | **1986** | 1986 | 1986 | 2012 | 25k | `canyouhearme-kissingthepink` |
| 70s | Santa Esmeralda – Don't Let Me Be Misunderstood - Esmeralda Suite | **2019** | 2019 | – | 2022 | 23k | `dontletmebemisunderstood-santaesmeralda` |
| 70s | Jackie Wilson – Reet Petite | **1957** | 1957 | 1957 | 2014 | 22k | `reetpetite-jackiewilson` |
| 70s | Harpo – With a Girl Like You | **1991** | 1991 | – | 1993 | 22k | `withagirllikeyou-harpo` |
| 70s | Shaggy – Use Me | **2019** | 2019 | 2019 | 2019 | 20k | `useme-shaggy` |
| 70s | Kissing The Pink – The Other Side of Heaven | **1999** | 1999 | 1984 | 2012 | 19k | `theothersideofheaven-kissingthepink` |
| 70s | Shaggy – Love Me Now | **2019** | 2019 | – | 2019 | 19k | `lovemenow-shaggy` |
| 70s | Felix De Luxe – Saxofone | **1984** | 1984 | – | 1992 | 18k | `saxofone-felixdeluxe` |
| 70s | Laurel & Hardy – Honolulu Baby | **1992** | – | 1992 | 2000 | 7k | `honolulubaby-laurelhardy` |
| 70s | Stevie Nicks – Rooms on Fire | **1989** | 1989 | 1989 | 2020 | 3k | `roomsonfire-stevienicks` |
| 70s | Marquess – Vuela | **2020** | 2020 | 2020 | 2020 | 2k | `vuela-marquess` |
| 70s | Dion – Runaround Sue | **1961** | 1961 | 1961 | 2015 | 2k | `runaroundsue-dion` |
| 70s | Peter Schilling – Major Tom (Coming Home) | **1982** | 1982 | 1982 | 2016 | 0k | `majortom-peterschilling` |

## 80s — all sources agree it's outside the decade (650)

| Genre | Song | Year | MB | iTunes | Deezer | Rank | Key |
|---|---|---|---|---|---|---|---|
| 80s | R.E.M. – Man On The Moon | **1992** | 1992 | 1992 | 2016 | 656k | `manonthemoon-rem` |
| 80s | R.E.M. – Drive | **1992** | 1992 | 1992 | 2016 | 650k | `drive-rem` |
| 80s | Barbra Streisand – Guilty (feat. Barry Gibb) | **1962** | – | 1962 | 2002 | 648k | `guilty-barbrastreisand` |
| 80s | Midnight Oil – Blue Sky Mine | **1990** | 1990 | 1990 | 1990 | 642k | `blueskymine-midnightoil` |
| 80s | XTC – Making Plans For Nigel | **1979** | 1979 | 1979 | 2003 | 642k | `makingplansfornigel-xtc` |
| 80s | Q Lazzarus – Goodbye Horses - Single | **2013** | – | – | 2013 | 641k | `goodbyehorses-qlazzarus` |
| 80s | Tears for Fears – Break It Down Again | **1993** | 1993 | 1993 | 1993 | 637k | `breakitdownagain-tearsforfears` |
| 80s | The Clash – I Fought the Law | **1979** | 1979 | 1965 | 2013 | 634k | `ifoughtthelaw-theclash` |
| 80s | The Clash – The Guns of Brixton | **1979** | 1979 | 1979 | 1979 | 603k | `thegunsofbrixton-theclash` |
| 80s | Divinyls – I Touch Myself | **1990** | 1990 | 1990 | 1992 | 592k | `itouchmyself-divinyls` |
| 80s | Guru Josh – Infinity | **1990** | 1990 | 1990 | 1990 | 584k | `infinity-gurujosh` |
| 80s | The Clash – Train in Vain | **1979** | 1979 | 1979 | 2013 | 574k | `traininvain-theclash` |
| 80s | The Police – Roxanne | **1978** | 1978 | 1978 | 2019 | 567k | `roxanne-thepolice` |
| 80s | James – Laid | **1993** | 1993 | 1993 | 1998 | 560k | `laid-james` |
| 80s | The Cars – Just What I Needed | **1978** | 1978 | 1978 | 1999 | 556k | `justwhatineeded-thecars` |
| 80s | Donna Summer – I Feel Love | **1977** | 1977 | 1977 | 1991 | 540k | `ifeellove-donnasummer` |
| 80s | R.E.M. – Nightswimming | **1992** | 1992 | 1992 | 2016 | 539k | `nightswimming-rem` |
| 80s | Linear – Sending All My Love | **1990** | 1990 | 1990 | 2005 | 536k | `sendingallmylove-linear` |
| 80s | Vangelis – Main Titles | **1963** | 1963 | – | 1994 | 533k | `maintitles-vangelis` |
| 80s | The Clash – Lost in the Supermarket | **1979** | 1979 | 1979 | 1979 | 531k | `lostinthesupermarket-theclash` |
| 80s | L7 – Pretend We're Dead | **1992** | 1992 | 1992 | 2009 | 528k | `pretendweredead-l7` |
| 80s | The Police – Walking On The Moon | **1979** | 1979 | 1979 | 2019 | 525k | `walkingonthemoon-thepolice` |
| 80s | Grace – Not over Yet | **2026** | 2026 | 2026 | 2026 | 521k | `notoveryet-grace` |
| 80s | Jonathan Bree – You're So Cool | **2017** | 2017 | 2017 | 2018 | 515k | `youresocool-jonathanbree` |
| 80s | The Cure – Grinding Halt | **1979** | 1979 | 1979 | 2005 | 513k | `grindinghalt-thecure` |
| 80s | Vangelis – Rachel's Song | **1994** | 1994 | 1992 | 1994 | 504k | `rachelssong-vangelis` |
| 80s | The Clash – Rudie Can't Fail | **1979** | 1979 | 1979 | 1979 | 500k | `rudiecantfail-theclash` |
| 80s | Moenia – Manto Estelar | **1999** | 1999 | 1999 | 2005 | 493k | `mantoestelar-moenia` |
| 80s | Vangelis – Blade Runner (End Titles) | **1994** | 1994 | 1994 | 1994 | 493k | `bladerunner-vangelis` |
| 80s | Fobia – Vivo | **1995** | 1995 | 1995 | 1995 | 492k | `vivo-fobia` |
| 80s | Emmanuelle – Italove | **2016** | 2016 | 2016 | 2016 | 479k | `italove-emmanuelle` |
| 80s | Vangelis – Tears in Rain | **1993** | 1993 | 1994 | 1994 | 477k | `tearsinrain-vangelis` |
| 80s | Depeche Mode – Useless | **1997** | – | 1997 | 2004 | 476k | `useless-depechemode` |
| 80s | Vangelis – Blush Response | **1994** | 1994 | 1994 | 1994 | 473k | `blushresponse-vangelis` |
| 80s | Midnight Oil – Forgotten Years | **1990** | 1990 | 1990 | 1990 | 470k | `forgottenyears-midnightoil` |
| 80s | Maldita Vecindad y Los Hijos del 5to Patio – Pachuco | **1991** | 2015 | 1991 | 1991 | 470k | `pachuco-malditavecindadyloshijosdel5topatio` |
| 80s | Fobia – El Microbito | **1990** | 1990 | 1990 | 2012 | 468k | `elmicrobito-fobia` |
| 80s | The Cure – Jumping Someone Else's Train | **1979** | 1979 | 1979 | 2005 | 466k | `jumpingsomeoneelsestrain-thecure` |
| 80s | Depeche Mode – It's No Good | **1997** | 1997 | 1997 | 1997 | 466k | `itsnogood-depechemode` |
| 80s | UB40 – (I Can't Help) Falling In Love With You | **1993** | 1993 | 1993 | 2003 | 462k | `fallinginlovewithyou-ub40` |
| 80s | Vangelis – Wait for Me | **1994** | 1994 | 1992 | 1994 | 462k | `waitforme-vangelis` |
| 80s | Mind Enterprises – Idol | **2017** | 2017 | 2017 | 2019 | 461k | `idol-mindenterprises` |
| 80s | The Go-Go's – Our Lips Are Sealed | **1979** | – | 1979 | 1994 | 461k | `ourlipsaresealed-thegogos` |
| 80s | Moenia – Morir Tres Veces | **2012** | 2012 | 2012 | 2012 | 456k | `morirtresveces-moenia` |
| 80s | James – Born Of Frustration | **1992** | 1992 | 1992 | 1998 | 453k | `bornoffrustration-james` |
| 80s | The Cure – Fire In Cairo | **1979** | 1979 | 1979 | 2005 | 448k | `fireincairo-thecure` |
| 80s | Vangelis – One More Kiss, Dear | **1994** | 1994 | 1990 | 1994 | 448k | `onemorekissdear-vangelis` |
| 80s | The Clash – Clampdown | **1979** | 1979 | 1979 | 1979 | 434k | `clampdown-theclash` |
| 80s | UB40 – Here I Am / Small Axe (Come And Take Me) | **2003** | – | – | 2003 | 430k | `hereiamsmallaxe-ub40` |
| 80s | The Police – So Lonely | **1978** | 1978 | 1978 | 2002 | 427k | `solonely-thepolice` |
| 80s | Vangelis – Tales of the Future | **1993** | 1993 | 1994 | 1994 | 422k | `talesofthefuture-vangelis` |
| 80s | R.E.M. – Try Not To Breathe | **1992** | 1992 | 1992 | 2016 | 422k | `trynottobreathe-rem` |
| 80s | Fobia – Hoy Tengo Miedo | **2004** | 2004 | 2005 | 2005 | 420k | `hoytengomiedo-fobia` |
| 80s | R.E.M. – Texarkana | **1991** | 1991 | 1991 | 2016 | 420k | `texarkana-rem` |
| 80s | R.E.M. – Losing My Religion | **1991** | 1991 | 1991 | 2016 | 416k | `losingmyreligion-rem` |
| 80s | JotDog – Las Pequeñas Cosas | **2009** | 2010 | 2009 | 2009 | 414k | `laspequeascosas-jotdog` |
| 80s | Nation of Language – On Division St | **2018** | 2018 | 2018 | 2020 | 407k | `ondivisionst-nationoflanguage` |
| 80s | Vangelis – Damask Rose | **1994** | 1994 | 1994 | 1994 | 405k | `damaskrose-vangelis` |
| 80s | Midnight Oil – King of The Mountain | **1990** | 1990 | 1990 | 1990 | 397k | `kingofthemountain-midnightoil` |
| 80s | James – Say Something | **1975** | 1975 | 1993 | 1998 | 393k | `saysomething-james` |
| 80s | The Clash – Police & Thieves | **1976** | – | 1976 | 1977 | 387k | `policethieves-theclash` |
| 80s | The 1975 – A Change Of Heart | **2016** | 2016 | 1960 | 2016 | 386k | `achangeofheart-the1975` |
| 80s | The Buggles – The Plastic Age | **1999** | – | 2013 | 1999 | 383k | `theplasticage-thebuggles` |
| 80s | Pet Shop Boys – New York City Boy | **1999** | 1999 | 1999 | 2009 | 381k | `newyorkcityboy-petshopboys` |
| 80s | World Party – Is It Like Today? | **1993** | 1993 | 1993 | 2006 | 380k | `isitliketoday-worldparty` |
| 80s | Pachanta – Self Control | **2023** | 2023 | – | 2023 | 374k | `selfcontrol-pachanta` |
| 80s | Depeche Mode – Home | **1997** | 1997 | 1997 | 1997 | 374k | `home-depechemode` |
| 80s | Mind Enterprises – S.H.A.K.E | **2019** | 2019 | 2018 | 2019 | 373k | `shake-mindenterprises` |
| 80s | UB40 – Bring Me Your Cup | **1993** | 1993 | 1993 | 1993 | 366k | `bringmeyourcup-ub40` |
| 80s | Bon Jovi – Runaway (Broadcast 1984) | **2018** | – | – | 2018 | 365k | `runaway-bonjovi` |
| 80s | Ramones – Rock 'n' Roll High School | **1979** | 1979 | 1978 | 2006 | 362k | `rocknrollhighschool-ramones` |
| 80s | The Clash – I'm Not Down | **1979** | 1979 | 1979 | 1979 | 361k | `imnotdown-theclash` |
| 80s | Café Tacvba – Volver A Comenzar | **2007** | 2007 | 2007 | 2007 | 358k | `volveracomenzar-caftacvba` |
| 80s | Fobia – Hipnotízame | **1995** | 1995 | 1995 | 1995 | 354k | `hipnotzame-fobia` |
| 80s | The Specials – Too Much Too Young | **1979** | 1979 | 1979 | 1979 | 349k | `toomuchtooyoung-thespecials` |
| 80s | Split Enz – I Got You | **1979** | 1979 | 1979 | 2020 | 347k | `igotyou-splitenz` |
| 80s | The Clash – (White Man) in Hammersmith Palais | **1978** | 1978 | 1977 | 2013 | 343k | `inhammersmithpalais-theclash` |
| 80s | Wolfsheim – Once In A Lifetime | **1998** | 1998 | 1998 | 2012 | 343k | `onceinalifetime-wolfsheim` |
| 80s | Depeche Mode – Insight | **1997** | 1997 | 1997 | 1997 | 342k | `insight-depechemode` |
| 80s | Utah Saints – Something Good | **1992** | 1992 | 1992 | 1992 | 340k | `somethinggood-utahsaints` |
| 80s | Moenia – En Que Momento? | **2003** | 2003 | 1999 | 2003 | 330k | `enquemomento-moenia` |
| 80s | Orchestral Manoeuvres in the Dark – Pandora's Box | **1991** | 1991 | 1991 | 2007 | 328k | `pandorasbox-orchestralmanoeuvresinthedark` |
| 80s | The Smashing Pumpkins – Eye | **1995** | 1995 | 1997 | 2018 | 326k | `eye-thesmashingpumpkins` |
| 80s | Maldita Vecindad y Los Hijos del 5to Patio – Un Gran Circo | **1991** | 2015 | 1991 | 1991 | 322k | `ungrancirco-malditavecindadyloshijosdel5topatio` |
| 80s | Saga – Don't Be Late (Chapter 2) | **2005** | 2005 | – | 2009 | 322k | `dontbelate-saga` |
| 80s | Oingo Boingo – Skin | **1990** | 1990 | 1990 | 2018 | 318k | `skin-oingoboingo` |
| 80s | Victimas Del Doctor Cerebro – Ya Tus Amigos | **1995** | 1995 | 1994 | 2005 | 316k | `yatusamigos-victimasdeldoctorcerebro` |
| 80s | Los Amantes De Lola – Beber de Tu Sangre | **1998** | 1998 | 1991 | 2014 | 315k | `beberdetusangre-losamantesdelola` |
| 80s | David Bowie – Rebel Rebel | **1974** | 1974 | 1974 | 2002 | 311k | `rebelrebel-davidbowie` |
| 80s | Moenia – Juegos de Amor | **2004** | 2004 | 2000 | 2005 | 310k | `juegosdeamor-moenia` |
| 80s | B-Movie – Nowhere Girl (Extended) | **2016** | 2016 | 2016 | 2016 | 309k | `nowheregirl-bmovie` |
| 80s | Fobia – La Iguana | **1990** | 1990 | 1990 | 2012 | 308k | `laiguana-fobia` |
| 80s | The Shamen – Move Any Mountian | **1990** | 2022 | 1990 | 1990 | 308k | `moveanymountian-theshamen` |
| 80s | Mind Enterprises – Ballare | **2019** | 2019 | 2019 | 2019 | 308k | `ballare-mindenterprises` |
| 80s | Ramones – Beat on the Brat | **1976** | 1976 | 1976 | 2006 | 306k | `beatonthebrat-ramones` |
| 80s | Aleks Syntek – El Camino | **1993** | 1993 | 1994 | 2005 | 306k | `elcamino-alekssyntek` |
| 80s | Fobia – No Eres Yo | **2005** | 2005 | 2005 | 2005 | 303k | `noeresyo-fobia` |
| 80s | Fobia – Camila | **1992** | 1992 | 1991 | 2012 | 302k | `camila-fobia` |
| 80s | Jan Hammer – Rain | **2002** | 2002 | 2002 | 2018 | 302k | `rain-janhammer` |
| 80s | Flamin' Groovies – Shake Some Action | **1976** | 1976 | 1970 | 2008 | 301k | `shakesomeaction-flamingroovies` |
| 80s | Information Society – Crybaby | **1992** | 1992 | 1992 | 1992 | 297k | `crybaby-informationsociety` |
| 80s | Manu Chao – A Cosa | **2007** | 2007 | 2007 | 2008 | 296k | `acosa-manuchao` |
| 80s | Capital Cities – Safe and Sound | **2011** | 2011 | 2011 | 2014 | 295k | `safeandsound-capitalcities` |
| 80s | Tears for Fears – Ashes To Ashes | **1992** | 1992 | 1996 | 1996 | 293k | `ashestoashes-tearsforfears` |
| 80s | The Clash – Remote Control | **1977** | 1977 | 1977 | 1977 | 288k | `remotecontrol-theclash` |
| 80s | Moenia – Lo Prometí | **2026** | 2026 | 2025 | 2026 | 287k | `lopromet-moenia` |
| 80s | The Clash – Clash City Rockers | **1978** | 1978 | 1977 | 2013 | 283k | `clashcityrockers-theclash` |
| 80s | Moenia – En Algún Lugar | **2004** | 2004 | 2000 | 2005 | 279k | `enalgnlugar-moenia` |
| 80s | Jan Hammer – The Talk | **2002** | 2002 | 2002 | 2018 | 277k | `thetalk-janhammer` |
| 80s | Maldita Vecindad y Los Hijos del 5to Patio – Pata de Perro | **1991** | 2015 | 1991 | 1991 | 275k | `patadeperro-malditavecindadyloshijosdel5topatio` |
| 80s | Neon Trees – 1983 | **2010** | 2010 | 2010 | 2010 | 274k | `1983-neontrees` |
| 80s | La Portuaria – Selva | **1993** | 1993 | 1997 | 2005 | 274k | `selva-laportuaria` |
| 80s | Depeche Mode – The Bottom Line | **1997** | 1997 | 1997 | 1997 | 273k | `thebottomline-depechemode` |
| 80s | Righeira – Vamos a la Playa (1983 Maxi) | **2012** | – | – | 2012 | 270k | `vamosalaplaya-righeira` |
| 80s | Authority Zero – Mexican Radio | **2004** | 2004 | 2004 | 2004 | 270k | `mexicanradio-authorityzero` |
| 80s | The Police – Re-Humanise Yourself | **2019** | – | – | 2019 | 269k | `rehumaniseyourself-thepolice` |
| 80s | Depeche Mode – Freestate | **1997** | 1997 | 1997 | 1997 | 269k | `freestate-depechemode` |
| 80s | La Ley – Doble Opuesto | **1990** | 1990 | – | 2018 | 268k | `dobleopuesto-laley` |
| 80s | Moenia – Regreso A Casa | **1999** | 1999 | 1999 | 2005 | 261k | `regresoacasa-moenia` |
| 80s | Paul Hardcastle – 19 Original | **1995** | 1995 | 2015 | 2018 | 258k | `19original-paulhardcastle` |
| 80s | Fobia – Miel del Escorpión | **1993** | 1993 | 1993 | 1993 | 252k | `mieldelescorpin-fobia` |
| 80s | Moenia – Molde Perfecto | **2001** | 2001 | 2001 | 2001 | 250k | `moldeperfecto-moenia` |
| 80s | Moenia – Llegaste A Mi | **2001** | 2001 | 2001 | 2001 | 249k | `llegasteami-moenia` |
| 80s | John Travolta – The Grease Megamix | **1990** | 1990 | – | 2023 | 245k | `thegreasemegamix-johntravolta` |
| 80s | Eric Serra – The Big Blue (Ouverture) | **1991** | 1991 | – | 2019 | 239k | `thebigblue-ericserra` |
| 80s | David Bowie – “Heroes” | **1977** | 1977 | 1975 | 2017 | 238k | `heroes-davidbowie` |
| 80s | Nation of Language – Friend Machine | **2020** | 2020 | 2020 | 2020 | 237k | `friendmachine-nationoflanguage` |
| 80s | Jethro Tull – She Said She Was a Dancer | **1997** | 1997 | – | 2005 | 235k | `shesaidshewasadancer-jethrotull` |
| 80s | O. Children – Dead Disco Dancer | **2009** | 2009 | 2009 | 2009 | 232k | `deaddiscodancer-ochildren` |
| 80s | Francesc Picas – Locos Por Amor | **1994** | 1994 | 1994 | 1994 | 232k | `locosporamor-francescpicas` |
| 80s | Cetu Javu – Adonde | **1990** | 1990 | 2009 | 2009 | 231k | `adonde-cetujavu` |
| 80s | Moenia – Ya No Es Así | **1999** | 1999 | 1999 | 2005 | 228k | `yanoesas-moenia` |
| 80s | Wolfsheim – Find You're Gone | **2003** | 2003 | 2003 | 2012 | 227k | `findyouregone-wolfsheim` |
| 80s | Röyksopp – Ice Machine (Lost Tapes) | **2019** | – | – | 2019 | 226k | `icemachine-ryksopp` |
| 80s | The Agnes Circle – Porcelain | **2016** | 2016 | 2016 | 2016 | 226k | `porcelain-theagnescircle` |
| 80s | UB40 – Higher Ground | **1993** | 1993 | 1973 | 1993 | 224k | `higherground-ub40` |
| 80s | Jan Hammer – Clues | **2002** | 2002 | 2002 | 2018 | 223k | `clues-janhammer` |
| 80s | Falco – Der Kommissar Extended Version | **2012** | 2012 | – | 2019 | 222k | `derkommissarextendedversion-falco` |
| 80s | Javiera Mena – Yo No Te Pido la Luna | **2006** | 2006 | 2006 | 2006 | 220k | `yonotepidolaluna-javieramena` |
| 80s | Soft Cell – Tainted Love '91 | **1991** | 1991 | 1991 | 2001 | 219k | `taintedlove91-softcell` |
| 80s | OBK – El cielo no entiende | **2000** | 2000 | 2000 | 2003 | 216k | `elcielonoentiende-obk` |
| 80s | Alphaville – Monkey in the Moon | **1997** | 1997 | 1997 | 2005 | 216k | `monkeyinthemoon-alphaville` |
| 80s | The Cars – Let's Go | **1979** | 1979 | 1979 | 2017 | 214k | `letsgo-thecars` |
| 80s | El Último de la Fila – Cuando el mar te tenga | **1990** | 1990 | 1990 | 1990 | 214k | `cuandoelmartetenga-elltimodelafila` |
| 80s | Alphaville – Guardian Angel | **1997** | 1997 | 1997 | 2005 | 213k | `guardianangel-alphaville` |
| 80s | Moenia – Beber de Tu Sangre | **2004** | 2004 | 2000 | 2005 | 213k | `beberdetusangre-moenia` |
| 80s | Capitol 1212 – Love Will Tear Us Apart (Full Vocal Dub) | **2021** | 2021 | – | 2021 | 212k | `lovewilltearusapart-capitol1212` |
| 80s | The Shamen – Ebeneezer Goode | **1992** | 1992 | 1992 | 2008 | 209k | `ebeneezergoode-theshamen` |
| 80s | Jan Hammer – Lombard Trial | **2002** | 2002 | 2002 | 2018 | 209k | `lombardtrial-janhammer` |
| 80s | Jan Hammer – Candy | **2002** | 2002 | 2002 | 2018 | 207k | `candy-janhammer` |
| 80s | Moenia – Jamás! | **2016** | 2016 | 2015 | 2018 | 202k | `jams-moenia` |
| 80s | $6 Million Dollar Weirdo – Horror Amor | **2006** | – | 2006 | 2014 | 201k | `horroramor-6milliondollarweirdo` |
| 80s | Gary Numan – Cars | **1979** | 1979 | 1979 | 1979 | 200k | `cars-garynuman` |
| 80s | Pet Shop Boys – So Hard | **1990** | 1990 | 1990 | 1990 | 194k | `sohard-petshopboys` |
| 80s | Fobia – Pepinillo Marino | **1992** | 1992 | 1991 | 2012 | 190k | `pepinillomarino-fobia` |
| 80s | H2O – Dream to Sleep | **2010** | 2026 | 2010 | 2010 | 190k | `dreamtosleep-h2o` |
| 80s | Rubytates – Prefiero Parar | **2026** | – | 2026 | 2026 | 189k | `prefieroparar-rubytates` |
| 80s | Wolfsheim – I Don't Love You Anymore | **1999** | 1999 | 1999 | 2012 | 189k | `idontloveyouanymore-wolfsheim` |
| 80s | Fobia – El Diablo | **1992** | 1992 | 1991 | 2012 | 188k | `eldiablo-fobia` |
| 80s | No Doubt – Stand And Deliver | **2012** | 2012 | 2012 | 2012 | 188k | `standanddeliver-nodoubt` |
| 80s | Jan Hammer – Crockett's Return | **2018** | 2018 | 2002 | 2018 | 188k | `crockettsreturn-janhammer` |
| 80s | U2 – Beautiful Day | **2000** | 2000 | 2000 | 2000 | 188k | `beautifulday-u2` |
| 80s | Paradox Obscur – Dark Fortress | **2014** | 2014 | 2014 | 2014 | 187k | `darkfortress-paradoxobscur` |
| 80s | David Hasselhoff – I Melt with You | **2019** | 2019 | – | 2019 | 187k | `imeltwithyou-davidhasselhoff` |
| 80s | Alphaville – Flame | **1992** | 1992 | 1997 | 2005 | 186k | `flame-alphaville` |
| 80s | Schiller – Summer In Berlin | **2021** | 2021 | 2021 | 2021 | 186k | `summerinberlin-schiller` |
| 80s | Solar Fake – All the Things You Say | **2015** | 2015 | 2015 | 2015 | 185k | `allthethingsyousay-solarfake` |
| 80s | Moenia – Tren al Sur | **2004** | 2004 | 2000 | 2005 | 182k | `trenalsur-moenia` |
| 80s | The Human League – Fascination | **2005** | – | – | 2005 | 182k | `fascination-thehumanleague` |
| 80s | Jan Hammer – Angelina Flashback | **2002** | 2002 | 2002 | 2018 | 181k | `angelinaflashback-janhammer` |
| 80s | Fobia – Brincas | **1992** | 1992 | 1991 | 2012 | 181k | `brincas-fobia` |
| 80s | Kon Kan – Pardon Me/Rose Garden | **1993** | – | 1993 | 1993 | 180k | `pardonmerosegarden-konkan` |
| 80s | Culture Club – It's A Miracle/Miss Me Blind | **1991** | – | 1991 | 2011 | 180k | `itsamiraclemissmeblind-cultureclub` |
| 80s | Real Life – Fade To Grey | **2009** | 2009 | 2009 | 2009 | 178k | `fadetogrey-reallife` |
| 80s | White Town – Your Woman | **1996** | 1996 | 1997 | 2026 | 178k | `yourwoman-whitetown` |
| 80s | Maldita Vecindad y Los Hijos del 5to Patio – Toño | **1991** | – | 1991 | 1991 | 177k | `too-malditavecindadyloshijosdel5topatio` |
| 80s | Jan Hammer – Voodoo Dance | **2002** | 2002 | 2002 | 2018 | 176k | `voodoodance-janhammer` |
| 80s | Moenia – Volcán | **1998** | 1998 | 1998 | 1998 | 176k | `volcn-moenia` |
| 80s | T. Ark – How Old Are You : How Old Are You | **2016** | – | – | 2016 | 173k | `howoldareyouhowoldareyou-tark` |
| 80s | Moenia – Quisiera Adivinar | **1999** | 1999 | 1999 | 2005 | 172k | `quisieraadivinar-moenia` |
| 80s | Coldcut – Stop This Crazy Thing (feat. Junior Reid) | **2004** | – | – | 2004 | 172k | `stopthiscrazything-coldcut` |
| 80s | Moenia – Me Equivoqué | **2006** | 2006 | 2006 | 2006 | 171k | `meequivoqu-moenia` |
| 80s | Neon – No Hay Nada Eterno | **1997** | 1997 | – | 2001 | 170k | `nohaynadaeterno-neon` |
| 80s | Fobia – La Búsqueda | **2012** | 2012 | 2012 | 2019 | 170k | `labsqueda-fobia` |
| 80s | Electro Potato – Video Game | **2020** | – | 2020 | 2020 | 170k | `videogame-electropotato` |
| 80s | Estados Alterados – El Velo | **1991** | 1991 | 2001 | 2001 | 170k | `elvelo-estadosalterados` |
| 80s | Saga – Mouse In A Maze | **1979** | 1979 | 1979 | 2009 | 168k | `mouseinamaze-saga` |
| 80s | Victimas del Dr. Cerebro – Ella Se Muere | **2002** | – | 2002 | 2002 | 168k | `ellasemuere-victimasdeldrcerebro` |
| 80s | Bob Marley & The Wailers – Iron Lion Zion | **1992** | – | 1992 | 2020 | 167k | `ironlionzion-bobmarleythewailers` |
| 80s | Fobia – Regrésame a Júpiter | **1993** | 1993 | 1993 | 1993 | 167k | `regrsameajpiter-fobia` |
| 80s | Peter Gabriel – Powerhouse At The Foot Of The Moutain | **2018** | – | – | 2018 | 166k | `powerhouseatthefootofthemoutain-petergabriel` |
| 80s | Trans-X – Go Go Yellow Screen | **2018** | – | 2018 | 2018 | 164k | `gogoyellowscreen-transx` |
| 80s | Jan Hammer – South Beach | **2006** | 2006 | – | 2018 | 164k | `southbeach-janhammer` |
| 80s | Redlik – Gallowdance | **2021** | – | 2021 | 2021 | 164k | `gallowdance-redlik` |
| 80s | Jan Hammer – Texas Ranger | **2002** | 2002 | 2002 | 2018 | 162k | `texasranger-janhammer` |
| 80s | Mr. Vinx – Livin' On My Own | **2001** | – | 2001 | 2001 | 161k | `livinonmyown-mrvinx` |
| 80s | Jan Hammer – Airport Swap | **2002** | 2002 | 2002 | 2018 | 161k | `airportswap-janhammer` |
| 80s | Moenia – Indefenso | **2001** | 2001 | 2001 | 2001 | 160k | `indefenso-moenia` |
| 80s | Robin Cook – I Won't Let The Sun Go Down On Me (7" Original Radio) | **2009** | – | – | 2009 | 159k | `iwontletthesungodownonme-robincook` |
| 80s | Sparks – The Number One Song in Heaven | **1979** | 1979 | 1979 | 2019 | 159k | `thenumberonesonginheaven-sparks` |
| 80s | Hermanos Inglesos – Self Control | **2015** | 2015 | – | 2015 | 158k | `selfcontrol-hermanosinglesos` |
| 80s | Moenia – No Hay Palabras | **1999** | 1999 | 1999 | 2005 | 154k | `nohaypalabras-moenia` |
| 80s | Oingo Boingo – Out Of Control | **1990** | 1990 | 1990 | 1995 | 154k | `outofcontrol-oingoboingo` |
| 80s | The Human League – The Lebanon (12'' Extended) | **2005** | 2005 | 2023 | 2005 | 154k | `thelebanon-thehumanleague` |
| 80s | Markus – Electronik (Radio Start) | **2001** | 2001 | – | 2011 | 153k | `electronik-markus` |
| 80s | Wolfsheim – And I... | **2003** | 2003 | 2003 | 2012 | 153k | `andi-wolfsheim` |
| 80s | The Shamen – Move Any Mountain | **1991** | 1991 | 1990 | 2008 | 152k | `moveanymountain-theshamen` |
| 80s | Rubytates – Sombras | **2026** | – | 2026 | 2026 | 152k | `sombras-rubytates` |
| 80s | Estados Alterados – Muevete | **1991** | 1991 | 2001 | 2001 | 152k | `muevete-estadosalterados` |
| 80s | Solar Fake – Where Is My Mind | **2020** | 2020 | 2020 | 2021 | 151k | `whereismymind-solarfake` |
| 80s | Jan Hammer – Incoming | **2002** | 2002 | 2002 | 2018 | 151k | `incoming-janhammer` |
| 80s | Moenia – Llámame Si Me Necesitas | **2023** | 2023 | 2023 | 2023 | 150k | `llmamesimenecesitas-moenia` |
| 80s | Saga – (You've Got) Too Much To Lose (Chapter Seven) | **1997** | 1997 | – | 2009 | 149k | `toomuchtolose-saga` |
| 80s | Saga – It's Time (Chapter Three) | **1979** | 1979 | 1979 | 2009 | 148k | `itstime-saga` |
| 80s | Oingo Boingo – Violent Love (10" EP) | **2009** | – | – | 2009 | 145k | `violentlove-oingoboingo` |
| 80s | Moenia – Fotonovela | **2023** | 2023 | 2023 | 2023 | 145k | `fotonovela-moenia` |
| 80s | Mode-One – Game of Love | **2016** | 2016 | – | 2017 | 143k | `gameoflove-modeone` |
| 80s | Jan Hammer – El Viejo Mix | **2002** | 2002 | 2002 | 2018 | 143k | `elviejomix-janhammer` |
| 80s | Ranking Roger – Bubbling Hot | **1995** | 1995 | 1992 | 2013 | 142k | `bubblinghot-rankingroger` |
| 80s | Pet Shop Boys – Flamboyant | **2003** | 2003 | 2002 | 2004 | 142k | `flamboyant-petshopboys` |
| 80s | Real Life – Nowhere Girl | **2009** | 2009 | 2009 | 2009 | 141k | `nowheregirl-reallife` |
| 80s | The Cars – All Mixed Up | **1978** | 1978 | 1978 | 1999 | 141k | `allmixedup-thecars` |
| 80s | El Gran Silencio – Time Bomb | **2015** | 2015 | 2015 | 2024 | 140k | `timebomb-elgransilencio` |
| 80s | Ritmo Cósmico – Los Fantasmas Del Pasado | **2023** | – | 2023 | 2024 | 140k | `losfantasmasdelpasado-ritmocsmico` |
| 80s | The Fall – Telephone Thing | **1990** | 1990 | 1990 | 2013 | 139k | `telephonething-thefall` |
| 80s | David Hasselhoff – Damnit I Love You | **2021** | 2021 | 1995 | 2021 | 139k | `damnitiloveyou-davidhasselhoff` |
| 80s | Iggy Pop – The Passenger | **1977** | 1977 | 1977 | 2017 | 134k | `thepassenger-iggypop` |
| 80s | Camouflage – Suspicious Love | **1993** | 1993 | 1993 | 2014 | 131k | `suspiciouslove-camouflage` |
| 80s | Moenia – Lado Animal | **2000** | 2000 | 2000 | 2019 | 130k | `ladoanimal-moenia` |
| 80s | Ric Ocasek – The Way You Look Tonight | **1990** | 1990 | 1990 | 2009 | 130k | `thewayyoulooktonight-ricocasek` |
| 80s | Jan Hammer – Golden Triangle | **2002** | 2002 | 2002 | 2018 | 130k | `goldentriangle-janhammer` |
| 80s | Michael Been AKA The Call – I Still Believe | **2005** | – | – | 2005 | 130k | `istillbelieve-michaelbeenakathecall` |
| 80s | Fad Gadget – Back to Nature | **1979** | 1979 | 2006 | 2001 | 129k | `backtonature-fadgadget` |
| 80s | Victimas Del Doctor Cerebro – Bonus | **1995** | 1995 | – | 2014 | 128k | `bonus-victimasdeldoctorcerebro` |
| 80s | All Saints – Message in a Bottle | **2020** | 2020 | 2020 | 2020 | 128k | `messageinabottle-allsaints` |
| 80s | Moenia – Lobo Hombre en París | **2023** | 2023 | 2023 | 2023 | 127k | `lobohombreenpars-moenia` |
| 80s | The Game 24 – Walk Away 1989 | **2024** | – | 2024 | 2025 | 127k | `walkaway1989-thegame24` |
| 80s | Jan Hammer – Gina | **2002** | 2002 | 2002 | 2018 | 127k | `gina-janhammer` |
| 80s | Alphaville – Call Me | **2010** | 2010 | 2010 | 2010 | 126k | `callme-alphaville` |
| 80s | Jan Hammer – Boat Party | **2002** | 2002 | 2002 | 2018 | 126k | `boatparty-janhammer` |
| 80s | Italoconnection – My Life Muzik | **2020** | 2020 | 2020 | 2020 | 125k | `mylifemuzik-italoconnection` |
| 80s | Victimas Del Doctor Cerebro – Cuando Estas Cerca | **1994** | 1994 | 1993 | 2006 | 125k | `cuandoestascerca-victimasdeldoctorcerebro` |
| 80s | Anything Box – Living In Oblivion (The Extended Apocalypse) | **1990** | – | 1990 | 2025 | 122k | `livinginoblivion-anythingbox` |
| 80s | Telex – Moskow Diskow | **1979** | 1979 | 1979 | 2021 | 121k | `moskowdiskow-telex` |
| 80s | Moenia – Es por Amor | **2004** | 2004 | 2000 | 2005 | 120k | `esporamor-moenia` |
| 80s | Los Amantes De Lola – Mamá | **1990** | 1990 | 1990 | 2016 | 119k | `mam-losamantesdelola` |
| 80s | The Specials – A Message To You Rudy | **1979** | 1979 | 1979 | 1979 | 118k | `amessagetoyourudy-thespecials` |
| 80s | Saga – Take It Or Leave It | **1979** | 1979 | 1966 | 2009 | 118k | `takeitorleaveit-saga` |
| 80s | Jan Hammer – Stone's War | **2002** | 2002 | 2002 | 2018 | 117k | `stoneswar-janhammer` |
| 80s | Pato Banton – Baby Come Back | **1994** | 1994 | 1994 | 2008 | 116k | `babycomeback-patobanton` |
| 80s | Moenia – Amante Bandido | **2023** | 2023 | 2022 | 2023 | 115k | `amantebandido-moenia` |
| 80s | OBK – Dulce final | **1995** | 1995 | – | 2003 | 114k | `dulcefinal-obk` |
| 80s | Jan Hammer – Cool Runnin' | **2002** | 2002 | 2002 | 2018 | 114k | `coolrunnin-janhammer` |
| 80s | Saga – Images (Chapter One) | **1979** | 1979 | 1979 | 2009 | 114k | `images-saga` |
| 80s | The Clash – Rockers Galore...UK Tour (feat. Mikey Dread) | **2013** | 2013 | 2013 | 2013 | 113k | `rockersgaloreuktour-theclash` |
| 80s | Robert Hazard & The Heroes – Escalator Of Life | **2016** | – | 2016 | 2018 | 113k | `escalatoroflife-roberthazardtheheroes` |
| 80s | Chilly – For Your Love | **1978** | 1978 | 2011 | 2013 | 112k | `foryourlove-chilly` |
| 80s | Jan Hammer – The Great Boat Race | **2002** | 2002 | 2002 | 2018 | 111k | `thegreatboatrace-janhammer` |
| 80s | León Larregui – Tiraste A Matar | **2016** | 2016 | 2016 | 2016 | 111k | `tirasteamatar-lenlarregui` |
| 80s | The Cars – My Best Friend's Girl | **1978** | 1978 | 1978 | 2003 | 108k | `mybestfriendsgirl-thecars` |
| 80s | Saga – Slow Motion | **1979** | 1979 | 1979 | 2009 | 107k | `slowmotion-saga` |
| 80s | De/Vision – Try to forget | **1990** | 1990 | 1993 | 2007 | 107k | `trytoforget-devision` |
| 80s | Saga – See Them Smile | **1979** | 1979 | 1979 | 2009 | 107k | `seethemsmile-saga` |
| 80s | Fobia – El Cerebro | **1992** | 1992 | 1991 | 2012 | 107k | `elcerebro-fobia` |
| 80s | The Clash – Spanish Bombs | **1979** | 1979 | 1979 | 2013 | 106k | `spanishbombs-theclash` |
| 80s | Redlik – Porque Te Vas | **2021** | – | 2021 | 2021 | 105k | `porquetevas-redlik` |
| 80s | Moenia – Todo Está Mejor | **2016** | 2016 | 2016 | 2018 | 104k | `todoestmejor-moenia` |
| 80s | Blondie – Heart Of Glass | **1978** | 1978 | 1978 | 2003 | 104k | `heartofglass-blondie` |
| 80s | LEN – The Hard Disk Approach | **1999** | 1999 | 1999 | 1999 | 104k | `theharddiskapproach-len` |
| 80s | Linear Movement – Night In June | **2010** | 2010 | 2010 | 2010 | 104k | `nightinjune-linearmovement` |
| 80s | Ultravox – Brilliant | **2012** | 2012 | 2012 | 2025 | 103k | `brilliant-ultravox` |
| 80s | David Hasselhoff – Open Your Eyes | **2019** | 2019 | – | 2019 | 103k | `openyoureyes-davidhasselhoff` |
| 80s | Matisyahu – Message In a Bottle | **2006** | 2006 | 2006 | 2006 | 102k | `messageinabottle-matisyahu` |
| 80s | Pixies – Dig for Fire | **1990** | 1990 | 1990 | 1990 | 100k | `digforfire-pixies` |
| 80s | Positronic – Happily Ever After | **2021** | 2021 | 2021 | 2021 | 100k | `happilyeverafter-positronic` |
| 80s | Dos Hombres Solos – Solo Dos Hombres | **2009** | – | 2009 | 2009 | 100k | `solodoshombres-doshombressolos` |
| 80s | Depeche Mode – Policy of Truth (Beat Box) | **1990** | 1990 | 1990 | 2004 | 99k | `policyoftruth-depechemode` |
| 80s | Ziggy Marley & The Melody Makers – When The Lights Gone Out (Jamaican Stylee) | **1992** | – | – | 1992 | 95k | `whenthelightsgoneout-ziggymarleythemelodymakers` |
| 80s | Pet Shop Boys – Je T'aime... Moi Non Plus | **1999** | 1999 | 1969 | 2003 | 95k | `jetaimemoinonplus-petshopboys` |
| 80s | Victimas del Dr. Cerebro – Cadáver del Amor | **2010** | – | 2010 | 2018 | 95k | `cadverdelamor-victimasdeldrcerebro` |
| 80s | IQ – Nostalgia/Falling Apart At The Seams | **1995** | – | 1995 | 2007 | 94k | `nostalgiafallingapartattheseams-iq` |
| 80s | Jan Hammer – Russian Story | **2002** | 2002 | 2002 | 2018 | 93k | `russianstory-janhammer` |
| 80s | Jan Hammer – Shadow in the Dark | **2002** | 2002 | 2002 | 2018 | 91k | `shadowinthedark-janhammer` |
| 80s | Jan Hammer – The Kick | **2018** | 2018 | – | 2018 | 91k | `thekick-janhammer` |
| 80s | Megative – Yeah Yeah Yeah (Yeah Yeah) | **2018** | 2018 | – | 2018 | 90k | `yeahyeahyeah-megative` |
| 80s | Tall Paul – Precious Heart | **2000** | 2000 | 2001 | 2001 | 90k | `preciousheart-tallpaul` |
| 80s | Death In Rome – Love Will Tear Us Apart | **2021** | 2021 | 2022 | 2022 | 90k | `lovewilltearusapart-deathinrome` |
| 80s | Moenia – Justo a Tiempo | **2012** | 2012 | 2012 | 2012 | 89k | `justoatiempo-moenia` |
| 80s | A Flock of Seagulls – (It's Not Me) Talking (John Peel Session) | **2023** | 2023 | 2023 | 2026 | 89k | `talking-aflockofseagulls` |
| 80s | OBK – A contrapié | **1996** | 1996 | – | 2003 | 89k | `acontrapi-obk` |
| 80s | The Cars – Dangerous Type | **1979** | 1979 | 1979 | 2003 | 89k | `dangeroustype-thecars` |
| 80s | OBK – Entre líneas | **1995** | 1995 | – | 2003 | 89k | `entrelneas-obk` |
| 80s | Michael Been AKA The Call – Everywhere I Go | **2005** | – | – | 2005 | 88k | `everywhereigo-michaelbeenakathecall` |
| 80s | Jan Hammer – Runaround | **2002** | 2002 | 1970 | 2018 | 87k | `runaround-janhammer` |
| 80s | The Shamen – Destination Eschaton ("Beatmasters 7""") | **1995** | 1995 | 1995 | 2017 | 86k | `destinationeschaton-theshamen` |
| 80s | Jan Hammer – Turning Point | **2002** | 2002 | 2002 | 2018 | 85k | `turningpoint-janhammer` |
| 80s | The Shamen – Comin' On Strong | **1992** | – | 1992 | 2008 | 83k | `cominonstrong-theshamen` |
| 80s | Real Life – God Tonight | **1990** | 1990 | 1990 | 1990 | 81k | `godtonight-reallife` |
| 80s | The Cars – Bye Bye Love | **1978** | 1978 | 1957 | 1999 | 81k | `byebyelove-thecars` |
| 80s | General Public – Rainy Days | **1995** | 1995 | 1995 | 1995 | 79k | `rainydays-generalpublic` |
| 80s | Genitorturers – Sin City | **1998** | 1998 | 1998 | 2015 | 77k | `sincity-genitorturers` |
| 80s | Celtas Cortos – Lucha de gigantes | **2010** | 2010 | 2010 | 2010 | 77k | `luchadegigantes-celtascortos` |
| 80s | OBK – Yo sé que no | **2000** | 2000 | 2010 | 2010 | 76k | `yosqueno-obk` |
| 80s | Jan Hammer – Little Havana | **2018** | 2018 | – | 2018 | 76k | `littlehavana-janhammer` |
| 80s | Calaverx – Acércate | **2025** | 2025 | 2025 | 2025 | 76k | `acrcate-calaverx` |
| 80s | 80s80s Allstars – Calling | **2023** | 2023 | – | 2023 | 75k | `calling-80s80sallstars` |
| 80s | De/Vision – Sweet life | **1996** | 1996 | 1998 | 2007 | 74k | `sweetlife-devision` |
| 80s | Moenia – Tornados | **2026** | 2026 | 2026 | 2026 | 73k | `tornados-moenia` |
| 80s | Calaverx – Tenochtitlan | **2022** | 2022 | 2022 | 2023 | 72k | `tenochtitlan-calaverx` |
| 80s | Victimas del Dr. Cerebro – Corazón | **2005** | – | 2005 | 2018 | 72k | `corazn-victimasdeldrcerebro` |
| 80s | New Order – Confusion '87 (2023 Digital Master) | **2023** | – | 2023 | 2023 | 72k | `confusion87-neworder` |
| 80s | B-Movie – Crowds | **2025** | 2025 | 2025 | 2025 | 72k | `crowds-bmovie` |
| 80s | Pop Will Eat Itself – Bulletproof | **1992** | 1992 | 1992 | 1993 | 71k | `bulletproof-popwilleatitself` |
| 80s | Moenia – Fluir | **2012** | 2012 | 2012 | 2012 | 71k | `fluir-moenia` |
| 80s | Vocoder – What Happens Now? | **2012** | 2012 | 2012 | 2012 | 71k | `whathappensnow-vocoder` |
| 80s | Moenia – Otra Oportunidad | **2019** | 2019 | 2018 | 2022 | 71k | `otraoportunidad-moenia` |
| 80s | OBK – I Feel Jesus | **2001** | 2001 | 1999 | 2010 | 71k | `ifeeljesus-obk` |
| 80s | The Beat – Stand Down Margaret (Dub) | **1991** | 1991 | 2012 | 2012 | 70k | `standdownmargaret-thebeat` |
| 80s | UB40 – Don't Want To See You Cry | **2009** | 2009 | 2010 | 2014 | 70k | `dontwanttoseeyoucry-ub40` |
| 80s | Cause & Effect – It's Over Now (It's Alright) | **1994** | – | 1994 | 1994 | 70k | `itsovernow-causeeffect` |
| 80s | Alphaville – Phantoms | **2010** | 2010 | 2010 | 2010 | 70k | `phantoms-alphaville` |
| 80s | Alphaville – The Things I Didn't Do | **2010** | 2010 | 2010 | 2010 | 69k | `thethingsididntdo-alphaville` |
| 80s | Saga – Hot To Cold | **1979** | 1979 | 1979 | 2009 | 69k | `hottocold-saga` |
| 80s | Nórdika – Solo un Error | **2017** | 2017 | 2017 | 2017 | 69k | `solounerror-nrdika` |
| 80s | The Clash – Revolution Rock | **1979** | 1979 | 1979 | 2013 | 69k | `revolutionrock-theclash` |
| 80s | Bon Y Los Enemigos Del Silencio – Irene | **1995** | 1995 | – | 2011 | 69k | `irene-bonylosenemigosdelsilencio` |
| 80s | Alphaville – I Die For You Today | **2010** | 2010 | 2005 | 2010 | 68k | `idieforyoutoday-alphaville` |
| 80s | Das Kabinette – Next in Line | **2008** | 2008 | 2008 | 2015 | 67k | `nextinline-daskabinette` |
| 80s | Depresión Post-Mortem – Hazlo | **2025** | 2025 | 2025 | 2025 | 67k | `hazlo-depresinpostmortem` |
| 80s | Depresión Post-Mortem – Solo Quiero Estar Contigo | **2026** | 2026 | 2026 | 2026 | 66k | `soloquieroestarcontigo-depresinpostmortem` |
| 80s | Neue Strassen – The City | **2015** | 2015 | 2015 | 2015 | 66k | `thecity-neuestrassen` |
| 80s | The God's World – Supernature | **2023** | – | 2023 | 2023 | 66k | `supernature-thegodsworld` |
| 80s | Aleks Syntek – Del Interior al Exterior | **2012** | – | – | 2012 | 66k | `delinterioralexterior-alekssyntek` |
| 80s | PALLAS – Rise And Fall (part 1) | **1992** | 1992 | – | 2006 | 65k | `riseandfall-pallas` |
| 80s | Fangoria – Electricistas | **1999** | 1999 | 1999 | 1999 | 65k | `electricistas-fangoria` |
| 80s | Alphaville – Carry Your Flag | **1999** | 1999 | 2010 | 2010 | 64k | `carryyourflag-alphaville` |
| 80s | Ozric Tentacles – Kola B`pep | **2015** | – | – | 2015 | 64k | `kolabpep-ozrictentacles` |
| 80s | Generation X – Ready Steady Go | **1977** | 1977 | 1978 | 2003 | 64k | `readysteadygo-generationx` |
| 80s | OBK – Mi razón de ser | **1995** | 1995 | 1996 | 2003 | 64k | `mirazndeser-obk` |
| 80s | Falco – Vienna Calling The New '86 Edit/Mix | **2016** | – | – | 2016 | 63k | `viennacallingthenew86editmix-falco` |
| 80s | Victimas Del Doctor Cerebro – Cosmogonia | **2014** | 2014 | 2014 | 2014 | 63k | `cosmogonia-victimasdeldoctorcerebro` |
| 80s | Daryl Hall & John Oates – Kiss on My List | **1900** | – | 1900 | 2003 | 63k | `kissonmylist-darylhalljohnoates` |
| 80s | Ryan Paris – Neverending Story | **2021** | – | 2021 | 2023 | 63k | `neverendingstory-ryanparis` |
| 80s | Information Society – Burning Bridges | **2007** | 2007 | 2007 | 2015 | 63k | `burningbridges-informationsociety` |
| 80s | Victimas Del Doctor Cerebro – Humanos | **1997** | 1997 | 1997 | 2005 | 62k | `humanos-victimasdeldoctorcerebro` |
| 80s | David Hasselhoff – I Was Made for Loving You | **2021** | 2021 | 1995 | 2021 | 61k | `iwasmadeforlovingyou-davidhasselhoff` |
| 80s | Club Candy – Viernes | **2021** | – | – | 2021 | 61k | `viernes-clubcandy` |
| 80s | Viceversa – Ella (Tu Piel Morena) | **2000** | 2000 | 2025 | 2024 | 60k | `ella-viceversa` |
| 80s | Information Society – If Only | **1990** | 1990 | 1990 | 1990 | 60k | `ifonly-informationsociety` |
| 80s | Ciudad Lineal – Maquinas | **2015** | 2015 | 2015 | 2015 | 60k | `maquinas-ciudadlineal` |
| 80s | Real Life – Blue Monday | **2008** | 2008 | 1994 | 2009 | 60k | `bluemonday-reallife` |
| 80s | Fangoria – Bailando | **2010** | 2010 | 2010 | 2010 | 58k | `bailando-fangoria` |
| 80s | The Cars – Soon | **2011** | 2011 | 2011 | 2011 | 57k | `soon-thecars` |
| 80s | R.E.M. – Radio Free Dub | **2025** | 2025 | 2025 | 2025 | 57k | `radiofreedub-rem` |
| 80s | Megative – Can't Do Drugz (Like I Used To) | **2018** | 2018 | – | 2018 | 56k | `cantdodrugz-megative` |
| 80s | Dread Zeppelin – Heartbreaker (At The End Of The Lonely Street)/Heartbreak Hotel | **1990** | – | – | 1990 | 56k | `heartbreakerheartbreakhotel-dreadzeppelin` |
| 80s | Nórdika – Quisiera Adivinar - Moenia | **2017** | – | 2017 | 2017 | 55k | `quisieraadivinar-nrdika` |
| 80s | Nórdika – Sombras | **2012** | 2012 | 2010 | 2016 | 55k | `sombras-nrdika` |
| 80s | Anything Box – Maribel | **2008** | 2008 | 2008 | 2014 | 55k | `maribel-anythingbox` |
| 80s | Buju Banton – No More Misty Days (feat. Rancid) | **2004** | – | 2004 | 2004 | 55k | `nomoremistydays-bujubanton` |
| 80s | Michael Been AKA The Call – The Walls Came Down | **2005** | – | – | 2005 | 55k | `thewallscamedown-michaelbeenakathecall` |
| 80s | Die Toten Hosen – Hang on Sloopy | **2000** | 2000 | 2002 | 2007 | 53k | `hangonsloopy-dietotenhosen` |
| 80s | Falco – Rock Me Amadeus Extended Canadian/American 2022 Re-Edit | **2022** | 2022 | – | 2022 | 51k | `rockmeamadeusextendedcanadianamerican2022reedit-falco` |
| 80s | Mega Mix – Flashback Mega Mix | **2006** | – | 2006 | 2006 | 51k | `flashbackmegamix-megamix` |
| 80s | Jimmy Somerville – Hurt so Good | **1995** | 1995 | 1995 | 1995 | 51k | `hurtsogood-jimmysomerville` |
| 80s | PALLAS – Eastwest | **2006** | – | 2026 | 2006 | 50k | `eastwest-pallas` |
| 80s | Trans-X – L.O.V. 2012 | **2012** | 2013 | – | 2012 | 49k | `lov2012-transx` |
| 80s | Moenia – Labios Rojos | **2020** | 2020 | 2018 | 2022 | 49k | `labiosrojos-moenia` |
| 80s | The Cars – Too Late | **2011** | 2011 | 2011 | 2011 | 49k | `toolate-thecars` |
| 80s | Los Prisioneros – Descubre Tus Poderes (Demo) | **2025** | – | 2025 | 2025 | 48k | `descubretuspoderes-losprisioneros` |
| 80s | Chilly – For Your Love : For Your Love | **2016** | – | – | 2016 | 48k | `foryourloveforyourlove-chilly` |
| 80s | Zemmoa – Vuela Más Alto | **2024** | 2024 | 2024 | 2024 | 48k | `vuelamsalto-zemmoa` |
| 80s | Trans-X – 3D Dance | **2021** | – | – | 2021 | 48k | `3ddance-transx` |
| 80s | Muzak – Autogas | **2011** | – | – | 2011 | 47k | `autogas-muzak` |
| 80s | Moenia – Hoy No Es | **2006** | 2006 | 2006 | 2006 | 47k | `hoynoes-moenia` |
| 80s | Calaverx – Miente | **2021** | – | 2021 | 2023 | 47k | `miente-calaverx` |
| 80s | Victimas Del Doctor Cerebro – Alucinaciones | **2014** | 2014 | 2014 | 2014 | 47k | `alucinaciones-victimasdeldoctorcerebro` |
| 80s | Couleur Trois – Dreams Of Leaving | **2010** | 2010 | 2010 | 2010 | 45k | `dreamsofleaving-couleurtrois` |
| 80s | Righeira – La mujer que tu quieres | **2007** | 2007 | 2007 | 2007 | 45k | `lamujerquetuquieres-righeira` |
| 80s | Moenia – Espirales | **2003** | 2003 | 1999 | 2003 | 44k | `espirales-moenia` |
| 80s | Orchestral Manoeuvres in the Dark – Heaven Is | **1993** | 1993 | 1993 | 1993 | 43k | `heavenis-orchestralmanoeuvresinthedark` |
| 80s | Celtas Cortos – Vamos Eileen (Come on Eileen) | **2010** | – | 2010 | 2010 | 43k | `vamoseileen-celtascortos` |
| 80s | Moenia – Ya Me Acostumbré | **1996** | 1996 | 1996 | 2019 | 42k | `yameacostumbr-moenia` |
| 80s | Aswad – So Lonely | **1998** | 1998 | – | 1998 | 42k | `solonely-aswad` |
| 80s | Moenia – Tienes Que Saber | **2016** | 2016 | 2016 | 2018 | 41k | `tienesquesaber-moenia` |
| 80s | Werner Karloff – Zweiheit | **2017** | – | 2017 | 2017 | 41k | `zweiheit-wernerkarloff` |
| 80s | Ozone – Nodisco | **1996** | 1996 | 1996 | 1996 | 41k | `nodisco-ozone` |
| 80s | Ric Ocasek – Come On | **2005** | 2005 | 2005 | 2009 | 40k | `comeon-ricocasek` |
| 80s | Arling & Cameron – Dirty Robot | **1994** | – | 1994 | 2009 | 40k | `dirtyrobot-arlingcameron` |
| 80s | Elegant Machinery – Save Me | **1996** | 1996 | 1996 | 1998 | 40k | `saveme-elegantmachinery` |
| 80s | Victimas Del Doctor Cerebro – Hot Lover | **2014** | 2014 | 2014 | 2014 | 40k | `hotlover-victimasdeldoctorcerebro` |
| 80s | REYKO – El cine | **2019** | 2019 | 2019 | 2019 | 40k | `elcine-reyko` |
| 80s | Depeche Mode – World In My Eyes (Mode to Joy) | **1990** | 1990 | 1990 | 1998 | 38k | `worldinmyeyes-depechemode` |
| 80s | Calaverx – Espejo | **2025** | – | 2025 | 2025 | 38k | `espejo-calaverx` |
| 80s | Zedna – Tal Vez (Versión Original 2006) | **2008** | – | 2008 | 2008 | 38k | `talvez-zedna` |
| 80s | Nórdika – Nuestro Final | **2012** | 2012 | 2010 | 2016 | 38k | `nuestrofinal-nrdika` |
| 80s | Real Life – Everything Counts | **2009** | 2009 | 2009 | 2009 | 37k | `everythingcounts-reallife` |
| 80s | Ryan Paris – Self Control | **2020** | 2020 | 2020 | 2023 | 37k | `selfcontrol-ryanparis` |
| 80s | John Carpenter – Friend of Yours?/Escape Iron Basis | **2020** | – | – | 2020 | 37k | `friendofyoursescapeironbasis-johncarpenter` |
| 80s | Wolfsheim – Blind 2004 | **2003** | 2003 | 2004 | 2012 | 37k | `blind2004-wolfsheim` |
| 80s | La Mode – Momo (Versión Baile) | **2014** | – | – | 2014 | 37k | `momo-lamode` |
| 80s | Depeche Mode – Sea of Sin | **1990** | 1990 | 1990 | 2004 | 36k | `seaofsin-depechemode` |
| 80s | Ric Ocasek – Come Back | **1990** | 1990 | 1990 | 2009 | 36k | `comeback-ricocasek` |
| 80s | haxis – A Forest | **2021** | – | – | 2021 | 36k | `aforest-haxis` |
| 80s | Los Prisioneros – Limpieza Racial | **2004** | 2004 | 2004 | 2004 | 36k | `limpiezaracial-losprisioneros` |
| 80s | Leonardo de Lozanne (Fobia) – Complices | **1999** | – | – | 1999 | 35k | `complices-leonardodelozanne` |
| 80s | Zedna – ¿Por Qué? | **2008** | – | 2008 | 2008 | 35k | `porqu-zedna` |
| 80s | The Cars – It's Only | **2011** | 2011 | 2011 | 2011 | 35k | `itsonly-thecars` |
| 80s | Calaverx – Desaparece de mi | **2023** | – | 2023 | 2023 | 34k | `desaparecedemi-calaverx` |
| 80s | Nórdika – Dime | **2012** | 2012 | 2013 | 2017 | 33k | `dime-nrdika` |
| 80s | Orchestral Manoeuvres in the Dark – Love And Hate You | **1993** | 1993 | 1993 | 1993 | 33k | `loveandhateyou-orchestralmanoeuvresinthedark` |
| 80s | David Hasselhoff – Lips Like Sugar | **2019** | 2019 | – | 2019 | 32k | `lipslikesugar-davidhasselhoff` |
| 80s | Atelier Folie – Leave Me Alone | **2014** | 2021 | 2014 | 2014 | 32k | `leavemealone-atelierfolie` |
| 80s | Moenia – Sin Etiquetas | **2019** | 2019 | 2018 | 2022 | 32k | `sinetiquetas-moenia` |
| 80s | Garbo – Nobody's Diary | **2006** | – | – | 2006 | 32k | `nobodysdiary-garbo` |
| 80s | Hammer – I Wanna Be Like You | **2000** | – | 2000 | 2023 | 32k | `iwannabelikeyou-hammer` |
| 80s | I Can Fly – Solar | **2021** | – | 2021 | 2021 | 32k | `solar-icanfly` |
| 80s | Los Prisioneros – Mentalidad Televisiva (Versión 1984) | **2024** | – | 2024 | 2024 | 32k | `mentalidadtelevisiva-losprisioneros` |
| 80s | Cetu Javu – Una Mujer | **1992** | 1992 | 1992 | 1992 | 31k | `unamujer-cetujavu` |
| 80s | Barbie & The Kens – Just a Gigolo | **1995** | – | 1995 | 2018 | 31k | `justagigolo-barbiethekens` |
| 80s | Cetu Javu – Por Qué? | **1991** | 1991 | 1993 | 1993 | 31k | `porque-cetujavu` |
| 80s | Ric Ocasek – They Tried | **1990** | 1990 | 1990 | 2009 | 31k | `theytried-ricocasek` |
| 80s | Moenia – Una Hora Más | **2019** | 2019 | 2018 | 2022 | 31k | `unahorams-moenia` |
| 80s | Ric Ocasek – She's On | **1993** | 1993 | 1993 | 2009 | 31k | `sheson-ricocasek` |
| 80s | Chrisfeld – Compulsión | **2016** | – | 2016 | 2016 | 30k | `compulsin-chrisfeld` |
| 80s | Heaven 17 – We Blame Love | **1996** | 1996 | 1993 | 1996 | 30k | `weblamelove-heaven17` |
| 80s | Sleepthief – I Know There's Something Going On | **2009** | 2009 | 2009 | 2009 | 30k | `iknowtheressomethinggoingon-sleepthief` |
| 80s | OBK – Y tú que piensas | **2008** | 2008 | 2008 | 2008 | 30k | `ytquepiensas-obk` |
| 80s | T-4-2 – Don't Let My Love | **2017** | – | 2017 | 2017 | 30k | `dontletmylove-t42` |
| 80s | New Life Generation – Everything Counts | **2011** | 2011 | 2011 | 2011 | 30k | `everythingcounts-newlifegeneration` |
| 80s | Ofra Haza – Open Your Heart (single) | **2000** | – | 2000 | 2007 | 30k | `openyourheart-ofrahaza` |
| 80s | Fanzine – Noches de Fiesta | **2021** | 2021 | 2008 | 2021 | 29k | `nochesdefiesta-fanzine` |
| 80s | Pet Shop Boys – The Resurrectionist | **2006** | 2006 | 2006 | 2009 | 29k | `theresurrectionist-petshopboys` |
| 80s | Destination – Ashes To Ashes | **2019** | – | 2019 | 2019 | 29k | `ashestoashes-destination` |
| 80s | Zedna – Ángel (Versión Original 2006) | **2008** | – | 2008 | 2008 | 28k | `ngel-zedna` |
| 80s | Nórdika – Diosa - Art Deko | **2014** | – | 2014 | 2017 | 27k | `diosa-nrdika` |
| 80s | Dave Wakeling – Mirror in the Bathroom | **2013** | 2013 | 2013 | 2014 | 27k | `mirrorinthebathroom-davewakeling` |
| 80s | Spahn Ranch – Remnants | **1998** | 1998 | 1998 | 2011 | 27k | `remnants-spahnranch` |
| 80s | Chrisfeld – Route 66 | **2011** | 2011 | 2011 | 2019 | 27k | `route66-chrisfeld` |
| 80s | Jdaniel Project – Amante Bandido | **2014** | – | 2014 | 2014 | 27k | `amantebandido-jdanielproject` |
| 80s | After The Rain - Synth Band – Lost Without You | **2015** | – | 2015 | 2015 | 27k | `lostwithoutyou-aftertherain` |
| 80s | Estatuas De Sol – Estatuas de Sol - “My Place | **2005** | – | – | 2005 | 27k | `estatuasdesol-estatuasdesol` |
| 80s | OBK – No tienes corazón | **2008** | 2008 | 2000 | 2008 | 27k | `notienescorazn-obk` |
| 80s | Viceversa – A Dónde | **2000** | 2000 | – | 2024 | 27k | `adnde-viceversa` |
| 80s | Chrisfeld – Te Vas | **2016** | – | 2016 | 2016 | 27k | `tevas-chrisfeld` |
| 80s | Victimas del Dr. Cerebro – No No No | **2005** | – | 2005 | 2018 | 27k | `nonono-victimasdeldrcerebro` |
| 80s | New Life Generation – The Landscape Is Changing | **2017** | 2017 | 2017 | 2017 | 27k | `thelandscapeischanging-newlifegeneration` |
| 80s | Laura Effect – Leave Me to Bleed | **1996** | 1996 | 1996 | 1996 | 27k | `leavemetobleed-lauraeffect` |
| 80s | Einsend – Here | **2010** | 2017 | 2010 | 2010 | 27k | `here-einsend` |
| 80s | Black Light Smoke – Work for Love | **2020** | 2020 | – | 2020 | 27k | `workforlove-blacklightsmoke` |
| 80s | Tzaboo – Da da ska | **1994** | – | – | 1994 | 27k | `dadaska-tzaboo` |
| 80s | Verschiedene Interpreten – Happiness | **2021** | – | – | 2021 | 27k | `happiness-verschiedeneinterpreten` |
| 80s | Einsend – Algo de Ese Amor | **2017** | 2017 | 2017 | 2025 | 26k | `algodeeseamor-einsend` |
| 80s | Nuthin' Muffin – MTV Theme Song (Man on the Moon) | **2018** | – | 2018 | 2018 | 26k | `mtvthemesong-nuthinmuffin` |
| 80s | MCL (Microchip League) – New York (Dancefloor Cut) | **1990** | – | 1990 | 2015 | 26k | `newyork-mcl` |
| 80s | Tornische – Fotodesintegracion | **2020** | 2020 | 2020 | 2020 | 26k | `fotodesintegracion-tornische` |
| 80s | Kristian Conde – Voces | **2016** | – | 2016 | 2016 | 26k | `voces-kristianconde` |
| 80s | Vocoder – What Is Happen Now? | **2019** | – | – | 2019 | 26k | `whatishappennow-vocoder` |
| 80s | Axel Sánchez – En La Ciudad De La Furia | **2018** | – | 2018 | 2022 | 26k | `enlaciudaddelafuria-axelsnchez` |
| 80s | Avant Garde – Hacia el Norte | **2021** | – | 2021 | 2021 | 26k | `haciaelnorte-avantgarde` |
| 80s | Auxiliar Channel – Ice Machine | **2013** | – | 2013 | 2013 | 26k | `icemachine-auxiliarchannel` |
| 80s | Cosaquitos En Globo – Hidden Law | **2010** | – | 2010 | 2011 | 26k | `hiddenlaw-cosaquitosenglobo` |
| 80s | Seeming – Silent Disco | **2014** | 2014 | 2014 | 2014 | 26k | `silentdisco-seeming` |
| 80s | Positronic – Sono Luminus | **2024** | 2024 | 2024 | 2024 | 26k | `sonoluminus-positronic` |
| 80s | Dossiers Secrets – But Not Tonight | **2008** | 2008 | 2011 | 2019 | 26k | `butnottonight-dossierssecrets` |
| 80s | Play – Ready To Dance | **2010** | – | – | 2010 | 26k | `readytodance-play` |
| 80s | Einsend – Olvidar | **2010** | – | 2010 | 2025 | 26k | `olvidar-einsend` |
| 80s | OBK – La última carta | **1996** | 1996 | 2003 | 2003 | 26k | `laltimacarta-obk` |
| 80s | Zedna – Todo Cambió | **2008** | – | 2008 | 2008 | 26k | `todocambi-zedna` |
| 80s | Ozric Tentacles – Erpriff (Glastonbury Oct `85) | **2015** | – | – | 2015 | 26k | `erpriff-ozrictentacles` |
| 80s | Jot Dog – Maquillaje | **2010** | – | – | 2010 | 26k | `maquillaje-jotdog` |
| 80s | Moev – Beautiful Face | **1990** | – | 1990 | 1990 | 26k | `beautifulface-moev` |
| 80s | Victimas Del Doctor Cerebro – Diez | **1997** | 1997 | 1997 | 2005 | 26k | `diez-victimasdeldoctorcerebro` |
| 80s | Destin Fragile – Happy People | **1996** | 1996 | 1996 | 1996 | 26k | `happypeople-destinfragile` |
| 80s | Miguel Tapia – El Crucifijo | **2022** | – | 2022 | 2022 | 25k | `elcrucifijo-migueltapia` |
| 80s | Bostich – Basia | **1994** | 1994 | 1994 | 2014 | 25k | `basia-bostich` |
| 80s | Axel Sánchez – En Algún Lugar | **2022** | – | 2022 | 2022 | 25k | `enalgnlugar-axelsnchez` |
| 80s | Icaro Azul – Las Cosas Estan Mal (Re Masterizado) | **2009** | – | 2009 | 2018 | 25k | `lascosasestanmal-icaroazul` |
| 80s | Kazumi Watanabe – Sunspin | **2009** | – | – | 2009 | 25k | `sunspin-kazumiwatanabe` |
| 80s | Boytronic – Wie Ein Blitz | **2005** | 2005 | 2005 | 2005 | 25k | `wieeinblitz-boytronic` |
| 80s | Kazumi Watanabe – Good Night Machines | **2009** | – | – | 2009 | 25k | `goodnightmachines-kazumiwatanabe` |
| 80s | Victimas del Dr. Cerebro – Fantasma | **2010** | – | 2010 | 2018 | 25k | `fantasma-victimasdeldrcerebro` |
| 80s | Speed The Original Motion Picture Soundtrack featuring Gary Numan – Cars(`93 Sprint) | **1994** | – | 1994 | 2015 | 25k | `cars-speedtheoriginalmotionpicturesoundtrackfeaturinggarynuman` |
| 80s | Kristian Conde – Voices | **2015** | – | 2015 | 2015 | 24k | `voices-kristianconde` |
| 80s | Silent EM – Más Que Una Gran Virtud | **2013** | 2013 | 2013 | 2024 | 23k | `msqueunagranvirtud-silentem` |
| 80s | Calaverx – Desaparece de Mí | **2023** | – | 2023 | 2023 | 23k | `desaparecedem-calaverx` |
| 80s | Tin Tin Out – Always Something There To Remind Me | **1995** | 1995 | – | 2003 | 22k | `alwayssomethingtheretoremindme-tintinout` |
| 80s | The Suburbs – When We Were Young | **2017** | 2017 | 2017 | 2017 | 22k | `whenwewereyoung-thesuburbs` |
| 80s | Axel Sánchez – Lobo Hombre En París | **2022** | – | 2022 | 2022 | 22k | `lobohombreenpars-axelsnchez` |
| 80s | Kazumi Watanabe – Bernard | **2009** | – | – | 2009 | 22k | `bernard-kazumiwatanabe` |
| 80s | Azul Y Negro – La Torre De Madrid (Maxi) | **2016** | 2016 | – | 2016 | 22k | `latorredemadrid-azulynegro` |
| 80s | Victimas del Dr. Cerebro – Yo No Puedo | **2002** | – | 2002 | 2002 | 22k | `yonopuedo-victimasdeldrcerebro` |
| 80s | Limeños out of service. – Cassettes Digitales | **2021** | 2021 | 2021 | 2021 | 22k | `cassettesdigitales-limeosoutofservice` |
| 80s | Cetu Javu – Oye | **1990** | 1990 | 2009 | 2004 | 22k | `oye-cetujavu` |
| 80s | Veeble – The Guns of Brixton | **2012** | – | 2012 | 2015 | 22k | `thegunsofbrixton-veeble` |
| 80s | Fetuekow & Blake Reary – Hanging on 2014 | **2015** | – | 2015 | 2016 | 22k | `hangingon2014-fetuekowblakereary` |
| 80s | Kalubah – Mi Diosa | **2015** | – | 2015 | 2016 | 22k | `midiosa-kalubah` |
| 80s | Real Life – Walls | **1990** | 1990 | 1990 | 1990 | 22k | `walls-reallife` |
| 80s | Planet Pop – Sin Ti | **2003** | – | – | 2003 | 22k | `sinti-planetpop` |
| 80s | Victimas del Dr. Cerebro – Huesos | **2010** | – | 2010 | 2018 | 22k | `huesos-victimasdeldrcerebro` |
| 80s | Crista Galli – Bajo la Luna | **1993** | 1993 | 1993 | 1993 | 22k | `bajolaluna-cristagalli` |
| 80s | Bodanny – De Música Ligera | **2018** | – | 2018 | 2018 | 22k | `demsicaligera-bodanny` |
| 80s | Johan Baeckström – Forever and a Day | **2015** | 2015 | 2015 | 2015 | 22k | `foreverandaday-johanbaeckstrm` |
| 80s | Fairlight Children – Invade My Heart Tonight | **2004** | 2004 | 2004 | 2025 | 22k | `invademyhearttonight-fairlightchildren` |
| 80s | Zedna – Si No Estás | **2012** | – | 2012 | 2012 | 22k | `sinoests-zedna` |
| 80s | Viceversa – Quiéreme | **1992** | 1992 | – | 2024 | 21k | `quireme-viceversa` |
| 80s | Freddie Morales – Solo Otra Vez | **2021** | – | 2021 | 2021 | 21k | `solootravez-freddiemorales` |
| 80s | Neo Danza – La Reina Blanca | **2024** | 2024 | 2024 | 2024 | 21k | `lareinablanca-neodanza` |
| 80s | Los Agentes Secretos – Loco Poco A Poco | **2020** | 2020 | 2020 | 2024 | 21k | `locopocoapoco-losagentessecretos` |
| 80s | Dick & Jane – Animotion | **2014** | – | 2014 | 2015 | 21k | `animotion-dickjane` |
| 80s | Voces Múltiples – Que No Se Pare El Tiempo | **2024** | 2024 | 2024 | 2024 | 21k | `quenosepareeltiempo-vocesmltiples` |
| 80s | Ekhymosis – Mensaje en la Botella | **1998** | 1998 | 1998 | 2023 | 21k | `mensajeenlabotella-ekhymosis` |
| 80s | Einsend – Desconéctame | **2017** | 2017 | 2017 | 2025 | 21k | `desconctame-einsend` |
| 80s | Missing Persons – Action Reaction | **1997** | 1997 | 1999 | 2006 | 21k | `actionreaction-missingpersons` |
| 80s | Glitter Band – Rock and Roll Part 2 | **2008** | 2008 | 2008 | 2008 | 21k | `rockandrollpart2-glitterband` |
| 80s | The Suburbs – Police on My Back | **2015** | – | 2015 | 2015 | 21k | `policeonmyback-thesuburbs` |
| 80s | Rusty Egan – Fade to Grey | **2021** | 2021 | – | 2025 | 21k | `fadetogrey-rustyegan` |
| 80s | Einsend – Tu Suicidio No | **2025** | – | 2025 | 2025 | 20k | `tusuicidiono-einsend` |
| 80s | Einsend – Culpable | **2010** | – | 2010 | 2010 | 20k | `culpable-einsend` |
| 80s | Einsend – Quédate | **2010** | – | 2010 | 2010 | 20k | `qudate-einsend` |
| 80s | Rick Springfield – Love Somebody (from "Hard to Hold" - Original Soundtrack) | **1999** | – | – | 1999 | 19k | `lovesomebody-rickspringfield` |
| 80s | Aleks Syntek – Lucha de Gigantes (Versión Alternativa) | **2019** | – | 2019 | 2019 | 19k | `luchadegigantes-alekssyntek` |
| 80s | Expreso Maniquí – Cristales | **2018** | 2020 | – | 2018 | 19k | `cristales-expresomaniqu` |
| 80s | Johan Baeckström – Talking in Your Sleep | **2015** | 2015 | 2015 | 2015 | 19k | `talkinginyoursleep-johanbaeckstrm` |
| 80s | Pecker – Casablanca | **2014** | – | 2014 | 2014 | 19k | `casablanca-pecker` |
| 80s | Moenia – Summer Drive | **2019** | 2019 | 2018 | 2022 | 19k | `summerdrive-moenia` |
| 80s | Estatuas De Sol – Dame Tu Alma | **2001** | 2001 | 2002 | 2002 | 19k | `dametualma-estatuasdesol` |
| 80s | Positronic – Close to You | **2022** | – | 2022 | 2023 | 19k | `closetoyou-positronic` |
| 80s | Depresión Post-Mortem – Emoción Violenta | **2025** | 2025 | 2025 | 2025 | 19k | `emocinviolenta-depresinpostmortem` |
| 80s | Synthetic Division – The Love of Your Life | **2017** | – | 2017 | 2017 | 19k | `theloveofyourlife-syntheticdivision` |
| 80s | Culture Kultür – Selector de Frecuencias | **2019** | 2019 | 2019 | 2019 | 19k | `selectordefrecuencias-culturekultr` |
| 80s | Alphaville – Call Me Down | **2010** | 2010 | 2010 | 2010 | 19k | `callmedown-alphaville` |
| 80s | Abominablez – Dos Trofeos en la Pared del Desamor | **2025** | – | – | 2025 | 19k | `dostrofeosenlapareddeldesamor-abominablez` |
| 80s | Freddie Morales – En Mis Brazos | **2021** | – | 2021 | 2021 | 18k | `enmisbrazos-freddiemorales` |
| 80s | Maralian – Dentro De Ti | **2012** | – | 2012 | 2012 | 18k | `dentrodeti-maralian` |
| 80s | Kazumi Watanabe – Capri | **2009** | – | – | 2009 | 18k | `capri-kazumiwatanabe` |
| 80s | OBK – Culpa al destino | **1996** | 1996 | – | 2003 | 18k | `culpaaldestino-obk` |
| 80s | Los Encargados – Líneas (RR Orquesta) | **2017** | – | – | 2017 | 18k | `lneas-losencargados` |
| 80s | Information Society – Back in the Day | **2007** | 2007 | 2007 | 2007 | 18k | `backintheday-informationsociety` |
| 80s | Einsend – Soñandote una Vez Más | **2010** | – | 2010 | 2010 | 18k | `soandoteunavezms-einsend` |
| 80s | Einsend – Vuelve a Mí | **2017** | 2017 | 2017 | 2017 | 18k | `vuelveam-einsend` |
| 80s | The Wonderboy – Wave of Rave | **2014** | – | 2014 | 2014 | 18k | `waveofrave-thewonderboy` |
| 80s | Muzak – Tú me exiges... | **2011** | – | – | 2011 | 18k | `tmeexiges-muzak` |
| 80s | Einsend – Tras un Amanecer | **2010** | – | 2010 | 2025 | 18k | `trasunamanecer-einsend` |
| 80s | Victimas del Dr. Cerebro – Estoy Hablando de Ti | **2002** | – | 2002 | 2002 | 18k | `estoyhablandodeti-victimasdeldrcerebro` |
| 80s | Bad Manners – Oh Jamaica | **1996** | 1996 | 1997 | 2014 | 17k | `ohjamaica-badmanners` |
| 80s | Freddie Morales – Baileboys | **2021** | – | – | 2021 | 17k | `baileboys-freddiemorales` |
| 80s | Einsend – Por Amor | **2017** | 2017 | 2017 | 2025 | 16k | `poramor-einsend` |
| 80s | Digital Factor – Reanimator | **1995** | 1995 | 1995 | 2021 | 16k | `reanimator-digitalfactor` |
| 80s | Seeming – La Zona Fantasma | **2025** | 2025 | 2025 | 2025 | 16k | `lazonafantasma-seeming` |
| 80s | The Clash – 1977 | **1977** | 1977 | 1979 | 2010 | 16k | `1977-theclash` |
| 80s | Soylent Green – Sweet Harmony | **2015** | 2015 | – | 2018 | 16k | `sweetharmony-soylentgreen` |
| 80s | Kinky – Mexican Radio | **2006** | 2006 | 2006 | 2014 | 16k | `mexicanradio-kinky` |
| 80s | Fanzine – Llegas Tarde | **2021** | 2021 | 2008 | 2021 | 16k | `llegastarde-fanzine` |
| 80s | The Ultimate – Situation | **2013** | – | – | 2013 | 16k | `situation-theultimate` |
| 80s | Freddie Morales – No Mas | **2021** | – | 2021 | 2021 | 16k | `nomas-freddiemorales` |
| 80s | Moenia – Extraño | **2020** | 2020 | 2018 | 2022 | 16k | `extrao-moenia` |
| 80s | Trans-X – Transmission | **2012** | 2013 | 2012 | 2012 | 16k | `transmission-transx` |
| 80s | El Gran Silencio – Flow Connection | **2006** | 2006 | 2004 | 2006 | 16k | `flowconnection-elgransilencio` |
| 80s | Einsend – Dímelo | **2010** | – | 2010 | 2010 | 15k | `dmelo-einsend` |
| 80s | Nórdika – Tus Manos Sobre Mi | **2012** | 2012 | 2010 | 2016 | 15k | `tusmanossobremi-nrdika` |
| 80s | Kronovox – Corazón Digital | **2025** | – | – | 2025 | 15k | `corazndigital-kronovox` |
| 80s | Jalex – Corrosión | **2023** | 2025 | – | 2023 | 15k | `corrosin-jalex` |
| 80s | Nancys Rubias – Los Amantes | **2019** | 2019 | 2019 | 2019 | 14k | `losamantes-nancysrubias` |
| 80s | No Lo Soporto – Energía | **2012** | – | 2012 | 2014 | 14k | `energa-nolosoporto` |
| 80s | I Can Fly – Nada Que Decir | **2003** | – | 2003 | 2023 | 14k | `nadaquedecir-icanfly` |
| 80s | Victimas del Dr. Cerebro – Computadoras | **2002** | – | 2002 | 2002 | 14k | `computadoras-victimasdeldrcerebro` |
| 80s | Einsend – I Still Belong to You | **2010** | – | 2010 | 2010 | 13k | `istillbelongtoyou-einsend` |
| 80s | Avant Garde – The Landscape Is Changing | **2021** | – | 2021 | 2021 | 13k | `thelandscapeischanging-avantgarde` |
| 80s | Blueprint – IN SPIRIT OF YAZ (SITUATION) | **2023** | – | 2023 | 2023 | 13k | `inspiritofyaz-blueprint` |
| 80s | Positronic – The NeverEnding Story | **2025** | 2025 | 2025 | 2025 | 12k | `theneverendingstory-positronic` |
| 80s | Bad Manners – Samson & Delilah | **1997** | – | 1997 | 2011 | 12k | `samsondelilah-badmanners` |
| 80s | Einsend – Deberías Verme Así | **2017** | 2017 | 2017 | 2025 | 12k | `deberasvermeas-einsend` |
| 80s | Einsend – Heart | **2010** | – | 2010 | 2010 | 12k | `heart-einsend` |
| 80s | Heaven & Hell – Alive & Kicking | **2009** | – | 2009 | 2009 | 12k | `alivekicking-heavenhell` |
| 80s | Zedna – Ven a Mí | **2008** | 2009 | 2008 | 2008 | 12k | `venam-zedna` |
| 80s | Dina Gomez – Mickey Mal | **2007** | 2007 | 2006 | 2015 | 12k | `mickeymal-dinagomez` |
| 80s | Samedi – Samedi in Lace | **2023** | – | – | 2023 | 12k | `samediinlace-samedi` |
| 80s | Abominablez – Let's Go Back To The Radio (Ft. Magadan y Jessie Cervantes) | **2023** | – | – | 2023 | 11k | `letsgobacktotheradio-abominablez` |
| 80s | Telepatía – En Mi Habitación | **2020** | 2020 | – | 2020 | 10k | `enmihabitacin-telepata` |
| 80s | Einsend – El Mar Atado a Tus Pies | **2017** | 2017 | 2017 | 2017 | 10k | `elmaratadoatuspies-einsend` |
| 80s | Johan Baeckström – Saturdays in Silesia | **2015** | 2015 | 2015 | 2015 | 10k | `saturdaysinsilesia-johanbaeckstrm` |
| 80s | Rational Youth – Dancing to the Fall of the Berlin Wall | **2016** | 2016 | 2016 | 2016 | 10k | `dancingtothefalloftheberlinwall-rationalyouth` |
| 80s | Zedna – No Sé Tú | **2012** | – | 2012 | 2012 | 10k | `nost-zedna` |
| 80s | Kazumi Watanabe – Jive | **2009** | – | – | 2009 | 10k | `jive-kazumiwatanabe` |
| 80s | Kazumi Watanabe – Papyrus | **2009** | – | – | 2009 | 10k | `papyrus-kazumiwatanabe` |
| 80s | The Selecter – On My Radio | **1979** | 1979 | 1979 | 2021 | 10k | `onmyradio-theselecter` |
| 80s | 大高ジャッキー – Big In Japan | **2025** | – | 2025 | 2025 | 10k | `biginjapan-` |
| 80s | Cold Comfort – Bleached Bones | **2015** | – | 2015 | 2023 | 10k | `bleachedbones-coldcomfort` |
| 80s | Positronic – Dance With Me | **2021** | 2021 | 2021 | 2021 | 9k | `dancewithme-positronic` |
| 80s | Positronic – Strangelove | **2025** | 2025 | 2025 | 2025 | 9k | `strangelove-positronic` |
| 80s | Planet Pop – Una vez más | **2002** | – | 2002 | 2002 | 9k | `unavezms-planetpop` |
| 80s | Kazumi Watanabe – 1000 Mega | **2009** | – | – | 2009 | 9k | `1000mega-kazumiwatanabe` |
| 80s | Kazumi Watanabe – No One | **2009** | – | – | 2009 | 9k | `noone-kazumiwatanabe` |
| 80s | Daybehavior – Tears That Dry | **2019** | 2019 | 2019 | 2019 | 9k | `tearsthatdry-daybehavior` |
| 80s | Moenia – Consecuencias | **2025** | 2026 | – | 2025 | 9k | `consecuencias-moenia` |
| 80s | DC3 – Qué descontrol | **2013** | – | 2013 | 2024 | 9k | `qudescontrol-dc3` |
| 80s | Club New Wave – Soft Sputnik | **2014** | 2014 | 2014 | 2015 | 9k | `softsputnik-clubnewwave` |
| 80s | elSigno – Nada (Nothing) | **2012** | – | 2012 | 2015 | 9k | `nada-elsigno` |
| 80s | David Hasselhoff – "Heroes" | **2019** | 2019 | – | 2019 | 9k | `heroes-davidhasselhoff` |
| 80s | Reflection – Due sono uno a Roma | **2016** | 2016 | 2016 | 2016 | 9k | `duesonounoaroma-reflection` |
| 80s | 大高ジャッキー – A Victory Of Love | **2025** | – | 2025 | 2025 | 9k | `avictoryoflove-` |
| 80s | Zahara – Un año más | **2019** | 2019 | 2019 | 2019 | 9k | `unaoms-zahara` |
| 80s | Float – Never Never | **1996** | 1996 | – | 1996 | 9k | `nevernever-float` |
| 80s | Ciao Fellini – Noche a Bahia  (Severino) | **2017** | – | – | 2017 | 8k | `nocheabahia-ciaofellini` |
| 80s | Johan Baeckström – Running Away from Myself | **2015** | 2015 | 2015 | 2015 | 8k | `runningawayfrommyself-johanbaeckstrm` |
| 80s | minimalnomad – The Sun and the Rainfall | **2024** | – | 2024 | 2024 | 8k | `thesunandtherainfall-minimalnomad` |
| 80s | The Policemen – Walking On the Moon | **1979** | – | 1979 | 2012 | 8k | `walkingonthemoon-thepolicemen` |
| 80s | Muzak – Digital Dancer | **2011** | 2021 | – | 2011 | 7k | `digitaldancer-muzak` |
| 80s | Erotic Elk – Room Of Hearts | **2009** | 2009 | 2010 | 2010 | 7k | `roomofhearts-eroticelk` |
| 80s | Kronovox – A Donde | **2023** | – | – | 2023 | 7k | `adonde-kronovox` |
| 80s | Positronic – Falling in Love with You Again | **2022** | – | 2022 | 2023 | 7k | `fallinginlovewithyouagain-positronic` |
| 80s | Kazumi Watanabe – Pretty Soon | **2009** | – | – | 2009 | 7k | `prettysoon-kazumiwatanabe` |
| 80s | Viceversa – No Es Verdad | **1992** | 1992 | 2025 | 2024 | 7k | `noesverdad-viceversa` |
| 80s | Avatar – Planeta Lejano | **2022** | – | 2022 | 2023 | 7k | `planetalejano-avatar` |
| 80s | Calaverx – Fracaso en el amor | **2022** | – | 2022 | 2023 | 7k | `fracasoenelamor-calaverx` |
| 80s | Real Life – The Model | **2009** | 2009 | 2009 | 2009 | 7k | `themodel-reallife` |
| 80s | Ryan Paris – Always on My Mind | **2020** | 2020 | 1973 | 2023 | 4k | `alwaysonmymind-ryanparis` |
| 80s | OBK – Aún sueño con tu nombre | **2008** | 2008 | – | 2008 | 4k | `ansueocontunombre-obk` |
| 80s | OBK – Ultimátum | **2008** | 2008 | – | 2008 | 3k | `ultimtum-obk` |
| 80s | Positronic – Fade Away | **2021** | 2021 | 2021 | 2021 | 3k | `fadeaway-positronic` |
| 80s | Positronic – The Image | **2021** | 2021 | 2021 | 2021 | 3k | `theimage-positronic` |
| 80s | Positronic – Without You | **2020** | – | 2020 | 2020 | 3k | `withoutyou-positronic` |
| 80s | After The Rain - Synth Band – The Target Is You | **2015** | – | 2015 | 2015 | 3k | `thetargetisyou-aftertherain` |
| 80s | 1000 Homo DJs – Supernaut | **1990** | 1990 | 1990 | 2015 | 3k | `supernaut-1000homodjs` |
| 80s | Diane Charlemange – Here I Am (feat the Beat) | **2019** | – | 2019 | 2019 | 3k | `hereiam-dianecharlemange` |
| 80s | Freddie Morales – Si Me Dejas | **2021** | – | 2021 | 2021 | 3k | `simedejas-freddiemorales` |
| 80s | T-4-2 – Infatuation | **2022** | – | 2022 | 2022 | 3k | `infatuation-t42` |
| 80s | Spray – We Are The People Our Parents Warned Us About | **2006** | 2006 | 2006 | 2006 | 3k | `wearethepeopleourparentswarnedusabout-spray` |
| 80s | Electrocute – Blow It | **2004** | 2004 | 2005 | 2018 | 2k | `blowit-electrocute` |
| 80s | Rick J. Jordan – Go On | **2009** | – | – | 2009 | 2k | `goon-rickjjordan` |
| 80s | Muzak – Sigue la noche | **2011** | – | – | 2011 | 2k | `siguelanoche-muzak` |
| 80s | The Last Dance – Don't Change | **1998** | 1998 | 1994 | 2006 | 2k | `dontchange-thelastdance` |
| 80s | Fast & Furious – No controles | **2004** | – | 2004 | 2004 | 2k | `nocontroles-fastfurious` |
| 80s | Kazumi Watanabe – Dolphin Dance | **2009** | – | – | 2009 | 2k | `dolphindance-kazumiwatanabe` |
| 80s | OBK – Baila para mí | **2008** | 2008 | 2008 | 2008 | 2k | `bailaparam-obk` |
| 80s | Johan Baeckström – Tonight | **2015** | 2015 | 2015 | 2015 | 2k | `tonight-johanbaeckstrm` |
| 80s | Moenia – Repetir | **2025** | 2026 | 2025 | 2025 | 2k | `repetir-moenia` |
| 80s | Breton Armada – La ciudad en movimiento | **2020** | – | 2020 | 2020 | 2k | `laciudadenmovimiento-bretonarmada` |
| 80s | Agency – Walk Away From Love | **2002** | 2002 | 1975 | 2009 | 1k | `walkawayfromlove-agency` |
| 80s | Ganymede – Only Pictures Cry | **2001** | 2001 | 2001 | 2001 | 1k | `onlypicturescry-ganymede` |
| 80s | Positronic – This Beating Heart | **2025** | – | 2025 | 2025 | 1k | `thisbeatingheart-positronic` |
| 80s | Hija de la Luna – La Fuerza del Destino | **2020** | – | 2020 | 2020 | 1k | `lafuerzadeldestino-hijadelaluna` |
| 80s | Freddie Morales – Sea of Sin | **2021** | – | 2021 | 2021 | 1k | `seaofsin-freddiemorales` |
| 80s | Nórdika – Llegó El Final - Zedna | **2017** | – | 2017 | 2017 | 1k | `llegelfinal-nrdika` |
| 80s | Rebel Empire – Muertos Por Dentro | **2020** | 2020 | 2022 | 2020 | 1k | `muertospordentro-rebelempire` |
| 80s | Los Necios – Tu Sonrisa De Animal | **2012** | – | – | 2012 | 1k | `tusonrisadeanimal-losnecios` |
| 80s | Positronic – Walking With You | **2021** | 2021 | 2021 | 2021 | 1k | `walkingwithyou-positronic` |
| 80s | International Music System – Ready to believe | **2024** | 2024 | 2024 | 2024 | 0k | `readytobelieve-internationalmusicsystem` |
| 80s | Positronic – Always | **2021** | 2021 | 2021 | 2021 | 0k | `always-positronic` |

## 90s — all sources agree it's outside the decade (19)

| Genre | Song | Year | MB | iTunes | Deezer | Rank | Key |
|---|---|---|---|---|---|---|---|
| 90s | Outkast – Ms. Jackson | **2000** | 2000 | 2000 | 2001 | 899k | `msjackson-outkast` |
| 90s | Bon Jovi – Runaway | **2018** | – | – | 2018 | 754k | `runaway-bonjovi` |
| 90s | The Corrs – Breathless | **2000** | 2000 | 1984 | 2006 | 694k | `breathless-thecorrs` |
| 90s | Bob Marley & The Wailers – Turn Your Lights Down Low | **1977** | – | 1977 | 2007 | 648k | `turnyourlightsdownlow-bobmarleythewailers` |
| 90s | St Germain – Sure Thing | **2000** | 2000 | 2000 | 2000 | 593k | `surething-stgermain` |
| 90s | Method Man – I'll Be There For You/You're All I Need To Get By | **2014** | – | – | 2014 | 570k | `illbethereforyouyoureallineedtogetby-methodman` |
| 90s | Busta Rhymes – Put Your Hands Where My Eyes Could See (feat. Jamal) | **2007** | – | – | 2007 | 558k | `putyourhandswheremyeyescouldsee-bustarhymes` |
| 90s | Barbra Streisand – I Finally Found Someone (feat. Bryan Adams) | **1985** | – | 1985 | 2002 | 543k | `ifinallyfoundsomeone-barbrastreisand` |
| 90s | Pixies – Wave of Mutilation | **1989** | 1989 | 1989 | 1989 | 541k | `waveofmutilation-pixies` |
| 90s | The Jesus and Mary Chain – Head On | **1989** | 1989 | 1989 | 2005 | 496k | `headon-thejesusandmarychain` |
| 90s | Freddie Mercury – Living On My Own | **1985** | 1985 | 1985 | 2023 | 495k | `livingonmyown-freddiemercury` |
| 90s | Wet Wet Wet – Love Is All Around (From "Four Weddings And A Funeral") | **2019** | 2019 | – | 2023 | 430k | `loveisallaround-wetwetwet` |
| 90s | Babyface – This Is for the Lover In You (feat. LL Cool J, Howard Hewett, Jody Watley & Jeffrey Daniels) | **2003** | – | – | 2003 | 394k | `thisisfortheloverinyou-babyface` |
| 90s | Chimaira – Dead Inside | **2000** | 2000 | 2010 | 2001 | 342k | `deadinside-chimaira` |
| 90s | Darkthrone – Cromlech (Studio) | **2005** | – | – | 2005 | 222k | `cromlech-darkthrone` |
| 90s | Darkthrone – Under a Funeral Moon (Studio) | **2005** | – | – | 2005 | 202k | `underafuneralmoon-darkthrone` |
| 90s | Pepe Bradock (Trankilou) – Atom Funk | **2014** | – | 2014 | 2014 | 189k | `atomfunk-pepebradock` |
| 90s | Roni Size – All the Crew Big Up (95 Relick) | **2011** | 2011 | 2011 | 2011 | 176k | `allthecrewbigup-ronisize` |
| 90s | Aphex Twin – Hangable Auto Bulb | **2005** | – | – | 2005 | 156k | `hangableautobulb-aphextwin` |

## 2000+ — all sources agree it's outside the decade (4)

| Genre | Song | Year | MB | iTunes | Deezer | Rank | Key |
|---|---|---|---|---|---|---|---|
| 2000+ | Sisqó – Thong Song | **1998** | 1998 | 1996 | 1999 | 799k | `thongsong-sisq` |
| 2000+ | Incubus – Drive | **1999** | 1999 | 1999 | 1999 | 752k | `drive-incubus` |
| 2000+ | KoЯn – Falling Away from Me | **1999** | – | 1999 | 1999 | 747k | `fallingawayfromme-kon` |
| 2000+ | Nas – If I Ruled the World (Imagine That) (feat. Lauryn Hill) | **1996** | – | 1996 | 1996 | 709k | `ifiruledtheworld-nas` |

