const fs=require('fs');
const {Document,Packer,Paragraph,TextRun,ImageRun,Header,Footer,AlignmentType,BorderStyle,TabStopType}=require('docx');
const FOREST="173829", SOIL="8A5A35", GREY="4F6258", LIME="A9BD16";
const W=1298,H=368, h=62, w=Math.round(h*W/H);
const small=(t,o={})=>new TextRun({text:t,font:"Arial",size:15,color:GREY,...o});
const fline=(runs,after=30)=>new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:0,after},children:runs});
const header=new Header({children:[
  new Paragraph({spacing:{before:0,after:120},border:{bottom:{style:BorderStyle.SINGLE,size:12,color:LIME,space:8}},
    tabStops:[{type:TabStopType.RIGHT,position:9638}],
    children:[new ImageRun({type:"png",data:fs.readFileSync("logo-for-letterhead.png"),transformation:{width:w,height:h},altText:{title:"EcoKheti Foundation",description:"EcoKheti Foundation logo",name:"logo"}}),
      new TextRun({text:"\tecokhetifoundation.org.in",font:"Arial",size:17,color:FOREST,bold:true})]}),
]});
const footer=new Footer({children:[
  new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:0,after:40},border:{top:{style:BorderStyle.SINGLE,size:6,color:FOREST,space:8}},
    children:[small("EcoKheti Foundation",{bold:true,color:FOREST,size:16}),small("  ·  A not-for-profit company under Section 8 of the Companies Act, 2013",{size:16})]}),
  fline([small("Registered office: B 125, CONCOP Colony, Kathalmore, Gutua, Ratu, Ranchi 835303, Jharkhand, India")]),
  fline([small("CIN U88900JH2025NPL024772  ·  PAN AAICE8704E  ·  CSR-1 CSR00091723  ·  NGO Darpan JH/2025/0630733")]),
  fline([small("ecokhetifoundation@gmail.com  ·  +91 92047 53843  ·  ecokhetifoundation.org.in",{color:SOIL,bold:true})],0),
]});
const body=(t,o={})=>new Paragraph({spacing:{before:0,after:160,line:300},children:[new TextRun({text:t,font:"Arial",size:22,color:"1F2A22",...o})]});
const doc=new Document({
  creator:"EcoKheti Foundation",title:"EcoKheti Foundation letterhead",
  styles:{default:{document:{run:{font:"Arial",size:22}}}},
  sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:2150,bottom:1900,left:1134,right:1134,header:560,footer:480}}},
    headers:{default:header},footers:{default:footer},
    children:[
      new Paragraph({spacing:{before:0,after:320},tabStops:[{type:TabStopType.RIGHT,position:9638}],
        children:[new TextRun({text:"Ref: EKF/2026-27/",font:"Arial",size:22,color:"1F2A22"}),new TextRun({text:"\tDate: ",font:"Arial",size:22,color:"1F2A22"})]}),
      body("To,"),body("[Name]"),body("[Designation, organisation]"),body("[Address]",{}),
      body(""),body("Subject: [Subject]",{bold:true}),body("Dear [Name],"),body("[Type your letter here.]"),body(""),
      body("Yours sincerely,"),body(""),body(""),body("[Name]",{bold:true}),body("[Designation]"),body("EcoKheti Foundation"),
    ]}]});
Packer.toBuffer(doc).then(b=>fs.writeFileSync("EcoKheti-Foundation-Letterhead.docx",b));
