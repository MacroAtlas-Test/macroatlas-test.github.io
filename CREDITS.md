# Crédits du jeu « Le Pouls des Nations »

Les bruitages sont cités dans `README.md`. Tout ce qui n'est pas nommé ici a été dessiné, modelé ou programmé pour le jeu.

## Personnages : corps et vêtements

Corps, vêtements, chaussures et accessoires des personnages (game/corps/corps.js, game/corps/anime.js, game/actifs/corps/)  
- VRoid Studio, modèles d'exemple « Sendagaya Shino » (femme) et « HairSample_Male » (homme et enfant) (pixiv / VRoid Project) — CC0 1.0 (domaine public), licence inscrite dans les fichiers — https://github.com/madjin/vrm-samples (dossier vroid/beta) — volumes du cou, des mains, des bras et des jambes, remodelés, et mannequin de couture. Leurs vêtements, cheveux, visages et images ne sont pas utilisés ici.
- Microsoft Rocketbox Avatar Library — © Microsoft Corporation, licence MIT — https://github.com/microsoft/Microsoft-Rocketbox — squelette (54 os : noms, axes, repos), aux proportions adaptées ; aucun corps, vêtement ni image de cette bibliothèque dans la version anime.
- meshoptimizer (Arseny Kapoulkine) — licence MIT — https://github.com/zeux/meshoptimizer — simplification des mailles, à la fabrication.
Tenues, patrons, drapé, chaussures, accessoires, plis et motifs peints, matières (shaders) : dessinés et calculés pour le jeu, sans image extérieure.  
Garde-robe du 24/12 (robe, jupe, short, t-shirt, chemisier, sweat à capuche, combinaison, cravate, nœud, sac à dos, cape) : patrons, drapé et cartes peintes calculés pour le jeu ; aucune source nouvelle.  

## Personnages : visages, cheveux, accessoires

VRoid Studio, modèles d'exemple « Sendagaya Shino » et « Sakurada Fumiriya » (pixiv / VRoid Project) — CC0 1.0 — https://github.com/madjin/vrm-samples (vroid/beta) et https://vroid.pixiv.help/hc/en-us/articles/4402614652569 — topologie de départ du visage (peau, oreilles), entièrement remodelée ; yeux, cils, sourcils, bouche, dents, langue, expressions, cheveux, barbes, chapeaux, lunettes, bijoux, voile, capuche et toutes les textures : créations originales du projet.  

## Mouvements

Mouvements des personnages (game/actifs/mouv/, game/corps/mouvement*.js)  
- Microsoft Rocketbox Avatar Library : captures de mouvement (marche, course, attente, parole, écoute, gestes, assise, téléphone, documents…) — © Microsoft Corporation, licence MIT — https://github.com/microsoft/Microsoft-Rocketbox
- Mesh2Motion (animations d’après Quaternius et autres auteurs du projet) : prier, saluer, ramasser, pousser, écrire, marteler, creuser, arroser, guitare, dormir, assis au sol, grimper, lancer, s’accouder… — CC0 1.0 (domaine public) — https://github.com/Mesh2Motion/mesh2motion-app
- CMU Graphics Lab Motion Capture Database (planche à roulettes, saut, poignée de main, balayer, peindre, violon, manger, taper au clavier, tabouret, rebord, coup de pied, piano…) — usage libre, y compris commercial. « The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. » Conversion BVH : Bruce Hahne, copie : https://github.com/una-dinosauria/cmu-mocap
Captures découpées, reportées sur nos squelettes, nettoyées et compressées pour le jeu. Moteur d’animation, lèvres et éléments souples : écrits pour le jeu.  

## Île : relief, sols, végétation, eau

CRÉDITS « terre » (relief, sols, eau, végétation, rochers)  
Poly Haven (polyhaven.com), licence CC0 (domaine public) — textures de sol : leafy_grass, sparse_grass, withered_grass, forest_leaves_02, leaves_forest_ground, rocky_trail, brown_mud_02, coast_sand_01, ganges_river_pebbles, coast_sand_rocks_02, rock_face_03, marble_cliff_05, marble_cliff_04, snow_02 (auteurs : Rob Tuytel, Dimitrios Savva, Rico Cilliers, Amal Kumar et l’équipe Poly Haven).  
Relief, érosion, tracés, masques : fabriqués pour le jeu.  
Compresseur de textures BC3/BC5 : repris de couches.js (équipe « villes », même projet).  
Feuillages (rameaux de chêne, tremble, frêne, pin) et écorce de bouleau : ez-tree, Daniel Greenheck, licence MIT (npm @dgreenheck/ez-tree 1.1.0).  
Plantes basses scannées, Poly Haven, CC0 : grass_medium_01, grass_medium_02, celandine_01, flower_ursinia, fern_02 ; feuille de saule : island_tree_02 ; écorces : jolcham_oak_bark_01, bark_platanus, trident_maple_bark, sakura_bark, pine_bark, palm_tree_bark, bark_willow.  
Arbres (squelettes, bouquets, imposteurs), blé, colza, lavande, tournesol, roseau, genêt, cerisier en fleurs, palme : fabriqués pour le jeu.  
Rochers scannés, Poly Haven, CC0 : boulder_01, namaqualand_boulder_03, rock_moss_set_01, rock_face_01, mountainside (simplifiés avec meshoptimizer, licence MIT, à la fabrication).  
Eau (vagues, écume, caustiques, cascades) : fabriquée pour le jeu.  

## Villes

Crédits « villes » (toutes les sources sont libres)  
- Poly Haven (polyhaven.com) — CC0 (domaine public) — textures photographiées : plastered_wall, rough_concrete, blue_plaster_weathered, damaged_plaster, plaster_stone_wall_01/02, brick_wall_006, medieval_red_brick, red_brick_03, brick_wall_10, castle_brick_07, whitewashed_brick, yellow_brick, sandstone_blocks_04, marble_01, seaworn_sandstone_brick, large_sandstone_blocks_01, rough_block_wall, concrete_wall_008, white_stucco_02, brushed_concrete_2, rectangular_facade_tiles, blue_metal_plate, box_profile_metal_sheet, worn_corrugated_iron, old_planks_02, weathered_planks, weathered_plank_siding, rough_wood, green_rough_planks, oak_veneer_01, wood_floor, herringbone_parquet, interior_tiles, checkered_pavement_tiles, long_white_tiles, grey_roof_tiles_02, roof_slates_02, clay_roof_tiles_03, roof_3, roof_09, reed_roof_04, gravel_floor_02, asphalt_04, asphalt_02, cobblestone_floor_08, cobblestone_05, cobblestone_floor_04, cobblestone_color, patterned_cobblestone, herringbone_concrete_tile, large_grey_tiles, large_square_pattern_01, rock_tile_floor, pavement_02, patio_tiles, hexagonal_concrete_paving, leafy_grass, dirt_floor, sand_01, rock_face_03, farm_furrows, brown_mud_leaves_01, rusty_metal_04, curly_teddy_natural, rough_linen, velour_velvet, fabric_leather_01, seaworn_stone_tiles (auteurs : Rob Tuytel, Dimitrios Savva, Amal Kumar, Charlotte Baglioni, Jenelle van Heerden, Dario Barresi et autres) — usage : bibliothèque de matières (game/actifs/villes/mat_*.js).
- Matières fabriquées par nos soins : flat, boisPeint, marble, marbreNoir, zinc, steel, gold, bronze, cuivre, fonte, solar.
- Poly Haven — CC0 — modèles 3D rendus dans les 16 images de pièces vues derrière les vitres (game/actifs/villes/interieurs.js ; aucun modèle n'est livré tel quel) : ArmChair_01, Barrel_01, CashRegister_01, Chandelier_01/02/03, ClassicConsole_01, ClassicNightstand_01, CoffeeTable_01, GothicCabinet_01, GreenChair_01, Lantern_01, Sofa_01, WoodenChair_01, WoodenTable_01/03, barrel_stove, bench_vice_01, brass_pan_01, brass_pot_01, ceramic_vase_01, chemistry_set, classic_laptop, desk_lamp_arm_01, dining_chair_02, drawer_cabinet, electric_stove, fancy_picture_frame_02, gothic_coffee_table, hanging_industrial_lamp, hanging_picture_frame_01/02/03, industrial_microscope, industrial_pipe_lamp, metal_office_desk, metal_tool_chest, mid_century_lounge_chair, modern_arm_chair_01, modern_ceiling_lamp_01, modern_coffee_table_01, old_bed_frame, ornate_mirror_01, painted_wooden_cabinet_02, painted_wooden_chair_01, painted_wooden_table, plastic_crate_02, potted_plant_01/02/04, round_wooden_table_01/02, sofa_02/03, steel_frame_shelves_03, vintage_day_bed, vintage_oil_lamp, wicker_basket_01/02, wooden_barrels_01, wooden_bookshelf_worn, wooden_crate_01/02, wooden_stool_01, worn_metal_rack (auteurs : Kirill Sannikov, Rob Tuytel, Rico Cilliers, James Ray Cock, Fran Calvente, Kuutti Siitonen, Jorge Camacho, Ulan Cabanilla, Vibrant Nordic et autres).
- Amazon Lumberyard Bistro, Open Research Content Archive (NVIDIA / Amazon), 2017 — CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) — feuilles de lierre, fleurs et feuillages, feuilles de tilleul. Modifiés : découpés, recomposés en atlas, reteintés (game/actifs/villes/verdure.js : lierre, bougainvilliers, géraniums, herbes, feuilles mortes).
- Polices — SIL Open Font License 1.1 (https://openfontlicense.org), distribuées par Fontsource : Josefin Sans, Oswald, Almendra, Cinzel, Quicksand, Berkshire Swash, Playfair Display, Limelight, Exo 2, Lobster — enseignes et noms des lieux (game/actifs/villes/polices.js).
- Architecture, sols, enseignes, ponts et pontons : modelés par code pour ce jeu.

## Intérieurs

Pièces (enveloppe, mobilier, tapis, tableaux, vues par les fenêtres) — sources  
- Mobilier et objets : Poly Haven (polyhaven.com), modèles 3D photographiés, CC0 (domaine public), simplifiés et rassemblés par  Identifiants : ArmChair_01, CashRegister_01, Chandelier_01, Chandelier_02, Chandelier_03, ClassicConsole_01, CoffeeCart_01, CoffeeTable_01, Drill_01, GothicBed_01, GothicCabinet_01, GothicCommode_01, GreenChair_01, Lantern_01, Megaphone_01, Ottoman_01, Rockingchair_01, SchoolChair_01, SchoolDesk_01, Shelf_01, Sofa_01, Television_01, WoodenChair_01, WoodenTable_01, WoodenTable_02, WoodenTable_03, adjustable_wrench, alarm_clock_01, antique_ceramic_vase_01, antique_estoc, bar_chair_round_01, bench_vice_01, binder_notebook, book_encyclopedia_set_01, brass_candleholders, brass_pan_01, brass_pot_01, brass_vase_01, brass_vase_02, bunsen_burner, caged_hanging_light, carved_wooden_elephant, ceiling_fan, cement_bag, ceramic_vase_01, ceramic_vase_02, ceramic_vase_03, ceramic_vase_04, chemistry_set, chess_set, classic_laptop, clipboard, coffee_table_round_01, combination_wrench, cross_pein_hammer, dartboard, desk_lamp_arm_01, dining_chair_02, dining_table, drawer_cabinet, drill_press_01, electric_stove, fancy_picture_frame_01, fancy_picture_frame_02, fire_alarm, gallinera_chair, gallinera_table, hand_plane_no4, hand_truck, handsaw_wood, hanging_industrial_lamp, hanging_picture_frame_01, hanging_picture_frame_03, horse_statue_01, industrial_microscope, industrial_pipe_lamp, industrial_storage_cart, industrial_wall_lamp, industrial_wall_sconce, jug_01, kite_shield, korean_fire_extinguisher_01, ladder_sectioned_01, lantern_chandelier_01, large_castle_door, magnifying_glass_01, mantel_clock_01, marble_bust_01, medical_box, metal_office_desk, metal_stool_01, metal_stool_02, metal_stool_03, metal_tool_chest, metal_toolbox, mid_century_lounge_chair, modern_arm_chair_01, modern_ceiling_lamp_01, modern_coffee_table_01, modern_wooden_cabinet, modular_industrial_pipes_01, office_notepads, old_bed_frame, old_drill_press, old_military_compressor, old_tyre, ornate_mirror_01, overhead_crane, painted_wooden_bench, painted_wooden_cabinet, painted_wooden_cabinet_02, painted_wooden_chair_01, painted_wooden_chair_02, painted_wooden_nightstand, painted_wooden_shelves, painted_wooden_table, plastic_monobloc_chair_01, pliers, pocket_watch, portable_welding_cart, pot_enamel_01, potted_plant_01, potted_plant_02, potted_plant_04, power_box_01, projector_screen, retro_multimeter, round_spectacles, round_wooden_table_01, round_wooden_table_02, scandinavian_masonry_heater, screwdriver, security_camera_01, side_table_01, side_table_tall_01, small_wooden_table_01, sofa_02, sofa_03, spinning_wheel_01, standing_chalkboard_01, stationery_supplies, steel_frame_shelves_01, steel_frame_shelves_03, tea_set_01, throw_pillows_01, tool_cart, treasure_chest, vintage_cabinet_01, vintage_crutches_01, vintage_day_bed, vintage_electric_kettle, vintage_grandfather_clock_01, vintage_microscope, vintage_microwave, vintage_oil_lamp, vintage_pocket_watch, vintage_radio_transceiver, vintage_stapler, vintage_suitcase, vintage_telephone_wall_clock, vintage_wooden_drawer_01, wall_clock, wheelchair_01, wicker_basket_01, wicker_basket_02, wooden_bookshelf_worn, wooden_bowl_01, wooden_candlestick, wooden_cutting_board, wooden_display_shelves_01, wooden_hammer_01, wooden_ladder_02, wooden_lantern_01, wooden_spoon, wooden_stool_01, wooden_table_02, worn_metal_rack.
- Vues par les fenêtres : Poly Haven, images HDRI CC0 : dresden_square, autumn_hilly_field, factory_yard, charolettenbrunn_park, alps_field, potsdamer_platz, canary_wharf, docklands_01, cayley_lookout, simons_town_harbour, neuer_zollhof, modern_buildings_night. Auteurs : équipe et contributeurs de Poly Haven (Greg Zaal, Sergej Majboroda, Andreas Mischok, Dimitrios Savva, Jarod Guest…).
- Tapis, papiers, cartes, affiches, cadrans, globe et écrans : dessins originaux calculés pour le jeu ; textes en DejaVu Sans et DejaVu Serif (licence libre Bitstream Vera / domaine public pour les ajouts).
- Tableaux et photographies aux murs : images du jeu lui-même (villes et campagne de Terra Oeconomica), filtrées.
- Autres meubles, luminaires, machines, charpentes, étals, bateau, vélo, horloges, rouages, mine : géométrie originale (game/monde/pieces_*.js), matières de la bibliothèque « villes » (voir villes.txt).
- Tableau accroché « tableau_paysage » et cadres : fournis avec les modèles Poly Haven (CC0).
Outils de fabrication : meshoptimizer (MIT), trimesh et embreex (MIT / Apache 2.0), Pillow (HPND), NumPy et SciPy (BSD).  

## Objets, véhicules, animaux

OBJETS (mobilier urbain, véhicules, animaux, objets en main, grands objets, écrans) : sources et droits  
Fichiers du jeu : game/actifs/objets/*.js, game/monde/objets.js, betes.js, mobilier.js, trafic.js.  
1. Poly Haven, https://polyhaven.com — CC0 1.0 (domaine public, sans obligation). Modèles photographiés ou modelés, allégés et regroupés en atlas :  
Barrel_01, Lantern_01, Ukulele_01, barrel_03, cardboard_box_01, clipboard, croissant, cross_pein_hammer, fire_hydrant, flathead_screwdriver, food_apple_01, food_avocado_01, food_kiwi_01, food_lime_01, food_pears_asian_01, food_pomegranate_01, football, gothic_statue, lemon, magnifying_glass_01, metal_trash_can, modular_street_seating, ocean_buoy, rusted_spade_01, standing_chalkboard_01, stone_fire_pit, street_lamp_01, sweet_potato, tree_stump_01, tree_stump_02, trowel_01, vintage_suitcase, wicker_basket_01, wine_barrel_01, wooden_broom, wooden_bucket_01, wooden_crate_01, wooden_crate_02, wooden_lantern_01, wooden_spoon, yellow_onion.  
Textures photographiées répétées (bois, pierre, brique, béton, tôle, cuir, osier, corde, écorce, tuile…) : même source, même licence.  
2. Amazon Lumberyard Bistro, Open Research Content Archive (NVIDIA / Amazon), 2017 — CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) : réverbère parisien, borne en fonte, pensées et feuilles de buis. Modifiés : allégés, textures réduites. Converti par « niagara_bistro » (Arseny Kapoulkine, MIT).  
3. Microsoft Rocketbox Avatar Library, dossier Animals — MIT, © Microsoft Corporation, https://github.com/microsoft/Microsoft-Rocketbox : mailles et textures des animaux au sol (vache, cheval, âne, mouton, chèvre, cochon, chevreuil, beagle, berger, poule, coq, canard, oie, moineau). Modifiés : maille affinée ; animations et comportements originaux.  
4. Créations originales de l'atelier (programmes Python, aucune marque, aucun modèle réel copié) : voitures, utilitaire, roues, conducteurs, bateaux, moulin, éolienne, phare, grue, fontaine, balance, globe, navette, montgolfière, écrans, bornes, portiques, ruines, échafaudages, balle de paille, étals, abribus, kiosque, horloges, violon, livre, papiers, billets imaginaires, planche volante, mouettes, corbeaux, hirondelles, papillons.  
Le médaillon suit le dessin de « interface », original lui aussi.  
5. Lettres des plaques et affiches : police DejaVu (licence libre Bitstream Vera / DejaVu), utilisée seulement pour dessiner les images.  
Outils (non livrés) : meshoptimizer (MIT), Embree (Apache 2.0), NumPy, SciPy, Shapely (BSD), Pillow (HPND), Blender (GPL, lecture des FBX).  

## Lumière et affichage

RENDU (affichage temps réel)  
- three.js 0.188, licence MIT, © three.js authors (https://github.com/mrdoob/three.js) : lib/three.min.js, fabriqué avec nos retouches (.fabrique/trois).
- esbuild, licence MIT : seulement pour fabriquer lib/three.min.js.
- Poly Haven (https://polyhaven.com), HDRI CC0 : mesurés comme références de lumière et de couleur ; aucune image livrée.
- Méthodes publiées reprises (code écrit pour le jeu) : atmosphère de S. Hillaire (2020), occlusion GTAO (Jimenez et al., 2016), nuages en volume (A. Schneider, 2015), projection oblique (E. Lengyel).

## Interface

- Icônes (110), vignettes gravées des dix régions, motifs, cadres : dessins originaux faits pour ce jeu.
- Médaillon à deux cadrans (game/ui/medaillon.webp, aiguille-*.webp) : modèle original, rendu dans Blender/Cycles ; éclairage : Poly Haven « studio_small_09 » (HDRI), CC0, https://polyhaven.com/a/studio_small_09.
- Polices déjà présentes : Literata et Atkinson Hyperlegible (SIL OFL).
Ajouts du 24/12 (missions et menus), tout fabriqué ici, sans source extérieure :  
- game/ui/papier.webp : grain de papier calculé.
- game/ui/courbes.svg, game/ui/rose.svg : courbes de niveau et rose des vents calculées.
- Couleurs des graphiques : choisies puis contrôlées par calcul (daltonismes, contraste sur le papier).

## Partie sur un autre appareil

- game/pli.js : fflate 0.8 (© Arjun Barrett), licence MIT, https://github.com/101arrowz/fflate ; qrcode-generator 2.0 (© Kazuhiko Arase), licence MIT, https://github.com/kazuhikoarase/qrcode-generator.

## Interactions

Crédits « inter » (interagir*.js, interagir.css)  
- Code, particules (dessinées sur une toile à l'exécution), contour et sons de synthèse : écrits pour ce jeu. Aucun fichier extérieur.
- Bruitages : ceux du jeu (sons.js, crédits déjà en place).

## Licence MIT

S'applique à three.js (© three.js authors), Microsoft Rocketbox Avatar Library (© Microsoft Corporation), meshoptimizer (© Arseny Kapoulkine), ez-tree (© Daniel Greenheck), niagara_bistro (© Arseny Kapoulkine), fflate (© Arjun Barrett) et qrcode-generator (© Kazuhiko Arase).

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Licence Creative Commons Attribution 4.0

S'applique à « Amazon Lumberyard Bistro » (Open Research Content Archive, NVIDIA et Amazon), modifié pour le jeu : https://creativecommons.org/licenses/by/4.0/deed.fr
