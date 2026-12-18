from pathlib import Path
src=(Path(__file__).parent/'pack-enemies89.py').read_text(encoding='utf-8').replace('reference-sheets/content89','reference-sheets/content95').replace("['hannya','miniundeadcyclone','angeldober','metalkoala']","['cerberose','hellgorilla','wilddoge','duckjaw','owlhazuku','scissorrex','giantbunny']").replace('enemies-89-atlases.js','enemies-95-atlases.js').replace('ENEMIES89_ATLASES','ENEMIES95_ATLASES')
exec(compile(src,__file__,'exec'))
