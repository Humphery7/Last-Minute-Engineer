# Character sources

| File | Origin | Notes |
|---|---|---|
| funmi.glb | Mixamo character "Ch07" (woman, suit), FBX converted with FBX2glTF, textures resized to 1024 px WebP | Licence: confirm Adobe's current Mixamo terms before a commercial release |
| ch33.glb | Mixamo character "Ch33" (man, suit and tie), same conversion | Used for Kelechi Obi. Wears a suit; a technician would suit overalls |

Conversion: `FBX2glTF --binary`, then `gltf-transform optimize --compress false --texture-compress webp --texture-size 1024` (41 MB / 45 MB down to 2.5 MB / 2.9 MB).
