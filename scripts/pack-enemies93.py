from pathlib import Path
src=(Path(__file__).parent/'pack-enemies89.py').read_text(encoding='utf-8').replace('reference-sheets/content89','reference-sheets/content93').replace("['hannya','miniundeadcyclone','angeldober','metalkoala']","['borejr','raynard','mrmer','ragingory','elderdoron']").replace('enemies-89-atlases.js','enemies-93-atlases.js').replace('ENEMIES89_ATLASES','ENEMIES93_ATLASES')
exec(compile(src,__file__,'exec'))
