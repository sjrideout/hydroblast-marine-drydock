// Joins the shape and its painted sheets into one small file: node tools/boat/pack.mjs <built files> <out.glb> <colour size>
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, KHRDracoMeshCompression, EXTTextureWebP } from '@gltf-transform/extensions';
import { weld, prune, dedup } from '@gltf-transform/functions';
import draco3d from 'draco3dgltf';
import sharp from 'sharp';
const [src, out, size] = process.argv.slice(2);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'draco3d.encoder': await draco3d.createEncoderModule() });
const doc = await io.read(src + '.raw.glb');
doc.createExtension(EXTTextureWebP).setRequired(true);
const sheet = async (name, px, quality) => doc.createTexture(name).setMimeType('image/webp').setImage(await sharp(`${src}.${name}.png`).removeAlpha().resize(px, px).webp({ quality, effort: 6, smartSubsample: true }).toBuffer());
const color = await sheet('color', +size, 90), orm = await sheet('orm', +size / 2, 84);
const mat = doc.createMaterial('paint').setBaseColorTexture(color).setMetallicRoughnessTexture(orm).setOcclusionTexture(orm).setRoughnessFactor(1).setMetallicFactor(1);
for (const mesh of doc.getRoot().listMeshes()) for (const p of mesh.listPrimitives()) p.setMaterial(mat);
await doc.transform(weld(), dedup(), prune());
doc.createExtension(KHRDracoMeshCompression).setRequired(true).setEncoderOptions({ method: KHRDracoMeshCompression.EncoderMethod.EDGEBREAKER, quantizationBits: { POSITION: 15, NORMAL: 11, TEX_COORD: 14, COLOR: 8 } });
await io.write(out, doc);
const p = doc.getRoot().listMeshes()[0].listPrimitives()[0]; console.log(p.listSemantics().join(' '), out, p.getIndices().getCount() / 3, 'triangles', p.getAttribute('POSITION').getCount(), 'points', color.getImage().length, orm.getImage().length);
