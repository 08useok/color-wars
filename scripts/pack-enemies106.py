from pathlib import Path
NAMES="['devilsanta','luckysloth','samuraidoge','gorygroom','summerdoodle','enma','dashingface','mightybear','hermitpeng','masterdachs','piggeback','catdancer','hypermr','unicyclecat','riceballcat','catamigo','marchkory','owlcount','batpigeon','santaraind']"
src=(Path(__file__).parent/'pack-enemies105.py').read_text(encoding='utf-8').replace("['baronseal','legrim','megamooth','superhyppoh','archexiel','bigpengz']",NAMES).replace('content105','content106').replace('enemies-105-atlases.js','enemies-106-atlases.js').replace('ENEMIES105_ATLASES','ENEMIES106_ATLASES')
assert NAMES in src
exec(compile(src,__file__,'exec'))
