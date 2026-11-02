import {test} from 'node:test';
import assert from 'node:assert/strict';
import {BoxGeometry,Mesh,MeshBasicMaterial,Vector3,Group} from 'three';
import {clearZoomPosition} from './zoom-clearance.ts';

test('a large zoom cannot tunnel through equipment; backing away remains possible',()=>{
 const box=new Mesh(new BoxGeometry(200,200,200),new MeshBasicMaterial()); box.updateMatrixWorld();
 const start=new Vector3(0,0,500);
 assert.equal(clearZoomPosition(start,new Vector3(0,0,-500),[box]).z,160);
 assert.equal(clearZoomPosition(new Vector3(0,0,160),new Vector3(0,0,500),[box]).z,500);
});
test('hidden cutaway objects do not block zoom',()=>{
 const group=new Group(), box=new Mesh(new BoxGeometry(200,200,200),new MeshBasicMaterial()); group.add(box);group.visible=false;group.updateMatrixWorld(true);
 assert.equal(clearZoomPosition(new Vector3(0,0,500),new Vector3(0,0,-500),[group]).z,-500);
});
