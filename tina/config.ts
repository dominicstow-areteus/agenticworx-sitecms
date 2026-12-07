import { defineConfig } from 'tinacms';
const branch = process.env.NEXT_PUBLIC_TINA_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || 'main';
const text = (name:string,label:string,required=false) => ({type:'string' as const,name,label,required});
const image = (name:string,label:string) => ({type:'image' as const,name,label});
const iconOptions = [
 {label:'Lightning',value:'zap'},{label:'Sparkle',value:'sparkles'},
 {label:'Shield',value:'shield'},{label:'Chart',value:'chart'},
 {label:'Database',value:'database'},{label:'Robot',value:'bot'},
 {label:'Workflow',value:'workflow'},{label:'Growth',value:'trending'}
];
export default defineConfig({
 branch,
 clientId:process.env.NEXT_PUBLIC_TINA_CLIENT_ID || '',
 token:process.env.TINA_TOKEN || '',
 build:{outputFolder:'admin',publicFolder:'public'},
 media:{tina:{mediaRoot:'uploads',publicFolder:'public'}},
 schema:{collections:[
 {name:'home',label:'Homepage',path:'content/home',format:'json',
  ui:{allowedActions:{create:false,delete:false}},
  fields:[
   text('eyebrow','Hero eyebrow'),text('heroTitle','Main heading',true),
   text('heroHighlight','Highlighted heading',true),text('heroDescription','Hero description',true),
   image('heroImage','Optional hero image'),
   text('primaryButtonText','Primary button text'),text('primaryButtonLink','Primary button link'),
   text('secondaryButtonText','Secondary button text'),text('secondaryButtonLink','Secondary button link'),
   {type:'object',name:'pillars',label:'Value feature cards',list:true,ui:{itemProps:(item:any)=>({label:item?.title})},fields:[
      text('title','Title',true),text('description','Description'),
      {type:'string',name:'icon',label:'Icon',options:iconOptions},image('image','Optional image instead of icon')]},
   text('servicesLabel','Services overline'),text('servicesTitle','Services heading'),
   text('servicesHighlight','Services highlighted text'),text('servicesIntro','Services introduction'),
   {type:'object',name:'services',label:'Services',list:true,ui:{itemProps:(item:any)=>({label:item?.title})},fields:[
      text('title','Service title',true),text('description','Service description'),
      {type:'string',name:'icon',label:'Icon',options:iconOptions},image('image','Optional service image')]},
   text('approachLabel','Approach overline'),text('approachTitle','Approach title'),
   text('approachHighlight','Approach highlighted text'),text('approachIntro','Approach intro'),
   {type:'object',name:'steps',label:'Approach steps',list:true,ui:{itemProps:(item:any)=>({label:item?.title})},fields:[text('title','Step title'),text('description','Step description')]},
   text('whyLabel','Why us overline'),text('whyTitle','Why us title'),
   text('whyHighlight','Why us highlighted text'),text('whyLead','Why us lead'),
   text('whyDescription','Why us description'),text('whyButtonText','Why us button'),
   text('contactLabel','Contact overline'),text('contactTitle','Contact title'),
   text('contactHighlight','Contact highlighted text'),text('contactDescription','Contact description'),
   text('contactButtonText','Contact button text')
  ]},
 {name:'settings',label:'Website settings',path:'content/settings',format:'json',
  ui:{allowedActions:{create:false,delete:false}},
  fields:[
   text('siteTitle','Site title'),text('seoDescription','Search description'),
   image('logoOnDark','Logo for dark background'),image('logoOnLight','Logo for light background'),
   text('contactEmail','Contact email'),{type:'boolean',name:'contactEmailVerified',label:'Contact email is active'},
   text('navServices','Services menu label'),text('navApproach','Approach menu label'),
   text('navWhy','Why us menu label'),text('navContact','Contact menu label'),
   text('navButton','Navigation button'),text('footerCopyright','Footer copyright text'),
   {type:'number',name:'purpleSpacerPx',label:'Purple spacing below feature cards (pixels)'}
  ]}
 ]}
});
