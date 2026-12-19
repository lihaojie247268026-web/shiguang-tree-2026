import * as T from '../vendor/three/build/three.module.js';

export function present(scene){
  const gift=new T.Group(), lid=new T.Group();
  gift.add(lid);scene.add(gift);
  const fill=new T.HemisphereLight(0xfff2ff,0x8f355e,1.96);
  scene.add(fill);
  const key=new T.DirectionalLight(0xffeedd,2.38);
  key.position.set(3,6,5);scene.add(key);
  const rim=new T.DirectionalLight(0xff9cdf,3.1);
  rim.position.set(-3,3,-4);scene.add(rim);
  const light=new T.PointLight(0xffdfad,0,2.2);
  gift.add(light);light.position.y=.46;
  const paint=(color,metalness=.14,roughness=.37)=>new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide});
  const blush=paint(0xef6097),berry=paint(0xa13065),silk=paint(0xffd6aa,.35,.24);
  const edge=paint(0xffe4bc,.46,.2),rose=paint(0xff88b3,.31,.32);
  function mesh(parent,geometry,material,x=0,y=0,z=0){
    const m=new T.Mesh(geometry,material);parent.add(m);m.position.set(x,y,z);return m;
  }
  function box(parent,x,y,z,w,h,d,mat){
    return mesh(parent,new T.BoxGeometry(w,h,d),mat,x,y,z);
  }
  // The base has an actual hollow interior and a luminous floor.
  box(gift,0,-.314,0,1,.052,1,berry);
  box(gift,0,-.257,0,.95,.015,.95,new T.MeshBasicMaterial({color:0xffe397}));
  for(const sign of [-1,1]){
    box(gift,0,0,.479*sign,1,.65,.042,blush);
    box(gift,.479*sign,0,0,.042,.65,.917,blush);
    box(gift,0,0,.504*sign,.163,.65,.012,silk);
    box(gift,.504*sign,0,0,.012,.65,.163,silk);
    for(const y of [.326,-.31]){
      box(gift,0,y,.485*sign,1.02,.018,.052,edge);
      box(gift,.485*sign,y,0,.052,.018,1.02,edge);
    }
    for(const x of [.071,-.071]){
      box(gift,x,0,.512*sign,.008,.65,.004,edge);
      box(gift,.512*sign,0,x,.004,.65,.008,edge);
    }
  }
  lid.position.y=.38;
  box(lid,0,0,0,1.075,.17,1.075,rose);
  box(lid,0,-.072,0,1.084,.018,1.084,edge);
  box(lid,0,0,0,.175,.188,1.087,silk);
  box(lid,0,0,0,1.087,.188,.175,silk);
  function tape(points,width,loop){
    const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
    const coords=[],index=[],borders=[[],[]];
    for(let i=0;i<=36;i++){
      const u=i/36,center=curve.getPointAt(u),t=curve.getTangentAt(u);
      const axis=loop?new T.Vector3(-t.y,t.x,.56-.72*Math.cos(u*6.28)):new T.Vector3(.94,.09,0);
      axis.addScaledVector(t,-axis.dot(t)).normalize();
      const normal=t.clone().cross(axis).normalize();
      for(let j=0;j<=4;j++){
        const v=(j-2)*.5,k=i*5+j;
        const p=center.clone().addScaledVector(axis,v*width*(.7+.3*Math.sin(u*3.14)))
          .addScaledVector(normal,.023*(1-v*v));
        coords.push(...p.toArray());
        if(j===0||j===4)borders[j/4].push(p);
        if(i&&j)index.push(k-6,k-5,k,k-6,k,k-1);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(coords,3));g.setIndex(index);g.computeVertexNormals();
    mesh(lid,g,silk);
    for(const points of borders)mesh(lid,new T.TubeGeometry(new T.CatmullRomCurve3(points),36,.006,4,false),edge);
  }
  for(const s of [-1,1]){
    tape([[0,.18,0],[s*.19,.375,-.06],[s*.45,.416,-.095],[s*.51,.264,-.02],
      [s*.34,.16,.096],[s*.16,.176,.073],[0,.19,0]],.121,true);
    tape([[0,.18,.02],[s*.19,.16,.22],[s*.3,.132,.49],[s*.31,.055,.582],[s*.37,-.147,.595]],.093,false);
  }
  mesh(lid,new T.SphereGeometry(.123,24,14),rose,0,.21,.043).scale.set(1,.83,1.1);
  const medal=new T.Shape();
  for(let i=0;i<10;i++){
    const a=Math.PI*i/5,r=i%2?.061:.142;
    const x=r*Math.sin(a),y=r*Math.cos(a);
    if(i===0)medal.moveTo(x,y);else medal.lineTo(x,y);
  }
  medal.closePath();
  mesh(gift,new T.ExtrudeGeometry(medal,{depth:.016,bevelSize:.008,bevelThickness:.009,bevelSegments:3}),edge,0,.02,.53);
  mesh(gift,new T.ExtrudeGeometry(medal,{depth:.012,bevelEnabled:false}),rose,0,.02,.559).scale.setScalar(.77);
  return {gift,lid,light};
}
