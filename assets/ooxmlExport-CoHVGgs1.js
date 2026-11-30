import{s as g,z as v}from"./index-CKaMOFH-.js";const d=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),h=t=>t.replace(/\s+/g," ").trim();function f(t){const e={};for(const[n,s]of Object.entries(t))e[n]=g(s);return v(e,{level:6})}const w=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
`,m=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
`,p="http://schemas.openxmlformats.org/officeDocument/2006/relationships";function u(t){const e=[],n=(o,r)=>`<w:p><w:pPr><w:pStyle w:val="Heading${o}"/></w:pPr><w:r><w:t xml:space="preserve">${d(h(r)||"Без названия")}</w:t></w:r></w:p>`,s=(o,r)=>`<w:p><w:pPr><w:pStyle w:val="ListParagraph"/><w:ind w:left="${o*360}"/></w:pPr><w:r><w:t xml:space="preserve">• ${d(h(r))}</w:t></w:r></w:p>`,a=(o,r)=>r.trim()?`<w:p><w:pPr><w:ind w:left="${(o+1)*360}"/></w:pPr><w:r><w:rPr><w:i/><w:color w:val="666666"/></w:rPr><w:t xml:space="preserve">${d(r.trim())}</w:t></w:r></w:p>`:"",l=(o,r)=>{const c=[];return r.assignee&&c.push(`Исполнитель: ${r.assignee}`),(r.start||r.due)&&c.push(`Срок: ${r.start||"…"} → ${r.due||"…"}`),r.markers.progress!=null&&c.push(`Выполнено: ${r.markers.progress}%`),c.length?`<w:p><w:pPr><w:ind w:left="${(o+1)*360}"/></w:pPr><w:r><w:rPr><w:color w:val="2E74B5"/><w:sz w:val="18"/></w:rPr><w:t xml:space="preserve">${d(c.join(" · "))}</w:t></w:r></w:p>`:""},i=(o,r)=>{r<=8?e.push(n(r+1,o.title)):e.push(s(r-9,o.title)),e.push(a(r,o.note)),e.push(l(r,o)),o.children.forEach(c=>i(c,r+1))};return i(t.root,0),t.floats.forEach(o=>i(o,0)),e.filter(Boolean).join(`
`)}const P=[32,28,26,24,23,22,22,21,21];function S(){return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:rPr><w:sz w:val="22"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="ListParagraph"><w:name w:val="List Paragraph"/><w:basedOn w:val="Normal"/></w:style>${P.map((e,n)=>`
<w:style w:type="paragraph" w:styleId="Heading${n+1}"><w:name w:val="heading ${n+1}"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:outlineLvl w:val="${n}"/></w:pPr><w:rPr><w:b/><w:sz w:val="${e}"/></w:rPr></w:style>`).join("")}
</w:styles>`}function M(t){const e=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>
${u(t)}
<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1417" w:right="1133" w:bottom="1417" w:left="1133"/></w:sectPr>
</w:body></w:document>`;return f({"[Content_Types].xml":w+'<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>',"_rels/.rels":m+`<Relationship Id="rId1" Type="${p}/officeDocument" Target="word/document.xml"/></Relationships>`,"word/_rels/document.xml.rels":m+`<Relationship Id="rId1" Type="${p}/styles" Target="styles.xml"/></Relationships>`,"word/document.xml":e,"word/styles.xml":S()})}const T=["Тема","Исполнитель","Начало","Срок","Выполнено, %","Заметка"];function C(t){const e=[T],n=(s,a)=>{e.push(["  ".repeat(a)+(s.title||"Без названия"),s.assignee,s.start,s.due,s.markers.progress!=null?String(s.markers.progress):"",h(s.note)]),s.children.forEach(l=>n(l,a+1))};return n(t.root,0),t.floats.forEach(s=>n(s,0)),e}function $(t){const e=s=>String.fromCharCode(65+s);return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${t.map((s,a)=>{const l=s.map((i,o)=>`<c r="${e(o)}${a+1}" t="inlineStr"><is><t xml:space="preserve">${d(i)}</t></is></c>`).join("");return`<row r="${a+1}">${l}</row>`}).join("")}</sheetData></worksheet>`}function N(t){const e=$(C(t)),n=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${p}">
<sheets><sheet name="Карта" sheetId="1" r:id="rId1"/></sheets></workbook>`;return f({"[Content_Types].xml":w+'<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',"_rels/.rels":m+`<Relationship Id="rId1" Type="${p}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,"xl/_rels/workbook.xml.rels":m+`<Relationship Id="rId1" Type="${p}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${p}/styles" Target="styles.xml"/></Relationships>`,"xl/workbook.xml":n,"xl/worksheets/sheet1.xml":e,"xl/styles.xml":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<fonts count="1"><font><sz val="11"/><name val="Calibri"/></font></fonts>
<fills count="1"><fill><patternFill patternType="none"/></fill></fills>
<borders count="1"><border/></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/></cellXfs>
</styleSheet>`})}const x=12192e3,y=6858e3;function I(t){return t.map(({depth:e,text:n})=>`<a:p><a:pPr lvl="${Math.min(e,8)}"/><a:r><a:rPr lang="ru-RU" dirty="0"/><a:t>${d(n)}</a:t></a:r></a:p>`).join("")}function k(t,e){return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
<p:cSld><p:spTree>
<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
<p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
<p:sp><p:nvSpPr><p:cNvPr id="2" name="Заголовок"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr/></p:nvSpPr>
<p:spPr><a:xfrm><a:off x="457200" y="274638"/><a:ext cx="${x-914400}" cy="914400"/></a:xfrm></p:spPr>
<p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang="ru-RU" b="1" sz="3200" dirty="0"/><a:t>${d(t)}</a:t></a:r></a:p></p:txBody></p:sp>
${e.length?`<p:sp><p:nvSpPr><p:cNvPr id="3" name="Текст"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr/></p:nvSpPr>
<p:spPr><a:xfrm><a:off x="457200" y="1280160"/><a:ext cx="${x-914400}" cy="${y-16e5}"/></a:xfrm></p:spPr>
<p:txBody><a:bodyPr/><a:lstStyle/>${I(e)}</p:txBody></p:sp>`:""}
</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sld>`}const L=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank">
<p:cSld name="Пустой"><p:spTree>
<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
<p:grpSpPr/></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`,F=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
<p:cSld><p:spTree>
<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
<p:grpSpPr/></p:spTree></p:cSld>
<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
<p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1" xmlns:r="${p}"/></p:sldLayoutIdLst>
</p:sldMaster>`,b=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Branchkeep">
<a:themeElements>
<a:clrScheme name="Branchkeep">
<a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1><a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>
<a:dk2><a:srgbClr val="1A1A1A"/></a:dk2><a:lt2><a:srgbClr val="EEEEEE"/></a:lt2>
<a:accent1><a:srgbClr val="2E74B5"/></a:accent1><a:accent2><a:srgbClr val="30A46C"/></a:accent2>
<a:accent3><a:srgbClr val="F76B15"/></a:accent3><a:accent4><a:srgbClr val="8E4EC6"/></a:accent4>
<a:accent5><a:srgbClr val="E5484D"/></a:accent5><a:accent6><a:srgbClr val="3E63DD"/></a:accent6>
<a:hlink><a:srgbClr val="2E74B5"/></a:hlink><a:folHlink><a:srgbClr val="8E4EC6"/></a:folHlink>
</a:clrScheme>
<a:fontScheme name="Branchkeep"><a:majorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme>
<a:fmtScheme name="Branchkeep"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst>
<a:lnStyleLst><a:ln><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst>
<a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst>
<a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst>
</a:fmtScheme>
</a:themeElements>
</a:theme>`;function R(t){const e=[{title:t.root.title||"Без названия",lines:[]}],n=(a,l,i)=>{i.push({depth:l,text:h(a.title)||"Без названия"}),a.children.forEach(o=>n(o,l+1,i))};for(const a of t.root.children){const l=[];a.children.forEach(i=>n(i,0,l)),e.push({title:h(a.title)||"Без названия",lines:l})}for(const a of t.floats){const l=[];a.children.forEach(i=>n(i,0,l)),e.push({title:h(a.title)||"Без названия",lines:l})}const s={"[Content_Types].xml":w+'<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>'+e.map((a,l)=>`<Override PartName="/ppt/slides/slide${l+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join("")+"</Types>","_rels/.rels":m+`<Relationship Id="rId1" Type="${p}/officeDocument" Target="ppt/presentation.xml"/></Relationships>`,"ppt/presentation.xml":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="${p}">
<p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>
<p:sldIdLst>${e.map((a,l)=>`<p:sldId id="${256+l}" r:id="rId${l+2}"/>`).join("")}</p:sldIdLst>
<p:sldSz cx="${x}" cy="${y}"/><p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>`,"ppt/_rels/presentation.xml.rels":m+`<Relationship Id="rId1" Type="${p}/slideMaster" Target="slideMasters/slideMaster1.xml"/>`+e.map((a,l)=>`<Relationship Id="rId${l+2}" Type="${p}/slide" Target="slides/slide${l+1}.xml"/>`).join("")+"</Relationships>","ppt/slideMasters/slideMaster1.xml":F,"ppt/slideMasters/_rels/slideMaster1.xml.rels":m+`<Relationship Id="rId1" Type="${p}/slideLayout" Target="../slideLayouts/slideLayout1.xml"/><Relationship Id="rId2" Type="${p}/theme" Target="../theme/theme1.xml"/></Relationships>`,"ppt/slideLayouts/slideLayout1.xml":L,"ppt/slideLayouts/_rels/slideLayout1.xml.rels":m+`<Relationship Id="rId1" Type="${p}/slideMaster" Target="../slideMasters/slideMaster1.xml"/></Relationships>`,"ppt/theme/theme1.xml":b};return e.forEach((a,l)=>{s[`ppt/slides/slide${l+1}.xml`]=k(a.title,a.lines),s[`ppt/slides/_rels/slide${l+1}.xml.rels`]=m+`<Relationship Id="rId1" Type="${p}/slideLayout" Target="../slideLayouts/slideLayout1.xml"/></Relationships>`}),f(s)}export{M as toDocx,R as toPptx,N as toXlsx};
