from pathlib import Path
src=(Path(__file__).parent/'pack-enemies105.py').read_text(encoding='utf-8').replace("['baronseal','legrim','megamooth','superhyppoh','archexiel','bigpengz']","['naala','lildoge','golemsunfish']").replace('content105','content108').replace('enemies-105-atlases.js','enemies-108-atlases.js').replace('ENEMIES105_ATLASES','ENEMIES108_ATLASES')
exec(compile(src,__file__,'exec'))
