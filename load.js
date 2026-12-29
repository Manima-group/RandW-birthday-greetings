// Loads fonts and pictures; resolves to the art object drawScene needs.
window.loadArt=async()=>{
  const art={};
  await Promise.all([...Object.entries(window.PICTURES).map(async([k,u])=>{const i=new Image();i.src=u;await i.decode();art[k]=i}),
    ...window.CARD_FONTS.map(async([f,w,d,r])=>{const x=new FontFace(f,`url(data:font/woff2;base64,${d})`,{weight:w,unicodeRange:r});document.fonts.add(await x.load())}),
    (async()=>{document.fonts.add(await new FontFace('Kaushan Script','url(kaushan.woff2)').load())})()]);
  return art;
};
