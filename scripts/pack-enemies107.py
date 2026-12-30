from pathlib import Path
src=(Path(__file__).parent/'pack-enemies105.py').read_text(encoding='utf-8').replace("['baronseal','legrim','megamooth','superhyppoh','archexiel','bigpengz']","['megabaabaa','commanderostromeda']").replace('content105','zombie-cosmos3').replace('enemies-105-atlases.js','enemies-107-atlases.js').replace('ENEMIES105_ATLASES','ENEMIES107_ATLASES')
exec(compile(src,__file__,'exec'))
